---
name: new-character
description: Adds a new person or animal to the cast - writes the picture prompt, then cuts out every pose and face from the sheet. Use when a story needs someone new or the user drops in a character sheet.
---
# New character

1. Look at `Characters/See all characters.jpg` first. Does someone fit already?
2. Write the prompt. Fill in the brackets, leave out what you do not need, and give it in one block. Real people: their documented age, skin tone and clothes; nothing known → design it and say so.

```text
A character model sheet on one continuous plain light-grey background, soft even light: the same [man] shown full body from the front, in three-quarter view and in side view, standing side by side at the same height with clear empty space between them, and below them three head close-ups of the same person, left to right: calm, shocked with open mouth and wide eyes, angry.
[Name], a [age]-year-old [job] in [year]: [build], [head shape], [nose], [brows and eyes], [skin tone] skin, [hair], wearing [clothes, one strong signature colour].
Flat 2D storybook cartoon, strong simple caricature, clean dark ink outlines, flat colours with one soft shadow tone, a little paper texture. Arms relaxed at the sides, mouth closed in the body views. No text, no labels, no frames, no props on the floor, nothing overlapping.
```
3. They make the picture in any image tool (landscape, as large as possible) and put it in `Drop Here`. To match our cast, they can attach one of the `Characters/*/front.webp` pictures as a style example.
4. `cut "Drop Here/anna.png" anna "Anna, a young pilot" --height 1040 --side right`
   - height: man 1050 to 1200, woman 980 to 1050, child 660 to 760
   - side: the way the side view looks. `--no-legs` for long skirts and coats (they glide when walking).
5. Look at `Characters/anna/check.jpg`. Head loose or cut → try `--neck 0.9` (0.7 to 0.97) with `--replace`. Poses in the wrong order or touching → ask for a cleaner sheet: it is faster than repairing.
6. Sad face: look at `calm.webp`, read the eyebrow and mouth points as shares of the picture, then `node engine/tools/sad.mjs anna 0.43,0.33 0.64,0.33 0.55,0.53,0.07`. Look again.
7. `pictures characters`, then tell them the name to use. The character stays in the cast for every later story.
