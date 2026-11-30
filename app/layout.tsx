import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Capnation Demo",
  description:
    "Mock-data showcase of Capnation, a retro social feed of captioned film frames.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="header">
          <div className="header-inner">
            <Link className="logo" href="/">
              Cap<span className="dim">na</span>tion
            </Link>
            <nav className="nav">
              <Link href="/">The feed</Link>
              <Link href="/profile">Profile</Link>
            </nav>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
