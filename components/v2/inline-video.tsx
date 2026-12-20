"use client";

import { useEffect, useRef, useState } from "react";

export function InlineVideo({
  src,
  poster,
  label,
  width,
  height,
  active = true,
}: {
  src: string;
  poster: string;
  label: string;
  width: number;
  height: number;
  active?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting && entry.intersectionRatio >= 0.4),
      { threshold: [0, 0.4, 1] },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [failed]);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (active && visible && !userPaused && !reduced) {
      v.play().catch(() => setPlaying(false));
    } else {
      v.pause();
    }
  }, [active, visible, userPaused, reduced]);

  if (failed) {
    return <img src={poster} alt={label} width={width} height={height} loading="lazy" />;
  }

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (playing) {
      setUserPaused(true);
      v.pause();
    } else {
      setUserPaused(false);
      v.play().catch(() => setPlaying(false));
    }
  };

  return (
    <>
      <video
        ref={ref}
        className="video-el"
        src={src}
        poster={poster}
        width={width}
        height={height}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      <button
        type="button"
        className="video-toggle label"
        onClick={toggle}
        aria-label={playing ? `Pause: ${label}` : `Play: ${label}`}
      >
        {playing ? "Pause" : "Play"}
      </button>
    </>
  );
}
