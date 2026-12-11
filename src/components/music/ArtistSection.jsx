import { useState } from 'react';
import SongCard from './SongCard';
import Button from '../common/Button';
import './ArtistSection.css';

/**
 * Bloque temático reutilizable para Neoclásica Instrumental, Fonseca o Camilo.
 * Incluye biografía, portada grande, reproductor oficial embebido (si aplica) y lista de canciones.
 */
function ArtistSection({
  category,
  songs,
  currentSongId,
  isPlaying,
  onPlaySong,
  onUpdateSongLink,
  onPlayArtistEmbed,
}) {
  const [imgSrc, setImgSrc] = useState(category.imageUrl);
  const [showEmbed, setShowEmbed] = useState(false);

  return (
    <section id={category.id} className="artist-section">
      <div className="artist-section__banner">
        <div className="artist-section__portrait-wrap">
          <img
            src={imgSrc}
            alt={category.name}
            className="artist-section__portrait"
            onError={() => setImgSrc(category.fallbackImage)}
          />
        </div>

        <div className="artist-section__info">
          <span className="artist-section__eyebrow">{category.eyebrow}</span>
          <h3 className="artist-section__title">{category.name}</h3>
          <p className="artist-section__bio">{category.bio}</p>

          <div className="artist-section__tags">
            {category.highlights.map((item) => (
              <span key={item} className="artist-section__tag">
                {item}
              </span>
            ))}
          </div>

          {category.officialEmbedUrl && (
            <div className="artist-section__official-actions">
              <Button
                variant="primary"
                size="sm"
                onClick={() => setShowEmbed((prev) => !prev)}
              >
                {showEmbed ? 'Ocultar reproductor Spotify' : `Escuchar a ${category.shortName} en Spotify`}
              </Button>
              {onPlayArtistEmbed && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => onPlayArtistEmbed(category)}
                >
                  Cargar en barra inferior
                </Button>
              )}
              {category.officialProfileUrl && (
                <a
                  href={category.officialProfileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="artist-section__ext-link"
                >
                  Abrir perfil oficial ↗
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      {showEmbed && category.officialEmbedUrl && (
        <div className="artist-section__embed-box">
          <iframe
            title={`Reproductor oficial de Spotify - ${category.name}`}
            src={category.officialEmbedUrl}
            width="100%"
            height="152"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        </div>
      )}

      <div className="artist-section__grid">
        {songs.map((song) => (
          <SongCard
            key={song.id}
            song={song}
            isCurrent={currentSongId === song.id}
            isPlaying={isPlaying}
            onPlay={onPlaySong}
            onUpdateLink={onUpdateSongLink}
          />
        ))}
      </div>
    </section>
  );
}

export default ArtistSection;
