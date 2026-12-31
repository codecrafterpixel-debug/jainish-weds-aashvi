import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { MEDIA } from '../config/weddingConfig';
import { useLanguage } from '../context/LanguageContext';

const LEAVE_MS = 1100;
const EARLY_END_SECONDS = 0.35;
const STALL_TIMEOUT_MS = 12000;

function isSlowConnection(): boolean {
  const conn = (navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string; downlink?: number };
  }).connection;
  return Boolean(
    conn?.saveData || ['slow-2g', '2g'].includes(conn?.effectiveType || '')
  );
}

interface IntroVideoProps {
  onStart: () => void;
  onReveal: () => void;
  onDone: () => void;
}

export function IntroVideo({ onStart, onReveal, onDone }: IntroVideoProps) {
  const { copy } = useLanguage();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [phase, setPhase] = useState<'ready' | 'playing' | 'leaving'>('ready');
  const [usePosterOnly, setUsePosterOnly] = useState(isSlowConnection);
  const doneRef = useRef(false);
  const errorRef = useRef(false);
  const leaveTimerRef = useRef(0);
  const stallTimerRef = useRef(0);
  const lastProgressRef = useRef(0);
  const lastTimeRef = useRef(0);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add('intro-active');
    window.scrollTo(0, 0);
    errorRef.current = false;

    const el = videoRef.current;
    if (el && !el.getAttribute('src')) {
      el.src = MEDIA.introVideo;
      el.load();
    }

    return () => {
      html.classList.remove('intro-active');
      window.clearTimeout(leaveTimerRef.current);
      window.clearInterval(stallTimerRef.current);
      el?.pause();
    };
  }, []);

  useEffect(() => {
    if (phase !== 'playing') return;
    const onVisibility = () => {
      const el = videoRef.current;
      if (!el || doneRef.current) return;
      lastProgressRef.current = performance.now();
      if (document.hidden) el.pause();
      else el.play().catch(() => finish());
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [phase]);

  function finish() {
    if (doneRef.current) return;
    doneRef.current = true;
    window.clearInterval(stallTimerRef.current);
    videoRef.current?.pause();
    setPhase('leaving');
    window.scrollTo(0, 0);
    onReveal();
    leaveTimerRef.current = window.setTimeout(() => {
      onDone();
      document.getElementById('hero-heading')?.focus({ preventScroll: true });
    }, LEAVE_MS);
  }

  async function handleTap() {
    if (phase !== 'ready' || doneRef.current) return;
    onStart();
    const el = videoRef.current;
    if (usePosterOnly || !el || errorRef.current) {
      finish();
      return;
    }

    setPhase('playing');
    lastProgressRef.current = performance.now();
    lastTimeRef.current = el.currentTime;
    stallTimerRef.current = window.setInterval(() => {
      if (document.hidden) {
        lastProgressRef.current = performance.now();
        return;
      }
      if (el.currentTime > lastTimeRef.current + 0.05) {
        lastTimeRef.current = el.currentTime;
        lastProgressRef.current = performance.now();
      }
      if (performance.now() - lastProgressRef.current >= STALL_TIMEOUT_MS) {
        finish();
      }
    }, 250);

    try {
      await el.play();
    } catch {
      finish();
    }
  }

  function handleTimeUpdate() {
    const el = videoRef.current;
    if (!el) return;
    if (el.currentTime > lastTimeRef.current + 0.05) {
      lastTimeRef.current = el.currentTime;
      lastProgressRef.current = performance.now();
    }
    if (el.duration && el.duration - el.currentTime <= EARLY_END_SECONDS) {
      finish();
    }
  }

  function handleError() {
    const el = videoRef.current;
    if (!el || !el.getAttribute('src') || !el.error) return;
    errorRef.current = true;
    if (phase === 'playing') finish();
    else setUsePosterOnly(true);
  }

  return (
    <div
      className={`intro-video is-${phase}`}
      style={{ '--intro-leave': `${LEAVE_MS}ms` } as CSSProperties}
    >
      {usePosterOnly ? (
        <img className="intro-video-clip" src={MEDIA.introPoster} alt="" />
      ) : (
        <video
          ref={videoRef}
          className="intro-video-clip"
          src={MEDIA.introVideo}
          poster={MEDIA.introPoster}
          preload="auto"
          muted
          playsInline
          disablePictureInPicture
          controls={false}
          onTimeUpdate={handleTimeUpdate}
          onEnded={finish}
          onError={handleError}
          aria-hidden="true"
        />
      )}
      {phase === 'ready' && (
        <button
          type="button"
          className="intro-video-tap"
          onClick={handleTap}
          aria-label="Tap to open the invitation"
        >
          <span className="intro-video-prompt" aria-hidden="true">
            <span className="intro-video-label">{copy.tapToOpen}</span>
          </span>
        </button>
      )}
    </div>
  );
}
