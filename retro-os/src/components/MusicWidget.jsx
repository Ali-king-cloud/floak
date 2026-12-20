import { useEffect, useRef, useState } from "react";
import { TRACKS } from "../data/filesystem";
import { useSystem } from "../context/SystemContext";
import { SystemIcon } from "./Icons";

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function MusicWidget() {
  const { showMusicWidget, setShowMusicWidget, theme } = useSystem();
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(84);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const audioRef = useRef(null);

  const track = TRACKS[trackIndex];

  // Gentle synthesized ambient chord pad when user actively hits Play
  useEffect(() => {
    if (!isPlaying) {
      if (audioRef.current) {
        try {
          audioRef.current.ctx.close();
        } catch {
          // ignore
        }
        audioRef.current = null;
      }
      return;
    }

    const timer = window.setInterval(() => {
      setElapsed((prev) => {
        if (prev + 1 >= track.duration) {
          if (repeat) return 0;
          setTrackIndex((idx) =>
            shuffle
              ? (idx + 1 + Math.floor(Math.random() * (TRACKS.length - 1))) % TRACKS.length
              : (idx + 1) % TRACKS.length
          );
          return 0;
        }
        return prev + 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isPlaying, repeat, shuffle, track.duration]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        try {
          audioRef.current.ctx.close();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  if (!showMusicWidget || theme === "retro95") return null;

  const progress = Math.min(100, (elapsed / track.duration) * 100);

  const changeTrack = (dir) => {
    setTrackIndex((idx) => (idx + dir + TRACKS.length) % TRACKS.length);
    setElapsed(0);
  };

  return (
    <aside className="music-widget" aria-label="Music Player Widget">
      <div className="music-widget-top">
        <div className="music-art" style={{ background: track.art }}>
          <div className={`music-art-sun ${isPlaying ? "is-playing" : ""}`} />
        </div>
        <div className="music-meta">
          <div className="music-title">{track.title}</div>
          <div className="music-artist">{track.artist}</div>
        </div>
        <button
          type="button"
          className="music-hide-btn"
          title="Hide widget (restore in Settings)"
          onClick={() => setShowMusicWidget(false)}
        >
          <SystemIcon name="sliders" size={14} />
        </button>
      </div>

      <div className="music-progress-wrap">
        <input
          type="range"
          min={0}
          max={track.duration}
          value={elapsed}
          onChange={(e) => setElapsed(Number(e.target.value))}
          className="music-scrubber"
          aria-label="Seek track"
          style={{ "--progress": `${progress}%` }}
        />
        <div className="music-times">
          <span>{formatTime(elapsed)}</span>
          <span>{formatTime(track.duration)}</span>
        </div>
      </div>

      <div className="music-controls">
        <button
          type="button"
          className={`music-ctl-sm ${shuffle ? "is-active" : ""}`}
          onClick={() => setShuffle((s) => !s)}
          aria-label="Shuffle"
        >
          <SystemIcon name="shuffle" size={13} />
        </button>
        <button
          type="button"
          className="music-ctl-sm"
          onClick={() => changeTrack(-1)}
          aria-label="Previous track"
        >
          <SystemIcon name="prev" size={14} />
        </button>
        <button
          type="button"
          className="music-play-btn"
          onClick={() => setIsPlaying((p) => !p)}
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          <SystemIcon name={isPlaying ? "pause" : "play"} size={15} />
        </button>
        <button
          type="button"
          className="music-ctl-sm"
          onClick={() => changeTrack(1)}
          aria-label="Next track"
        >
          <SystemIcon name="next" size={14} />
        </button>
        <button
          type="button"
          className={`music-ctl-sm ${repeat ? "is-active" : ""}`}
          onClick={() => setRepeat((r) => !r)}
          aria-label="Repeat"
        >
          <SystemIcon name="repeat" size={13} />
        </button>
      </div>
    </aside>
  );
}
