import { placeholderInstruction } from './redact'
import { redactLabelsOf } from './redact-view'
import type { Editor } from '@tiptap/core'
import type { AgentSkill } from '@genoffice/agent-core'
import {
  AGENT_SYSTEM_PROMPT,
  buildDocContext,
  buildSelectionOnlyContext,
  getSelectionScope,
  type AiTrack,
  type NumIds,
} from './protocol'
import type { AiDocWriter } from './doc-writer'
import type { AiPageSetupAccess } from './page-setup'
import {
  AGENT_TOOLS,
  executeTool,
  markDocSeen,
  type AiCommentsAccess,
  type AiHeaderFooterAccess,
  type FrozenSelection,
  type AiDocExtras,
} from './tools'
import type { AiNotesAccess } from './note-ops'
import { SCOPE_OFF_TOOLS, runScopedTool } from './selection-scope'
import { clearAiScope, setAiScope } from '../editor/ai-scope-guard'

/**
 * The docx capability as an AgentSkill: document skeleton context, the five
 * document tools, and the local executor. Future apps register their own
 * skills (Excel / PPT) against the same agent loop.
 */
export function createDocsSkill(
  getEditor: () => Editor,
  getNumIds: () => NumIds,
  getTrack?: () => AiTrack | undefined,
  getComments?: () => AiCommentsAccess | undefined,
  getHf?: () => AiHeaderFooterAccess | undefined,
  /** streaming long-form writer behind write_document (panel-owned: progress chip, partial keep/discard) */
  getWriter?: () => AiDocWriter | undefined,
  getPageSetup?: () => AiPageSetupAccess | undefined,
  /** styles.xml catalog + page watermark stores (define_style / applyStyle / set_watermark) */
  getExtras?: () => AiDocExtras | undefined,
  getNotes?: () => AiNotesAccess | undefined,
  /** the panel's "Selection only" toggle (genoffice#3161): a run with a selection sends and may change only that selection */
  selectionOnly?: () => boolean,
): AgentSkill {
  // Selection frozen per run: tools act on the range the prompt described,
  // not on wherever the user's live selection has wandered mid-run. The doc
  // snapshot bounds the freeze's validity (see FrozenSelection).
  let frozen: FrozenSelection | null = null
  /** this run is limited to the selection (set when its context is built) */
  let scoped = false
  return {
    id: 'docx',
    get systemPrompt() {
      // only when the open document actually withholds something, so a
      // document without spans pays nothing and the model is not told to
      // look for markers that are not there
      const editor = getEditor()
      const labels = editor
        ? redactLabelsOf(editor.getJSON() as unknown as Parameters<typeof redactLabelsOf>[0])
        : []
      const redact = labels.length > 0 ? `\n\n${placeholderInstruction(labels)}` : ''
      return AGENT_SYSTEM_PROMPT + redact
    },
    get tools() {
      const hidden = new Set<string>()
      if (scoped) for (const name of SCOPE_OFF_TOOLS) hidden.add(name)
      return hidden.size === 0 ? AGENT_TOOLS : AGENT_TOOLS.filter((t) => !hidden.has(t.name))
    },
    buildContext: () => {
      const editor = getEditor()
      markDocSeen(editor) // the context the model receives is the freshness baseline for index-addressed writes
      frozen = { scope: getSelectionScope(editor), doc: editor.state.doc }
      scoped = selectionOnly?.() === true && frozen.scope.isRange
      if (scoped) {
        setAiScope(editor, frozen.scope.startIndex, frozen.scope.endIndex)
        return buildSelectionOnlyContext(editor, frozen.scope)
      }
      clearAiScope(editor)
      return buildDocContext(
        editor,
        frozen.scope,
        getComments?.()?.list(),
        getHf?.()?.read(),
        getPageSetup?.()?.list(),
      )
    },
    executeTool: (call, signal) => {
      const editor = getEditor()
      const run = () =>
        executeTool(
          editor,
          call,
          getNumIds(),
          getTrack?.(),
          signal,
          frozen,
          getComments?.(),
          getHf?.(),
          getWriter?.(),
          getPageSetup?.(),
          getExtras?.(),
          getNotes?.(),
        )
      return scoped ? runScopedTool(editor, call, run) : run()
    },
  }
}
