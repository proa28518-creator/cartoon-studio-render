---
name: fix-it
description: Finds and fixes problems in Cartoon Studio. Use when something fails, an error is pasted, or a scene looks or sounds wrong.
---
# Fix it

Ask nothing first. Cheapest check first:

1. `doctor`. Something MISSING → run setup again (safe to repeat).
2. `check <story>`. It names the scene and the mistake in plain words.
3. Looks wrong → `strip <story> <scene>` and look at it:
   - person cut off → `"size": "full"`, fewer people, or `"focus": "all"`
   - prop hidden behind someone → other position (`table-left`, `[x, z]`), or `"size": 1.3`
   - dive goes into the skin → that face has no open eye: use face `shock`, or dive into a thing
   - busy or dizzy → `drift` or `push`, and a `fade` in place of a whip
   - empty place → add `"scenery"`, or another `"look"`
4. Captions wrong → fix the spelling in `say`. Captions early or late → `time <story> en` again with the right language.
5. Sound wrong → change it, then only `sound <story>`. The picture is not rendered again.
6. Render crashes or is very slow → close other programs, render in parts (`--from 0 --to 20`), or preview with `--half`.
7. Code error after you added a drawing → undo that drawing in `engine/src/my-items.tsx`, run `npx tsc --noEmit` in `engine`, then try again.

Finish with one line: what it was, and that it is fixed. If it is not fixed, say what you tried.
