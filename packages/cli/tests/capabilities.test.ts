import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { run, tempDir } from './helpers'

// a real settings file always carries the chat provider block; without it every section resets to defaults
function settingsFile(dir: string, settings: Record<string, unknown>): string {
  const path = join(dir, 'ai-settings.json')
  writeFileSync(path, JSON.stringify({ provider: 'anthropic', providers: {}, ...settings }))
  return path
}

describe('genoffice capabilities', () => {
  it('reports no chat provider configured for a missing settings file', async () => {
    const dir = tempDir()
    const r = await run(['capabilities', '--json'], {
      env: {
        ...process.env,
        GENOFFICE_AI_SETTINGS: join(dir, 'missing.json'),
        GENOFFICE_APP_BIN: join(dir, 'missing-app'),
      },
    })
    expect(r.code).toBe(0)
    const d = r.json().detail
    expect(d.chat.available).toBe(false)
    // app presence depends on the machine (a dev checkout drives its own build), so only its shape is asserted
    expect(typeof d.app.available).toBe('boolean')
    // the families a deck style may name, by script: never counted as a configured feature
    expect(Object.values(d.fonts as Record<string, string[]>).every(Array.isArray)).toBe(true)
    expect(r.json().summary).not.toContain('fonts')
  })

  it('reports the stored BYOK chat provider and the installed app', async () => {
    const dir = tempDir()
    const settings = settingsFile(dir, {
      providers: { anthropic: { apiKey: 'k', model: 'claude-sonnet-4-6' } },
    })
    const r = await run(['capabilities', '--json'], {
      env: {
        ...process.env,
        GENOFFICE_AI_SETTINGS: settings,
        GENOFFICE_APP_BIN: join(dir, 'bin', 'app'),
      },
    })
    expect(r.code).toBe(0)
    const d = r.json().detail
    expect(d.chat).toEqual({ available: true, via: 'anthropic' })
    expect(d.app.available).toBe(true)
    expect(r.json().summary).toContain('anthropic')
  })
})
