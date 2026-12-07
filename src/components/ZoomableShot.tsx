"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { Screenshot } from "@/data/projects";

// Screenshot shown whole (or cropped to `position` when given); click opens it full size.
export default function ZoomableShot({ shot, position }: { shot: Screenshot; position?: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`${shot.caption} 크게 보기`}
        className="group/shot relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-border bg-white"
      >
        {position ? (
          <span className="relative block aspect-[4/3]">
            <Image
              src={shot.src}
              alt={shot.caption}
              fill
              sizes="(min-width: 768px) 480px, 100vw"
              className="object-cover"
              style={{ objectPosition: position }}
            />
          </span>
        ) : (
          <Image
            src={shot.src}
            alt={shot.caption}
            width={shot.width}
            height={shot.height}
            sizes="(min-width: 768px) 480px, 100vw"
            className="h-auto w-full"
          />
        )}
        <span className="absolute bottom-2 right-2 rounded-full bg-background/80 px-2.5 py-1 text-xs text-foreground opacity-0 backdrop-blur transition-opacity group-hover/shot:opacity-100">
          크게 보기
        </span>
      </button>

      {/* portal: a transformed ancestor (Reveal) would otherwise trap position: fixed */}
      {open &&
        createPortal(
          <div
            role="dialog"
            aria-modal
            aria-label={shot.caption}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 flex cursor-zoom-out flex-col items-center justify-center gap-4 bg-black/85 p-4 backdrop-blur-sm"
          >
            <Image
              src={shot.src}
              alt={shot.caption}
              width={shot.width}
              height={shot.height}
              sizes="92vw"
              className="h-auto max-h-[82vh] w-auto max-w-[92vw] rounded-lg object-contain"
            />
            <p className="text-sm text-muted">{shot.caption}</p>
          </div>,
          document.body,
        )}
    </>
  );
}
