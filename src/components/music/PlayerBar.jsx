import { useEffect, useRef, useState } from 'react';
import { formatSeconds } from '../../utils/media';
import './PlayerBar.css';

/**
 * Reproductor fijo en la parte inferior de la SPA.
 * - Audio de dominio público: HTML5 <audio> real.
 * - Spotify o YouTube: iframe oficial autorizado + enlace alternativo directo.
 * - Si un video no permite inserción, muestra botón para abrirlo en YouTube sin simular reproducción.
 */
function PlayerBar({
  currentItem,
  isPlaying,
  onTogglePlay,
  onNext,
  onPrev,
  onPlaybackChange,
  onClose,
}) {
  const audioRef = useRef(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.85);
  const [audioError, setAudioError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [expandedVideo, setExpandedVideo] = useState(false);

  const isAudioTrack = currentItem?.playbackType === 'audio';
  const isSpotify = currentItem?.playbackType === 'spotify';
  const isYoutube = currentItem?.playbackType === 'youtube';
  const isYoutubeBlocked = isYoutube && currentItem?.embeddable === false;
  const isEmbedTrack = isSpotify || (isYoutube && !isYoutubeBlocked);

  // Reinicia estado y carga fuente al cambiar de pista
  useEffect(() => {
    const audio = audioRef.current;
    setCurrentTime(0);
    setDuration(0);
    setAudioError('');
    setExpandedVideo(false);

    if (!audio || !isAudioTrack || !currentItem?.audioUrl) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    audio.load();
  }, [currentItem?.id, currentItem?.audioUrl, isAudioTrack]);

  // Sincroniza play / pause real
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !isAudioTrack || !currentItem?.audioUrl) return;

    if (isPlaying) {
      audio.play().catch(() => {
        onPlaybackChange(false);
        setIsLoading(false);
      });
    } else {
      audio.pause();
    }
  }, [isPlaying, isAudioTrack, currentItem?.id, currentItem?.audioUrl, onPlaybackChange]);

  // Sincroniza volumen
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  function handleSeek(event) {
    const nextTime = Number(event.target.value);
    if (audioRef.current && Number.isFinite(nextTime)) {
      audioRef.current.currentTime = nextTime;
      setCurrentTime(nextTime);
    }
  }

  return (
    <aside className="player-bar" aria-label="Reproductor musical">
      {isAudioTrack && (
        <audio
          ref={audioRef}
          src={currentItem.audioUrl}
          preload="metadata"
          onLoadedMetadata={(e) => {
            setDuration(e.currentTarget.duration || 0);
            setIsLoading(false);
          }}
          onCanPlay={() => setIsLoading(false)}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onEnded={() => onNext?.()}
          onError={() => {
            setIsLoading(false);
            onPlaybackChange(false);
            setAudioError('No se pudo cargar el archivo de audio remoto.');
          }}
        />
      )}

      {!currentItem ? (
        <div className="player-bar__idle">
          <div className="player-bar__idle-dot" aria-hidden="true" />
          <p className="player-bar__idle-text">
            Elige una pista de <strong>Neoclásica</strong> o un reproductor oficial de{' '}
            <strong>Fonseca, Camilo, Tommy Torres o Morat</strong>.
          </p>
        </div>
      ) : (
        <div className="player-bar__content">
          <div className="player-bar__track">
            <img
              src={currentItem.coverUrl || '/covers/default-cover.svg'}
              alt={currentItem.title}
              className="player-bar__cover"
              onError={(e) => {
                e.currentTarget.src = '/covers/default-cover.svg';
              }}
            />
            <div className="player-bar__meta">
              <strong className="player-bar__title">{currentItem.title}</strong>
              <span className="player-bar__artist">{currentItem.artist}</span>
            </div>
          </div>

          {isAudioTrack && (
            <div className="player-bar__center">
              <div className="player-bar__controls">
                <button
                  type="button"
                  className="player-bar__btn"
                  onClick={onPrev}
                  aria-label="Canción anterior"
                >
                  ⏮
                </button>
                <button
                  type="button"
                  className="player-bar__play-btn"
                  onClick={onTogglePlay}
                  aria-label={isPlaying ? 'Pausar' : 'Reproducir'}
                >
                  {isPlaying ? '❚❚' : '▶'}
                </button>
                <button
                  type="button"
                  className="player-bar__btn"
                  onClick={onNext}
                  aria-label="Siguiente canción"
                >
                  ⏭
                </button>
              </div>

              {audioError ? (
                <p className="player-bar__error">{audioError}</p>
              ) : (
                <div className="player-bar__progress">
                  <span>{formatSeconds(currentTime)}</span>
                  <input
                    type="range"
                    min="0"
                    max={duration || 0}
                    step="0.5"
                    value={Math.min(currentTime, duration || 0)}
                    onChange={handleSeek}
                    disabled={!duration}
                    aria-label="Progreso de reproducción"
                    className="player-bar__range"
                  />
                  <span>{isLoading ? '...' : formatSeconds(duration)}</span>
                </div>
              )}
            </div>
          )}

          {isYoutubeBlocked && (
            <div className="player-bar__fallback">
              <span className="player-bar__fallback-text">
                Este video no permite inserción externa.
              </span>
              {currentItem.sourceUrl && (
                <a
                  href={currentItem.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="km-btn km-btn--primary km-btn--sm"
                >
                  Abrir en YouTube ↗
                </a>
              )}
            </div>
          )}

          {isEmbedTrack && (
            <div className="player-bar__embed">
              {isSpotify ? (
                <iframe
                  title={`Reproductor oficial de Spotify - ${currentItem.title}`}
                  src={currentItem.embedUrl}
                  width="100%"
                  height="80"
                  frameBorder="0"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                />
              ) : (
                <iframe
                  title={`Reproductor oficial de YouTube - ${currentItem.title}`}
                  src={currentItem.embedUrl}
                  width="100%"
                  height={expandedVideo ? '200' : '90'}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  loading="lazy"
                />
              )}
            </div>
          )}

          <div className="player-bar__right">
            {isAudioTrack && (
              <label className="player-bar__volume">
                <span aria-hidden="true">🔊</span>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  aria-label="Volumen"
                  className="player-bar__volume-range"
                />
              </label>
            )}

            {isYoutube && !isYoutubeBlocked && (
              <button
                type="button"
                className="player-bar__size-btn"
                onClick={() => setExpandedVideo((prev) => !prev)}
                title={expandedVideo ? 'Compactar reproductor' : 'Ampliar video'}
              >
                {expandedVideo ? 'Compactar' : 'Ampliar'}
              </button>
            )}

            {(isYoutube || isSpotify) && currentItem.sourceUrl && (
              <a
                href={currentItem.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="player-bar__ext-link"
                title={`Abrir en ${isYoutube ? 'YouTube' : 'Spotify'}`}
              >
                {isYoutube ? 'YouTube ↗' : 'Spotify ↗'}
              </a>
            )}

            <button
              type="button"
              className="player-bar__close"
              onClick={onClose}
              aria-label="Cerrar reproductor"
              title="Cerrar reproductor"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}

export default PlayerBar;
