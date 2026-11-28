import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RefreshCw, X, Play, BookOpen, AlertCircle } from 'lucide-react';

interface FlappyGameProps {
  onClose?: () => void;
  onHighScore?: (score: number) => void;
  onCrash?: () => void;
  onStartGame?: () => void;
  isTab?: boolean;
  xp?: number;
}

export const FlappyGame: React.FC<FlappyGameProps> = ({ 
  onClose, 
  onHighScore, 
  onCrash, 
  onStartGame, 
  isTab, 
  xp = 0 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [gameState, setGameState] = useState<'IDLE' | 'PLAYING' | 'GAMEOVER'>('IDLE');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 400, height: 600 });

  // Constants
  const GRAVITY = 0.25;
  const JUMP = -4.5;
  const [pipeSpeed, setPipeSpeed] = useState(2.5);
  const PIPE_SPAWN_RATE = 100; // frames
  const PIPE_GAP = 160;

  // Refs for game state (mutable during loop)
  const birdY = useRef(300);
  const birdVelocity = useRef(0);
  const pipes = useRef<{ x: number; top: number; passed: boolean }[]>([]);
  const frameCount = useRef(0);
  const animationId = useRef<number | null>(null);

  // Resize handler
  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        const { clientWidth, clientHeight } = containerRef.current;
        setDimensions({ width: clientWidth, height: clientHeight });
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const triggerGameOver = useCallback(() => {
    setGameState('GAMEOVER');
    onCrash?.();
  }, [onCrash]);

  const resetGame = useCallback(() => {
    if (xp < 10) return;
    onStartGame?.(); // Deducts 10 XP in parent state
    birdY.current = dimensions.height / 2;
    birdVelocity.current = 0;
    pipes.current = [];
    frameCount.current = 0;
    setScore(0);
    setPipeSpeed(2.5);
    setGameState('PLAYING');
  }, [onStartGame, dimensions.height, xp]);

  const handleJump = useCallback(() => {
    if (gameState === 'PLAYING') {
      birdVelocity.current = JUMP;
    }
  }, [gameState]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        if (gameState === 'PLAYING') {
          handleJump();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleJump, gameState]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const update = () => {
      if (gameState !== 'PLAYING') return;

      frameCount.current++;

      // Bird Physics
      birdVelocity.current += GRAVITY;
      birdY.current += birdVelocity.current;

      // Autopilot algorithm
      if (isAutoPlay) {
        const nextPipe = pipes.current.find(p => p.x + 50 > dimensions.width * 0.2);
        if (nextPipe) {
          const targetY = nextPipe.top + (PIPE_GAP / 2);
          if (birdY.current > targetY + 10 && birdVelocity.current > 0) {
            handleJump();
          }
        } else {
          if (birdY.current > dimensions.height / 2 && birdVelocity.current > 0) {
            handleJump();
          }
        }
      }

      // Ceiling & Floor check
      if (birdY.current < 0) {
        birdY.current = 0;
        birdVelocity.current = 0;
      }
      if (birdY.current > dimensions.height - 20) {
        triggerGameOver();
      }

      // Pipe Management
      if (frameCount.current % PIPE_SPAWN_RATE === 0) {
        const minHeight = 50;
        const maxHeight = dimensions.height - PIPE_GAP - minHeight;
        const top = Math.floor(Math.random() * (maxHeight - minHeight + 1)) + minHeight;
        pipes.current.push({ x: dimensions.width, top, passed: false });
      }

      const birdX = dimensions.width * 0.2;

      for (let i = pipes.current.length - 1; i >= 0; i--) {
        const p = pipes.current[i];
        p.x -= pipeSpeed;

        // Collision check
        const birdR = 15;
        if (
          birdX + birdR > p.x && birdX - birdR < p.x + 50 &&
          (birdY.current - birdR < p.top || birdY.current + birdR > p.top + PIPE_GAP)
        ) {
          triggerGameOver();
        }

        // Score update (Points in game represent distance/performance, NOT direct XP wallet)
        if (!p.passed && p.x + 50 < birdX) {
          p.passed = true;
          setScore(s => {
            const nextScore = s + 1;
            if (nextScore % 5 === 0) setPipeSpeed(prev => Math.min(8, prev + 0.4));
            return nextScore;
          });
        }

        // Remove offscreen pipes
        if (p.x + 50 < 0) {
          pipes.current.splice(i, 1);
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, dimensions.width, dimensions.height);

      // Background (Dark slate technical theme)
      const bgGrad = ctx.createLinearGradient(0, 0, 0, dimensions.height);
      bgGrad.addColorStop(0, '#0f172a');
      bgGrad.addColorStop(1, '#1e293b');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, dimensions.width, dimensions.height);
      
      // Draw Grid Lines
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1;
      const gridOffset = (frameCount.current * (pipeSpeed * 0.8)) % 60;
      for (let x = -gridOffset; x < dimensions.width; x += 60) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, dimensions.height); ctx.stroke();
      }
      for (let y = 0; y < dimensions.height; y += 60) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(dimensions.width, y); ctx.stroke();
      }

      // Draw Obstacles / Data Pillars
      pipes.current.forEach(p => {
        const pipeGrad = ctx.createLinearGradient(p.x, 0, p.x + 50, 0);
        pipeGrad.addColorStop(0, '#312e81');
        pipeGrad.addColorStop(0.5, '#4338ca');
        pipeGrad.addColorStop(1, '#312e81');

        ctx.fillStyle = pipeGrad;
        ctx.fillRect(p.x, 0, 50, p.top);
        ctx.fillRect(p.x, p.top + PIPE_GAP, 50, dimensions.height - (p.top + PIPE_GAP));

        ctx.strokeStyle = '#6366f1';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(p.x, 0, 50, p.top);
        ctx.strokeRect(p.x, p.top + PIPE_GAP, 50, dimensions.height - (p.top + PIPE_GAP));

        ctx.fillStyle = '#1e1b4b';
        ctx.fillRect(p.x - 5, p.top - 15, 60, 15);
        ctx.fillRect(p.x - 5, p.top + PIPE_GAP, 60, 15);
      });

      // Draw Drone / Orb
      const birdX = dimensions.width * 0.2;
      ctx.save();
      ctx.translate(birdX, birdY.current);
      const rotation = Math.min(Math.PI / 4, Math.max(-Math.PI / 4, birdVelocity.current * 0.1));
      ctx.rotate(rotation);
      
      const birdGrad = ctx.createRadialGradient(0, 0, 5, 0, 0, 15);
      birdGrad.addColorStop(0, '#fbbf24');
      birdGrad.addColorStop(1, '#d97706');
      ctx.fillStyle = birdGrad;
      ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.fill();
      
      ctx.save();
      ctx.rotate(frameCount.current * 0.5);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(-12, -2, 24, 4); ctx.fillRect(-2, -12, 4, 24);
      ctx.restore();

      ctx.fillStyle = '#1e293b'; ctx.fillRect(-8, -18, 16, 4);
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(8, -5, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(10, -5, 2.5, 0, Math.PI * 2); ctx.fill();
      
      ctx.restore();

      if (gameState === 'IDLE') {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.75)';
        ctx.fillRect(0, 0, dimensions.width, dimensions.height);
      }
    };

    const loop = () => {
      update();
      draw();
      animationId.current = requestAnimationFrame(loop);
    };

    animationId.current = requestAnimationFrame(loop);
    return () => {
      if (animationId.current) cancelAnimationFrame(animationId.current);
    };
  }, [gameState, triggerGameOver, dimensions, isAutoPlay, handleJump, pipeSpeed]);

  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      onHighScore?.(score);
    }
  }, [score, highScore, onHighScore]);

  const containerClasses = isTab 
    ? "relative w-full h-[540px] rounded-2xl overflow-hidden border border-slate-200 shadow-inner bg-slate-950" 
    : "fixed inset-0 z-[100] bg-slate-950 h-screen w-screen overflow-hidden";

  const hasEnoughXp = xp >= 10;

  return (
    <div ref={containerRef} className={containerClasses}>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="h-full w-full relative"
      >
        {/* Top Info Bar */}
        <div className="absolute top-5 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-slate-900/90 backdrop-blur-md text-white px-5 py-2 rounded-full text-xs font-semibold z-10 shadow-md border border-slate-700/60">
          <div className="flex items-center gap-1.5 text-amber-400">
            <Trophy size={14} />
            <span>Score: {score}</span>
          </div>
          <span className="w-1 h-1 bg-slate-600 rounded-full" />
          <span className="text-slate-400">High: {highScore}</span>
          <span className="w-1 h-1 bg-slate-600 rounded-full" />
          <span className={`px-2 py-0.5 rounded ${hasEnoughXp ? 'bg-indigo-950 text-indigo-300 border border-indigo-700/50' : 'bg-rose-950 text-rose-300 border border-rose-700/50'}`}>
            {xp} XP Available
          </span>
        </div>

        {onClose && (
          <button 
            onClick={onClose}
            className="absolute top-5 right-5 h-9 px-3 bg-slate-900/80 hover:bg-slate-900 backdrop-blur-md text-slate-300 hover:text-white rounded-lg border border-slate-700/60 transition-colors z-10 flex items-center gap-1.5 text-xs font-semibold shadow-md"
            aria-label="Return to coursework"
          >
            <BookOpen size={14} />
            <span>Back to Study</span>
          </button>
        )}

        <canvas 
          ref={canvasRef}
          width={dimensions.width}
          height={dimensions.height}
          onClick={gameState === 'PLAYING' ? handleJump : undefined}
          className="w-full h-full block"
        />

        <AnimatePresence>
          {gameState !== 'PLAYING' && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="absolute inset-0 z-20 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-6"
            >
              <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200 text-center max-w-sm w-full">
                <span className="text-[11px] font-semibold text-indigo-600 uppercase tracking-wider bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                  Focus Simulator (Cost: 10 XP)
                </span>
                
                <h3 className="text-xl font-bold text-slate-900 tracking-tight mt-2 mb-1">
                  {gameState === 'IDLE' ? 'Ready to Play' : 'Focus Session Ended'}
                </h3>
                
                {gameState === 'GAMEOVER' && (
                  <p className="text-sm font-bold text-slate-800 mb-2">
                    Score: {score} (High Score: {highScore})
                  </p>
                )}

                {/* Status description based on XP */}
                {!hasEnoughXp ? (
                  <div className="my-4 p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-left flex items-start gap-2.5">
                    <AlertCircle size={18} className="text-rose-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-rose-900">
                        Out of XP! ({xp} XP Remaining)
                      </p>
                      <p className="text-[11px] text-rose-700 leading-relaxed mt-0.5">
                        Each game session requires 10 XP. Go back to study your coursework! Complete topic quizzes (+5 XP) and practical tasks (+5 XP) to earn points.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="my-4 p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-600">
                    <p>Current balance: <strong className="text-indigo-600">{xp} XP</strong></p>
                    <p className="text-[11px] text-slate-500 mt-1">Starting a game will deduct 10 XP from your total points.</p>
                  </div>
                )}
                
                {hasEnoughXp && (
                  <div className="mb-4">
                    <button 
                      onClick={() => setIsAutoPlay(!isAutoPlay)}
                      className={`w-full py-2 px-3 rounded-lg text-xs font-semibold border transition-all flex items-center justify-center gap-2 ${
                        isAutoPlay 
                        ? 'bg-indigo-50 text-indigo-700 border-indigo-200' 
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <span>AI Flight Assist:</span>
                      <span className={isAutoPlay ? 'text-indigo-600 font-bold' : 'text-slate-400 font-bold'}>
                        {isAutoPlay ? 'Enabled' : 'Disabled (Manual)'}
                      </span>
                    </button>
                  </div>
                )}

                <div className="space-y-2.5">
                  {hasEnoughXp ? (
                    <button 
                      onClick={resetGame}
                      className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-semibold text-xs transition-colors flex items-center justify-center gap-2 shadow-xs"
                    >
                      {gameState === 'IDLE' ? (
                        <>
                          <Play size={14} fill="currentColor" />
                          <span>Start Game (Deduct 10 XP)</span>
                        </>
                      ) : (
                        <>
                          <RefreshCw size={14} />
                          <span>Play Again (Deduct 10 XP)</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <button 
                      disabled
                      className="w-full py-2.5 bg-slate-100 text-slate-400 rounded-lg font-semibold text-xs cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      <RefreshCw size={14} />
                      <span>Play (Requires 10 XP)</span>
                    </button>
                  )}

                  {/* Back to Study / Coursework button - Always prominent */}
                  <button 
                    onClick={onClose}
                    className={`w-full py-2.5 rounded-lg font-semibold text-xs transition-colors flex items-center justify-center gap-2 ${
                      !hasEnoughXp 
                        ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs' 
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    <BookOpen size={14} />
                    <span>{!hasEnoughXp ? 'Go and Study (Back to Coursework)' : 'Back to Coursework'}</span>
                  </button>
                </div>
                
                {hasEnoughXp && (
                  <p className="mt-5 text-[11px] text-slate-400">
                    Controls: Press Spacebar to fly
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
