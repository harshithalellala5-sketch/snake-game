import React from 'react';
import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Gamepad2, Volume2, Cpu } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center relative overflow-hidden font-sans">
      {/* Immersive Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-cyan/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] bg-neon-pink/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(57,255,20,0.05)_0%,transparent_70%)]" />
      </div>

      {/* Main Content */}
      <main className="relative z-10 flex flex-col items-center gap-10 max-w-7xl w-full px-4">
        <header className="flex flex-col items-center text-center gap-2 mb-4">
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="flex items-center gap-3 px-4 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-2"
          >
            <Cpu className="w-4 h-4 text-neon-cyan" />
            <span className="text-[10px] uppercase font-mono tracking-[0.4em] text-white/60">System Online v2.4.0</span>
          </motion.div>
          
          <motion.h1 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-6xl font-bold tracking-tighter uppercase"
          >
            Neon <span className="text-neon-cyan neon-text-cyan">Snake</span> <span className="text-neon-pink neon-text-pink">&</span> Beats
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-sm font-mono text-white/40 uppercase tracking-[0.2em]"
          >
            Synchronize your moves with the cyber-rhythm
          </motion.p>
        </header>

        <div className="flex flex-col xl:flex-row gap-8 items-start justify-center w-full">
          {/* Left Wing: Controls Info (Desktop Only) */}
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="hidden xl:flex flex-col gap-6 w-48 mt-12"
          >
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-neon-cyan/60">
                <Gamepad2 className="w-4 h-4" />
                <span className="text-xs font-mono uppercase tracking-widest">Interface</span>
              </div>
              <p className="text-[10px] text-white/30 leading-relaxed uppercase font-mono">
                Direct neural input via membrane switch array. zero latency feedback loop enabled.
              </p>
            </div>

            <div className="h-px bg-white/10 w-full" />

            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-neon-pink/60">
                <Volume2 className="w-4 h-4" />
                <span className="text-xs font-mono uppercase tracking-widest">Acoustic</span>
              </div>
              <p className="text-[10px] text-white/30 leading-relaxed uppercase font-mono">
                Multichannel spatial audio processing. AI generated synthesis module active.
              </p>
            </div>
          </motion.div>

          {/* Center: The Game */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <SnakeGame />
          </motion.div>

          {/* Right/Bottom: Music Player */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col gap-6"
          >
            <MusicPlayer />
            
            {/* Mission Log / Status (Visual Flair) */}
            <div className="glass-panel p-4 flex flex-col gap-2 border-neon-cyan/10">
              <div className="flex justify-between items-center text-[8px] font-mono uppercase text-white/30 tracking-widest">
                <span>Kernel Status</span>
                <span className="text-neon-cyan">Optimal</span>
              </div>
              <div className="flex flex-col gap-1">
                 <div className="h-0.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-neon-cyan/40"
                      animate={{ width: ['20%', '80%', '20%'] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    />
                 </div>
                 <div className="h-0.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-neon-pink/40"
                      animate={{ width: ['60%', '30%', '90%', '60%'] }}
                      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    />
                 </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer info */}
        <footer className="mt-8 flex gap-8 z-10 opacity-20 hover:opacity-100 transition-opacity">
           <div className="text-[10px] font-mono uppercase tracking-widest flex items-center gap-2">
             <div className="w-1.5 h-1.5 rounded-full bg-neon-green animate-ping" />
             Server Active
           </div>
           <div className="text-[10px] font-mono uppercase tracking-widest">
             Loc: AIS-NODE-PX
           </div>
        </footer>
      </main>
    </div>
  );
}
