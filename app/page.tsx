import Clock from "./components/Clock";
import ListenerCount from "./components/ListenerCount";
import SocialLinks from "./components/SocialLinks";
import PlayerShell from "./components/PlayerShell";
import HeroAmbient from "./components/HeroAmbient";

/* ── Grain overlay data-URI ─────────────────────────────────── */
const GRAIN_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

export default function Home() {
  return (
    <main className="relative flex min-h-dvh flex-1 flex-col items-center justify-between overflow-hidden">
      {/* ── 1. Fixed background ──────────────────────────────── */}
      <div className="fixed inset-0 -z-20 hero-bg bg-cover bg-center" />
      <div className="fixed inset-0 -z-20 bg-gradient-to-b from-black/35 via-transparent to-black/80" />

      {/* ── 1b. Ambient animation overlay ─────────────────────── */}
      <HeroAmbient />

      {/* ── 1c. Decorative album art — left & right ──────────── */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/bg/art-heart.jpg"
        alt=""
        aria-hidden="true"
        className="hero-art hero-art-left"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/bg/art-doves.png"
        alt=""
        aria-hidden="true"
        className="hero-art hero-art-right"
      />

      {/* ── 2. Fixed grain overlay ───────────────────────────── */}
      <div
        className="fixed inset-0 -z-10 pointer-events-none"
        style={{
          backgroundImage: GRAIN_SVG,
          backgroundRepeat: "repeat",
          mixBlendMode: "overlay",
          opacity: 0.3,
        }}
      />

      {/* ── 3. Fixed top row ─────────────────────────────────── */}
      <div
        className="fixed z-30 grid items-center"
        style={{
          top: "max(1.3rem, env(safe-area-inset-top))",
          left: "max(1.75rem, env(safe-area-inset-left))",
          right: "max(1.75rem, env(safe-area-inset-right))",
          gridTemplateColumns: "1fr auto 1fr",
        }}
      >
        <div className="justify-self-start">
          <Clock />
        </div>
        <ListenerCount />
        <div className="justify-self-end">
          <SocialLinks />
        </div>
      </div>

      {/* ── 3b. Centered Hindi title ────────────────────────── */}
      <div className="flex-1 flex items-center justify-center z-10 hero-title-wrap">
        <h1 className="hero-title select-none">
          अर्पित बाला
        </h1>
      </div>

      {/* ── 4. Player — bottom-anchored ──────────────────────── */}
      <div className="w-full flex justify-center z-20 hero-player-wrap">
        <PlayerShell />
      </div>

      {/* ── 5. Credit ────────────────────────────────────────── */}
      <a
        href="https://www.instagram.com/peaxe.codex?igsh=MW0wOWtvdDltYnV3dA==&igsi=MW0wOWtvdDltYnV3dA=="
        target="_blank"
        rel="noopener noreferrer"
        className="fixed z-30 text-white/30 hover:text-white/60 transition-colors"
        style={{ bottom: "max(0.6rem, env(safe-area-inset-bottom))", right: "max(0.8rem, env(safe-area-inset-right))", fontSize: "7px", letterSpacing: "0.03em" }}
      >
        @peaxe.codex
      </a>
    </main>
  );
}
