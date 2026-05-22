# AAC Communication Board

Simple Proloquo-style AAC web app for a learner. Tap a tile to hear the phrase spoken aloud.

## Tiles

**Core:** Yes, No, I like that, I don't like that, More please, I need a break, All done, Help please, I want, Please, Thank you, Bathroom please

**Favorites:** Cheez-Its, Mom, Cake, Ice cream

## Run locally

```bash
npm install
npm start
```

Open http://localhost:3000

## Deploy to Railway

1. Push this folder to a GitHub repo.
2. In Railway: **New Project → Deploy from GitHub repo** → pick the repo.
3. Railway auto-detects Node and runs `npm start`. No env vars needed.
4. Under **Settings → Networking**, click **Generate Domain** to get a public URL to share with the therapist.

## Notes for the therapist

- Use **Chrome or Safari** on a phone/tablet for best voice quality.
- The first tap on mobile may be silent — this primes the speech engine. Tap again.
- Pick a preferred voice from the dropdown at the top. Selection is saved per device.
- Adjust speech **Rate** with the slider.
- **Stop** button interrupts the current phrase.
