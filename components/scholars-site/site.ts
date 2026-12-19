import { Inter, Playfair_Display } from "next/font/google"

/**
 * Shared pieces of the Scholars pages (/scholars and /demo).
 *
 * These pages are self-contained on purpose: their styles are prefixed `ss-`
 * and their fonts load here, so they look the same in any version of the site
 * they are copied into. The colors and fonts match the live collegeswipe.app
 * (Inter, Playfair Display, navy #06132e, paper #f5f3ed).
 */
export const ssSans = Inter({ subsets: ["latin"], variable: "--ss-font-sans", display: "swap" })
export const ssSerif = Playfair_Display({ subsets: ["latin"], variable: "--ss-font-serif", display: "swap" })

/** Where demo requests go until the company address exists (Tristan, 2026-12-19). */
export const DEMO_REQUEST_EMAIL = "diegomccullough27@gmail.com"

export const APP_STORE_URL = "https://apps.apple.com/app/id6756989742"
export const GOOGLE_PLAY_URL = "https://play.google.com/store/apps/details?id=com.collegeswipe.app"

export const FILM_SRC = "/videos/collegeswipe-scholars-demo.mp4"
export const FILM_POSTER = "/images/scholars/scholarship-matches.jpg"
