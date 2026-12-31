# 🧩 Daily Games Hub

A clean, responsive React app that collects your favorite daily puzzle games (44 games including Wordle, Connections, Globle, Bandle, Murdle, Pips and more) in one place. Click a card and the game opens in a new tab.

**Features**

- Game cards showing the name, a short description, the category and badges
- Instant search and category filter chips
- "Played today" tracking, saved in your browser and reset automatically at midnight
- Responsive layout from phones to wide desktops, with automatic light and dark mode
- Games and categories live in one data file, so adding a game means adding one object

Built with [React](https://react.dev) and [Vite](https://vite.dev). Ready to deploy on [Vercel](https://vercel.com).

---

## Project structure

```
daily-games-hub/
├── index.html               # HTML entry point
├── public/
│   └── favicon.svg
├── src/
│   ├── main.jsx             # React bootstrap
│   ├── App.jsx              # Page layout, search and filter state
│   ├── data/
│   │   └── games.js         # ⭐ Game and category registry. Edit this to add games
│   ├── components/
│   │   ├── Header.jsx       # Title, date, "played today" progress
│   │   ├── Toolbar.jsx      # Search box and category chips
│   │   ├── GameGrid.jsx     # Responsive grid and empty state
│   │   ├── GameCard.jsx     # A single game card (opens in a new tab)
│   │   └── Footer.jsx
│   ├── hooks/
│   │   └── usePlayedToday.js  # localStorage-backed daily progress
│   └── styles/
│       └── global.css       # Design tokens and all styles
├── vercel.json              # Vercel build config
└── package.json
```

---

## Running locally

**Prerequisites:** [Node.js](https://nodejs.org) 20.19 or newer (`node -v` to check).

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (hot reload)
npm run dev
```

Open the URL it prints (usually http://localhost:5173).

Other scripts:

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm run build`   | Creates an optimized production build in `dist/` |
| `npm run preview` | Serves the production build locally to test it |

---

## Adding a new game

Open `src/data/games.js` and add an object to the `games` array:

```js
{
  id: 'waffle',                         // unique, lowercase, no spaces
  name: 'Waffle',
  description: 'Swap letters to fix six words in a waffle-shaped grid.',
  url: 'https://wafflegame.net/',
  category: 'words',                    // a key from `categories`
  emoji: '🧇',                          // optional
  isNew: true,                          // optional "New" badge
},
```

Save the file and the card, search results and category counts all update automatically.

### Adding a new category

Add an entry to `categories` in the same file:

```js
music: { label: 'Music', emoji: '🎵', color: '#14b8a6' },
```

Then set `category: 'music'` on any game. The filter chip appears once at least one game uses that category.

---

## Putting it on GitHub

```bash
cd daily-games-hub
git init            # skip if already a repo
git add .
git commit -m "Initial commit: Daily Games Hub"

# Create an empty repo on github.com (no README), then:
git remote add origin https://github.com/<your-username>/daily-games-hub.git
git branch -M main
git push -u origin main
```

Or, with the [GitHub CLI](https://cli.github.com): `gh repo create daily-games-hub --public --source=. --push`

---

## Deploying to GitHub Pages (free, no extra account)

The repo includes `.github/workflows/deploy-pages.yml`, which builds and publishes the site on every push to `main`.

**One-time setup**

1. On GitHub, open the repo, then go to **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main`, or open the **Actions** tab and run **Deploy to GitHub Pages** manually.

The site goes live at `https://<your-username>.github.io/<repo-name>/`. The workflow sets the right base path from the repo name automatically.

### Other free hosts

The site is a static build (`npm run build` creates `dist/`), so it also runs on:

- **Netlify:** import the GitHub repo at app.netlify.com. Build command `npm run build`, publish directory `dist`.
- **Cloudflare Pages:** import the repo at dash.cloudflare.com → Workers & Pages. Framework preset **Vite**, output `dist`.

These hosts serve from the domain root, so no `BASE_PATH` is needed.

---

## Deploying to Vercel

### Option A: Import from GitHub (recommended)

1. Push the project to GitHub (see above).
2. Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub.
3. Pick the `daily-games-hub` repository and click **Import**.
4. Vercel reads `vercel.json` and detects Vite. The defaults are already correct:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Output directory: `dist`
5. Click **Deploy**. You get a live URL in under a minute.

Every push to `main` redeploys automatically, and pull requests get preview URLs.

### Option B: Vercel CLI

```bash
npm i -g vercel
vercel          # first run links the project and creates a preview deploy
vercel --prod   # deploy to production
```

---

## Notes

- All games belong to their creators. This hub only links to them.
- "Played today" data is stored only in your browser's `localStorage`. Nothing is sent to a server.
