'use client';

import { useEffect, useRef, useState } from 'react';
import { Play, Pause } from 'lucide-react';
import { getMediaMeta } from '@/data/media';

// Track active playing videos so at most 2 play simultaneously
const activeVideos = new Set<HTMLVideoElement>();

interface SmartVideoProps {
  src: string;
  poster: string;
  title: string;
  className?: string;
}

export default function SmartVideo({ src, poster, title, className = '' }: SmartVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [activated, setActivated] = useState(false);
  const meta = getMediaMeta(src);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting && !el.paused) {
            el.pause();
            activeVideos.delete(el);
            setPlaying(false);
          } else if (entry.isIntersecting && activated) {
            const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            if (!reduced && el.paused) {
              if (activeVideos.size >= 2) {
                const first = activeVideos.values().next().value;
                if (first && first !== el) {
                  first.pause();
                  activeVideos.delete(first);
                }
              }
              el.play().then(() => {
                activeVideos.add(el);
                setPlaying(true);
              }).catch(() => {});
            }
          }
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      activeVideos.delete(el);
    };
  }, [activated]);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    setActivated(true);
    if (el.paused) {
      if (activeVideos.size >= 2) {
        const first = activeVideos.values().next().value;
        if (first && first !== el) {
          first.pause();
          activeVideos.delete(first);
        }
      }
      el.play().then(() => {
        activeVideos.add(el);
        setPlaying(true);
      }).catch(() => {});
    } else {
      el.pause();
      activeVideos.delete(el);
      setPlaying(false);
    }
  };

  return (
    <div
      className={`relative w-full h-full bg-black overflow-hidden ${className}`}
      onMouseEnter={() => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!reduced && !playing && !activated) {
          togglePlay();
        }
      }}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        width={meta.width}
        height={meta.height}
        muted
        playsInline
        loop
        preload="none"
        aria-label={title}
        onClick={togglePlay}
        className="w-full h-full object-cover cursor-pointer"
      />
      <button
        type="button"
        onClick={togglePlay}
        aria-label={playing ? `Pause ${title}` : `Play ${title}`}
        className="absolute bottom-3 right-3 z-10 w-10 h-10 rounded-full bg-black/65 hover:bg-black/80 text-white flex items-center justify-center transition-opacity"
      >
        {playing ? <Pause size={16} /> : <Play size={16} className="ml-0.5" fill="white" />}
      </button>
    </div>
  );
}
