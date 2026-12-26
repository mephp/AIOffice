import { mkdtempSync, mkdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { homedir, tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterAll, describe, expect, it } from 'vitest'
import { documentMediaRoots, isLocalMediaPathAllowed, localMediaRoots } from '../src'

// A local media path reaches the editors' insert pipelines straight from the
// user (attachment staging dir, open document's folder), so containment is
// decided here. `outside` is deliberately under neither the working tree nor
// the temp dir, so it exercises the no-roots path.
const outside = mkdtempSync(join(homedir(), '.genoffice-aisearch-outside-'))
const inside = mkdtempSync(join(tmpdir(), 'genoffice-aisearch-inside-'))
const secret = join(outside, 'private.png')

afterAll(() => {
  rmSync(outside, { recursive: true, force: true })
  rmSync(inside, { recursive: true, force: true })
})

function writePng(path: string): string {
  writeFileSync(path, Buffer.alloc(16, 7))
  return path
}

describe('localMediaRoots', () => {
  it('has no default: an allowlist nobody opts into relocates the trust boundary', () => {
    // The bug this replaced defaulted to [process.cwd(), tmpdir()], which
    // refused legitimate use from any other directory and was a no-op when a
    // packaged macOS app's cwd is "/". There is no default now.
    expect(localMediaRoots()).toEqual([])
  })

  it('drops empty entries so a caller can pass an optional directory', () => {
    expect(localMediaRoots(undefined, '/keep', null, '')).toEqual(['/keep'])
  })
})

describe('documentMediaRoots', () => {
  it("is the open document's directory plus the attachment directory", () => {
    expect(documentMediaRoots(join('/work', 'deck.pptx'), '/attach')).toEqual(['/work', '/attach'])
  })

  it('keeps only the attachment directory for an untitled document', () => {
    expect(documentMediaRoots(undefined, '/attach')).toEqual(['/attach'])
    expect(documentMediaRoots(null, undefined)).toEqual([])
  })
})

describe('isLocalMediaPathAllowed', () => {
  it('allows a readable path when no roots are configured', () => {
    writePng(secret)
    expect(isLocalMediaPathAllowed(secret)).toBe(true)
  })

  it('allows a file inside a root and refuses one outside every root', () => {
    const root = mkdtempSync(join(inside, 'root-'))
    try {
      const insideRoot = writePng(join(root, 'ok.png'))
      writePng(secret)
      expect(isLocalMediaPathAllowed(insideRoot, [root])).toBe(true)
      expect(isLocalMediaPathAllowed(secret, [root])).toBe(false)
    } finally {
      rmSync(root, { recursive: true, force: true })
    }
  })

  it('refuses a symlink inside a root that points outside it', () => {
    writePng(secret)
    const link = join(inside, 'looks-local.png')
    symlinkSync(secret, link)
    expect(isLocalMediaPathAllowed(link, [inside])).toBe(false)
  })

  it('refuses a file reached through a symlinked directory', () => {
    writePng(secret)
    const dirLink = join(inside, 'linked-dir')
    symlinkSync(outside, dirLink, 'dir')
    expect(isLocalMediaPathAllowed(join(dirLink, 'private.png'), [inside])).toBe(false)
  })

  it('reports a missing file as not allowed', () => {
    mkdirSync(join(inside, 'empty'), { recursive: true })
    expect(isLocalMediaPathAllowed(join(inside, 'empty', 'gone.png'), [inside])).toBe(false)
  })

  it('matches whole path segments, not string prefixes', () => {
    const root = join(tmpdir(), 'genoffice-aisearch-root')
    const sibling = `${root}-evil`
    mkdirSync(root, { recursive: true })
    mkdirSync(sibling, { recursive: true })
    try {
      const insideRoot = writePng(join(root, 'ok.png'))
      const besideRoot = writePng(join(sibling, 'sneaky.png'))
      expect(isLocalMediaPathAllowed(insideRoot, [root])).toBe(true)
      expect(isLocalMediaPathAllowed(besideRoot, [root])).toBe(false)
    } finally {
      rmSync(root, { recursive: true, force: true })
      rmSync(sibling, { recursive: true, force: true })
    }
  })
})
