import { CSSProperties, useEffect, useRef, useState } from "react";

interface AutoplayVideoProps {
  src: string;
  className?: string;
  poster?: string;
  style?: CSSProperties;
  // First-screen videos (page heroes): in the HTML with autoplay, as before.
  // Every other video waits until it is about to scroll into view, so a page
  // with several videos no longer downloads all of them on load.
  priority?: boolean;
  // Smaller encode served to phones (max-width 767px) in place of `src`.
  mobileSrc?: string;
}

// First frame of each video, shown until the video itself has loaded.
const POSTERS: Record<string, string> = {
  "/videos/content-video-1.mp4": "/videos/posters/content-video-1.webp",
  "/videos/kleia-way-video-3.mp4": "/videos/posters/kleia-way-video-3.webp",
  "/videos/kleia-way-video.mp4": "/videos/posters/kleia-way-video.webp",
  "/videos/harvest-2024-1.mp4": "/videos/posters/harvest-2024-1.webp",
  "/videos/hero-video-3.mp4": "/videos/posters/hero-video-3.webp",
};

const forcePlay = (video: HTMLVideoElement | null) => {
  if (!video) return;

  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.autoplay = true;
  video.loop = true;
  video.controls = false;
  video.setAttribute("muted", "");
  video.setAttribute("autoplay", "");
  video.setAttribute("playsinline", "");
  video.setAttribute("webkit-playsinline", "true");

  const playPromise = video.play();
  if (playPromise) {
    playPromise.catch(() => {});
  }
};

// A phone can stop a background video at any moment: a call or another app's
// audio, scrolling away, a dropped connection, Low Power Mode. While the video
// is on screen this starts it again; the tap listener covers Low Power Mode,
// where iOS only allows play() inside a touch.
const TICK_MS = 1000;
const FIRST_RECOVERY_TICKS = 4;

const keepPlaying = (video: HTMLVideoElement) => {
  let timer: number | undefined;
  let lastTime = -1;
  let stuckTicks = 0;
  let recoverAt = FIRST_RECOVERY_TICKS;
  let recoveries = 0;

  const resume = () => {
    if (timer !== undefined && !document.hidden && video.paused) forcePlay(video);
  };

  // Playing according to the browser, yet the picture stands still. Seeking to
  // the same spot makes the browser ask for the data again; if that did not
  // help, the file is loaded afresh. Each attempt waits twice as long as the
  // one before, so a slow connection gets time to catch up.
  const recover = () => {
    const at = video.currentTime;
    recoveries += 1;
    if (recoveries % 2 === 0) {
      video.addEventListener("loadedmetadata", () => { video.currentTime = at; }, { once: true });
      video.load();
    } else {
      video.currentTime = at;
    }
    forcePlay(video);
  };

  const tick = () => {
    if (document.hidden) return;
    if (video.paused) {
      stuckTicks = 0;
      forcePlay(video);
      return;
    }
    if (video.currentTime !== lastTime) {
      lastTime = video.currentTime;
      stuckTicks = 0;
      recoverAt = FIRST_RECOVERY_TICKS;
      recoveries = 0;
      return;
    }
    stuckTicks += 1;
    if (stuckTicks >= recoverAt) {
      stuckTicks = 0;
      recoverAt = Math.min(recoverAt * 2, 32);
      recover();
    }
  };

  const start = () => {
    if (timer !== undefined) return;
    timer = window.setInterval(tick, TICK_MS);
    resume();
  };
  const stop = () => {
    window.clearInterval(timer);
    timer = undefined;
  };

  let observer: IntersectionObserver | undefined;
  if ("IntersectionObserver" in window) {
    observer = new IntersectionObserver((entries) => {
      if (entries[entries.length - 1].isIntersecting) start();
      else stop();
    });
    observer.observe(video);
  } else {
    start();
  }
  window.addEventListener("touchend", resume, { passive: true });
  window.addEventListener("click", resume);

  return () => {
    stop();
    observer?.disconnect();
    window.removeEventListener("touchend", resume);
    window.removeEventListener("click", resume);
  };
};

export const AutoplayVideo = ({ src, className, poster, style, priority = false, mobileSrc }: AutoplayVideoProps) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  // `active` = the video has its source and plays. A video inside a hidden
  // (display: none) wrapper never becomes active, so it is never downloaded.
  const [active, setActive] = useState(priority);
  // `near` = within ~two screens: the poster is set then. A poster attribute
  // downloads at once, even off-screen or hidden, so below-the-fold videos
  // no longer fetch their poster images on page load.
  const [near, setNear] = useState(priority);

  useEffect(() => {
    if (near) return;
    const video = videoRef.current;
    if (!video) return;
    if (!("IntersectionObserver" in window)) {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "1200px 0px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [near]);

  useEffect(() => {
    if (active) return;
    const video = videoRef.current;
    if (!video) return;
    if (!("IntersectionObserver" in window)) {
      setActive(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setActive(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [active]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !active) return;
    // A video that just received its <source> has to be told to load it.
    if (!priority) video.load();

    const handleCanPlay = () => forcePlay(video);
    const handleLoadedData = () => forcePlay(video);
    const handlePageShow = () => forcePlay(video);
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        forcePlay(video);
      }
    };

    forcePlay(video);
    const stopKeeping = keepPlaying(video);

    video.addEventListener("canplay", handleCanPlay);
    video.addEventListener("loadeddata", handleLoadedData);
    window.addEventListener("pageshow", handlePageShow);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      stopKeeping();
      video.removeEventListener("canplay", handleCanPlay);
      video.removeEventListener("loadeddata", handleLoadedData);
      window.removeEventListener("pageshow", handlePageShow);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [src, active, priority]);

  return (
    <video
      ref={videoRef}
      autoPlay={active}
      muted
      loop
      playsInline
      preload={active ? "auto" : "none"}
      controls={false}
      disablePictureInPicture
      disableRemotePlayback
      className={className}
      poster={near || active ? poster ?? POSTERS[src] : undefined}
      style={{ pointerEvents: "none", ...style }}
      aria-hidden="true"
      tabIndex={-1}
    >
      {active && mobileSrc && <source src={mobileSrc} type="video/mp4" media="(max-width: 767px)" />}
      {active && <source src={src} type="video/mp4" />}
    </video>
  );
};
