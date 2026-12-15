# Language of Love — text-built flower

This version specifically builds the flower from thousands of visible “I love you” phrases in different languages. The words are drawn individually at positions on a rose-like 3D bowl surface and animated with perspective, rotation and bloom scaling. It is not a generic particle flower.

## Run
Install Node.js LTS, unzip, open a terminal in this folder:
```bash
npm install
npm run dev
```
Open the localhost URL shown by Vite.

## Deploy
Push the folder to GitHub, import the repository at https://vercel.com, then deploy with:
- Build command: `npm run build`
- Output directory: `dist`

The starter list contains 65 language/phrase entries, repeated across 22,186 text placements. The UI mirrors the 117-language reference count, but 117 verified translations still need to be added to `LANGUAGES` in `src/main.js` before claiming all 117 are present.