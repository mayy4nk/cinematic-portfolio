import { useEffect, useState, type RefObject } from 'react';

export interface VideoScrubOptions {
  sensitivity?: number;
}

export interface VideoScrubState {
  isInteractive: boolean;
  isReady: boolean;
  progress: number;
}

/**
 * Mouse-controlled horizontal video scrubbing hook.
 * - Tracks previous mouse X position and converts horizontal delta into a time offset.
 * - Clamps target time between 0 and video.duration.
 * - Prevents seek flooding by queuing the next seek on the native `seeked` event.
 * - Automatically disables scrubbing on mobile / touch devices and reduced-motion preferences.
 */
export function useVideoScrub(
  videoRef: RefObject<HTMLVideoElement | null>,
  { sensitivity = 0.8 }: VideoScrubOptions = {}
): VideoScrubState {
  const [isInteractive, setIsInteractive] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktopPointerQuery = window.matchMedia('(min-width: 768px) and (pointer: fine)');

    const evaluateInteractive = () => {
      setIsInteractive(!reducedMotionQuery.matches && desktopPointerQuery.matches);
    };

    evaluateInteractive();

    const onMediaChange = () => evaluateInteractive();
    reducedMotionQuery.addEventListener('change', onMediaChange);
    desktopPointerQuery.addEventListener('change', onMediaChange);

    const onLoadedMetadata = () => {
      setIsReady(Number.isFinite(video.duration) && video.duration > 0);
    };

    if (video.readyState >= 1 && Number.isFinite(video.duration) && video.duration > 0) {
      setIsReady(true);
    }

    video.addEventListener('loadedmetadata', onLoadedMetadata);
    video.addEventListener('canplay', onLoadedMetadata);

    return () => {
      reducedMotionQuery.removeEventListener('change', onMediaChange);
      desktopPointerQuery.removeEventListener('change', onMediaChange);
      video.removeEventListener('loadedmetadata', onLoadedMetadata);
      video.removeEventListener('canplay', onLoadedMetadata);
    };
  }, [videoRef]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isInteractive) return;

    let prevX: number | null = null;
    let targetTime = video.currentTime || 0;
    let isSeeking = false;
    let lastReportedProgress = -1;

    const performSeek = () => {
      if (!video.duration || !Number.isFinite(video.duration) || isSeeking) return;
      if (Math.abs(video.currentTime - targetTime) < 0.01) return;

      isSeeking = true;
      try {
        video.currentTime = targetTime;
      } catch {
        isSeeking = false;
      }
    };

    const handleSeeked = () => {
      isSeeking = false;
      if (video.duration && Number.isFinite(video.duration)) {
        const nextProgress = Math.max(0, Math.min(1, video.currentTime / video.duration));
        if (Math.abs(nextProgress - lastReportedProgress) > 0.015) {
          lastReportedProgress = nextProgress;
          setProgress(nextProgress);
        }
      }
      performSeek();
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (prevX === null) {
        prevX = event.clientX;
        return;
      }

      const delta = event.clientX - prevX;
      prevX = event.clientX;

      if (!video.duration || !Number.isFinite(video.duration)) return;

      const offset = (delta / Math.max(window.innerWidth, 1)) * sensitivity * video.duration;
      targetTime = Math.max(0, Math.min(video.duration, targetTime + offset));
      performSeek();
    };

    const handleMouseLeave = () => {
      prevX = null;
    };

    video.addEventListener('seeked', handleSeeked);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      video.removeEventListener('seeked', handleSeeked);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [videoRef, isInteractive, sensitivity]);

  return { isInteractive, isReady, progress };
}
