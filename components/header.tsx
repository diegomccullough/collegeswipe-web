"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X } from "lucide-react"

const navItems = [
  { label: "Scholars", href: "/#scholars" },
  { label: "Student App", href: "/#student-app" },
  { label: "About", href: "/about" },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="brand-lockup" aria-label="CollegeSwipe home">
          <Image src="/images/logo.webp" alt="" width={36} height={36} priority />
          <span>CollegeSwipe</span>
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => <Link key={item.label} href={item.href}>{item.label}</Link>)}
        </nav>
        <Link href="/contact" className="button button--small button--primary desktop-demo">Request a Demo</Link>
        <button type="button" className="menu-button" onClick={() => setIsOpen((value) => !value)} aria-expanded={isOpen} aria-controls="mobile-navigation" aria-label={isOpen ? "Close navigation" : "Open navigation"}>
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      {isOpen && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          {navItems.map((item) => <Link key={item.label} href={item.href} onClick={() => setIsOpen(false)}>{item.label}</Link>)}
          <Link href="/contact" className="button button--primary" onClick={() => setIsOpen(false)}>Request a Demo</Link>
        </nav>
      )}
    </header>
  )
}
