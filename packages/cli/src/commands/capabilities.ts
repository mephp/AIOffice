import { join } from 'node:path'
import { readAiSettingsFile } from '@genoffice/ai-search'
import { genofficeUserDataDir } from '../gui'
import { installedFontMenu } from '../formats/font-menu'
import type { CommandDef } from '../registry'
import { appLaunch } from '../resources'

/** The app's ai-settings.json (shell userData dir), located without Electron. */
function aiSettingsPath(env: NodeJS.ProcessEnv): string {
  return env.GENOFFICE_AI_SETTINGS || join(genofficeUserDataDir(env), 'ai-settings.json')
}

/**
 * What this machine can do, decided from GenOffice's own settings without a
 * network call: the configured chat provider (the user's own key or local
 * endpoint), whether the app is installed, and the font families a deck style
 * can name. Every cloud feature (search, image search, image generation,
 * media analysis) was removed from this build.
 */
export const capabilitiesCommand: CommandDef = {
  name: 'capabilities',
  summary:
    'Report the configured AI chat provider, whether the app is installed, and the font families a deck style can name.',
  usage: 'capabilities',
  async run(_args, ctx) {
    const settings = readAiSettingsFile(aiSettingsPath(ctx.env))
    const detail = {
      chat: {
        available: settings.provider !== 'custom' || Boolean(settings.customEndpoint),
        via: settings.provider,
      },
      app: { available: appLaunch(ctx.env) !== null },
      fonts: installedFontMenu(),
      settings_path: aiSettingsPath(ctx.env),
    }
    return {
      summary: detail.chat.available
        ? `chat configured: ${settings.provider}`
        : 'no AI provider configured; the app is not installed',
      detail,
    }
  },
}
