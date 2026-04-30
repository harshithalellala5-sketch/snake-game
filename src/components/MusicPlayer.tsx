import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music, ListMusic } from 'lucide-react';
import { DUMMY_SONGS } from '../constants';
import { Song } from '../types';

export default function MusicPlayer() {
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [isListOpen, setIsListOpen] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const currentSong = DUMMY_SONGS[currentSongIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => {
          console.error("Autoplay prevented:", e);
          setIsPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentSongIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const skipNext = () => {
    setCurrentSongIndex((prev) => (prev + 1) % DUMMY_SONGS.length);
  };

  const skipPrev = () => {
    setCurrentSongIndex((prev) => (prev - 1 + DUMMY_SONGS.length) % DUMMY_SONGS.length);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleEnded = () => {
    skipNext();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const currentTime = audioRef.current ? audioRef.current.currentTime : 0;

  return (
    <div className="w-96 glass-panel neon-glow-pink neon-border-animate-pink p-6 flex flex-col gap-6 relative overflow-hidden backdrop-blur-3xl bg-black/40">
      <div className="scanline-overlay opacity-30" />
      
      <audio
        ref={audioRef}
        src={currentSong.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        autoPlay={isPlaying}
      />

      <div className="flex justify-between items-center mb-2 z-20">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-neon-pink/20 flex items-center justify-center">
            <Music className="w-4 h-4 text-neon-pink" />
          </div>
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-neon-pink/80">AI Audio Drive</span>
        </div>
        <button 
          onClick={() => setIsListOpen(!isListOpen)}
          className={`p-2 rounded-full transition-all ${isListOpen ? 'bg-neon-pink text-black' : 'text-white/40 hover:text-white hover:bg-white/5'}`}
        >
          <ListMusic className="w-4 h-4" />
        </button>
      </div>

      <div className="flex gap-6 z-20">
        <motion.div 
          key={currentSongIndex}
          initial={{ scale: 0.9, opacity: 0, rotate: -5 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          className="relative shrink-0"
        >
          <img 
            src={currentSong.cover} 
            alt={currentSong.title}
            className="w-24 h-24 rounded-lg object-cover border border-neon-pink/30 shadow-2xl"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent rounded-lg" />
        </motion.div>

        <div className="flex flex-col justify-center min-w-0">
          <motion.h3 
            key={`title-${currentSongIndex}`}
            initial={{ y: 5, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-lg font-bold truncate neon-text-pink leading-tight"
          >
            {currentSong.title}
          </motion.h3>
          <motion.p 
            key={`artist-${currentSongIndex}`}
            initial={{ y: 5, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-sm text-white/50 truncate font-mono uppercase tracking-widest mt-1"
          >
            {currentSong.artist}
          </motion.p>
        </div>
      </div>

      <div className="space-y-4 z-20">
        <div className="space-y-1">
          <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden cursor-pointer group relative">
            <motion.div 
              className="h-full bg-neon-pink"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ type: 'spring', bounce: 0, duration: 0.5 }}
            />
            <div className="absolute top-1/2 left-0 w-full h-4 -translate-y-1/2 bg-transparent opacity-0 hover:opacity-100 transition-opacity">
               {/* Click to seek placeholder - functional logic can be added if needed */}
            </div>
          </div>
          <div className="flex justify-between text-[10px] font-mono text-white/40 uppercase tracking-tighter">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(currentSong.duration)}</span>
          </div>
        </div>

        <div className="flex justify-center items-center gap-8">
          <button onClick={skipPrev} className="text-white/60 hover:text-neon-pink transition-colors">
            <SkipBack className="w-6 h-6" />
          </button>
          <button 
            onClick={togglePlay}
            className="w-16 h-16 rounded-full bg-neon-pink flex items-center justify-center text-black hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(255,0,255,0.4)]"
          >
            {isPlaying ? <Pause className="w-8 h-8 fill-black" /> : <Play className="ml-1 w-8 h-8 fill-black" />}
          </button>
          <button onClick={skipNext} className="text-white/60 hover:text-neon-pink transition-colors">
            <SkipForward className="w-6 h-6" />
          </button>
        </div>

        <div className="flex items-center gap-3 opacity-50 px-2">
          <Volume2 className="w-4 h-4 text-white/40" />
          <input 
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => {
               const v = parseFloat(e.target.value);
               setVolume(v);
               if (audioRef.current) audioRef.current.volume = v;
            }}
            className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-neon-pink"
          />
        </div>
      </div>

      <AnimatePresence>
        {isListOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="z-20 border-t border-white/5 pt-4"
          >
            <div className="space-y-1 max-h-40 overflow-y-auto pr-2 custom-scrollbar">
              {DUMMY_SONGS.map((song, index) => (
                <button
                  key={song.id}
                  onClick={() => {
                    setCurrentSongIndex(index);
                    setIsPlaying(true);
                  }}
                  className={`w-full flex items-center gap-3 p-2 rounded-lg transition-all ${index === currentSongIndex ? 'bg-neon-pink/10 border border-neon-pink/20' : 'hover:bg-white/5'}`}
                >
                  <img src={song.cover} className="w-8 h-8 rounded border border-white/10" alt="" />
                  <div className="flex-1 text-left min-w-0">
                    <p className={`text-xs font-bold truncate ${index === currentSongIndex ? 'text-neon-pink' : 'text-white/80'}`}>{song.title}</p>
                    <p className="text-[10px] text-white/40 uppercase tracking-widest truncate">{song.artist}</p>
                  </div>
                  {index === currentSongIndex && isPlaying && (
                    <div className="flex gap-0.5 items-end h-3">
                      <motion.div animate={{ height: [4, 12, 4] }} transition={{ repeat: Infinity, duration: 0.5 }} className="w-0.5 bg-neon-pink" />
                      <motion.div animate={{ height: [8, 4, 12] }} transition={{ repeat: Infinity, duration: 0.6 }} className="w-0.5 bg-neon-pink" />
                      <motion.div animate={{ height: [12, 8, 4] }} transition={{ repeat: Infinity, duration: 0.7 }} className="w-0.5 bg-neon-pink" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
