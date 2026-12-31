import { useMemo, useState } from 'react';
import { ALL, games, categories } from './data/games.js';
import { usePlayedToday } from './hooks/usePlayedToday.js';
import Header from './components/Header.jsx';
import Toolbar from './components/Toolbar.jsx';
import GameGrid from './components/GameGrid.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(ALL);
  const { playedIds, markPlayed, resetPlayed } = usePlayedToday();

  const filteredGames = useMemo(() => {
    const q = query.trim().toLowerCase();
    return games.filter((game) => {
      const inCategory = category === ALL || game.category === category;
      const matches =
        !q ||
        game.name.toLowerCase().includes(q) ||
        game.description.toLowerCase().includes(q);
      return inCategory && matches;
    });
  }, [query, category]);

  return (
    <div className="app">
      <Header
        total={games.length}
        playedCount={playedIds.length}
        onReset={resetPlayed}
      />
      <main className="container">
        <Toolbar
          query={query}
          onQueryChange={setQuery}
          category={category}
          onCategoryChange={setCategory}
          categories={categories}
          games={games}
        />
        <GameGrid
          games={filteredGames}
          categories={categories}
          grouped={category === ALL}
          playedIds={playedIds}
          onPlay={markPlayed}
          onClearFilters={() => {
            setQuery('');
            setCategory(ALL);
          }}
        />
      </main>
      <Footer />
    </div>
  );
}
