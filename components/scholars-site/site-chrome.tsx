import type React from "react"
import Link from "next/link"
import { Menu } from "lucide-react"
import { APP_STORE_URL, GOOGLE_PLAY_URL, ssSans, ssSerif } from "./site"
import "./scholars-site.css"

const NAV = [
  { href: "/scholars", label: "Scholars" },
  { href: "/#student-app", label: "Student App" },
  { href: "/about", label: "About" },
]

/** The page frame for /scholars and /demo: header, content, footer. */
export function SiteChrome({ children, current }: { children: React.ReactNode; current: "scholars" | "demo" }) {
  return (
    <div className={`ss ${ssSans.variable} ${ssSerif.variable}`}>
      <a className="ss-skip" href="#ss-main">
        Skip to content
      </a>
      <header className="ss-header">
        <div className="ss-header__inner">
          <Link className="ss-brand" href="/" aria-label="CollegeSwipe home">
            <img src="/images/logo.webp" alt="" width={36} height={36} />
            <span>CollegeSwipe</span>
          </Link>
          <nav className="ss-nav" aria-label="Primary navigation">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} aria-current={current === "scholars" && item.href === "/scholars" ? "page" : undefined}>
                {item.label}
              </Link>
            ))}
          </nav>
          {current !== "demo" && (
            <Link className="ss-button ss-button--light ss-button--small ss-header__cta" href="/demo">
              Book a demo
            </Link>
          )}
          <details className="ss-menu">
            <summary aria-label="Open navigation">
              <Menu aria-hidden="true" />
            </summary>
            <nav className="ss-menu__panel" aria-label="Mobile navigation">
              {NAV.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
              <Link className="ss-button ss-button--light" href="/demo">
                Book a demo
              </Link>
            </nav>
          </details>
        </div>
      </header>
      <main id="ss-main">{children}</main>
      <footer className="ss-footer">
        <div className="ss-footer__grid">
          <div>
            <Link className="ss-brand" href="/" aria-label="CollegeSwipe home">
              <img src="/images/logo.webp" alt="" width={32} height={32} />
              <span>CollegeSwipe</span>
            </Link>
            <p>Making higher education more accessible and affordable through technology.</p>
          </div>
          <div>
            <h2>Products</h2>
            <Link href="/scholars">CollegeSwipe Scholars</Link>
            <Link href="/#student-app">CollegeSwipe mobile app</Link>
            <a href={APP_STORE_URL} target="_blank" rel="noreferrer">
              Download on iOS
            </a>
            <a href={GOOGLE_PLAY_URL} target="_blank" rel="noreferrer">
              Get it on Google Play
            </a>
          </div>
          <div>
            <h2>Company</h2>
            <Link href="/about">About</Link>
            <Link href="/demo">Book a demo</Link>
            <Link href="/features">Student app features</Link>
          </div>
          <div>
            <h2>Legal</h2>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/delete-account">Delete account</Link>
          </div>
        </div>
        <div className="ss-footer__bottom">
          <span>© {new Date().getFullYear()} CollegeSwipe. All rights reserved.</span>
          <span>Built for access. Designed for action.</span>
        </div>
      </footer>
    </div>
  )
}
