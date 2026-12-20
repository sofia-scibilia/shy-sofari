# Shy Sofari

An offline-ready classroom ambient-noise monitor and wildlife sanctuary game. Quiet classrooms encourage shy creatures, performers, athletes, and cosmic phenomena to emerge across illustrated and photographic habitats; loud noise startles them away until the room settles again.

**Live site:** https://sofia-scibilia.github.io/shy-sofari/

## Features

- Live microphone volume monitoring with adjustable threshold and quietness progress
- Multiple classroom rosters, species collections, field guides, rarities, and leaderboard
- On-screen session timers and notes
- Offline PWA caching and base-relative asset loading for GitHub Pages

## Worlds (17)

- **Golden Savanna** — Sun-warmed acacia plains & tranquil watering hole
- **Coral Reef Sanctuary** — Sunlit turquoise lagoon & swaying kelp gardens
- **Woodland Clearing** — Mossy oak glade & fern-lined morning meadow
- **Deep Space Nebula** — Carina Nebula "Cosmic Cliffs" (JWST) · Real NASA astrophotography
- **Arctic Sea Ice** — Emerald aurora borealis & tranquil glacial lagoon
- **Christmas Village** — Twinkling snowy pines, cozy cabin lanterns & winter magic
- **Tour de France 2027** — Grand Départ UK (Edinburgh, Keswick, Cardiff) to Alps & Champs-Élysées
- **Wimbledon Championships** — Emerald Centre Court lawns, chalk lines & summer tournament wildlife
- **Sunnybrook Riding Stable** — Lush green paddocks, timber stables & friendly equestrian companions
- **Grand Prix Speedway** — Sunlit championship circuit, pit-lane garages & iconic sports & race cars
- **Mount Olympus** — Sunlit marble temples, olive groves & storybook Greek gods and creatures
- **Ballet & Dance Academy** — Sunlit hardwood studio, grand mirrors & storybook dancers on the move
- **Fortnite Victory Island** — Sunlit loot hills, floating battle bus & friendly island legends on the move
- **Starlight Big Top Circus** — Festive striped big-top tent, acrobats, circus animals & brass fanfare on the move
- **Prehistoric Dino Valley** — Sunlit fern canyons, crystal lagoon & roaming dinosaurs from the age of giants
- **Sunny Beach Volleyball Open** — Golden beach court, striped net, soaring spikes & friendly seaside teammates
- **Kanto Wildwood Meadow** — Sunlit tall grass, crystal lily pond & 30 classic storybook Pokémon

## Run & Build

```bash
# Install dependencies
npm install --legacy-peer-deps

# Start development server
npm run dev

# Build for production
npm run build

# Build for GitHub Pages
npm run build -- --base=/shy-sofari/

# Type-check
npm run lint
```

Pushes to `main` automatically build and deploy `dist/` to GitHub Pages via `.github/workflows/pages.yml`.

## Photography Credit

- **Deep Space Nebula backdrop:** *"Cosmic Cliffs" in the Carina Nebula (NGC 3324, NIRCam)* — James Webb Space Telescope (JWST)
- **Credit:** NASA, ESA, CSA, and STScI (public domain)
- **Source:** https://science.nasa.gov/mission/webb/cosmic-cliffs-in-the-carina-nebula-nircam-image/
- **Archive:** https://webbtelescope.org/contents/media/images/2022/031/01G8GX1KMWX2XA4PK2EWM7KE3R
- **Deep Space Nebula items (32 photos):** Bundled locally in `src/assets/images/deep-space-photos/` from official NASA, ESA, CSA, STScI, Chandra, EHT, and ISS observations (see `src/data/deepSpacePhotos.ts` for each photo's exact title, subject, credit, and official source URL).

## About this repo

The app was generated in [Google AI Studio](https://aistudio.google.com) (Build mode) and then reviewed, tested and fixed before publishing. It is published here as a working example of vibe-coding a classroom tool — see also the companion write-up in the [digital-education-resources](https://github.com/sofia-scibilia/digital-education-resources) repo.

## Privacy

The microphone is used only to measure the sound level in the browser. Audio is not recorded, stored or sent anywhere.

## Acknowledgements

Inspired by [Shy Safari](https://shy-safari.teacher.dev) by teacher.dev — thank you for the original idea. This version adds multiple worlds, rarity tiers, a leaderboard and a collection view, and renames the game **Shy Sofari** (a play on *Sofia*).
