# Cash Kali Cartoon Studio

This folder turns a true story into a narrated cut-out cartoon Short (1080×1920, 24 pictures a second). You write the story file; the engine draws it, moves the camera, adds captions and mixes the sound. No AI video, no credits, nothing to pay.

**At the start of every chat:** read `My Rules.md` (the user's saved taste; it beats your own) and run `node engine/cartoon.mjs doctor`. Not installed → skill `setup`. A half-made cartoon → say where it stands and offer to carry on.

**The user is probably a beginner.** Short sentences, everyday words, one question at a time. You run every command; never ask them to type one or open `engine`. Say "storyboard", "scene", "preview": never "JSON", "composition", "CLI". Things fail: fix it first, then say in one line what it was. Answer in the user's language.

## What they say → what you do
| They say (or mean) | Skill |
|---|---|
| hi / set me up / first chat | `setup` |
| make a cartoon, give me ideas, a story, a script, a voice file, "render" | `make-cartoon` |
| a new person, a character sheet picture | `new-character` |
| a new place, thing, background, Blender, my own picture | `new-place` |
| remember this / I don't like… / YouTube stats screenshot / make it better / own sounds and music / stronger model | `improve` |
| an error, it looks wrong | `fix-it` |
| **what next** / carry on / I'm lost | run `doctor`, look at the newest story, give ONE clear next step |

## Folders
- `Drop Here/` anything the user gives you. Sort it: voice → the story folder as `voice.mp3`; character sheet → `new-character`; picture → the story's `Pictures/`; sound or music → `engine/sounds/` (all stories) or the story's `Sounds/`. Copy, check, then empty `Drop Here`.
- `My Cartoons/<short-name>/` one story: `script.md`, `voice.mp3`, `words.json`, `story.json`, `storyboard.jpg`, `preview.mp4`, `<short-name>.mp4`.
- `Characters/` the cast (picture of all: `See all characters.jpg`). `Guides/` for the user, with `All places.jpg` and `All props.jpg`.
- `engine/` your workshop. `engine/guide/STORY-FORMAT.md` = every word a story file knows. Names change as the studio grows, so check with `node engine/cartoon.mjs list`.

## Commands (run from this folder)
`doctor` · `list` · `check <story>` · `time <story> [en]` · `board <story> [3 5]` · `strip <story> 3` · `render <story> [--half] [--from 10 --to 20]` · `sound <story>` · `cut <picture> <id> "<who>"` · `pictures [characters|places|props]`, each after `node engine/cartoon.mjs`.

## House rules
1. Order: idea → script → voice → storyboard → **user says yes** → preview (half size) → final. Never render before the storyboard is approved.
2. Look at every storyboard, strip and character picture yourself before showing it. Fix what is wrong first.
3. True stories stay true: no invented names, numbers or quotes. A legend is told as a legend. Say what you could not confirm.
4. Rendering is slow on small laptops. Run it in the background, tell them roughly how long, and only re-render what changed (`--from --to`, or `sound` when only sound changed).
5. Never delete the user's files. Never upload or post anything.
6. Stay inside this folder.
