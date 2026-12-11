import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { MUSIC_CATEGORIES, NEOCLASSICAL_SUBFILTERS } from '../data/categories';
import SectionHeader from '../components/common/SectionHeader';
import SearchBar from '../components/common/SearchBar';
import SongCard from '../components/music/SongCard';
import Button from '../components/common/Button';
import './LibraryPage.css';

/**
 * Vista de Biblioteca Musical con buscador en tiempo real y filtros por categoría.
 */
function LibraryPage({ songs, currentSongId, isPlaying, onPlaySong, onUpdateSongLink, onDeleteSong }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('categoria') || 'todas';

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [neoSubfilter, setNeoSubfilter] = useState('Todos');

  useEffect(() => {
    const paramCat = searchParams.get('categoria');
    if (paramCat && MUSIC_CATEGORIES.some((c) => c.id === paramCat)) {
      setSelectedCategory(paramCat);
    } else if (!paramCat) {
      setSelectedCategory('todas');
    }
  }, [searchParams]);

  function handleCategoryChange(categoryId) {
    setSelectedCategory(categoryId);
    setNeoSubfilter('Todos');
    if (categoryId === 'todas') {
      setSearchParams({});
    } else {
      setSearchParams({ categoria: categoryId });
    }
  }

  const normalizedQuery = query.trim().toLowerCase();

  const filteredSongs = songs.filter((song) => {
    const matchesCategory = selectedCategory === 'todas' || song.category === selectedCategory;
    if (!matchesCategory) return false;

    if (selectedCategory === 'neoclasica' && neoSubfilter !== 'Todos') {
      const hasTag = song.tags?.some((tag) => tag.toLowerCase() === neoSubfilter.toLowerCase());
      if (!hasTag) return false;
    }

    if (!normalizedQuery) return true;

    const searchableText = [
      song.title,
      song.artist,
      song.album,
      song.genre,
      ...(song.tags || []),
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });

  function handleResetFilters() {
    setQuery('');
    setNeoSubfilter('Todos');
    handleCategoryChange('todas');
  }

  return (
    <section className="library-page">
      <SectionHeader
        eyebrow="Catálogo Completo"
        title="Biblioteca musical"
        subtitle="Busca por título, artista, álbum o estilo, y reproduce pistas reales o vincula enlaces oficiales."
        action={
          <Link to="/agregar">
            <Button variant="primary" size="sm">
              + Nueva canción
            </Button>
          </Link>
        }
      />

      <div className="library-controls">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Buscar por canción, artista, álbum o instrumento..."
        />

        <div className="library-filters" role="group" aria-label="Filtrar por categoría">
          <button
            type="button"
            className={`library-pill ${selectedCategory === 'todas' ? 'library-pill--active' : ''}`.trim()}
            onClick={() => handleCategoryChange('todas')}
          >
            Todas ({songs.length})
          </button>

          {MUSIC_CATEGORIES.map((category) => {
            const count = songs.filter((s) => s.category === category.id).length;
            return (
              <button
                key={category.id}
                type="button"
                className={`library-pill ${
                  selectedCategory === category.id ? 'library-pill--active' : ''
                }`.trim()}
                onClick={() => handleCategoryChange(category.id)}
              >
                {category.name} ({count})
              </button>
            );
          })}
        </div>

        {selectedCategory === 'neoclasica' && (
          <div className="library-subfilters" role="group" aria-label="Subfiltros neoclásicos">
            {NEOCLASSICAL_SUBFILTERS.map((sub) => (
              <button
                key={sub}
                type="button"
                className={`library-subpill ${
                  neoSubfilter === sub ? 'library-subpill--active' : ''
                }`.trim()}
                onClick={() => setNeoSubfilter(sub)}
              >
                {sub}
              </button>
            ))}
          </div>
        )}
      </div>

      <p className="library-count">
        Mostrando <strong>{filteredSongs.length}</strong> de {songs.length} canciones
      </p>

      {filteredSongs.length === 0 ? (
        <div className="library-empty">
          <h3>No se encontraron canciones</h3>
          <p>Prueba cambiando tu búsqueda o limpia los filtros activos.</p>
          <div className="library-empty__actions">
            <Button variant="secondary" size="sm" onClick={handleResetFilters}>
              Limpiar filtros
            </Button>
            <Link to="/agregar">
              <Button variant="primary" size="sm">
                Agregar nueva canción
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="library-grid">
          {filteredSongs.map((song) => (
            <SongCard
              key={song.id}
              song={song}
              isCurrent={currentSongId === song.id}
              isPlaying={isPlaying}
              onPlay={onPlaySong}
              onUpdateLink={onUpdateSongLink}
              onDelete={onDeleteSong}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default LibraryPage;
