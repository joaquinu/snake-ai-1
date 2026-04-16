import { useState, useRef, useEffect, ChangeEvent, RefObject } from 'react';
import { Play, Pause, SkipForward, SkipBack } from 'lucide-react';
import { Song } from '../types';
import { motion } from 'motion/react';

export const DUMMY_SONGS: Song[] = [
// ... existing songs ...
  {
    id: '1',
    title: 'Neon Nights',
    artist: 'Cyber-Synth AI',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/synthwave/400/400'
  },
  {
    id: '2',
    title: 'Digital Pulse',
    artist: 'Glitch-Hop AI',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/techno/400/400'
  },
  {
    id: '3',
    title: 'Ether Stream',
    artist: 'Vaporwave AI',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/ambient/400/400'
  }
];

interface MusicPlayerProps {
  currentSongIndex: number;
  isPlaying: boolean;
  progress: number;
  onTogglePlay: () => void;
  onSkipNext: () => void;
  onSkipPrev: () => void;
  onProgressChange: (val: number) => void;
  audioRef: RefObject<HTMLAudioElement | null>;
  onTimeUpdate: () => void;
}

export default function MusicPlayer({
  currentSongIndex,
  isPlaying,
  progress,
  onTogglePlay,
  onSkipNext,
  onSkipPrev,
  onProgressChange,
  audioRef,
  onTimeUpdate
}: MusicPlayerProps) {
  const currentSong = DUMMY_SONGS[currentSongIndex];

  return (
    <audio
      ref={audioRef}
      src={currentSong.url}
      onTimeUpdate={onTimeUpdate}
      onEnded={onSkipNext}
    />
  );
}

export function PlaylistSidebar({ currentSongIndex, onSelectSong }: { currentSongIndex: number, onSelectSong: (index: number) => void }) {
  return (
    <aside className="sidebar-left sleek-card p-6 flex flex-col gap-4 overflow-y-auto">
      <div className="text-[10px] uppercase text-text-muted tracking-[0.2em] mb-2">Playlist</div>
      <div className="flex flex-col gap-3">
        {DUMMY_SONGS.map((song, index) => (
          <button
            key={song.id}
            onClick={() => onSelectSong(index)}
            className={`flex flex-col p-3 rounded-lg border transition-all text-left ${
              index === currentSongIndex 
                ? 'border-neon-magenta bg-neon-magenta/5' 
                : 'border-white/5 bg-white/5 hover:bg-white/10'
            }`}
          >
            <span className="text-sm font-semibold">{song.title}</span>
            <span className="text-xs text-text-muted">{song.artist}</span>
          </button>
        ))}
      </div>
    </aside>
  );
}

export function PlaybackBar({ 
  isPlaying, 
  progress, 
  onTogglePlay, 
  onSkipNext, 
  onSkipPrev, 
  onProgressChange,
  currentSong
}: { 
  isPlaying: boolean, 
  progress: number, 
  onTogglePlay: () => void, 
  onSkipNext: () => void, 
  onSkipPrev: () => void,
  onProgressChange: (val: number) => void,
  currentSong: Song
}) {
  return (
    <footer className="footer-area sleek-card border-t-0 border-x-0 px-8 flex items-center gap-10">
      {/* Controls */}
      <div className="flex items-center gap-5">
        <button onClick={onSkipPrev} className="p-2 text-white/60 hover:text-white transition-colors">
          <SkipBack size={20} />
        </button>
        <button
          onClick={onTogglePlay}
          className="w-12 h-12 flex items-center justify-center bg-neon-magenta text-black rounded-full hover:scale-105 transition-transform active:scale-95 shadow-[0_0_15px_rgba(255,0,255,0.3)]"
        >
          {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
        </button>
        <button onClick={onSkipNext} className="p-2 text-white/60 hover:text-white transition-colors">
          <SkipForward size={20} />
        </button>
      </div>

      {/* Progress */}
      <div className="flex-1 flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <div className="flex flex-col">
            <span className="text-xs font-bold leading-tight">{currentSong.title}</span>
            <span className="text-[10px] text-text-muted uppercase tracking-wider">{currentSong.artist}</span>
          </div>
          <div className="flex gap-4 font-mono text-[11px] text-text-muted uppercase italic">
             <span>Live Session</span>
             <span>04:20</span>
          </div>
        </div>
        <div className="relative h-1 w-full bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            initial={false}
            animate={{ width: `${progress}%` }}
            className="absolute top-0 left-0 h-full bg-neon-cyan shadow-[0_0_8px_var(--color-neon-cyan)]" 
          />
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={(e) => onProgressChange(parseFloat(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
        </div>
      </div>

      {/* Extra */}
      <div className="hidden lg:flex items-center gap-4 w-40">
        <span className="text-xs text-text-muted">VOL</span>
        <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
          <div className="w-[70%] h-full bg-white" />
        </div>
      </div>
    </footer>
  );
}
