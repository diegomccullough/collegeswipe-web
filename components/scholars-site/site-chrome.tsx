import type React from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import "./scholars-site.css"

/** The page frame for /scholars and /demo: the site's own header and footer around the page's `ss-` styled content. */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <main>
      <Header />
      <div className="ss">{children}</div>
      <Footer />
    </main>
  )
}
