import { ArrowDown, Pause, Play, RotateCcw } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { HERO_CHAPTERS, HERO_VIDEO_URL } from '../data/motorcycle';

interface HeroVideoSectionProps {
  onExploreClick: () => void;
}

/**
 * Piecewise easing curve that maps scroll progress [0..1] to video time [0..1].
 * Preserves and elongates the final rolling-forward seconds (video 0.72..1.0)
 * across the closing 36% of scroll travel so the motion lingers cinematically.
 */
function mapScrollToVideoProgress(scrollProgress: number): number {
  const p = Math.max(0, Math.min(1, scrollProgress));
  if (p <= 0.64) {
    return (p / 0.64) * 0.72;
  }
  const tail = (p - 0.64) / 0.36;
  return 0.72 + tail * 0.28;
}

function formatTimecode(seconds: number): string {
  const clamped = Math.max(0, seconds);
  const whole = Math.floor(clamped);
  const tenths = Math.floor((clamped - whole) * 10);
  return `00:${whole.toString().padStart(2, '0')}.${tenths}`;
}

export function HeroVideoSection({ onExploreClick }: HeroVideoSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [videoSrc, setVideoSrc] = useState<string>('');
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [isReady, setIsReady] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<boolean>(false);
  const [duration, setDuration] = useState<number>(10);
  const [retryCount, setRetryCount] = useState<number>(0);

  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [currentTimeDisplay, setCurrentTimeDisplay] = useState<number>(0);
  const [isPlayingPreview, setIsPlayingPreview] = useState<boolean>(false);

  const targetScrollRef = useRef<number>(0);
  const currentVideoNormRef = useRef<number>(0);
  const isSeekingRef = useRef<boolean>(false);
  const pendingTimeRef = useRef<number | null>(null);
  const durationRef = useRef<number>(10);
  const isPlayingPreviewRef = useRef<boolean>(false);
  const objectUrlRef = useRef<string | null>(null);
  const lastUiSyncRef = useRef<number>(0);

  isPlayingPreviewRef.current = isPlayingPreview;

  // Load the exact GitHub MP4 video as a typed video/mp4 Blob for instant reverse/forward scrubbing
  // with a real byte-accurate loading bar, and automatic fallback to direct URL streaming.
  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    setLoadError(false);
    setIsReady(false);
    setLoadProgress(0);

    async function loadVideoAsset() {
      // GitHub's /raw/ 302 redirect omits Access-Control-Allow-Origin for fetch(),
      // while the resolved raw.githubusercontent.com endpoint serves the exact same bytes with ACAO: *.
      const corsStreamUrl = HERO_VIDEO_URL.replace(
        'https://github.com/',
        'https://raw.githubusercontent.com/'
      ).replace('/raw/', '/');

      try {
        const response = await fetch(corsStreamUrl, {
          mode: 'cors',
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const contentLengthHeader = response.headers.get('content-length');
        const totalBytes = contentLengthHeader ? parseInt(contentLengthHeader, 10) : 0;

        if (!response.body) {
          const blob = await response.blob();
          if (cancelled) return;
          const typedBlob = new Blob([blob], { type: 'video/mp4' });
          const nextUrl = URL.createObjectURL(typedBlob);
          if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
          objectUrlRef.current = nextUrl;
          setLoadProgress(100);
          setVideoSrc(nextUrl);
          return;
        }

        const reader = response.body.getReader();
        const chunks: BlobPart[] = [];
        let receivedBytes = 0;

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          if (cancelled) return;
          if (value) {
            chunks.push(value);
            receivedBytes += value.byteLength;
            if (totalBytes > 0) {
              setLoadProgress(Math.min(99, Math.round((receivedBytes / totalBytes) * 100)));
            } else {
              // Estimate smoothly around known 3.1MB size when header is stripped
              setLoadProgress(Math.min(95, Math.round((receivedBytes / 3107237) * 100)));
            }
          }
        }

        if (cancelled) return;
        const videoBlob = new Blob(chunks, { type: 'video/mp4' });
        const nextUrl = URL.createObjectURL(videoBlob);
        if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
        objectUrlRef.current = nextUrl;
        setLoadProgress(100);
        setVideoSrc(nextUrl);
      } catch (err) {
        if (cancelled) return;
        if (err instanceof DOMException && err.name === 'AbortError') return;
        // Seamless fallback directly to the exact user-provided video URL
        setLoadProgress(100);
        setVideoSrc(HERO_VIDEO_URL);
      }
    }

    loadVideoAsset();

    return () => {
      cancelled = true;
      controller.abort();
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
        objectUrlRef.current = null;
      }
    };
  }, [retryCount]);

  // Perform guarded currentTime seeks respecting browser decoder state
  const requestSeek = useCallback((desiredTime: number) => {
    const video = videoRef.current;
    if (!video || !durationRef.current || Number.isNaN(desiredTime)) return;

    const maxSafeTime = Math.max(0, durationRef.current - 0.04);
    const clamped = Math.max(0, Math.min(maxSafeTime, desiredTime));

    if (isSeekingRef.current || video.seeking) {
      pendingTimeRef.current = clamped;
      return;
    }

    if (Math.abs(video.currentTime - clamped) < 0.025) {
      return;
    }

    isSeekingRef.current = true;
    try {
      video.currentTime = clamped;
    } catch {
      isSeekingRef.current = false;
    }
  }, []);

  // Wire video metadata, ready state, seeked queue, and iOS unlock
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoSrc) return;

    const onLoadedMetadata = () => {
      if (video.duration && Number.isFinite(video.duration)) {
        durationRef.current = video.duration;
        setDuration(video.duration);
      }
      // Prime first frame on mobile Safari/Chrome
      const initialTarget = mapScrollToVideoProgress(targetScrollRef.current) * durationRef.current;
      requestSeek(initialTarget);
    };

    const onCanPlay = () => {
      setIsReady(true);
      setLoadError(false);
    };

    const onLoadedData = () => {
      setIsReady(true);
      setLoadError(false);
    };

    const onSeeking = () => {
      isSeekingRef.current = true;
    };

    const onSeeked = () => {
      isSeekingRef.current = false;
      if (pendingTimeRef.current !== null) {
        const next = pendingTimeRef.current;
        pendingTimeRef.current = null;
        if (Math.abs(video.currentTime - next) >= 0.025) {
          isSeekingRef.current = true;
          try {
            video.currentTime = next;
          } catch {
            isSeekingRef.current = false;
          }
        }
      }
    };

    const onEnded = () => {
      setIsPlayingPreview(false);
    };

    const onError = () => {
      // If object URL failed unexpectedly, try direct exact GitHub URL once
      if (videoSrc !== HERO_VIDEO_URL) {
        setVideoSrc(HERO_VIDEO_URL);
        return;
      }
      setLoadError(true);
      setIsReady(false);
    };

    video.addEventListener('loadedmetadata', onLoadedMetadata);
    video.addEventListener('loadeddata', onLoadedData);
    video.addEventListener('canplay', onCanPlay);
    video.addEventListener('seeking', onSeeking);
    video.addEventListener('seeked', onSeeked);
    video.addEventListener('ended', onEnded);
    video.addEventListener('error', onError);

    // Ensure mobile browsers load immediately
    video.load();

    // iOS Safari frame decoding unlock on first touch/pointer
    const unlockMobile = () => {
      if (video.readyState < 2) {
        const p = video.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            if (!isPlayingPreviewRef.current) {
              video.pause();
            }
          }).catch(() => {});
        }
      }
    };
    window.addEventListener('touchstart', unlockMobile, { once: true, passive: true });
    window.addEventListener('pointerdown', unlockMobile, { once: true, passive: true });

    return () => {
      video.removeEventListener('loadedmetadata', onLoadedMetadata);
      video.removeEventListener('loadeddata', onLoadedData);
      video.removeEventListener('canplay', onCanPlay);
      video.removeEventListener('seeking', onSeeking);
      video.removeEventListener('seeked', onSeeked);
      video.removeEventListener('ended', onEnded);
      video.removeEventListener('error', onError);
      window.removeEventListener('touchstart', unlockMobile);
      window.removeEventListener('pointerdown', unlockMobile);
    };
  }, [videoSrc, requestSeek]);

  // Track scroll progress within the tall sticky hero runway and sync video currentTime smoothly
  useEffect(() => {
    const updateScrollTarget = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const scrollableDistance = Math.max(1, section.offsetHeight - window.innerHeight);
      const rawProgress = Math.max(0, Math.min(1, -rect.top / scrollableDistance));

      // Scrolling cancels manual preview playback so scroll always wins
      if (
        isPlayingPreviewRef.current &&
        Math.abs(rawProgress - targetScrollRef.current) > 0.008
      ) {
        videoRef.current?.pause();
        setIsPlayingPreview(false);
      }

      targetScrollRef.current = rawProgress;
    };

    updateScrollTarget();
    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    window.addEventListener('resize', updateScrollTarget, { passive: true });

    let rafId = 0;

    const tick = (now: number) => {
      const video = videoRef.current;
      const dur = durationRef.current || 10;

      if (video && isPlayingPreviewRef.current) {
        const norm = Math.min(1, video.currentTime / Math.max(0.1, dur));
        currentVideoNormRef.current = norm;
        if (now - lastUiSyncRef.current > 60) {
          lastUiSyncRef.current = now;
          setCurrentTimeDisplay(video.currentTime);
        }
      } else {
        const targetVideoNorm = mapScrollToVideoProgress(targetScrollRef.current);
        const delta = targetVideoNorm - currentVideoNormRef.current;

        // Weighty interpolation for buttery scroll forward & reverse
        if (Math.abs(delta) > 0.0008) {
          currentVideoNormRef.current += delta * 0.16;
        } else {
          currentVideoNormRef.current = targetVideoNorm;
        }

        if (video && video.readyState >= 1) {
          const desiredTime = currentVideoNormRef.current * dur;
          requestSeek(desiredTime);
        }

        if (now - lastUiSyncRef.current > 48) {
          lastUiSyncRef.current = now;
          setScrollProgress(targetScrollRef.current);
          setCurrentTimeDisplay(currentVideoNormRef.current * dur);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('resize', updateScrollTarget);
    };
  }, [requestSeek]);

  const togglePreviewPlayback = () => {
    const video = videoRef.current;
    if (!video || !isReady) return;

    if (isPlayingPreview) {
      video.pause();
      setIsPlayingPreview(false);
    } else {
      if (video.currentTime >= Math.max(0, durationRef.current - 0.15)) {
        video.currentTime = 0;
        currentVideoNormRef.current = 0;
      }
      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => setIsPlayingPreview(true))
          .catch(() => setIsPlayingPreview(false));
      } else {
        setIsPlayingPreview(true);
      }
    }
  };

  const handleRestartScroll = () => {
    const video = videoRef.current;
    if (video) {
      video.pause();
      setIsPlayingPreview(false);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeChapter = useMemo(() => {
    const effectiveProgress = isPlayingPreview
      ? Math.min(1, currentTimeDisplay / Math.max(0.1, duration))
      : scrollProgress;
    return (
      HERO_CHAPTERS.find(
        (c) => effectiveProgress >= c.start && effectiveProgress <= c.end
      ) ?? HERO_CHAPTERS[HERO_CHAPTERS.length - 1]
    );
  }, [scrollProgress, isPlayingPreview, currentTimeDisplay, duration]);

  // Smooth compositor-only headline choreography driven by scroll progress
  const introOpacity = Math.max(0, Math.min(1, 1 - scrollProgress / 0.28));
  const introTranslateY = scrollProgress * -110;
  const rolloutVisible = scrollProgress > 0.72 && !isPlayingPreview;
  const displayProgressRatio = isPlayingPreview
    ? Math.min(1, currentTimeDisplay / Math.max(0.1, duration))
    : currentVideoNormRef.current;

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="VELOCITY X cinematic hero"
      className="relative h-[380vh] md:h-[460vh] bg-[#060709]"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#060709]">
        {/* Full-screen HTML video controlled via currentTime scroll synchronization */}
        <video
          ref={videoRef}
          src={videoSrc || undefined}
          muted
          playsInline
          preload="auto"
          disableRemotePlayback
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 filter contrast-[1.06] brightness-[0.95] saturate-[1.06] ${
            isReady ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Measured cinematic contrast scrims (edges + bottom for crisp legibility) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#060709]/65 via-transparent to-[#060709]/92"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#060709]/70 via-[#060709]/18 to-[#060709]/45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 65% at 52% 48%, rgba(37, 99, 235, 0.06) 0%, rgba(6, 7, 9, 0.48) 100%)',
          }}
        />

        {/* Luxury Loading State while the GitHub MP4 video buffers */}
        <div
          aria-live="polite"
          className={`absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#060709] px-6 transition-opacity duration-700 ${
            isReady && !loadError
              ? 'pointer-events-none opacity-0'
              : 'opacity-100'
          }`}
        >
          {loadError ? (
            <div className="max-w-sm text-center">
              <p className="font-display text-3xl font-semibold tracking-[0.12em] text-white">
                VELOCITY X
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#9aa3b2]">
                The hero film stream could not be reached right now. Check your connection and try loading again.
              </p>
              <div className="mt-6 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setRetryCount((c) => c + 1)}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#2563eb] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#3b82f6]"
                >
                  <RotateCcw className="h-4 w-4" />
                  Retry Video
                </button>
                <button
                  type="button"
                  onClick={onExploreClick}
                  className="text-sm font-medium text-[#cbd5e1] underline underline-offset-4 hover:text-white"
                >
                  Explore Specs
                </button>
              </div>
            </div>
          ) : (
            <div className="w-full max-w-xs text-center">
              <p className="font-display text-4xl md:text-5xl font-bold tracking-[0.18em] text-metallic">
                VELOCITY X
              </p>
              <div className="mt-8 h-[2px] w-full overflow-hidden bg-white/[0.1]">
                <div
                  className="h-full bg-gradient-to-r from-[#1d4ed8] via-[#3b82f6] to-[#93c5fd] transition-transform duration-150 ease-out origin-left"
                  style={{ transform: `scaleX(${Math.max(0.04, loadProgress / 100)})` }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-[#9aa3b2]">
                <span>Preparing cinema reel</span>
                <span className="font-mono-tabular text-white">{loadProgress}%</span>
              </div>
            </div>
          )}
        </div>

        {/* Opening Editorial Hero Overlay (scroll 0%..28%) */}
        <div
          className="absolute inset-0 z-20 flex flex-col justify-end pb-28 sm:pb-32 md:pb-36 px-6 md:px-10"
          style={{
            opacity: introOpacity,
            transform: `translate3d(0, ${introTranslateY}px, 0)`,
            pointerEvents: introOpacity > 0.2 ? 'auto' : 'none',
          }}
        >
          <div className="mx-auto w-full max-w-[1440px]">
            <div className="max-w-2xl">
              <p className="text-xs md:text-[13px] font-medium tracking-[0.14em] text-[#93c5fd]">
                Series One · Hand-Built Carbon Superbike
              </p>
              <h1
                className="mt-3 font-display font-bold text-metallic tracking-[-0.015em] leading-[0.9] text-[clamp(3.6rem,9.2vw,7.4rem)]"
                style={{ textWrap: 'balance' }}
              >
                VELOCITY X
              </h1>
              <p className="mt-5 max-w-lg text-[15px] md:text-base leading-relaxed text-[#cfd6e3]">
                242 horsepower wrapped inside an autoclaved carbon shell and exposed titanium trellis frame. Scroll to orbit the machine and release it down the wet straight.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={onExploreClick}
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-sm bg-[#2563eb] px-7 py-3 text-sm font-semibold tracking-[0.02em] text-white transition-all duration-200 hover:bg-[#3b82f6] active:scale-[0.99]"
                >
                  Explore Motorcycle
                  <ArrowDown className="h-4 w-4" />
                </button>
                <span className="text-xs font-medium tracking-[0.08em] text-[#b4bccb]">
                  Scroll down to drive playback
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Closing Rollout Moment Caption (preserves final seconds of motorcycle rolling forward) */}
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-28 sm:bottom-32 z-20 px-6 md:px-10 transition-all duration-500 ${
            rolloutVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-5'
          }`}
        >
          <div className="mx-auto flex w-full max-w-[1440px] flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div className="max-w-md">
              <p className="font-display text-4xl md:text-6xl font-bold tracking-[0.01em] text-white leading-[0.94]">
                Built to leave the grid behind.
              </p>
            </div>
            <button
              type="button"
              onClick={onExploreClick}
              className="pointer-events-auto inline-flex min-h-[44px] w-fit items-center gap-2 text-sm font-medium text-white border-b border-[#3b82f6] pb-1 transition-colors hover:text-[#60a5fa]"
            >
              Continue to The Machine
              <ArrowDown className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Bottom Cinematic Scrubber Rail & Interactive Chapter Readout */}
        <div className="absolute inset-x-0 bottom-0 z-20 border-t border-white/[0.08] bg-[#060709]/55 backdrop-blur-sm">
          <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-6 py-3.5 md:px-10">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-3 text-xs">
                <span className="font-medium tracking-[0.04em] text-white whitespace-nowrap shrink-0">
                  {activeChapter.label}
                </span>
                <span aria-hidden="true" className="hidden sm:inline text-white/30">
                  ·
                </span>
                <span className="hidden sm:inline truncate text-[#a6b0c0]">
                  {activeChapter.caption}
                </span>
              </div>
              <div className="mt-2 h-[2px] w-full max-w-md overflow-hidden bg-white/[0.12]">
                <div
                  className="h-full bg-[#3b82f6] origin-left"
                  style={{ transform: `scaleX(${Math.max(0.02, Math.min(1, displayProgressRatio))})` }}
                />
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span className="hidden sm:inline font-mono-tabular text-xs text-[#a6b0c0]">
                {formatTimecode(currentTimeDisplay)} / {formatTimecode(duration)}
              </span>
              <button
                type="button"
                onClick={togglePreviewPlayback}
                disabled={!isReady}
                aria-label={isPlayingPreview ? 'Pause preview playback' : 'Play preview reel'}
                className="inline-flex h-10 items-center gap-2 rounded-sm border border-white/[0.16] bg-white/[0.04] px-3.5 text-xs font-medium text-white whitespace-nowrap transition-colors hover:border-[#3b82f6] hover:bg-[#2563eb]/20 disabled:opacity-40"
              >
                {isPlayingPreview ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    Play Film
                  </>
                )}
              </button>
              {scrollProgress > 0.15 && (
                <button
                  type="button"
                  onClick={handleRestartScroll}
                  aria-label="Return to start of video"
                  className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/[0.12] text-[#cbd5e1] transition-colors hover:border-white/35 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
