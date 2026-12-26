/**
 * Local-only helpers for the editors' main processes: read ai-settings.json and
 * decide which local files a media reference may be read from. Nothing here
 * touches the network — search, image generation and media analysis were
 * removed so edited documents never leave the machine.
 */

import { existsSync, readFileSync, realpathSync } from 'node:fs'
import { dirname, sep } from 'node:path'
import { defaultAiSettings, resolveAiSettings, type AiSettings } from '@genoffice/ai-provider'

export function readAiSettingsFile(path: string): AiSettings {
  let stored: unknown = {}
  try {
    if (existsSync(path)) stored = JSON.parse(readFileSync(path, 'utf-8'))
  } catch {
    /* corrupted settings file: defaults */
  }
  return resolveAiSettings(stored, defaultAiSettings())
}

/** no allowlist configured: the extension check alone decides */
const NO_MEDIA_ROOTS: readonly string[] = []

/**
 * Directories a bare local media path may be read from. Deliberately no
 * default: cwd is "/" in a packaged macOS app and tmpdir() is world-readable,
 * so every host opts in with its own list (empty = extension check only).
 */
export function localMediaRoots(...roots: (string | undefined | null)[]): string[] {
  return roots.filter((root): root is string => Boolean(root))
}

/** The Electron allowlist: the open document's directory plus the app's attachment staging dir. */
export function documentMediaRoots(
  docPath: string | undefined | null,
  attachmentDir: string | undefined | null,
): string[] {
  return localMediaRoots(docPath ? dirname(docPath) : undefined, attachmentDir)
}

/**
 * Real path of `ref`, or null when missing or outside `roots`. Both sides go
 * through realpath so a planted symlink cannot walk out, and containment is
 * on whole segments so /tmp/root-evil does not pass as /tmp/root.
 */
function verifiedLocalPath(ref: string, roots: readonly string[]): string | null {
  let real: string
  try {
    real = realpathSync(ref)
  } catch {
    return null
  }
  if (roots.length === 0) return real
  for (const root of roots) {
    let realRoot: string
    try {
      realRoot = realpathSync(root)
    } catch {
      continue
    }
    const prefix = realRoot.endsWith(sep) ? realRoot : `${realRoot}${sep}`
    if (real === realRoot || real.startsWith(prefix)) return real
  }
  return null
}

/** True when `ref` is a readable path; with no `roots` the allowlist does not apply. */
export function isLocalMediaPathAllowed(
  ref: string,
  roots: readonly string[] = NO_MEDIA_ROOTS,
): boolean {
  return verifiedLocalPath(ref, roots) !== null
}
