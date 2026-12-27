# QBI! Music Studio

The site at https://studio.qbirecords.com. Every push to `main` builds it and publishes it to GitHub Pages.

- Texts, packages, team and FAQ: `src/data/music-studio.ts`
- Page sections: `src/components/music-studio/`
- Colours and type: `src/index.css`
- Images and beat samples: `public/media/`
- Privacy and Legal pages (`/privacy/`, `/legal/`): `src/pages/Privacy.tsx`, `src/pages/Legal.tsx`
- Google Ads tag: `index.html`; conversion sent after each saved inquiry: `src/lib/google-ads.ts`

The inquiry form saves to the backend of the QBI! Records project in Lovable (`studio-inquiry` function), so that project has to stay online.
The main site, qbirecords.com, is not in this repository.

Run it locally with `npm install` and `npm run dev`.
