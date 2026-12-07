"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Screenshot } from "@/data/projects";

function Arrow({ dir, onClick }: { dir: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "prev" ? "이전 화면" : "다음 화면"}
      className={`absolute top-1/2 -translate-y-1/2 ${dir === "prev" ? "left-3" : "right-3"} flex size-9 items-center justify-center rounded-full border border-border bg-background/80 text-foreground backdrop-blur transition-colors hover:border-accent/60 hover:text-accent`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-5"
      >
        <path d={dir === "prev" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
      </svg>
    </button>
  );
}

export default function Carousel({ screenshots }: { screenshots: Screenshot[] }) {
  const [index, setIndex] = useState(0);
  const count = screenshots.length;
  const [zoomed, setZoomed] = useState(false);
  const go = (step: number) => setIndex((i) => (i + step + count) % count);

  useEffect(() => {
    if (!zoomed) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomed(false);
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + count) % count);
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % count);
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [zoomed, count]);

  const current = screenshots[index];

  return (
    <div>
      <div className="relative h-52 overflow-hidden sm:h-80 rounded-2xl border border-border bg-surface">
        <div
          className="flex h-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {screenshots.map((shot, i) => (
            <button
              key={shot.src}
              type="button"
              onClick={() => setZoomed(true)}
              aria-label={`${shot.caption} 크게 보기`}
              aria-hidden={i !== index}
              tabIndex={i === index ? 0 : -1}
              className="relative h-full w-full shrink-0 cursor-zoom-in"
            >
              <Image
                src={shot.src}
                alt={shot.caption}
                fill
                priority={i === 0}
                sizes="(min-width: 1024px) 640px, 100vw"
                className="object-contain p-3 sm:p-4"
              />
            </button>
          ))}
        </div>
        {count > 1 && (
          <>
            <Arrow dir="prev" onClick={() => go(-1)} />
            <Arrow dir="next" onClick={() => go(1)} />
          </>
        )}
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-4 text-sm text-muted">
        <span>{current.caption}</span>
        {count > 1 && (
          <span className="shrink-0 tabular-nums">
            {index + 1} / {count}
          </span>
        )}
      </div>

      {zoomed && (
        <div
          role="dialog"
          aria-modal
          aria-label={current.caption}
          onClick={(e) => e.target === e.currentTarget && setZoomed(false)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-black/85 p-4 backdrop-blur-sm"
        >
          <Image
            key={current.src}
            src={current.src}
            alt={current.caption}
            width={current.width}
            height={current.height}
            sizes="92vw"
            className="h-auto max-h-[80vh] w-auto max-w-[92vw] rounded-lg object-contain"
          />
          <p className="pointer-events-none text-sm text-muted">
            {current.caption}
            {count > 1 && <span className="ml-3 tabular-nums">{index + 1} / {count}</span>}
          </p>
          <button
            type="button"
            onClick={() => setZoomed(false)}
            aria-label="닫기"
            className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full border border-border bg-background/80 text-foreground transition-colors hover:border-accent/60 hover:text-accent"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              className="size-5"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          {count > 1 && (
            <>
              <Arrow dir="prev" onClick={() => go(-1)} />
              <Arrow dir="next" onClick={() => go(1)} />
            </>
          )}
        </div>
      )}
    </div>
  );
}
