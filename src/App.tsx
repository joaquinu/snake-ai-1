import { useState, useRef, useEffect, useCallback } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer, { PlaylistSidebar, PlaybackBar, DUMMY_SONGS } from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Zap } from 'lucide-react';

export default function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  // Music State
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentSong = DUMMY_SONGS[currentSongIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentSongIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const skipNext = useCallback(() => {
    setCurrentSongIndex((prev) => (prev + 1) % DUMMY_SONGS.length);
    setIsPlaying(true);
  }, []);

  const skipPrev = () => {
    setCurrentSongIndex((prev) => (prev - 1 + DUMMY_SONGS.length) % DUMMY_SONGS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleProgressChange = (val: number) => {
    if (audioRef.current && isFinite(audioRef.current.duration)) {
      audioRef.current.currentTime = (val / 100) * audioRef.current.duration;
      setProgress(val);
    }
  };

  return (
    <div className="grid-app-shell sleek-border bg-bg overflow-hidden">
      {/* Logic only component */}
      <MusicPlayer 
        currentSongIndex={currentSongIndex}
        isPlaying={isPlaying}
        progress={progress}
        onTogglePlay={togglePlay}
        onSkipNext={skipNext}
        onSkipPrev={skipPrev}
        onProgressChange={handleProgressChange}
        audioRef={audioRef}
        onTimeUpdate={handleTimeUpdate}
      />

      <header className="header-area sleek-border border-x-0 bg-gradient-to-r from-card-bg to-bg px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Zap className="neon-text-cyan" size={24} />
          <h1 className="text-xl font-extrabold tracking-[0.2em] uppercase neon-text-cyan">
            SYNTH.SNAKE
          </h1>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono uppercase tracking-widest text-white/60">
           <span className="flex items-center gap-2">
             <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse shadow-[0_0_8px_var(--color-neon-cyan)]" />
             SYSTEM: ACTIVE
           </span>
        </div>
      </header>

      <PlaylistSidebar 
        currentSongIndex={currentSongIndex} 
        onSelectSong={(idx) => { setCurrentSongIndex(idx); setIsPlaying(true); }} 
      />

      <main className="main-viewport flex items-center justify-center bg-[radial-gradient(circle_at_center,_rgba(26,26,32,1)_0%,_rgba(10,10,12,1)_100%)]">
        <SnakeGame 
          onScoreUpdate={setScore}
          onHighScoreUpdate={setHighScore}
        />
      </main>

      <aside className="sidebar-right sleek-border border-y-0 border-r-0 p-6 flex flex-col gap-6 bg-card-bg/20">
        <div className="flex flex-col gap-4">
          <div className="sleek-card p-5 rounded-xl text-center flex flex-col items-center">
            <span className="text-[32px] font-extrabold font-mono neon-text-cyan">
              {score.toString().padStart(4, '0')}
            </span>
            <span className="text-[10px] text-text-muted uppercase tracking-widest mt-1">Score</span>
          </div>

          <div className="sleek-card p-5 rounded-xl text-center flex flex-col items-center">
            <span className="text-[32px] font-extrabold font-mono neon-text-magenta">
              {highScore.toString().padStart(4, '0')}
            </span>
            <span className="text-[10px] text-text-muted uppercase tracking-widest mt-1">Record</span>
          </div>

          <div className="sleek-card p-5 rounded-xl text-center flex flex-col items-center">
            <span className="text-[32px] font-extrabold font-mono text-white/80">
              x1.5
            </span>
            <span className="text-[10px] text-text-muted uppercase tracking-widest mt-1">Multiplier</span>
          </div>
        </div>

        <div className="mt-auto sleek-card p-4 rounded-xl border-dashed opacity-40">
           <p className="text-[9px] font-mono leading-relaxed text-center">
             ENCRYPTION_LAYER_v4.2<br/>
             NODE_ARCADE_STABLE<br/>
             PING: 24ms
           </p>
        </div>
      </aside>

      <PlaybackBar 
        isPlaying={isPlaying}
        progress={progress}
        onTogglePlay={togglePlay}
        onSkipNext={skipNext}
        onSkipPrev={skipPrev}
        onProgressChange={handleProgressChange}
        currentSong={currentSong}
      />
    </div>
  );
}
