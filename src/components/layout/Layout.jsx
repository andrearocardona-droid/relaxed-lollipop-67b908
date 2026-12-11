import Sidebar from './Sidebar';
import MobileNav from './MobileNav';
import PlayerBar from '../music/PlayerBar';
import './Layout.css';

/**
 * Contenedor estructural de la SPA con barra lateral, menú móvil y reproductor inferior fijo.
 */
function Layout({
  children,
  totalSongs,
  playableCount,
  currentItem,
  isPlaying,
  onTogglePlay,
  onNext,
  onPrev,
  onPlaybackChange,
  onClosePlayer,
}) {
  return (
    <div className="app-shell">
      <Sidebar totalSongs={totalSongs} playableCount={playableCount} />

      <div className="app-shell__workspace">
        <header className="app-shell__mobile-header">
          <div className="app-shell__mobile-brand">
            <span className="app-shell__mobile-logo" aria-hidden="true">
              K
            </span>
            <span className="app-shell__mobile-title">Kodigo Music</span>
          </div>
          <span className="app-shell__mobile-badge">{totalSongs} pistas</span>
        </header>

        <main className="app-shell__main">{children}</main>
      </div>

      <PlayerBar
        currentItem={currentItem}
        isPlaying={isPlaying}
        onTogglePlay={onTogglePlay}
        onNext={onNext}
        onPrev={onPrev}
        onPlaybackChange={onPlaybackChange}
        onClose={onClosePlayer}
      />

      <MobileNav />
    </div>
  );
}

export default Layout;
