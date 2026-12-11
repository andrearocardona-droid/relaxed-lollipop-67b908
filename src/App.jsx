import { useCallback, useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import LibraryPage from './pages/LibraryPage';
import AddSongPage from './pages/AddSongPage';
import { INITIAL_SONGS } from './data/initialSongs';

const STORAGE_KEY = 'kodigo_music_songs_v2';
const LEGACY_STORAGE_KEY = 'kodigo_music_songs_v1';

const ROUTE_TITLES = {
  '/': 'Inicio | Kodigo Music',
  '/biblioteca': 'Biblioteca musical | Kodigo Music',
  '/agregar': 'Agregar canciones | Kodigo Music',
};

function songSignature(song) {
  return `${song.title?.trim().toLowerCase()}::${song.artist?.trim().toLowerCase()}`;
}

function loadSavedSongs() {
  try {
    const rawV2 = localStorage.getItem(STORAGE_KEY);
    const rawV1 = localStorage.getItem(LEGACY_STORAGE_KEY);
    const parsed = rawV2 ? JSON.parse(rawV2) : rawV1 ? JSON.parse(rawV1) : [];

    if (!Array.isArray(parsed) || parsed.length === 0) {
      return INITIAL_SONGS;
    }

    const seen = new Set(INITIAL_SONGS.map(songSignature));
    const customSongs = parsed.filter((song) => {
      if (!song?.isCustom) return false;
      const sig = songSignature(song);
      if (seen.has(sig)) return false;
      seen.add(sig);
      return true;
    });

    // Preserva enlaces vinculados manualmente por el usuario en pistas del catálogo previamente pendientes
    const customLinkedById = new Map(
      parsed
        .filter((song) => !song?.isCustom && song?.userLinked && song?.playbackType !== 'unlinked')
        .map((song) => [song.id, song])
    );

    const refreshedCatalog = INITIAL_SONGS.map((song) => {
      const savedLink = customLinkedById.get(song.id);
      if (song.playbackType === 'unlinked' && savedLink) {
        return {
          ...song,
          playbackType: savedLink.playbackType,
          embeddable: savedLink.embeddable ?? true,
          audioUrl: savedLink.audioUrl,
          embedUrl: savedLink.embedUrl,
          sourceUrl: savedLink.sourceUrl,
          licenseNote: savedLink.licenseNote,
          userLinked: true,
        };
      }
      return song;
    });

    return [...customSongs, ...refreshedCatalog];
  } catch {
    return INITIAL_SONGS;
  }
}

/**
 * Componente raíz de la SPA Kodigo Music.
 * Administra el catálogo, la persistencia local, el reproductor global y las rutas.
 */
function App() {
  const [songs, setSongs] = useState(loadSavedSongs);
  const [currentItem, setCurrentItem] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const location = useLocation();

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(songs));
    } catch {
      // Ignora errores de almacenamiento si el navegador restringe localStorage
    }
  }, [songs]);

  useEffect(() => {
    const baseTitle = ROUTE_TITLES[location.pathname] ?? 'Kodigo Music';
    if (currentItem && isPlaying) {
      document.title = `▶ ${currentItem.title} · Kodigo Music`;
    } else {
      document.title = baseTitle;
    }
  }, [location.pathname, currentItem, isPlaying]);

  const playableSongs = songs.filter(
    (song) =>
      song.playbackType !== 'unlinked' &&
      !(song.playbackType === 'youtube' && song.embeddable === false)
  );

  const handlePlaySong = useCallback(
    (song) => {
      if (!song || song.playbackType === 'unlinked') return;

      if (currentItem?.id === song.id) {
        if (song.playbackType === 'audio') {
          setIsPlaying((prev) => !prev);
        }
        return;
      }

      setCurrentItem(song);
      setIsPlaying(song.playbackType === 'audio');
    },
    [currentItem?.id]
  );

  const handlePlayArtistEmbed = useCallback((category) => {
    if (!category?.officialEmbedUrl) return;
    setCurrentItem({
      id: `artist-${category.id}`,
      title: `${category.name} · Perfil oficial`,
      artist: 'Reproductor oficial de Spotify',
      coverUrl: category.fallbackImage,
      playbackType: 'spotify',
      embedUrl: category.officialEmbedUrl,
      audioUrl: '',
    });
    setIsPlaying(false);
  }, []);

  const handleUpdateSongLink = useCallback((songId, media) => {
    setSongs((prev) =>
      prev.map((song) =>
        song.id === songId
          ? {
              ...song,
              playbackType: media.playbackType,
              embeddable: media.embeddable ?? true,
              audioUrl: media.audioUrl,
              embedUrl: media.embedUrl,
              sourceUrl: media.sourceUrl,
              userLinked: true,
              licenseNote:
                media.playbackType === 'audio'
                  ? 'Audio público vinculado'
                  : 'Reproductor oficial embebido',
            }
          : song
      )
    );
  }, []);

  const handleAddSong = useCallback((newSong) => {
    setSongs((prev) => {
      const nextSig = songSignature(newSong);
      if (prev.some((item) => songSignature(item) === nextSig)) {
        return prev;
      }
      return [newSong, ...prev];
    });
  }, []);

  const handleDeleteSong = useCallback(
    (songId) => {
      setSongs((prev) => prev.filter((song) => song.id !== songId));
      if (currentItem?.id === songId) {
        setCurrentItem(null);
        setIsPlaying(false);
      }
    },
    [currentItem?.id]
  );

  const handleStepTrack = useCallback(
    (direction) => {
      const audioQueue = playableSongs.filter((song) => song.playbackType === 'audio');
      if (audioQueue.length === 0) return;

      const currentIndex = audioQueue.findIndex((song) => song.id === currentItem?.id);
      const nextIndex =
        currentIndex === -1
          ? 0
          : (currentIndex + direction + audioQueue.length) % audioQueue.length;

      setCurrentItem(audioQueue[nextIndex]);
      setIsPlaying(true);
    },
    [playableSongs, currentItem?.id]
  );

  return (
    <Layout
      totalSongs={songs.length}
      playableCount={playableSongs.length}
      currentItem={currentItem}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((prev) => !prev)}
      onNext={() => handleStepTrack(1)}
      onPrev={() => handleStepTrack(-1)}
      onPlaybackChange={setIsPlaying}
      onClosePlayer={() => {
        setCurrentItem(null);
        setIsPlaying(false);
      }}
    >
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              songs={songs}
              currentSongId={currentItem?.id}
              isPlaying={isPlaying}
              onPlaySong={handlePlaySong}
              onUpdateSongLink={handleUpdateSongLink}
              onPlayArtistEmbed={handlePlayArtistEmbed}
            />
          }
        />
        <Route
          path="/biblioteca"
          element={
            <LibraryPage
              songs={songs}
              currentSongId={currentItem?.id}
              isPlaying={isPlaying}
              onPlaySong={handlePlaySong}
              onUpdateSongLink={handleUpdateSongLink}
              onDeleteSong={handleDeleteSong}
            />
          }
        />
        <Route
          path="/agregar"
          element={<AddSongPage onAddSong={handleAddSong} existingSongs={songs} />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export default App;
