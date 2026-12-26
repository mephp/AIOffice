/**
 * Which provider answers a file-naming request.
 *
 * The naming service used to carry its own list of provider ids and read the
 * key out of the settings file. That was the wrong answer twice over: the list
 * did not know every provider the build can talk to, and it never saw a
 * credential that lives outside the settings file.
 *
 * This module resolves the provider the way the rest of the app does: the
 * shared `resolveAiSettings` + `activeProvider` from `@genoffice/ai-provider`,
 * and a custom endpoint's credential reference resolved from the environment.
 */
import type { AiProviderConfig, AiProviderId } from '@genoffice/ai-provider'
import {
  activeProvider,
  defaultAiSettings,
  resolveAiSettings,
  resolveProfileCredential,
} from '@genoffice/ai-provider'

/** The provider to call, and the credentials to call it with. */
export interface NamingProvider {
  provider: AiProviderId
  config: AiProviderConfig
}

/**
 * The provider a naming request goes to, or null when no provider can answer.
 *
 * `stored` is the parsed `ai-settings.json`. Null rather than a broken
 * provider: a request with no usable provider is declined, and the caller
 * keeps the name the document already has.
 */
export function resolveNamingProvider(stored: unknown): NamingProvider | null {
  const settings = resolveAiSettings(stored, defaultAiSettings())
  // a stored BYOK provider is honored when usable; a half-filled one falls back
  // to the default provider rather than silently disabling AI
  settings.provider = activeProvider(settings)
  const provider = settings.provider
  const storedConfig = settings.providers?.[provider]
  if (!storedConfig) return null
  // a custom endpoint may name an environment variable instead of storing a key
  const config = resolveProfileCredential(storedConfig)
  // codex drives its own executable and needs neither a key nor a model id
  if (provider !== 'codex' && !config.apiKey?.trim()) return null
  if (provider !== 'codex' && !config.model?.trim()) return null
  return { provider, config }
}
