import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { COUPLE_DISPLAY } from '../config/weddingConfig';
import { InvitationApp } from '../App';

const inIframe = window.self !== window.top;
const desktopQuery = '(min-width: 481px), (orientation: landscape)';

export function PhonePreview() {
  const [showFrame, setShowFrame] = useState(
    () => !inIframe && window.matchMedia(desktopQuery).matches
  );
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    if (!showFrame || !frameRef.current) return;
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        if (frameRef.current) setScale(frameRef.current.clientWidth / 390);
      })
    );
    let lastWidth = frameRef.current.clientWidth;
    const ro = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width !== lastWidth) {
        lastWidth = entry.contentRect.width;
        setScale(lastWidth / 390);
      }
    });
    ro.observe(frameRef.current);
    return () => ro.disconnect();
  }, [showFrame]);

  useEffect(() => {
    if (inIframe) return;
    const mq = window.matchMedia(desktopQuery);
    let lastWidth = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth !== lastWidth) {
        lastWidth = window.innerWidth;
        setShowFrame(mq.matches);
      }
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!inIframe) return;
    document.documentElement.classList.add('phone-viewport');

    let dragging = false;
    let moved = false;
    let lastY = 0;
    let lastT = 0;
    let velocity = 0;
    let rafId = 0;

    const onDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        e.pointerType !== 'mouse' ||
        e.button !== 0 ||
        document.querySelector('.gate-opener,.intro-video') ||
        target?.closest('a,button,input,textarea,select,label,[role="button"]')
      ) {
        return;
      }
      cancelAnimationFrame(rafId);
      dragging = true;
      moved = false;
      lastY = e.clientY;
      lastT = performance.now();
      velocity = 0;
    };

    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const now = performance.now();
      const dy = lastY - e.clientY;
      if (!moved && Math.abs(dy) < 4) return;
      moved = true;
      e.preventDefault();
      window.scrollBy({ top: dy, behavior: 'instant' as ScrollBehavior });
      velocity = dy / Math.max(1, now - lastT);
      lastY = e.clientY;
      lastT = now;
    };

    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      if (
        !moved ||
        performance.now() - lastT > 100 ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return;
      }
      let prev = performance.now();
      const glide = (now: number) => {
        const dt = Math.min(now - prev, 32);
        prev = now;
        window.scrollBy({ top: velocity * dt, behavior: 'instant' as ScrollBehavior });
        velocity *= Math.exp(-dt / 180);
        if (Math.abs(velocity) > 0.015) rafId = requestAnimationFrame(glide);
      };
      rafId = requestAnimationFrame(glide);
    };

    const onClickCapture = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    };

    const preventDrag = (e: DragEvent) => e.preventDefault();
    const cancelMomentum = () => cancelAnimationFrame(rafId);

    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove, { passive: false });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    window.addEventListener('blur', onUp);
    window.addEventListener('click', onClickCapture, true);
    window.addEventListener('dragstart', preventDrag);
    window.addEventListener('wheel', cancelMomentum, { passive: true });

    return () => {
      cancelMomentum();
      document.documentElement.classList.remove('phone-viewport');
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      window.removeEventListener('blur', onUp);
      window.removeEventListener('click', onClickCapture, true);
      window.removeEventListener('dragstart', preventDrag);
      window.removeEventListener('wheel', cancelMomentum);
    };
  }, []);

  if (showFrame) {
    return (
      <div className="mobile-presentation">
        <div className="invitation-phone" ref={frameRef}>
          <iframe
            style={{ transform: `scale(${scale})` }}
            src={window.location.pathname + window.location.search + window.location.hash}
            title={`${COUPLE_DISPLAY} wedding invitation`}
            allow="autoplay"
          />
        </div>
        <p className="phone-scroll-hint">Scroll or drag to explore</p>
      </div>
    );
  }

  return <InvitationApp />;
}
