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

## Notes

- All games belong to their creators. This hub only links to them.
- "Played today" data is stored only in your browser's `localStorage`. Nothing is sent to a server.
