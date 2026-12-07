"use client";

import { useLayoutEffect, useRef, useState } from "react";

const chipClass = "rounded-full border border-border px-3 py-1 text-xs whitespace-nowrap text-muted";

export default function StackList({
  items,
  className = "",
  singleLine = false,
}: {
  items: string[];
  className?: string;
  singleLine?: boolean;
}) {
  if (singleLine) return <SingleLineStack items={items} className={className} />;

  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((item) => (
        <li key={item} className={chipClass}>
          {item}
        </li>
      ))}
    </ul>
  );
}

function SingleLineStack({ items, className }: { items: string[]; className: string }) {
  const containerRef = useRef<HTMLUListElement>(null);
  const measureRef = useRef<HTMLUListElement>(null);
  const [count, setCount] = useState(items.length);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const measure = measureRef.current;
    if (!container || !measure) return;

    const fit = () => {
      const available = container.clientWidth;
      const chips = Array.from(measure.children) as HTMLElement[];
      const gap = 8;
      let used = 0;
      let next = chips.length;

      for (let i = 0; i < chips.length; i++) {
        const needed = used + (i > 0 ? gap : 0) + chips[i].offsetWidth;
        if (needed > available + 1) {
          next = i;
          break;
        }
        used = needed;
      }

      setCount(next);
    };

    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(container);
    return () => observer.disconnect();
  }, [items]);

  return (
    <div className={`relative ${className}`}>
      <ul ref={measureRef} aria-hidden className="pointer-events-none invisible absolute flex w-max gap-2">
        {items.map((item) => (
          <li key={item} className={chipClass}>
            {item}
          </li>
        ))}
      </ul>
      <ul ref={containerRef} className="flex flex-nowrap gap-2 overflow-hidden">
        {items.slice(0, count).map((item) => (
          <li key={item} className={`shrink-0 ${chipClass}`}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
