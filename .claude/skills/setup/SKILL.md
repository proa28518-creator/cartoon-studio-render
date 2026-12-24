---
name: setup
description: Installs Cartoon Studio and welcomes the user. Use on the first chat, when the user says hi, set me up or install, or when doctor shows something missing.
---
# Set up

1. Say hello in two lines: this studio turns a true story into a cartoon Short; setup takes about 5 to 10 minutes, once.
2. Windows: `powershell -ExecutionPolicy Bypass -File engine/setup.ps1`. Mac or Linux: `bash engine/setup.sh`. Run it in the background with a long timeout and say it is working.
   - Node.js missing or older than 20: ask them to install the LTS version from nodejs.org (just click Next), restart the Claude app, and say "carry on".
   - Word timing failed: go on. Films still work; only the voice timing needs it. On a Mac it usually needs `xcode-select --install`. Try again with `node engine/tools/whisper.mjs`.
3. Run `doctor`. Everything must say OK. Then show `Characters/See all characters.jpg` and `Guides/All places.jpg`.
4. Ask one question: what is your channel about, and in which language? Write the answer in `My Rules.md`.
5. Offer two doors: "ten story ideas", or "I have a story". Then skill `make-cartoon`.
