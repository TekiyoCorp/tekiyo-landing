export default function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-5 flex items-center justify-between">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <span className="text-foreground font-semibold tracking-tight text-sm">
          Tekiyo
        </span>
        <span className="w-1 h-1 rounded-full bg-accent" />
      </div>

      {/* Center links */}
      <div className="hidden md:flex items-center gap-8">
        {['Work', 'Services', 'About'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-subtle hover:text-foreground text-xs tracking-widest uppercase transition-colors duration-200"
          >
            {item}
          </a>
        ))}
      </div>

      {/* CTA */}
      <a
        href="#contact"
        className="glass glass-hover text-foreground text-xs font-medium px-4 py-2 rounded-full tracking-wide transition-all duration-200"
      >
        Get in touch
      </a>
    </nav>
  )
}
