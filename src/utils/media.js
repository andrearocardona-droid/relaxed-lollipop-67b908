/**
 * Utilidades para analizar enlaces oficiales (Spotify / YouTube) y audio público real.
 */

/**
 * Convierte una URL ingresada por el usuario o del catálogo en una fuente reproducible autorizada.
 */
export function parseMediaSource(rawUrl = '') {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { playbackType: 'unlinked', embedUrl: '', audioUrl: '', sourceUrl: '', embeddable: false };
  }

  const spotifyMatch = trimmed.match(SPOTIFY_REGEX);
  if (spotifyMatch) {
    const [, kind, id] = spotifyMatch;
    return {
      playbackType: 'spotify',
      embedUrl: `https://open.spotify.com/embed/${kind.toLowerCase()}/${id}?utm_source=generator&theme=0`,
      audioUrl: '',
      sourceUrl: trimmed,
      embeddable: true,
    };
  }

  const ytMatch =
    trimmed.match(YOUTUBE_WATCH_REGEX) ||
    trimmed.match(YOUTUBE_SHORT_REGEX) ||
    trimmed.match(YOUTUBE_EMBED_REGEX);
  if (ytMatch) {
    const [, videoId] = ytMatch;
    return {
      playbackType: 'youtube',
      embedUrl: `https://www.youtube.com/embed/${videoId}?rel=0`,
      audioUrl: '',
      sourceUrl: `https://www.youtube.com/watch?v=${videoId}`,
      embeddable: true,
    };
  }

  if (DIRECT_AUDIO_REGEX.test(trimmed)) {
    return {
      playbackType: 'audio',
      embedUrl: '',
      audioUrl: trimmed,
      sourceUrl: trimmed,
      embeddable: true,
    };
  }

  return {
    playbackType: 'invalid',
    embedUrl: '',
    audioUrl: '',
    sourceUrl: trimmed,
    embeddable: false,
    error:
      'Usa un enlace oficial de Spotify (open.spotify.com), YouTube (youtube.com / youtu.be) o audio público (.mp3, .ogg, .wav).',
  };
}

/**
 * Formatea segundos reales de reproducción en mm:ss.
 */
export function formatSeconds(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}