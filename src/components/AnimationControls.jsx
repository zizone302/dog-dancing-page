const SPEED_OPTIONS = [
  { value: 0.5, label: '🐌 느리게' },
  { value: 1,   label: '🐕 보통' },
  { value: 2,   label: '🚀 빠르게' },
];

export default function AnimationControls({
  isPlaying, onToggle, onNextMove, speed, onSpeedChange, currentMoveIndex, totalMoves,
}) {
  return (
    <div className="controls">
      {/* Play/Pause */}
      <button
        className={`btn btn-main ${isPlaying ? 'btn-pause' : 'btn-play'}`}
        onClick={onToggle}
        aria-label={isPlaying ? '애니메이션 정지' : '애니메이션 시작'}
      >
        {isPlaying ? '⏸ 정지' : '▶ 시작'}
      </button>

      {/* Next move */}
      <button
        className="btn btn-next"
        onClick={onNextMove}
        aria-label="다음 댄스 동작"
        disabled={!isPlaying}
      >
        🔀 다음 동작
        <span className="move-counter">({currentMoveIndex + 1}/{totalMoves})</span>
      </button>

      {/* Speed */}
      <div className="speed-group" role="group" aria-label="속도 조절">
        {SPEED_OPTIONS.map(({ value, label }) => (
          <button
            key={value}
            className={`btn btn-speed ${speed === value ? 'btn-speed-active' : ''}`}
            onClick={() => onSpeedChange(value)}
            disabled={!isPlaying}
            aria-pressed={speed === value}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
