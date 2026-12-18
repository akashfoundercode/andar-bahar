# Andar Bahar 3D
React (Vite) + Tailwind + Framer Motion + CSS 3D transforms.

    npm install
    npm run dev

Open the printed URL (usually http://localhost:5173). Build for production: `npm run build`.
Notes: dealer/avatars are cropped from the reference image into `public/assets/`; all sounds are synthesized with the Web Audio API (mute in Settings).

## Where to start

- `src/main.jsx` starts React, then `src/App.jsx` loads the app routes.
- `src/routes/AppRoutes.jsx` selects the game page and wraps it in `src/layouts/GameLayout.jsx`.
- `src/pages/Game/GamePage.jsx` brings together the game screen, table, HUD, controls, and dialogs.
- `src/hooks/useGame.js` manages round state and betting rules; `src/hooks/useScale.js` fits the game canvas to the screen.
- `src/pages/Game/components/` contains the background, table, top HUD, and bottom controls.
- `src/components/` contains reusable cards, chips, and dialogs.
- `src/constants/` stores shared game values; `src/utils/` contains reusable game, currency, and sound helpers.
- `src/index.css` contains global styles. The root Vite, Tailwind, and PostCSS config files control development and CSS builds.

Source files include short comments describing their role and the main sections to help new contributors find where to make changes.
# andar-bahar
