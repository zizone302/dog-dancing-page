import './styles/global.css';
import './App.css';
import DancingDog from './components/DancingDog';
import AnimationControls from './components/AnimationControls';
import { useAnimation } from './hooks/useAnimation';
import { useEffect } from 'react';

export default function App() {
  const { isPlaying, currentMove, currentMoveIndex, speed, totalMoves, togglePlay, nextMove, changeSpeed } =
    useAnimation();

  useEffect(() => {
    const handleKey = (e) => {
      if (e.code === 'Space') { e.preventDefault(); togglePlay(); }
      if (e.code === 'ArrowRight' && isPlaying) nextMove();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isPlaying, togglePlay, nextMove]);

  return (
    <div className={`app ${isPlaying ? 'app-dancing' : 'app-paused'}`}>
      <div className="stars" aria-hidden="true">
        {Array.from({ length: 20 }).map((_, i) => (
          <span
            key={i}
            className="star"
            style={{
              top:  `${5 + (i * 37) % 75}%`,
              left: `${(i * 53) % 100}%`,
              animationDelay: `${(i * 0.3) % 2}s`,
              animationDuration: `${1 + (i % 3) * 0.7}s`,
              fontSize: `${0.5 + (i % 3) * 0.4}rem`,
            }}
          >
            ✨
          </span>
        ))}
      </div>

      <main className="stage">
        <h1 className="title">🐶 댄싱 독 🐶</h1>
        <p className="subtitle">{isPlaying ? '신나게 춤추는 중! 🎵' : '잠깐 쉬는 중... 😴'}</p>

        <DancingDog isPlaying={isPlaying} currentMove={currentMove} speed={speed} />

        <AnimationControls
          isPlaying={isPlaying}
          onToggle={togglePlay}
          onNextMove={nextMove}
          speed={speed}
          onSpeedChange={changeSpeed}
          currentMoveIndex={currentMoveIndex}
          totalMoves={totalMoves}
        />
      </main>

      <footer className="footer">
        <p>키보드: <kbd>Space</kbd> 시작/정지 &nbsp;|&nbsp; <kbd>→</kbd> 다음 동작</p>
      </footer>
    </div>
  );
}
