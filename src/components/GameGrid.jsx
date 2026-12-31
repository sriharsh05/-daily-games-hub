import GameCard from './GameCard.jsx';

function CardList({ games, categories, playedIds, onPlay }) {
  return (
    <ul className="grid">
      {games.map((game) => (
        <li key={game.id}>
          <GameCard
            game={game}
            category={categories[game.category]}
            played={playedIds.includes(game.id)}
            onPlay={onPlay}
          />
        </li>
      ))}
    </ul>
  );
}

/**
 * Shows the games as a grid. When `grouped` is true (the "All" view), games are
 * split into one section per category, in the order categories are declared.
 */
export default function GameGrid({ games, categories, grouped, playedIds, onPlay, onClearFilters }) {
  if (games.length === 0) {
    return (
      <div className="empty">
        <p className="empty__emoji" aria-hidden="true">🤔</p>
        <p>No games match your search.</p>
        <button type="button" className="button" onClick={onClearFilters}>
          Clear filters
        </button>
      </div>
    );
  }

  const listProps = { categories, playedIds, onPlay };

  if (!grouped) return <CardList games={games} {...listProps} />;

  const sections = Object.entries(categories)
    .map(([key, cat]) => ({ key, cat, items: games.filter((g) => g.category === key) }))
    .filter((s) => s.items.length > 0);

  // Games with a category key that isn't declared still get shown.
  const uncategorized = games.filter((g) => !categories[g.category]);
  if (uncategorized.length) {
    sections.push({ key: 'other', cat: { label: 'More games', emoji: '🎲' }, items: uncategorized });
  }

  return sections.map(({ key, cat, items }) => (
    <section key={key} className="section" aria-labelledby={`section-${key}`}>
      <h2 id={`section-${key}`} className="section__title" style={cat.color ? { '--accent': cat.color } : undefined}>
        <span aria-hidden="true">{cat.emoji}</span> {cat.label}
        <span className="section__count">{items.length}</span>
      </h2>
      <CardList games={items} {...listProps} />
    </section>
  ));
}
