import { DEFAULT_AI_PANEL_PREFS, normalizeAiPanelPrefs } from '@genoffice/ui/ai-panel-prefs'
import { ipcMain } from 'electron'
import { abortOnDestroyed } from '@genoffice/electron-utils'
import {
  defaultAiSettings,
  maxOutputTokensOf,
  resolveProfileCredential,
  sanitizeAiSettings,
  streamForProvider,
  type AiStreamChunk,
} from '@genoffice/ai-provider'
import { z } from 'zod'
import { AI_CHANNELS as ai } from '../shared/api'

const turn = z.object({
  requestId: z.string().uuid(),
  system: z.string().max(6000),
  messages: z.tuple([z.object({ role: z.literal('user'), text: z.string().max(32000) })]),
  settings: z.unknown(),
})

/** Standalone dev has no shell AI handlers. It keeps its own BYOK settings and proxy. */
export function registerStandaloneAi(): void {
  const active = new Map<string, AbortController>()
  let settings = defaultAiSettings()
  let panelPrefs = DEFAULT_AI_PANEL_PREFS
  ipcMain.handle(ai.settings, () => settings)
  ipcMain.handle(ai.setSettings, ({ sender, senderFrame }, value: unknown) => {
    if (senderFrame !== sender.mainFrame) return
    const next = sanitizeAiSettings(value)
    if (!next) return
    settings = next
    sender.send(ai.settingsChanged)
  })
  ipcMain.handle(ai.panelPrefs, () => panelPrefs)
  ipcMain.handle(ai.setPanelPrefs, ({ sender, senderFrame }, patch: { side?: unknown }) => {
    if (senderFrame !== sender.mainFrame) return panelPrefs
    panelPrefs = normalizeAiPanelPrefs({ ...panelPrefs, side: patch?.side })
    sender.send(ai.panelPrefsChanged, panelPrefs)
    return panelPrefs
  })
  ipcMain.handle(ai.cancel, ({ sender }, id: unknown) => {
    if (typeof id === 'string') active.get(`${sender.id}:${id}`)?.abort()
  })
  ipcMain.handle(ai.stream, async ({ sender, senderFrame }, input: unknown) => {
    if (senderFrame !== sender.mainFrame) throw new Error('Invalid whiteboard AI frame.')
    const { requestId, system, messages, settings: requested } = turn.parse(input)
    const key = `${sender.id}:${requestId}`
    const send = (chunk: Omit<AiStreamChunk, 'requestId'>) => {
      if (!sender.isDestroyed()) sender.send(ai.chunk, { requestId, ...chunk })
    }
    // the renderer's copy is schema-checked here, then used for this turn only
    const turnSettings = sanitizeAiSettings(requested) ?? settings
    const provider = turnSettings.provider
    const stored = turnSettings.providers?.[provider]
    const config = stored ? resolveProfileCredential(stored) : undefined
    if (!config || (provider !== 'codex' && !config.apiKey)) {
      send({ type: 'error', error: 'No AI model is configured. Add an API key in Settings.' })
      return
    }
    if (provider !== 'codex' && !config.model) {
      send({ type: 'error', error: 'No model is selected. Choose one in Settings.' })
      return
    }
    const controller = new AbortController()
    active.set(key, controller)
    const unwatch = abortOnDestroyed(sender, controller)
    try {
      let stopReason: string | undefined
      let lastPing = 0
      await streamForProvider(
        provider,
        config,
        system,
        messages,
        [],
        maxOutputTokensOf(turnSettings),
        {
          signal: controller.signal,
          onDelta: (text) => send({ type: 'delta', text }),
          onToolCall: () => {},
          onStopReason: (reason) => {
            stopReason = reason
          },
          onActivity: () => {
            if (Date.now() - lastPing < 5000) return
            lastPing = Date.now()
            send({ type: 'ping' })
          },
        },
      )
      send({ type: 'done', stopReason })
    } catch (error) {
      if (controller.signal.aborted) send({ type: 'done' })
      else send({ type: 'error', error: error instanceof Error ? error.message : String(error) })
    } finally {
      unwatch()
      active.delete(key)
    }
  })
}
