import { useEffect, useRef, useState } from 'react';
import {
  isWeddingOnly,
  MEDIA,
  REQUIRED_FONTS,
  routeInfo,
} from './config/weddingConfig';
import { BasicFallback } from './components/BasicFallback';
import { Celebrations } from './components/Celebrations';
import { FamilyCompliments } from './components/FamilyCompliments';
import { IntroVideo } from './components/IntroVideo';
import { useLanguage } from './context/LanguageContext';
import { LanguageSwitch } from './components/LanguageSwitch';
import { MusicControl } from './components/MusicControl';
import { OurFamilies } from './components/OurFamilies';
import { PortraitHero } from './components/PortraitHero';
import { SaveTheDate } from './components/SaveTheDate';
import { SectionMotion } from './components/SectionMotion';
import { ThankYou } from './components/ThankYou';
import { WeddingStage } from './components/WeddingStage';

const HERO_PRELOAD_IMAGES = [
  MEDIA.monogram,
  ...['base', 'lantern', 'drape-l', 'drape-r', 'vines-l', 'vines-r'].map((layer) =>
    MEDIA.heroArchLayer(layer)
  ),
];

function doubleRaf(): Promise<void> {
  return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
}

async function loadRequiredFonts(): Promise<void> {
  await Promise.all(
    REQUIRED_FONTS.map(async ([font, text]) => {
      const loaded = await document.fonts.load(font, text);
      if (!loaded.length) throw new Error(`Font unavailable: ${font}`);
    })
  );
  await document.fonts.ready;
}

function usePreload(disabled = false) {
  const [ready, setReady] = useState(false);
  const [heroReady, setHeroReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    if (disabled) return;
    let cancelled = false;
    let posterDone = false;
    let heroDone = false;
    const imgs: HTMLImageElement[] = [];

    setReady(false);
    setHeroReady(false);
    setFailed(!navigator.onLine);

    const onOffline = () => {
      if (!cancelled) setFailed(true);
    };
    window.addEventListener('offline', onOffline);

    const loadImg = (src: string, fetchPriority: 'high' | 'low') =>
      new Promise<void>((resolve, reject) => {
        const img = new Image();
        imgs.push(img);
        img.fetchPriority = fetchPriority;
        img.onload = () => {
          img
            .decode()
            .then(() => (img.naturalWidth ? resolve() : reject(new Error('Empty image'))))
            .catch(reject);
        };
        img.onerror = () => reject(new Error(`Image failed: ${src}`));
        img.src = src;
      });

    const timeout = window.setTimeout(() => {
      if (!cancelled) setFailed(true);
    }, 15000);

    const checkAll = () => {
      if (posterDone && heroDone) {
        window.clearTimeout(timeout);
        setFailed(false);
      }
    };

    const fail = () => {
      if (!cancelled) setFailed(true);
    };

    loadImg(MEDIA.introPoster, 'high')
      .then(async () => {
        if (cancelled) return;
        await doubleRaf();
        if (!cancelled) {
          posterDone = true;
          setReady(true);
          checkAll();
        }
      })
      .catch(fail);

    Promise.all([
      ...HERO_PRELOAD_IMAGES.map((src) => loadImg(src, 'low')),
      loadRequiredFonts(),
    ])
      .then(() => {
        if (!cancelled) {
          heroDone = true;
          setHeroReady(true);
          checkAll();
        }
      })
      .catch(fail);

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
      window.removeEventListener('offline', onOffline);
      imgs.forEach((img) => {
        img.onload = null;
        img.onerror = null;
        img.removeAttribute('src');
      });
    };
  }, [nonce, disabled]);

  return { ready, heroReady, failed, retry: () => setNonce((n) => n + 1) };
}

const FADE_MS = 2000;

export function InvitationApp() {
  const { copy } = useLanguage();
  const [audioAvailable, setAudioAvailable] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [invitationOpen, setInvitationOpen] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [dateRevealed, setDateRevealed] = useState(false);
  const [userStarted, setUserStarted] = useState(false);
  const [fallbackMode, setFallbackMode] = useState(false);
  const preload = usePreload(fallbackMode);

  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'none';
    audio.src = `${MEDIA.bgmAudio}#t=${MEDIA.bgmStartSeconds}`;
    audio.loop = false;

    const ensureOffset = () => {
      if (audio.currentTime < MEDIA.bgmStartSeconds) {
        audio.currentTime = MEDIA.bgmStartSeconds;
      }
    };
    const onEnded = () => {
      audio.currentTime = MEDIA.bgmStartSeconds;
      audio.play().catch(() => setAudioPlaying(false));
    };
    const onCanPlay = () => setAudioAvailable(true);
    const onError = () => {
      setAudioAvailable(false);
      setAudioPlaying(false);
    };

    audio.addEventListener('loadedmetadata', ensureOffset);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('canplay', onCanPlay, { once: true });
    audio.addEventListener('error', onError);
    audio.volume = MEDIA.bgmVolume;
    audioRef.current = audio;
    if (audio.readyState >= 2) setAudioAvailable(true);

    return () => {
      audio.pause();
      audio.src = '';
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Tab') document.body.classList.add('keyboard-navigation');
    };
    const onPointer = () => document.body.classList.remove('keyboard-navigation');
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onPointer);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onPointer);
      document.body.classList.remove('keyboard-navigation');
    };
  }, []);

  useEffect(() => {
    const pauseAudio = () => {
      audioRef.current?.pause();
      setAudioPlaying(false);
    };
    const onVis = () => {
      if (document.hidden) pauseAudio();
    };
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('pagehide', pauseAudio);
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pagehide', pauseAudio);
    };
  }, []);

  function fadeInAudio() {
    const audio = audioRef.current;
    if (!audio || !audio.paused) return;
    if (audio.readyState >= 1 && audio.currentTime < MEDIA.bgmStartSeconds) {
      audio.currentTime = MEDIA.bgmStartSeconds;
    }
    audio.volume = 0;
    audio
      .play()
      .then(() => {
        setAudioPlaying(true);
        const start = performance.now();
        const tick = (now: number) => {
          if (audio.paused) return;
          const t = Math.min(1, (now - start) / FADE_MS);
          audio.volume = MEDIA.bgmVolume * t * t * (3 - 2 * t);
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      })
      .catch(() => {
        audio.volume = MEDIA.bgmVolume;
        setAudioPlaying(false);
      });
  }

  useEffect(() => {
    if (!preload.ready || fallbackMode || !userStarted) return;
    const events = ['pointerdown', 'keydown', 'touchstart', 'wheel'];
    const onInteract = () => {
      events.forEach((ev) => window.removeEventListener(ev, onInteract));
      fadeInAudio();
    };
    events.forEach((ev) => window.addEventListener(ev, onInteract, { passive: true }));
    return () => events.forEach((ev) => window.removeEventListener(ev, onInteract));
  }, [preload.ready, fallbackMode, userStarted]);

  async function toggleAudio() {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = MEDIA.bgmVolume;
    if (audioPlaying) {
      audio.pause();
      setAudioPlaying(false);
    } else {
      try {
        await audio.play();
        setAudioPlaying(true);
      } catch {
        setAudioPlaying(false);
      }
    }
  }

  function handleRetry() {
    setInvitationOpen(false);
    setIntroDone(false);
    setDateRevealed(false);
    setFallbackMode(false);
    preload.retry();
  }

  if (fallbackMode) {
    return <BasicFallback onRetry={handleRetry} />;
  }

  if (!preload.ready || (introDone && !preload.heroReady)) {
    return (
      <div className="startup-loader">
        <div>
          <p role="status" aria-live="polite">
            Loading...
          </p>
          {preload.failed && (
            <>
              <p className="startup-help">
                Taking longer than expected. You can retry or view the invitation details.
              </p>
              <button type="button" onClick={handleRetry}>
                Retry loading
              </button>
              <button type="button" onClick={() => setFallbackMode(true)}>
                View invitation details
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <>
      <LanguageSwitch />
      {!introDone && (
        <IntroVideo
          onStart={() => {
            setUserStarted(true);
            fadeInAudio();
          }}
          onReveal={() => setInvitationOpen(true)}
          onDone={() => setIntroDone(true)}
        />
      )}
      {preload.heroReady && (
        <div
          data-side={routeInfo.side}
          data-mode={routeInfo.mode}
          className={invitationOpen ? 'site-shell invitation-open' : 'site-shell'}
        >
          <SectionMotion />
          <main className={dateRevealed ? undefined : 'awaiting-date-reveal'}>
            <PortraitHero />
            <OurFamilies />
            <div className="invitation-floral-join" aria-hidden="true">
              <img src={MEDIA.floralTransition} alt="" loading="lazy" decoding="async" />
            </div>
            <SaveTheDate onFullyOpened={() => setDateRevealed(true)} />
            <div className="invitation-floral-join curtain-celebration-join" aria-hidden="true">
              <img src={MEDIA.floralTransition} alt="" loading="lazy" decoding="async" />
            </div>
            <div
              className={
                isWeddingOnly
                  ? 'events-shared-scene wedding-only-events'
                  : 'events-shared-scene'
              }
            >
              <div className="events-shared-backdrop" aria-hidden="true">
                <img src={MEDIA.celebrationsBg} alt="" loading="lazy" />
              </div>
              {!isWeddingOnly && <Celebrations />}
              <WeddingStage />
            </div>
            <FamilyCompliments />
            <ThankYou />
          </main>
          <MusicControl
            available={audioAvailable}
            playing={audioPlaying}
            onToggle={toggleAudio}
            playLabel={copy.musicPlay}
            pauseLabel={copy.musicPause}
          />
        </div>
      )}
    </>
  );
}
