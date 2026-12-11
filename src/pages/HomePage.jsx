import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MUSIC_CATEGORIES, NEOCLASSICAL_SUBFILTERS } from '../data/categories';
import SectionHeader from '../components/common/SectionHeader';
import ArtistCard from '../components/common/ArtistCard';
import ArtistSection from '../components/music/ArtistSection';
import Button from '../components/common/Button';
import './HomePage.css';

/**
 * Vista principal de Kodigo Music.
 * Muestra el hero destacado, tarjetas para explorar artistas/colecciones
 * y las tres secciones musicales requeridas.
 */
function HomePage({
  songs,
  currentSongId,
  isPlaying,
  onPlaySong,
  onUpdateSongLink,
  onPlayArtistEmbed,
}) {
  const [neoFilter, setNeoFilter] = useState('Todos');

  const playableSongs = songs.filter((song) => song.playbackType !== 'unlinked');
  const featuredTrack = songs.find((song) => song.playbackType === 'audio') || playableSongs[0];

  function handleExploreCategory(categoryId) {
    const target = document.getElementById(categoryId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="home-hero__content">
          <span className="home-hero__badge">Kodigo Music · Streaming SPA</span>
          <h1 className="home-hero__title">
            Tu música favorita, <span className="home-hero__accent">sin ruido</span> y con sonido real.
          </h1>
          <p className="home-hero__subtitle">
            Explora piezas instrumentales neoclásicas de dominio público en audio real y descubre las
            colecciones de Fonseca, Camilo, Tommy Torres y Morat con reproductores oficiales
            integrados.
          </p>

          <div className="home-hero__actions">
            {featuredTrack && (
              <Button variant="primary" onClick={() => onPlaySong(featuredTrack)}>
                ▶ Escuchar Neoclásica
              </Button>
            )}
            <Link to="/biblioteca">
              <Button variant="secondary">Explorar Biblioteca ({songs.length})</Button>
            </Link>
            <Link to="/agregar">
              <Button variant="ghost">+ Agregar canción</Button>
            </Link>
          </div>
        </div>

        <div className="home-hero__showcase">
          <img
            src="/covers/clair-de-lune.svg"
            alt="Portada destacada Neoclásica Instrumental"
            className="home-hero__cover"
          />
          <div className="home-hero__showcase-meta">
            <span>Selección destacada</span>
            <strong>Neoclásica · Fonseca · Camilo · Tommy Torres · Morat</strong>
          </div>
        </div>
      </section>

      <section className="home-explore">
        <SectionHeader
          eyebrow="Explorar"
          title="Artistas y colecciones principales"
          subtitle="Selecciona una categoría para ir directo a su biografía, portadas y pistas disponibles."
        />

        <div className="home-explore__grid">
          {MUSIC_CATEGORIES.map((category) => {
            const count = songs.filter((song) => song.category === category.id).length;
            return (
              <ArtistCard
                key={category.id}
                category={category}
                songCount={count}
                onExplore={handleExploreCategory}
              />
            );
          })}
        </div>
      </section>

      <div className="home-sections">
        {MUSIC_CATEGORIES.map((category) => {
          let categorySongs = songs.filter((song) => song.category === category.id);

          if (category.id === 'neoclasica' && neoFilter !== 'Todos') {
            categorySongs = categorySongs.filter((song) =>
              song.tags?.some((tag) => tag.toLowerCase() === neoFilter.toLowerCase())
            );
          }

          return (
            <div key={category.id} className="home-section-wrapper">
              {category.id === 'neoclasica' && (
                <div className="home-neo-filters" aria-label="Subcategorías neoclásicas">
                  {NEOCLASSICAL_SUBFILTERS.map((filter) => (
                    <button
                      key={filter}
                      type="button"
                      className={`home-chip ${neoFilter === filter ? 'home-chip--active' : ''}`.trim()}
                      onClick={() => setNeoFilter(filter)}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              )}

              <ArtistSection
                category={category}
                songs={categorySongs}
                currentSongId={currentSongId}
                isPlaying={isPlaying}
                onPlaySong={onPlaySong}
                onUpdateSongLink={onUpdateSongLink}
                onPlayArtistEmbed={onPlayArtistEmbed}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default HomePage;
