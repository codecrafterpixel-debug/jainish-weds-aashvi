interface MusicControlProps {
  playing: boolean;
  available: boolean;
  onToggle: () => void;
  playLabel?: string;
  pauseLabel?: string;
}

export function MusicControl({
  playing,
  available,
  onToggle,
  playLabel = 'Play background music',
  pauseLabel = 'Pause background music',
}: MusicControlProps) {
  if (!available) return null;

  return (
    <button
      className="music-control"
      onClick={onToggle}
      aria-label={playing ? pauseLabel : playLabel}
      aria-pressed={playing}
    >
      <svg className="music-symbol" viewBox="0 0 32 32" aria-hidden="true">
        <path
          className="music-note"
          d="M17.5 7.2v12.2a4.2 4.2 0 1 1-1.7-3.35V9.6l9-2.1v8.7a4.2 4.2 0 1 1-1.7-3.35V5.3z"
        />
        <g className="music-levels">
          <path d="M6.5 8.5v3" />
          <path d="M9.5 7v6" />
          <path d="M12.5 9v2" />
        </g>
      </svg>
    </button>
  );
}
