"use client";

import { useState, useEffect, useRef, useCallback } from "react";

/* ═══════════════════════════════════════════════════════════════
   TRACK DATA
   Adding a song = one line in the appropriate array.
   ═══════════════════════════════════════════════════════════════ */

interface Track {
  id: number;
  title: string;
  artist: string;
  year: number;
  duration: number;
  videoId: string;
}

const essentials: Track[] = [
  { id: 1, title: "Maharani", artist: "Karun, Lambo Drive, Arpit Bala, GHILDIYAL", year: 2023, duration: 218, videoId: "N1s-GN1SWqY" },
  { id: 2, title: "Bargad", artist: "sufr ft. Arpit Bala, toorjo dey", year: 2024, duration: 210, videoId: "jfjXJpUNayg" },
  { id: 3, title: "Rakhlo Tum Chupaake", artist: "Arpit Bala & Adil", year: 2025, duration: 195, videoId: "slN2QlYr_-c" },
  { id: 4, title: "Gulabo", artist: "Arpit Bala, A.O.D., Bhappa, D-0", year: 2024, duration: 200, videoId: "tVAfKIyVJ-M" },
  { id: 5, title: "Ik Kudi", artist: "Arpit Bala & wolf.cryman", year: 2024, duration: 185, videoId: "mfX7ynqrq2k" },
];

const lateNights: Track[] = [
  { id: 6, title: "Pyari Amaanat", artist: "Arpit Bala", year: 2025, duration: 210, videoId: "pn7-ZM81hQM" },
  { id: 7, title: "Taaron Se", artist: "Arpit Bala", year: 2025, duration: 195, videoId: "WrczwHORF60" },
  { id: 8, title: "Champakali", artist: "Arpit Bala", year: 2025, duration: 200, videoId: "hI0F69b7BYk" },
  { id: 9, title: "Kya Tu Theek Hai", artist: "Arpit Bala", year: 2025, duration: 200, videoId: "kYHtwxdHDdM" },
  { id: 10, title: "Chuppi", artist: "Arpit Bala", year: 2025, duration: 190, videoId: "UJukT1qKH3s" },
];

const ALL_TRACKS: Track[] = [...essentials, ...lateNights];

/* ═══════════════════════════════════════════════════════════════
   HELPERS — module scope
   ═══════════════════════════════════════════════════════════════ */

function formatTime(seconds: number): string {
  if (!seconds || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

/* ═══════════════════════════════════════════════════════════════
   SUB-COMPONENTS — defined at MODULE scope so React never
   remounts them (stable function identity across renders).
   ═══════════════════════════════════════════════════════════════ */

/* ── Seek Bar ───────────────────────────────────────────────── */

function SeekBar({
  fraction,
  onSeekStart,
  onSeekMove,
  onSeekEnd,
}: {
  fraction: number;
  onSeekStart: (f: number) => void;
  onSeekMove: (f: number) => void;
  onSeekEnd: (f: number) => void;
}) {
  const barRef = useRef<HTMLDivElement>(null);

  const getFraction = useCallback(
    (e: React.PointerEvent | PointerEvent) => {
      if (!barRef.current) return 0;
      const rect = barRef.current.getBoundingClientRect();
      return Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    },
    [],
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
      onSeekStart(getFraction(e));
    },
    [getFraction, onSeekStart],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
      onSeekMove(getFraction(e));
    },
    [getFraction, onSeekMove],
  );

  const handlePointerUp = useCallback(
    (e: React.PointerEvent) => {
      onSeekEnd(getFraction(e));
    },
    [getFraction, onSeekEnd],
  );

  return (
    <div
      ref={barRef}
      className="group relative w-full h-6 flex items-center cursor-pointer touch-none select-none"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
    >
      {/* Rail */}
      <div className="relative w-full h-[3px] rounded-full bg-white/15 overflow-hidden">
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-accent seek-fill"
          style={{ width: `${fraction * 100}%` }}
        />
      </div>
      {/* Knob — visible on hover only */}
      <div
        className="absolute w-3 h-3 rounded-full bg-white shadow-md
                   opacity-0 group-hover:opacity-100 transition-opacity
                   -translate-x-1/2 pointer-events-none"
        style={{ left: `${fraction * 100}%` }}
      />
    </div>
  );
}

/* ── Prev icon ──────────────────────────────────────────────── */

function PrevIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M6 6h2v12H6zm3.5 6 8.5 6V6z" />
    </svg>
  );
}

/* ── Next icon ──────────────────────────────────────────────── */

function NextIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
    </svg>
  );
}

/* ── Play icon ──────────────────────────────────────────────── */

function PlayIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

/* ── Pause icon ─────────────────────────────────────────────── */

function PauseIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
    </svg>
  );
}

/* ── Queue icon ──────────────────────────────────────────────── */

function QueueIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v-2H3v2zM17 6v8.18c-.31-.11-.65-.18-1-.18-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3V8h3V6h-5z" />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════
   MAIN COMPONENT — PlayerShell
   ═══════════════════════════════════════════════════════════════ */

export default function PlayerShell() {
  /* ── State ──────────────────────────────────────────────── */
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isSeeking, setIsSeeking] = useState(false);
  const [seekFraction, setSeekFraction] = useState(0);
  const [showQueue, setShowQueue] = useState(false);

  const queueRef = useRef<HTMLDivElement>(null);

  const playerRef = useRef<YT.Player | null>(null);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const tracks = ALL_TRACKS;
  const track = tracks[trackIndex] ?? tracks[0];

  const displayFraction =
    isSeeking ? seekFraction : duration > 0 ? elapsed / duration : 0;

  /* ── YouTube API loading ────────────────────────────────── */
  useEffect(() => {
    function createPlayer() {
      if (playerRef.current) return;
      playerRef.current = new window.YT.Player("yt-player", {
        width: 200,
        height: 112,
        videoId: track.videoId,
        playerVars: {
          autoplay: 0,
          controls: 1,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
          origin: typeof window !== "undefined" ? window.location.origin : "",
        },
        events: {
          onReady: (e: YT.PlayerEvent) => {
            const dur = e.target.getDuration();
            if (dur > 0) setDuration(dur);
          },
          onStateChange: (e: YT.OnStateChangeEvent) => {
            const state = e.data;
            if (state === window.YT.PlayerState.PLAYING) {
              setIsPlaying(true);
              const dur = e.target.getDuration();
              if (dur > 0) setDuration(dur);
            } else if (state === window.YT.PlayerState.PAUSED) {
              setIsPlaying(false);
            } else if (state === window.YT.PlayerState.ENDED) {
              handleNext();
            }
          },
          onError: (e: YT.OnErrorEvent) => {
            // Auto-skip broken videos and log
            console.error(
              `[YT Error] code=${e.data} videoId=${track.videoId}`,
            );
            handleNext();
          },
        },
      });
    }

    if (window.YT?.Player) {
      createPlayer();
      return;
    }

    window.onYouTubeIframeAPIReady = createPlayer;

    if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(tag);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ── Progress polling ───────────────────────────────────── */
  useEffect(() => {
    if (progressRef.current) clearInterval(progressRef.current);

    if (isPlaying && !isSeeking) {
      progressRef.current = setInterval(() => {
        const p = playerRef.current;
        if (p?.getCurrentTime) {
          setElapsed(p.getCurrentTime());
        }
        if (p?.getDuration) {
          const d = p.getDuration();
          if (d > 0) setDuration(d);
        }
      }, 400);
    }

    return () => {
      if (progressRef.current) clearInterval(progressRef.current);
    };
  }, [isPlaying, isSeeking]);

  /* ── Transport actions ──────────────────────────────────── */
  // eslint-disable-next-line react-hooks/exhaustive-deps
  function handleNext() {
    const next = (trackIndex + 1) % tracks.length;
    setTrackIndex(next);
    setElapsed(0);
    const vid = tracks[next].videoId;
    if (playerRef.current?.loadVideoById) {
      playerRef.current.loadVideoById(vid);
    }
  }

  const handlePrev = useCallback(() => {
    const prev = (trackIndex - 1 + tracks.length) % tracks.length;
    setTrackIndex(prev);
    setElapsed(0);
    const vid = tracks[prev].videoId;
    if (playerRef.current?.loadVideoById) {
      playerRef.current.loadVideoById(vid);
    }
  }, [trackIndex, tracks]);

  const handlePlayPause = useCallback(() => {
    const p = playerRef.current;
    if (!p) return;
    try {
      const state = p.getPlayerState();
      if (state === window.YT.PlayerState.PLAYING) {
        p.pauseVideo();
      } else {
        p.playVideo();
      }
    } catch {
      // Player might not be ready yet — try play anyway
      try { p.playVideo(); } catch { /* noop */ }
    }
  }, []);

  const jumpToTrack = useCallback((index: number) => {
    setTrackIndex(index);
    setElapsed(0);
    const vid = ALL_TRACKS[index].videoId;
    if (playerRef.current?.loadVideoById) {
      playerRef.current.loadVideoById(vid);
    }
  }, []);



  /* ── Seek handlers ──────────────────────────────────────── */
  const onSeekStart = useCallback((f: number) => {
    setIsSeeking(true);
    setSeekFraction(f);
  }, []);

  const onSeekMove = useCallback((f: number) => {
    setSeekFraction(f);
  }, []);

  const onSeekEnd = useCallback(
    (f: number) => {
      setIsSeeking(false);
      const time = f * duration;
      setElapsed(time);
      if (playerRef.current?.seekTo) {
        playerRef.current.seekTo(time, true);
      }
    },
    [duration],
  );

  /* ── Render ─────────────────────────────────────────────── */
  return (
    <div style={{ width: "100%", maxWidth: 480 }}>
      {/* ── Queue panel ────────────────────────────────────── */}
      <div
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{
          maxHeight: showQueue ? 280 : 0,
          opacity: showQueue ? 1 : 0,
          marginBottom: showQueue ? 8 : 0,
        }}
      >
        <div
          ref={queueRef}
          className="glass-queue overflow-y-auto"
          style={{
            borderRadius: 18,
            maxHeight: 272,
            padding: "6px 0",
          }}
        >
          {ALL_TRACKS.map((t, i) => (
            <button
              key={t.id}
              onClick={() => jumpToTrack(i)}
              className={`w-full flex items-center gap-3 px-4 py-2 text-left transition-colors hover:bg-white/10 ${
                i === trackIndex ? "bg-white/10" : ""
              }`}
            >
              <span className={`text-[11px] tabular-nums w-5 text-right shrink-0 ${
                i === trackIndex ? "text-white font-bold" : "text-white/35"
              }`}>
                {i + 1}
              </span>
              <span className={`text-[13px] truncate flex-1 ${
                i === trackIndex ? "text-white font-semibold" : "text-white/80"
              }`}>
                {t.title}
              </span>
              <span className="text-[11px] text-white/40 truncate max-w-[140px] text-right shrink-0">
                {t.artist}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* ── Player container ──────────────────────────────── */}
      <div className="relative">
        {/* ── YouTube Vinyl ── */}
        <div
          className="absolute z-10"
          style={{ left: 6, top: "50%", transform: "translateY(-50%)" }}
        >
          <div
            className="rounded-full overflow-hidden relative ring-1 ring-white/10"
            style={{
              width: 52,
              height: 52,
              animation: "spin 8s linear infinite",
              animationPlayState: isPlaying ? "running" : "paused",
            }}
          >
            {/* YouTube iframe — sized to fill the circle */}
            <div
              id="yt-player"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{ width: 200, height: 112 }}
            />
            {/* Spindle hole */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
              <div className="w-2.5 h-2.5 rounded-full bg-black/70 ring-2 ring-white/40" />
            </div>
          </div>
        </div>

        {/* ── Glass pill ── */}
        <div
          className="flex items-center glass"
          style={{
            borderRadius: 999,
            padding: "6px 14px 6px 6px",
            gap: 11,
          }}
        >
          {/* Spacer for vinyl */}
          <div style={{ width: 52, height: 52, flexShrink: 0 }} />

          {/* Title + seek + time */}
          <div className="flex-1 min-w-0">
            <p className="text-[13px] font-semibold truncate leading-tight">
              {track.title}
            </p>
            <p className="text-[11px] text-white/60 truncate leading-tight mt-0.5">
              {track.artist}
            </p>
            <div className="mt-0.5">
              <SeekBar
                fraction={displayFraction}
                onSeekStart={onSeekStart}
                onSeekMove={onSeekMove}
                onSeekEnd={onSeekEnd}
              />
            </div>
            <div className="flex justify-between -mt-1.5">
              <span className="text-[9.5px] tabular-nums text-white/45">
                {formatTime(elapsed)}
              </span>
              <span className="text-[9.5px] tabular-nums text-white/45">
                {formatTime(duration || track.duration)}
              </span>
            </div>
          </div>

          {/* Transport */}
          <div className="flex items-center shrink-0" style={{ gap: 2 }}>
            <button
              onClick={handlePrev}
              className="w-7 h-7 flex items-center justify-center text-white/60 hover:text-white transition-colors rounded-full"
              aria-label="Previous track"
            >
              <PrevIcon size={16} />
            </button>
            <button
              onClick={handlePlayPause}
              className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center transition-colors hover:bg-white/90"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <PauseIcon size={15} />
              ) : (
                <PlayIcon size={15} />
              )}
            </button>
            <button
              onClick={() => handleNext()}
              className="w-7 h-7 flex items-center justify-center text-white/60 hover:text-white transition-colors rounded-full"
              aria-label="Next track"
            >
              <NextIcon size={16} />
            </button>
            <button
              onClick={() => setShowQueue(q => !q)}
              className={`w-7 h-7 flex items-center justify-center transition-colors rounded-full ${
                showQueue ? "text-white" : "text-white/60 hover:text-white"
              }`}
              aria-label="Toggle queue"
            >
              <QueueIcon size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   YouTube IFrame API type stubs
   ═══════════════════════════════════════════════════════════════ */

declare global {
  interface Window {
    YT: typeof YT;
    onYouTubeIframeAPIReady: () => void;
  }
}

declare namespace YT {
  interface PlayerEvent {
    target: Player;
  }
  interface OnStateChangeEvent {
    target: Player;
    data: number;
  }
  interface OnErrorEvent {
    target: Player;
    data: number;
  }
  enum PlayerState {
    UNSTARTED = -1,
    ENDED = 0,
    PLAYING = 1,
    PAUSED = 2,
    BUFFERING = 3,
    CUED = 5,
  }
  class Player {
    constructor(
      elementId: string,
      options: {
        width?: number | string;
        height?: number | string;
        videoId?: string;
        playerVars?: Record<string, unknown>;
        events?: {
          onReady?: (e: PlayerEvent) => void;
          onStateChange?: (e: OnStateChangeEvent) => void;
          onError?: (e: OnErrorEvent) => void;
        };
      },
    );
    playVideo(): void;
    pauseVideo(): void;
    seekTo(seconds: number, allowSeekAhead: boolean): void;
    loadVideoById(videoId: string): void;
    getCurrentTime(): number;
    getDuration(): number;
    getPlayerState(): number;
    destroy(): void;
  }
}
