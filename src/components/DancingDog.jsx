import dogSvg from '../assets/images/dog.svg';
import '../styles/animations.css';

const MOVE_LABELS = {
  dance:    '댄스',
  bounce:   '바운스',
  shake:    '쉐이크',
  spin:     '스핀',
  floatBob: '플로트',
};

const NOTES = ['♪', '♫', '♩', '♬', '🎵', '🎶'];

export default function DancingDog({ isPlaying, currentMove, speed }) {
  const duration = (1.2 / speed).toFixed(2);

  const dogStyle = isPlaying
    ? {
        animation: `${currentMove} ${duration}s ease-in-out infinite`,
        willChange: 'transform',
        filter: 'drop-shadow(0 15px 30px rgba(0,0,0,0.3))',
      }
    : {
        transform: 'translateY(0) rotate(0deg) scale(1)',
        filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.2)) grayscale(0.3)',
        transition: 'filter 0.4s ease',
      };

  return (
    <div className="dancing-dog-wrapper">
      {/* Spotlight */}
      <div
        className="spotlight"
        style={isPlaying ? { animation: `spotlightPulse ${duration}s ease-in-out infinite` } : {}}
      />

      {/* Floating music notes */}
      {isPlaying && NOTES.map((note, i) => (
        <span
          key={i}
          className="music-note"
          style={{
            left: `${10 + i * 15}%`,
            animationDelay: `${i * 0.3}s`,
            animationDuration: `${1.5 + i * 0.2}s`,
            fontSize: `${1 + (i % 3) * 0.4}rem`,
          }}
        >
          {note}
        </span>
      ))}

      {/* Dog */}
      <img
        src={dogSvg}
        alt="춤추는 강아지"
        className="dog-image"
        style={dogStyle}
      />

      {/* Move label */}
      {isPlaying && (
        <div className="move-label">
          {MOVE_LABELS[currentMove] ?? currentMove}
        </div>
      )}

      {/* Shadow */}
      <div
        className="dog-shadow"
        style={isPlaying ? { animation: `floatBob ${duration}s ease-in-out infinite` } : {}}
      />
    </div>
  );
}
