import type { Metadata } from "next";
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
            <a className="logo" href="/">
              Cap<span className="dim">na</span>tion
            </a>
            <nav className="nav">
              <a href="/">The feed</a>
              <a href="/">Profile</a>
            </nav>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
