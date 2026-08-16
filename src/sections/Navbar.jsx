import { useState, useEffect } from 'react'
import { brand, navLinks, email } from '../data'
import Container from '../components/Container'
import Button from '../components/Button'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
  }, [mobileOpen])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream/95 border-b border-border shadow-sm backdrop-blur-sm'
          : 'bg-transparent'
      }`}
    >
      <Container>
        <nav
          className="flex items-center justify-between h-20"
          aria-label="Main navigation"
        >
          <a
            href="#home"
            className="text-xl font-bold tracking-display"
            onClick={() => setMobileOpen(false)}
          >
            {brand}
          </a>

          <div className="items-center hidden gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium transition text-charcoal/80 hover:text-charcoal"
              >
                {link.label}
              </a>
            ))}
            <Button
              href={`mailto:${email}?subject=Book a Strategy Call`}
              variant="primary"
            >
              Book a Strategy Call
            </Button>
          </div>

          <button
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="relative z-50 flex flex-col items-end justify-center w-10 h-10 p-2 -mr-2 md:hidden gap-1.5"
          >
            <span
              className={`block h-0.5 bg-charcoal transition-transform ${
                mobileOpen ? 'w-6 translate-y-2 rotate-45' : 'w-6'
              }`}
            />
            <span
              className={`block h-0.5 bg-charcoal transition-transform ${
                mobileOpen ? 'w-6 -translate-y-2 -rotate-45' : 'w-4'
              }`}
            />
          </button>
        </nav>
      </Container>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 pt-24 bg-cream border-t border-border md:hidden">
          <Container className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-2xl font-medium tracking-display"
              >
                {link.label}
              </a>
            ))}
            <Button
              href={`mailto:${email}?subject=Book a Strategy Call`}
              variant="primary"
              className="w-full mt-4 justify-center"
            >
              Book a Strategy Call
            </Button>
          </Container>
        </div>
      )}
    </header>
  )
}
