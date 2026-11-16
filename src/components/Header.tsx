import Link from "next/link";
import { profile } from "@/data/profile";

const nav = [
  { href: "/#about", label: "소개" },
  { href: "/#projects", label: "프로젝트" },
  { href: "/#contact", label: "연락처" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        <Link href="/" className="font-semibold">
          {profile.name}
        </Link>
        <nav className="flex gap-5 text-sm text-muted">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="transition-colors hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
