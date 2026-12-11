import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MUSIC_CATEGORIES } from '../data/categories';
import { parseMediaSource } from '../utils/media';
import SectionHeader from '../components/common/SectionHeader';
import Button from '../components/common/Button';
import SongCard from '../components/music/SongCard';
import './AddSongPage.css';

const INITIAL_FORM = {
  title: '',
  artist: '',
  album: '',
  category: 'neoclasica',
  genre: 'Piano · Relajante',
  duration: '',
  coverUrl: '',
  mediaUrl: '',
};

const GENRE_SUGGESTIONS = {
  neoclasica: 'Piano · Relajante',
  fonseca: 'Tropipop · Colombia',
  camilo: 'Pop Latino · Acústico',
  'tommy-torres': 'Pop Latino · Balada',
  morat: 'Pop Folk · Español',
};

const DURATION_REGEX = /^\d{1,2}:[0-5]\d$/;

function validateForm(values, existingSongs = []) {
  const errors = {};

  if (!values.title.trim()) {
    errors.title = 'El título de la canción es obligatorio.';
  } else if (values.title.trim().length < 2) {
    errors.title = 'El título debe tener al menos 2 caracteres.';
  }

  if (!values.artist.trim()) {
    errors.artist = 'El nombre del artista o compositor es obligatorio.';
  }

  if (values.title.trim() && values.artist.trim()) {
    const normalizedTitle = values.title.trim().toLowerCase();
    const normalizedArtist = values.artist.trim().toLowerCase();
    const isDuplicate = existingSongs.some(
      (song) =>
        song.title.trim().toLowerCase() === normalizedTitle &&
        song.artist.trim().toLowerCase() === normalizedArtist
    );
    if (isDuplicate) {
      errors.title = 'Esta canción ya existe en la biblioteca para ese artista.';
    }
  }

  if (!values.album.trim()) {
    errors.album = 'El nombre del álbum o colección es obligatorio.';
  }

  if (!values.genre.trim()) {
    errors.genre = 'Indica un subgénero o etiqueta (ej. Piano, Tropipop, Pop).';
  }

  if (!values.duration.trim()) {
    errors.duration = 'La duración es obligatoria (formato mm:ss).';
  } else if (!DURATION_REGEX.test(values.duration.trim())) {
    errors.duration = 'Usa el formato mm:ss (ejemplo: 3:45).';
  }

  if (values.coverUrl.trim() && !/^https?:\/\/.+/i.test(values.coverUrl.trim())) {
    errors.coverUrl = 'Si agregas una portada externa, debe comenzar con http:// o https://.';
  }

  if (values.mediaUrl.trim()) {
    const parsed = parseMediaSource(values.mediaUrl);
    if (parsed.playbackType === 'invalid') {
      errors.mediaUrl = parsed.error;
    }
  }

  return errors;
}

/**
 * Formulario controlado y validado para registrar nuevas canciones en la biblioteca.
 */
function AddSongPage({ onAddSong, existingSongs = [] }) {
  const [formValues, setFormValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [successSong, setSuccessSong] = useState(null);

  // Actualiza sugerencia de subgénero si el usuario cambia la categoría antes de editar género
  useEffect(() => {
    setFormValues((prev) => {
      const isDefaultSuggestion = Object.values(GENRE_SUGGESTIONS).includes(prev.genre);
      if (!prev.genre || isDefaultSuggestion) {
        return { ...prev, genre: GENRE_SUGGESTIONS[prev.category] || '' };
      }
      return prev;
    });
  }, [formValues.category]);

  function handleChange(event) {
    const { name, value } = event.target;
    const nextValues = { ...formValues, [name]: value };
    setFormValues(nextValues);

    if (touched[name]) {
      setErrors(validateForm(nextValues, existingSongs));
    }

    if (successSong) {
      setSuccessSong(null);
    }
  }

  function handleBlur(event) {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validateForm(formValues, existingSongs));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const allTouched = Object.keys(INITIAL_FORM).reduce(
      (acc, key) => ({ ...acc, [key]: true }),
      {}
    );
    setTouched(allTouched);

    const validationErrors = validateForm(formValues, existingSongs);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const media = parseMediaSource(formValues.mediaUrl);
    const newSong = {
      id: `custom-${Date.now()}`,
      title: formValues.title.trim(),
      artist: formValues.artist.trim(),
      album: formValues.album.trim(),
      category: formValues.category,
      genre: formValues.genre.trim(),
      tags: formValues.genre
        .split('·')
        .map((t) => t.trim())
        .filter(Boolean),
      duration: formValues.duration.trim(),
      coverUrl: formValues.coverUrl.trim() || '/covers/default-cover.svg',
      playbackType: media.playbackType,
      embeddable: media.embeddable,
      audioUrl: media.audioUrl,
      embedUrl: media.embedUrl,
      sourceUrl: media.sourceUrl,
      licenseNote:
        media.playbackType === 'unlinked'
          ? 'Pega un enlace oficial de Spotify o YouTube para reproducir esta pista'
          : media.playbackType === 'audio'
            ? 'Audio público agregado por el usuario'
            : 'Reproductor oficial embebido',
      isCustom: true,
    };

    onAddSong(newSong);
    setSuccessSong(newSong);
    setFormValues(INITIAL_FORM);
    setTouched({});
    setErrors({});
  }

  const parsedPreviewMedia = parseMediaSource(formValues.mediaUrl);
  const previewSong = {
    id: 'preview',
    title: formValues.title.trim() || 'Título de tu canción',
    artist: formValues.artist.trim() || 'Artista o compositor',
    album: formValues.album.trim() || 'Álbum o colección',
    category: formValues.category,
    genre: formValues.genre.trim() || 'Género musical',
    duration: formValues.duration.trim() || '3:30',
    coverUrl: formValues.coverUrl.trim() || '/covers/default-cover.svg',
    playbackType:
      parsedPreviewMedia.playbackType === 'invalid' ? 'unlinked' : parsedPreviewMedia.playbackType,
    licenseNote:
      parsedPreviewMedia.playbackType === 'unlinked' ||
      parsedPreviewMedia.playbackType === 'invalid'
        ? 'Sin enlace oficial asignado todavía'
        : 'Fuente válida lista para reproducir',
  };

  return (
    <section className="add-song-page">
      <SectionHeader
        eyebrow="Nuevo Registro"
        title="Agregar canciones"
        subtitle="Añade nuevas pistas a Neoclásica Instrumental, Fonseca o Camilo con validación de campos y enlace oficial opcional."
      />

      {successSong && (
        <div className="add-song-success" role="status">
          <div>
            <strong>¡Canción agregada!</strong>{' '}
            <span>
              &ldquo;{successSong.title}&rdquo; de {successSong.artist} ya forma parte de tu
              biblioteca.
            </span>
          </div>
          <Link to={`/biblioteca?categoria=${successSong.category}`}>
            <Button variant="primary" size="sm">
              Ver en Biblioteca
            </Button>
          </Link>
        </div>
      )}

      <div className="add-song-layout">
        <form className="add-song-form" onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="title">Título de la canción *</label>
              <input
                id="title"
                name="title"
                type="text"
                value={formValues.title}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Ej. River Flows in You"
                className={errors.title ? 'input-error' : ''}
              />
              {errors.title && <span className="field-error">{errors.title}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="artist">Artista / Compositor *</label>
              <input
                id="artist"
                name="artist"
                type="text"
                value={formValues.artist}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Ej. Yiruma, Fonseca o Camilo"
                className={errors.artist ? 'input-error' : ''}
              />
              {errors.artist && <span className="field-error">{errors.artist}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="album">Álbum o colección *</label>
              <input
                id="album"
                name="album"
                type="text"
                value={formValues.album}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Ej. First Love"
                className={errors.album ? 'input-error' : ''}
              />
              {errors.album && <span className="field-error">{errors.album}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="category">Categoría musical *</label>
              <select
                id="category"
                name="category"
                value={formValues.category}
                onChange={handleChange}
                onBlur={handleBlur}
              >
                {MUSIC_CATEGORIES.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="genre">Subgénero o etiqueta *</label>
              <input
                id="genre"
                name="genre"
                type="text"
                value={formValues.genre}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Ej. Piano · Estudiar"
                className={errors.genre ? 'input-error' : ''}
              />
              {errors.genre && <span className="field-error">{errors.genre}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="duration">Duración (mm:ss) *</label>
              <input
                id="duration"
                name="duration"
                type="text"
                value={formValues.duration}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Ej. 3:45"
                className={errors.duration ? 'input-error' : ''}
              />
              {errors.duration && <span className="field-error">{errors.duration}</span>}
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="coverUrl">URL de portada (opcional)</label>
            <input
              id="coverUrl"
              name="coverUrl"
              type="url"
              value={formValues.coverUrl}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="https://... (si lo dejas vacío se asigna una portada de Kodigo Music)"
              className={errors.coverUrl ? 'input-error' : ''}
            />
            {errors.coverUrl && <span className="field-error">{errors.coverUrl}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="mediaUrl">
              Enlace oficial de Spotify, YouTube o audio público (opcional)
            </label>
            <input
              id="mediaUrl"
              name="mediaUrl"
              type="url"
              value={formValues.mediaUrl}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="https://open.spotify.com/track/... o https://youtu.be/..."
              className={errors.mediaUrl ? 'input-error' : ''}
            />
            <span className="field-hint">
              Si aún no tienes un enlace oficial, déjalo vacío; la tarjeta quedará lista para
              vincularlo después sin simular audio.
            </span>
            {errors.mediaUrl && <span className="field-error">{errors.mediaUrl}</span>}
          </div>

          <div className="add-song-form__actions">
            <Button type="submit" variant="primary">
              Guardar en Biblioteca
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setFormValues(INITIAL_FORM);
                setErrors({});
                setTouched({});
              }}
            >
              Limpiar formulario
            </Button>
          </div>
        </form>

        <aside className="add-song-preview">
          <p className="add-song-preview__label">Vista previa en vivo</p>
          <SongCard song={previewSong} />
        </aside>
      </div>
    </section>
  );
}

export default AddSongPage;
