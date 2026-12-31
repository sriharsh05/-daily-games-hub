export default function GameCard({ game, category, played, onPlay }) {
  const { id, name, description, url, emoji, isNew } = game;

  return (
    <a
      className={`card ${played ? 'card--played' : ''}`}
      style={category?.color ? { '--accent': category.color } : undefined}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => onPlay(id)}
      onAuxClick={(e) => e.button === 1 && onPlay(id)}
      aria-label={`Play ${name} (opens in a new tab)${played ? ', played today' : ''}`}
    >
      <div className="card__top">
        <span className="card__icon" aria-hidden="true">{emoji || '🎮'}</span>
        <div className="card__badges">
          {isNew && <span className="badge badge--new">New</span>}
          {played && <span className="badge badge--played">✓ Played</span>}
        </div>
      </div>

      <h3 className="card__title">{name}</h3>
      <p className="card__description">{description}</p>

      <div className="card__footer">
        {category && <span className="card__category">{category.label}</span>}
        <span className="card__cta">
          Play <span aria-hidden="true">↗</span>
        </span>
      </div>
    </a>
  );
}
