import { useState } from 'react';
import Button from './Button';
import './ArtistCard.css';

/**
 * Tarjeta destacada de artista o colección musical con imagen y botón de exploración.
 */
function ArtistCard({ category, songCount, onExplore }) {
  const [imgSrc, setImgSrc] = useState(category.imageUrl);

  return (
    <article className="artist-card">
      <div className="artist-card__media">
        <img
          src={imgSrc}
          alt={`Portada de ${category.name}`}
          className="artist-card__img"
          onError={() => setImgSrc(category.fallbackImage)}
        />
        <span className="artist-card__count">{songCount} pistas</span>
      </div>

      <div className="artist-card__body">
        <span className="artist-card__eyebrow">{category.eyebrow}</span>
        <h3 className="artist-card__title">{category.name}</h3>
        <p className="artist-card__tagline">{category.tagline}</p>

        <div className="artist-card__tags">
          {category.highlights.slice(0, 3).map((tag) => (
            <span key={tag} className="artist-card__tag">
              {tag}
            </span>
          ))}
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={() => onExplore(category.id)}
          className="artist-card__cta"
        >
          Explorar {category.shortName}
        </Button>
      </div>
    </article>
  );
}

export default ArtistCard;
