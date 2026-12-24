---
name: improve
description: Makes the studio better and more personal - saves the user's taste as rules, learns from YouTube retention screenshots, adds own sounds and music, explains stronger models and other upgrades. Use for "remember this", "I like", "I hate", stats screenshots, "make it better", music, sounds, Blender, models.
---
# Improve

**"Remember this" / "I like" / "I hate"** → one short, testable line in the right part of `My Rules.md` ("Captions: never yellow" and not "nicer captions"). Read it back. If a rule changes how stories are made every time, use it from the next scene on.

**YouTube stats screenshot** → save it in that story's folder. Read the retention graph: at which second do people leave? Compare with the times from `check <story>`. Name the scene, the likely reason and one thing to change. Be honest: one video is a hint, three are a pattern. They agree → a line under "What my numbers taught me", with the date and the video.

**Own sounds and music** → a file in `engine/sounds/` works in every story by its name: `"sound": ["door-slam@door"]`, `"music": "my-song"`. Only files they may use (YouTube Audio Library, their own, bought). Never download for them without asking.

**Own look** → `captionColor`, a new look in `engine/src/looks.ts`, a new font in `engine/public`. Show one storyboard picture before and after.

**"How do I make it better?"** → read `Guides/4 Make it better.md` and suggest ONE next step that fits their last video.
