import Image from "next/image"
import Link from "next/link"
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/constants"

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        <div>
          <Link href="/" className="brand-lockup brand-lockup--footer">
            <Image src="/images/logo.webp" alt="" width={36} height={36} />
            <span>CollegeSwipe</span>
          </Link>
          <p>Making higher education more accessible and affordable through technology.</p>
        </div>
        <div><h2>Products</h2><Link href="/#scholars">CollegeSwipe Scholars</Link><Link href="/#student-app">CollegeSwipe mobile app</Link><a href={APP_STORE_URL} target="_blank" rel="noreferrer">Download on iOS</a><a href={PLAY_STORE_URL} target="_blank" rel="noreferrer">Get it on Google Play</a></div>
        <div><h2>Company</h2><Link href="/about">About</Link><Link href="/contact">Request a Demo</Link><Link href="/features">Student app features</Link></div>
        <div><h2>Legal</h2><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/delete-account">Delete account</Link></div>
      </div>
      <div className="site-footer__bottom"><span>© {new Date().getFullYear()} CollegeSwipe. All rights reserved.</span><span>Built for access. Designed for action.</span></div>
    </footer>
  )
}
