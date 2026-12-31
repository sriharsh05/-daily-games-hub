import { ALL } from '../data/games.js';

export default function Toolbar({
  query,
  onQueryChange,
  category,
  onCategoryChange,
  categories,
  games,
}) {
  const counts = games.reduce((acc, g) => {
    acc[g.category] = (acc[g.category] || 0) + 1;
    return acc;
  }, {});

  const options = [
    { key: ALL, label: 'All', emoji: '✨', count: games.length },
    ...Object.entries(categories)
      .filter(([key]) => counts[key])
      .map(([key, c]) => ({ key, ...c, count: counts[key] })),
  ];

  return (
    <section className="toolbar" aria-label="Find a game">
      <label className="search">
        <span className="visually-hidden">Search games</span>
        <span className="search__icon" aria-hidden="true">🔍</span>
        <input
          type="search"
          className="search__input"
          placeholder="Search games…"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
        />
      </label>

      <div className="chips" role="group" aria-label="Filter by category">
        {options.map((opt) => (
          <button
            key={opt.key}
            type="button"
            className={`chip ${category === opt.key ? 'chip--active' : ''}`}
            aria-pressed={category === opt.key}
            onClick={() => onCategoryChange(opt.key)}
          >
            <span aria-hidden="true">{opt.emoji}</span> {opt.label}
            <span className="chip__count">{opt.count}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
