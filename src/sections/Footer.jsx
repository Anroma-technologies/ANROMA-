import { brand, footer, email } from '../data'
import Container from '../components/Container'

export default function Footer() {
  return (
    <footer className="py-16 text-cream bg-charcoal border-t border-cream/10">
      <Container>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#home" className="text-2xl font-bold tracking-display">
              {brand}
            </a>
            <p className="max-w-xs mt-4 leading-relaxed text-cream/60">
              {footer.tagline}
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="mb-4 text-xs font-semibold tracking-widest uppercase text-cream/50">
              Navigation
            </h3>
            <ul className="space-y-3">
              {footer.nav.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition text-cream/80 hover:text-cream"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="mb-4 text-xs font-semibold tracking-widest uppercase text-cream/50">
              Connect
            </h3>
            <ul className="space-y-3">
              {footer.social.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition text-cream/80 hover:text-cream"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${email}`}
                  className="transition text-cream/80 hover:text-cream"
                >
                  hello@anroma.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 mt-16 border-t border-cream/10">
          <p className="text-sm text-cream/50">{footer.copyright}</p>
        </div>
      </Container>
    </footer>
  )
}
