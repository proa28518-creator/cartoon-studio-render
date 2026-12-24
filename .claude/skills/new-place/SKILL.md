---
name: new-place
description: Adds new places, scenery, things and backgrounds - drawn in code, from the user's own pictures or clips, or rendered in Blender. Use when a story needs a place or object the studio does not have, or the user mentions Blender or their own backgrounds.
---
# New places and things

Look at `Guides/All places.jpg` and `Guides/All props.jpg` first. Cheapest way first:

**A. Change a place we have** (seconds). In the story: `"places": {"swamp": {"like": "forest", "look": "storm", "water": 500, "objects": [{"item": "stump", "x": -500, "z": 700}]}}`. Good for every story? Add it to `engine/places.json`.

**B. Draw a thing in code** (minutes). Add it to `engine/src/my-items.tsx`: an SVG standing on y = 0, up is minus, about 300 to 900 units tall for scenery and 150 to 450 for things. Copy the style of `engine/src/items.tsx`: flat shapes, one lit edge, few details. Then `npx tsc --noEmit` in `engine`, `pictures props`, and look.

**C. Their own picture or clip.** Put it in the story's `Pictures/`. As background: `"place": {"kind": "picture", "file": "harbor.jpg"}`, or with `"video": true` for an .mp4. As a thing: `"props": [{"file": "ship.png", "at": "center", "height": 600}]` (transparent PNG). Tall pictures (1080×1920 or larger) look best. Prompt for a matching background: "Flat 2D storybook cartoon background, [place], [time of day], layered depth, soft haze, simple shapes, muted purple and orange light, no people, no text, vertical."

**D. Blender** (free, best for turning 3D things: ships, trains, castles). Check it is installed: `blender --version`, or on Windows look in `C:/Program Files/Blender Foundation`. Not installed → blender.org, they install it themselves. Then write a small Python script in the story folder and run it without opening Blender: `blender -b --python scene.py`. Rules: simple shapes, flat colours, 1080×1920, 24 pictures a second, 3 to 5 seconds. A whole background → .mp4, used as in C. One thing → a transparent PNG. Render one picture and look before rendering all. Models from the internet: check the licence first.
