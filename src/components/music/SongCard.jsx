import { useState } from 'react';
import { parseMediaSource } from '../../utils/media';
import Button from '../common/Button';
import './SongCard.css';

const PLAYBACK_LABELS = {
  audio: 'Audio público',
  spotify: 'Spotify oficial',
  youtube: 'YouTube oficial',
  unlinked: 'Enlace pendiente',
};

/**
 * Tarjeta reutilizable de canción con portada grande, reproducción real,
 * enlace directo alternativo a YouTube/Spotify y editor para enlaces pendientes.
 */
function SongCard({ song, isCurrent, isPlaying, onPlay, onUpdateLink, onDelete }) {
  const [coverSrc, setCoverSrc] = useState(song.coverUrl || '/covers/default-cover.svg');
  const [showLinkEditor, setShowLinkEditor] = useState(false);
  const [linkInput, setLinkInput] = useState('');
  const [linkError, setLinkError] = useState('');

  const isUnlinked = song.playbackType === 'unlinked';
  const isBlockedYoutube = song.playbackType === 'youtube' && song.embeddable === false;
  const canEmbedPlay = !isUnlinked && !isBlockedYoutube;

  function handleSaveLink(event) {
    event.preventDefault();
    const parsed = parseMediaSource(linkInput);

    if (parsed.playbackType === 'unlinked') {
      setLinkError('Ingresa un enlace oficial antes de guardar.');
      return;
    }

    if (parsed.playbackType === 'invalid') {
      setLinkError(parsed.error);
      return;
    }

    onUpdateLink?.(song.id, parsed);
    setLinkInput('');
    setLinkError('');
    setShowLinkEditor(false);
  }

  return (
    <article className={`song-card ${isCurrent ? 'song-card--active' : ''}`.trim()}>
      <div className="song-card__artwork">
        <img
          src={coverSrc}
          alt={`Portada de ${song.title}`}
          className="song-card__img"
          onError={() => setCoverSrc('/covers/default-cover.svg')}
        />

        <span className={`song-card__source-pill song-card__source-pill--${song.playbackType}`}>
          {PLAYBACK_LABELS[song.playbackType] ?? 'Pista'}
        </span>

        {canEmbedPlay && (
          <button
            type="button"
            className="song-card__play-fab"
            onClick={() => onPlay?.(song)}
            aria-label={
              isCurrent && isPlaying ? `Pausar ${song.title}` : `Reproducir ${song.title}`
            }
          >
            {isCurrent && isPlaying ? '❚❚' : '▶'}
          </button>
        )}
      </div>

      <div className="song-card__body">
        <h3 className="song-card__title" title={song.title}>
          {song.title}
        </h3>
        <p className="song-card__artist">{song.artist}</p>
        <p className="song-card__album">{song.album}</p>

        <div className="song-card__meta">
          <span>{song.genre}</span>
          <span>{song.duration}</span>
        </div>

        <div className="song-card__actions">
          {canEmbedPlay && (
            <Button
              variant={isCurrent ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => onPlay?.(song)}
            >
              {isCurrent && isPlaying
                ? 'Reproduciendo'
                : isCurrent
                  ? 'En reproductor'
                  : 'Reproducir'}
            </Button>
          )}

          {isBlockedYoutube && song.sourceUrl && (
            <a
              href={song.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="km-btn km-btn--primary km-btn--sm"
            >
              Abrir en YouTube ↗
            </a>
          )}

          {isUnlinked && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setShowLinkEditor((prev) => !prev);
                setLinkError('');
              }}
            >
              {showLinkEditor ? 'Cancelar' : '+ Vincular enlace'}
            </Button>
          )}

          {canEmbedPlay && song.playbackType === 'youtube' && song.sourceUrl && (
            <a
              href={song.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="song-card__ext-link"
              title="Abrir video directamente en YouTube"
            >
              YouTube ↗
            </a>
          )}

          {canEmbedPlay && song.playbackType === 'spotify' && song.sourceUrl && (
            <a
              href={song.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="song-card__ext-link"
              title="Abrir canción directamente en Spotify"
            >
              Spotify ↗
            </a>
          )}

          {onDelete && song.isCustom && (
            <button
              type="button"
              className="song-card__delete"
              onClick={() => onDelete(song.id)}
              title="Eliminar canción agregada"
            >
              Eliminar
            </button>
          )}
        </div>

        {(isUnlinked || isBlockedYoutube) && !showLinkEditor && (
          <p className="song-card__notice">{song.licenseNote}</p>
        )}

        {showLinkEditor && (
          <form className="song-card__link-form" onSubmit={handleSaveLink}>
            <input
              type="url"
              value={linkInput}
              onChange={(e) => {
                setLinkInput(e.target.value);
                if (linkError) setLinkError('');
              }}
              placeholder="https://open.spotify.com/track/... o youtube.com/watch?v=..."
              className="song-card__link-input"
              aria-label="Enlace oficial de Spotify o YouTube"
            />
            {linkError && <p className="song-card__link-error">{linkError}</p>}
            <Button type="submit" variant="primary" size="sm">
              Guardar enlace
            </Button>
          </form>
        )}
      </div>
    </article>
  );
}

export default SongCard;
