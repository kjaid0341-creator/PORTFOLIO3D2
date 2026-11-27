import { useCallback, useEffect, useRef, useState } from 'react';

const VIDEO_URL =
  '/assets/aistudio/kling_20261127_VIDEO_animate__5667_0_17a32467.mp4';
const SENSITIVITY = 0.8;

export function BackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prevXRef = useRef<number | null>(null);
  const targetTimeRef = useRef<number>(0);
  const isSeekingRef = useRef<boolean>(false);
  const [scrimOpacity, setScrimOpacity] = useState(0.22);

  const performSeek = useCallback((video: HTMLVideoElement) => {
    if (!Number.isFinite(video.duration) || video.duration <= 0) return;

    const clamped = Math.max(0, Math.min(video.duration, targetTimeRef.current));
    targetTimeRef.current = clamped;

    if (!isSeekingRef.current) {
      isSeekingRef.current = true;
      video.currentTime = clamped;
    }
  }, []);

  const handleSeeked = useCallback(() => {
    const video = videoRef.current;
    isSeekingRef.current = false;

    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;

    if (Math.abs(video.currentTime - targetTimeRef.current) > 0.015) {
      isSeekingRef.current = true;
      video.currentTime = targetTimeRef.current;
    }
  }, []);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const video = videoRef.current;
      if (!video || !Number.isFinite(video.duration) || video.duration <= 0) {
        prevXRef.current = event.clientX;
        return;
      }

      if (prevXRef.current === null) {
        prevXRef.current = event.clientX;
        return;
      }

      const delta = event.clientX - prevXRef.current;
      prevXRef.current = event.clientX;

      if (delta === 0 || window.innerWidth === 0) return;

      const timeOffset = (delta / window.innerWidth) * SENSITIVITY * video.duration;
      targetTimeRef.current = Math.max(
        0,
        Math.min(video.duration, targetTimeRef.current + timeOffset)
      );

      performSeek(video);
    };

    const handleScroll = () => {
      const vh = window.innerHeight || 800;
      const progress = Math.min(1, Math.max(0, window.scrollY / (vh * 0.75)));
      setScrimOpacity(0.22 + progress * 0.68);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [performSeek]);

  return (
    <>
      <video
        ref={videoRef}
        src={VIDEO_URL}
        muted
        playsInline
        preload="auto"
        onSeeked={handleSeeked}
        aria-hidden="true"
        className="fixed inset-0 z-0 h-full w-full object-cover object-[70%_center] pointer-events-none select-none"
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-gradient-to-b from-black/35 via-black/45 to-[#0A0A0A] transition-opacity duration-300"
        style={{ opacity: scrimOpacity }}
      />
    </>
  );
}
