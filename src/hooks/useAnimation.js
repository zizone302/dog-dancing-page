import { useState, useCallback } from 'react';

const DANCE_MOVES = ['dance', 'bounce', 'shake', 'spin', 'floatBob'];

export function useAnimation() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentMove, setCurrentMove] = useState(0);
  const [speed, setSpeed] = useState(1);

  const togglePlay = useCallback(() => {
    setIsPlaying(prev => !prev);
  }, []);

  const nextMove = useCallback(() => {
    setCurrentMove(prev => (prev + 1) % DANCE_MOVES.length);
  }, []);

  const changeSpeed = useCallback((newSpeed) => {
    setSpeed(newSpeed);
  }, []);

  return {
    isPlaying,
    currentMove: DANCE_MOVES[currentMove],
    currentMoveIndex: currentMove,
    moveName: DANCE_MOVES[currentMove],
    speed,
    togglePlay,
    nextMove,
    changeSpeed,
    totalMoves: DANCE_MOVES.length,
  };
}
