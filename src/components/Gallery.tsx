import Image from "next/image";
import type { Screenshot } from "@/data/projects";

function Shot({ shot, sizes }: { shot: Screenshot; sizes: string }) {
  return (
    <figure>
      <div className="overflow-hidden rounded-xl border border-border bg-white">
        <Image src={shot.src} alt={shot.caption} width={shot.width} height={shot.height} sizes={sizes} className="h-auto w-full" />
      </div>
      <figcaption className="mt-2 text-sm text-muted">{shot.caption}</figcaption>
    </figure>
  );
}

export default function Gallery({ screenshots }: { screenshots: Screenshot[] }) {
  const wide = screenshots.filter((s) => !s.mobile);
  const mobile = screenshots.filter((s) => s.mobile);

  return (
    <div className="space-y-8">
      {wide.map((shot) => (
        <Shot key={shot.src} shot={shot} sizes="(min-width: 1024px) 960px, 100vw" />
      ))}
      {mobile.length > 0 && (
        <div className="grid grid-cols-2 items-start gap-5 sm:grid-cols-3">
          {mobile.map((shot) => (
            <Shot key={shot.src} shot={shot} sizes="(min-width: 640px) 320px, 50vw" />
          ))}
        </div>
      )}
    </div>
  );
}
