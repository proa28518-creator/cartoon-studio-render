---
name: make-cartoon
description: Makes a cartoon Short from start to finish - ten true story ideas, checked script, voice, storyboard, preview, final film with sound. Use for any story idea, script, voice file, storyboard, preview or render.
---
# Make a cartoon

Stories are unlimited: any true story, any time, any country. The ideas are only a start.

## 1. Idea
No idea yet → ten TRUE stories, numbered: title, then one line that makes you want the ending. Mix eras and feelings. Fit `My Rules.md`. Never repeat one already in `My Cartoons`. "More" → ten new ones.
A good story has: a contradiction you can say in one line · ONE person to follow · a turn you can draw (an action, not a feeling) · an ending that changes how you see the start.

## 2. Script → `script.md`
Read `engine/guide/WRITING.md` first. With web search on, check every name, date and number. Under the script add **Facts** (with the source) and **Check before you post** (what you could not confirm). Show the script, two hooks and the length. Wait for a yes.

## 3. Voice
Give them ONLY the spoken words, ready to paste. Choices: their own voice (phone is fine), ElevenLabs, or any other voice tool. Use any voice for which they have the rights. Put the file in `Drop Here`. No voice yet? Go on: the timing is estimated and fixed later.
Voice arrived → save as `voice.mp3` (.wav, .m4a) in the story folder, then `time <story> <language code>`. If under 95% of the script was found, compare the words and change `say` to what the voice really says.

## 4. Scenes → `story.json`
Read `engine/guide/STORY-FORMAT.md` and run `list`. Then, for every sentence, one scene:
- **2 to 4 seconds each**, so 25 to 35 scenes in 90 seconds. Longer sentence → split it, or move the camera with `then`.
- **Show the words, exactly.** "He runs" → he runs. "They pay with gold" → gold drops on that word. Use `@word` so things land on the word.
- **Never two similar scenes in a row.** Change size (wide, close), place, look or number of people.
- **Camera always moves**, and changes: `push` for tension, `pull` to reveal, `orbit` for a hero, `in` for a shock, `follow` for running, `low` for power.
- **Scene changes**: mostly `whip`; `dive` through an eye or object at 2 to 4 big moments; `passer`, `smoke`, `dark`, `flash` for variety. Never `cut`.
- **Faces** change on the word that hurts. Two or three people at most in front; crowds go `back` and `behind`.
- **Text on screen**: place and year once, big numbers when they matter. Nothing else; captions are automatic.
- Music: `tense`, `adventure`, `warm` or `sad`. Change it where the story turns.
- Person, place or thing missing? Nearest one in the cast, or skill `new-character` / `new-place`. Say which people are stand-ins: the cast is not a portrait of anyone.

`check` until there are no mistakes, and read the notes.

## 5. Storyboard
`board <story>`, then look at `storyboard.jpg` yourself: cut-off people, hidden props, look-alike scenes, wrong century. Fix, redraw only those (`board <story> 3 7`). Use `strip` on every dive, run and fall. Then show it and ask: "Anything to change, or shall I make the preview?"

## 6. Preview, then final
`render <story> --half`, in the background. They watch `preview.mp4`. Fix, then `render <story>`. Tell them the time the last render really took. Final check: the picture strip of the first 3 seconds, loudness near −14, peak under −1.

## 7. After
Give a title, a short description and three hashtags. Remind them to mark altered or AI content where YouTube asks for it, if that applies to their voice or pictures. Say: "When it has a day of views, drop a screenshot of the retention graph here and I'll learn from it" (skill `improve`).
