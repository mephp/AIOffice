import { describe, expect, it } from 'vitest'
import { resolveNamingProvider } from '../src/main/ai-naming-provider'

/**
 * The naming service resolves its provider the way the rest of the app does:
 * the shared `resolveAiSettings` + `activeProvider`, with a custom endpoint's
 * credential reference resolved from the environment. There is no bundled
 * account, so an install without a usable provider declines instead of
 * reaching for a service.
 */

describe('resolveNamingProvider', () => {
  it('declines when nothing is configured', () => {
    expect(resolveNamingProvider({})).toBeNull()
  })

  it('declines when the settings file could not be read at all', () => {
    expect(resolveNamingProvider(null)).toBeNull()
  })

  it('honors a configured provider', () => {
    const resolved = resolveNamingProvider({
      provider: 'anthropic',
      providers: { anthropic: { apiKey: 'sk-ant', model: 'claude-sonnet-4-6' } },
    })
    expect(resolved?.provider).toBe('anthropic')
    expect(resolved?.config.apiKey).toBe('sk-ant')
    expect(resolved?.config.model).toBe('claude-sonnet-4-6')
  })

  it('declines when the configured provider is half-filled', () => {
    expect(
      resolveNamingProvider({
        provider: 'anthropic',
        providers: { anthropic: { apiKey: 'sk-ant', model: '' } },
      }),
    ).toBeNull()
  })

  it('declines for a provider this build does not have', () => {
    expect(resolveNamingProvider({ provider: 'not-a-provider', providers: {} })).toBeNull()
  })

  it('does not need a key for codex', () => {
    const resolved = resolveNamingProvider({ provider: 'codex', providers: {} })
    expect(resolved?.provider).toBe('codex')
  })

  it("resolves a custom endpoint's key from the environment", () => {
    process.env.GENOFFICE_NAMING_TEST_KEY = 'from-env'
    try {
      const resolved = resolveNamingProvider({
        provider: 'custom',
        providers: {
          custom: {
            apiKey: '',
            model: 'local-model',
            baseUrl: 'http://127.0.0.1:11434/v1',
            profile: { apiKeyEnv: 'GENOFFICE_NAMING_TEST_KEY' },
          },
        },
      })
      expect(resolved?.provider).toBe('custom')
      expect(resolved?.config.apiKey).toBe('from-env')
    } finally {
      delete process.env.GENOFFICE_NAMING_TEST_KEY
    }
  })
})
