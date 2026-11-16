import type { Metadata } from "next";
import Header from "@/components/Header";
import { profile } from "@/data/profile";
import "./globals.css";

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.role} 포트폴리오`,
  description: profile.headline,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        <Header />
        <main className="mx-auto max-w-5xl px-6">{children}</main>
        <footer className="mx-auto max-w-5xl px-6 py-12 text-sm text-muted">
          © {new Date().getFullYear()} {profile.name}
        </footer>
      </body>
    </html>
  );
}
