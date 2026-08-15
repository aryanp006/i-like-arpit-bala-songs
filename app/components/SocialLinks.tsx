export default function SocialLinks() {
  return (
    <div className="flex items-center gap-3">
      {/* Instagram */}
      <a
        href="https://www.instagram.com/arpitbala19?igsh=NGMxMXVwNHNxZ2N6"
        target="_blank"
        rel="noopener noreferrer"
        className="text-white hover:text-white/80 transition-colors"
        aria-label="Instagram"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      </a>

      {/* YouTube */}
      <a
        href="https://youtube.com/@arpitbaala?si=7ecsYrwkQzcMkeCU"
        target="_blank"
        rel="noopener noreferrer"
        className="text-white hover:text-white/80 transition-colors"
        aria-label="YouTube"
      >
        <svg width="20" height="18" viewBox="0 0 24 18" fill="currentColor">
          <path d="M23.5 3.5a3 3 0 0 0-2.1-2.1C19.5.8 12 .8 12 .8s-7.5 0-9.4.6A3 3 0 0 0 .5 3.5 31.5 31.5 0 0 0 0 9a31.5 31.5 0 0 0 .5 5.5 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.5 31.5 0 0 0 24 9a31.5 31.5 0 0 0-.5-5.5zM9.6 12.8V5.2L16 9l-6.4 3.8z" />
        </svg>
      </a>

      {/* Spotify */}
      <a
        href="https://open.spotify.com/artist/6qtADmCOQ6a9NlpMULzJj9?si=YY-Ndw2kSJGdLKlaiwLEPA&utm_source=copy-link&sci=spotify%3Acard-config%3A1zxFB3KaFsKt3NEUPRhbkp"
        target="_blank"
        rel="noopener noreferrer"
        className="text-white hover:text-white/80 transition-colors"
        aria-label="Spotify"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.6 0 12 0zm5.5 17.3c-.2.3-.6.4-1 .2-2.7-1.6-6-2-10-1.1-.4.1-.8-.1-.9-.5-.1-.4.1-.8.5-.9 4.3-1 8.1-.6 11.1 1.2.4.3.5.7.3 1.1zm1.5-3.3c-.3.4-.8.5-1.2.3-3-1.9-7.7-2.4-11.3-1.3-.5.1-1-.1-1.1-.6-.1-.5.1-1 .6-1.1 4.1-1.3 9.2-.7 12.7 1.5.4.2.5.8.3 1.2zm.1-3.4c-3.7-2.2-9.8-2.4-13.3-1.3-.5.2-1.1-.1-1.3-.6-.2-.5.1-1.1.6-1.3 4-1.2 10.7-1 14.9 1.5.5.3.6.9.4 1.4-.3.5-.9.6-1.3.3z" />
        </svg>
      </a>
    </div>
  );
}
