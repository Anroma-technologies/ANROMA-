export default function Button({ children, href, variant = 'primary', ...props }) {
  const base =
    'inline-flex items-center justify-center px-6 py-3 text-sm font-medium tracking-tight transition rounded-sm focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2'

  const styles = {
    primary: 'bg-charcoal text-cream hover:bg-black',
    outline:
      'border border-charcoal text-charcoal hover:bg-charcoal hover:text-cream',
    accent:
      'bg-accent text-cream hover:bg-[#334c42] focus:ring-offset-charcoal',
  }[variant]

  const Tag = href ? 'a' : 'button'

  return (
    <Tag
      href={href}
      className={`${base} ${styles}`}
      {...props}
    >
      {children}
    </Tag>
  )
}
