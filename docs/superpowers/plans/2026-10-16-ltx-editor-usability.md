# LTX editor usability implementation plan

> **For agentic workers:** Use subagent-driven-development with disjoint ownership. Root serializes shared wiring, build, dist and final verification.

**Goal:** Deliver the approved scoped shortcuts, visible help and accurate action availability.

**Architecture:** A pure command resolver/availability helper feeds existing editor callbacks. Marked timeline/preview surfaces own focus; EditorApp owns the only bubbling command handler. UI metadata is shared by help and button hints.

**Tech Stack:** Existing React, TypeScript, vanilla-extract and Node/Vitest. No new packages or backend changes.

## Contract and dependency DAG

Root freezes this interface before independent lanes. Helper owns `web/src/editor/shortcuts.ts` and `web/tests/unit/editor-shortcuts.test.ts`; help lane owns `ShortcutHelp.tsx`, `controls.tsx`, `editor.css.ts`. Root owns `EditorApp.tsx`, `Timeline.tsx`, `Preview.tsx`, documentation, dist and integration. No lane edits other files or restores prior changes.

```ts
type EditorCommand = 'save' | 'undo' | 'redo' | 'togglePlayback' | 'stepBackward' |
  'stepForward' | 'jumpBackward' | 'jumpForward' | 'first' | 'last' | 'split' | 'duplicate' | 'remove';
type ShortcutContext = 'surface' | 'clip' | null;
// resolveShortcut(event, context) -> { command: EditorCommand; execute: boolean } | null
// Recognized held mutation keys remain consumed, but execute:false prevents repetition.
// SHORTCUTS: readonly { command: EditorCommand; label: string; keys: string; ariaKeys: string }[]
// commandAvailability({document, frame, selectedId, canUndo, canRedo, canSave, blocked})
//   -> Record<EditorCommand, boolean>
```

`event` exposes key/code, ctrl/meta/shift/alt, repeat/isComposing/defaultPrevented and optional altGraph. Surface allows all defined commands; clip buttons allow all except Space. Only Ctrl+Y is the extra redo chord; no Backspace or unexpected modifiers. Root excludes native controls and contenteditable ancestors before deriving marked context. Pending open/recovery choices suppress all shortcuts. The ruler delegates its keys to the root handler.

Contract -> independent helper/tests and help/controls lanes -> root component integration -> spec review -> quality reviews -> serial web checks/build -> synthetic browser proof -> guide/checkpoint.

## 1. Command helper and tests

- [x] Add table-driven behavior tests for command matching, exact modifiers, composition/defaultPrevented/AltGraph, repeat consumption, context allow-list, empty/boundary navigation, selected-clip split validity and save/history guards.
- [x] Run `node node_modules/vitest/vitest.mjs run tests/unit/editor-shortcuts.test.ts` from extension web; demonstrate failing behavior before implementation, then minimal helper implementation and green results.
- [x] Export the frozen metadata/resolver/availability interfaces. Use existing `atFrame`/`totalFrames`; do not change document/reducer semantics.

## 2. Discoverability and focus visuals

- [x] Add `ShortcutHelp` as a native details/summary inline reference using shared SHORTCUTS metadata, scope guidance and no modal/global bindings.
- [x] Extend `Action` with optional `shortcut?: EditorCommand`; preserve its original accessible name, append keys to title and add aria-keyshortcuts.
- [x] Add focus-visible styling for marked non-native surfaces and compact responsive help/key styles using existing density/color/font tokens. Avoid global CSS leakage.

## 3. Root integration

- [x] Extract Save, duplicate, remove and playback callbacks; buttons and keyboard use identical guarded callbacks. Compute shared command availability once.
- [x] Replace existing root key branches with resolver dispatch; consume recognized disabled/repeated commands without mutation. Ignore nested native controls/contenteditable, already handled/IME/AltGraph events and pending open decisions.
- [x] Mark/focus timeline, custom ruler and preview surfaces; mark clip buttons separately. Preserve ordinary button Space/Enter, caption typing and all input drafts. Remove ruler's duplicate arrow handler.
- [x] Wire button hints and help. Disable invalid Split and boundary transport buttons. Restore timeline focus after deleting a focused clip.

## 4. Review, verification and handoff

- [x] Read-only spec compliance review, then independent TypeScript and general code reviews; fix material findings before final checks.
- [x] Run tsc, scoped Biome and all existing web tests once after integration. Build with `node node_modules/vite/bin/vite.js build`; retain prior dirty dist outside this extension.
- [x] Browser proof on isolated synthetic project: scoped commands after clip focus, frame/boundary seeks, native text undo, help/focus, recovery and hidden-tab isolation. Repeat suppression is covered by focused unit tests. No transcription/generation/inference.
- [x] Update guide/spec/checkpoint with actual results and open limits. Refresh normal-app extension through cache-busted assets only after checking draft safety; no host restart, runtime installs, commit or push in this pass.
