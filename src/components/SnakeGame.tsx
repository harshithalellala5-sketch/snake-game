import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RefreshCcw, Pause, Play } from 'lucide-react';
import { Point, Direction } from '../types';
import { GRID_SIZE, INITIAL_SNAKE, INITIAL_DIRECTION, GAME_SPEED } from '../constants';

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [highScore, setHighScore] = useState(Number(localStorage.getItem('snake-high-score')) || 0);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    setFood(newFood);
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
    generateFood(INITIAL_SNAKE);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (direction !== 'DOWN') setDirection('UP');
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (direction !== 'UP') setDirection('DOWN');
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (direction !== 'RIGHT') setDirection('LEFT');
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (direction !== 'LEFT') setDirection('RIGHT');
          break;
        case ' ':
          setIsPaused(prev => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (isGameOver || isPaused) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = { ...head };

        switch (direction) {
          case 'UP': newHead.y -= 1; break;
          case 'DOWN': newHead.y += 1; break;
          case 'LEFT': newHead.x -= 1; break;
          case 'RIGHT': newHead.x += 1; break;
        }

        // Check walls
        if (
          newHead.x < 0 || newHead.x >= GRID_SIZE ||
          newHead.y < 0 || newHead.y >= GRID_SIZE
        ) {
          setIsGameOver(true);
          return prevSnake;
        }

        // Check self collision
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setIsGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check food
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          generateFood(newSnake);
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const gameLoop = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(gameLoop);
  }, [direction, food, isGameOver, isPaused, generateFood]);

  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('snake-high-score', score.toString());
    }
  }, [score, highScore]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = () => {
      const cellSize = canvas.width / GRID_SIZE;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw Grid (Subtle)
      ctx.strokeStyle = 'rgba(0, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      for (let i = 0; i <= GRID_SIZE; i++) {
        ctx.beginPath();
        ctx.moveTo(i * cellSize, 0);
        ctx.lineTo(i * cellSize, canvas.height);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * cellSize);
        ctx.lineTo(canvas.width, i * cellSize);
        ctx.stroke();
      }

      // Draw Food (Neon Pink)
      ctx.shadowBlur = 15;
      ctx.shadowColor = '#ff00ff';
      ctx.fillStyle = '#ff00ff';
      ctx.beginPath();
      ctx.arc(
        food.x * cellSize + cellSize / 2,
        food.y * cellSize + cellSize / 2,
        cellSize / 3,
        0,
        Math.PI * 2
      );
      ctx.fill();

      // Draw Snake (Neon Cyan)
      ctx.shadowBlur = 15;
      ctx.shadowColor = '#00ffff';
      snake.forEach((segment, index) => {
        ctx.fillStyle = index === 0 ? '#00ffff' : 'rgba(0, 255, 255, 0.6)';
        const padding = index === 0 ? 1 : 2;
        ctx.fillRect(
          segment.x * cellSize + padding,
          segment.y * cellSize + padding,
          cellSize - padding * 2,
          cellSize - padding * 2
        );
      });

      ctx.shadowBlur = 0;
    };

    const animationId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animationId);
  }, [snake, food]);

  return (
    <div className="flex flex-col items-center gap-6 p-8 glass-panel neon-glow-cyan neon-border-animate-cyan relative overflow-hidden">
      <div className="scanline-overlay" />
      
      <div className="flex justify-between w-full items-center mb-2 z-20">
        <div className="flex flex-col">
          <span className="text-[10px] font-mono uppercase tracking-widest text-neon-cyan/60">Score</span>
          <span className="text-3xl font-mono text-neon-cyan neon-text-cyan">{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] font-mono uppercase tracking-widest text-neon-pink/60">High Score</span>
          <span className="text-xl font-mono text-neon-pink neon-text-pink">{highScore.toString().padStart(4, '0')}</span>
        </div>
      </div>

      <div className="relative group">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="bg-black/50 border border-neon-cyan/30 rounded-lg shadow-inner crt-flicker"
          style={{ width: '400px', height: '400px' }}
        />
        
        <AnimatePresence>
          {(isGameOver || isPaused) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center gap-4 z-30 rounded-lg"
            >
              {isGameOver ? (
                <>
                  <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    className="text-neon-pink flex flex-col items-center"
                  >
                    <Trophy className="w-12 h-12 mb-2" />
                    <h2 className="text-4xl font-mono uppercase tracking-tighter neon-text-pink">Game Over</h2>
                  </motion.div>
                  <p className="text-white/60 font-mono text-sm underline underline-offset-4">Score: {score}</p>
                  <button
                    onClick={resetGame}
                    className="mt-4 px-6 py-2 border-2 border-neon-cyan text-neon-cyan font-mono uppercase tracking-widest hover:bg-neon-cyan hover:text-black transition-all flex items-center gap-2"
                  >
                    <RefreshCcw className="w-4 h-4" /> Try Again
                  </button>
                </>
              ) : (
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  className="text-neon-cyan flex flex-col items-center gap-4"
                >
                  <Pause className="w-16 h-16" />
                  <h2 className="text-4xl font-mono uppercase tracking-tighter neon-text-cyan">Paused</h2>
                  <button
                    onClick={() => setIsPaused(false)}
                    className="mt-4 px-6 py-2 border-2 border-neon-cyan text-neon-cyan font-mono uppercase tracking-widest hover:bg-neon-cyan hover:text-black transition-all flex items-center gap-2"
                  >
                    <Play className="w-4 h-4" /> Resume
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {!isPaused && !isGameOver && (
          <div className="absolute top-4 right-4 z-20">
             <button 
              onClick={() => setIsPaused(true)}
              className="p-2 bg-black/50 border border-white/10 rounded-full hover:bg-white/10 transition-colors text-white/50 hover:text-white"
             >
                <Pause className="w-4 h-4" />
             </button>
          </div>
        )}
      </div>

      <div className="w-full flex justify-center gap-8 mt-2 opacity-50 z-20">
        <div className="flex flex-col items-center">
          <kbd className="px-2 py-1 bg-white/10 rounded font-mono text-xs text-neon-cyan">WASD</kbd>
          <span className="text-[8px] uppercase mt-1">Move</span>
        </div>
        <div className="flex flex-col items-center">
          <kbd className="px-5 py-1 bg-white/10 rounded font-mono text-xs text-neon-cyan">SPACE</kbd>
          <span className="text-[8px] uppercase mt-1">Pause</span>
        </div>
      </div>
    </div>
  );
}
