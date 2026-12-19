import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { navigation } from "./site-content";

export const metadata: Metadata = {
  metadataBase: new URL("https://epslam.com"),
  title: { default: "EPSLAM | 2D & 3D EPS Strafor Üretimi İstanbul", template: "%s | EPSLAM" },
  description: "İstanbul Ferhatpaşa'da 2D ve 3D EPS strafor modelleme, rölyef, mimari dekorasyon, söve ve proje bazlı özel üretim.",
  keywords: ["strafor kesim istanbul","3d strafor modelleme","eps üretim","strafor rölyef","strafor dekor","eps söve","strafor heykel"],
  openGraph: {
    title: "EPSLAM | EPS ile Özel Üretim",
    description: "2D & 3D EPS modelleme, rölyef, mimari dekorasyon ve özel üretim.",
    siteName: "EPSLAM",
    locale: "tr_TR",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const links = navigation.map(([href, label]) => <Link key={href} href={href}>{label}</Link>);
  return (
    <html lang="tr">
      <body>
        <header className="site-header">
          <div className="wrap nav">
            <Link className="brand" href="/" aria-label="EPSLAM ana sayfa"><span className="brand-main">EPSLAM<sup>®</sup></span><span className="brand-sub">Yapı San. ve Tic. Ltd. Şti.</span></Link>
            <nav className="nav-links desktop-nav" aria-label="Ana menü">{links}</nav>
            <details className="mobile-nav"><summary>Menü</summary><nav aria-label="Mobil menü">{links}</nav></details>
            <Link className="button small nav-quote" href="/iletisim">Teklif Al</Link>
          </div>
        </header>
        {children}
        <footer><div className="wrap footer-grid">
          <Link className="brand footer-brand" href="/"><span className="brand-main">EPSLAM<sup>®</sup></span><span className="brand-sub">Yapı San. ve Tic. Ltd. Şti.</span></Link>
          <nav className="footer-links" aria-label="Alt menü">{links}</nav>
          <div className="footer-bottom"><span>EPSLAM Yapı San. ve Tic. Ltd. Şti.</span><span>Ferhatpaşa, Ataşehir / İstanbul</span></div>
        </div></footer>
      </body>
    </html>
  );
}
