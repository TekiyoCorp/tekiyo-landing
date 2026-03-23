export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      id="contact"
      className="px-6 py-24 md:py-32 max-w-6xl mx-auto flex flex-col items-center text-center"
    >
      {/* CTA block */}
      <div className="glass rounded-3xl p-10 md:p-16 w-full flex flex-col items-center gap-6 mb-20 relative overflow-hidden">
        {/* glow */}
        <div className="absolute inset-0 pointer-events-none" style={{
          background: 'radial-gradient(ellipse 60% 60% at 50% 100%, rgba(212,255,0,0.07) 0%, transparent 70%)'
        }} />
        <span className="text-accent text-xs tracking-widest uppercase font-medium">Start a project</span>
        <h2
          className="font-semibold text-balance"
          style={{ fontSize: 'clamp(1.8rem, 4vw, 3.5rem)', letterSpacing: '-0.02em', lineHeight: 1.1 }}
        >
          Ready to build something
          <br />
          <span style={{
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            backgroundImage: 'linear-gradient(135deg, #d4ff00, #ffffff)',
          }}>exceptional?</span>
        </h2>
        <p className="text-subtle text-sm max-w-sm font-light leading-relaxed">
          Tell us about your project. We&apos;ll get back to you within 24 hours.
        </p>
        <a
          href="mailto:contact@tekiyo.fr"
          className="bg-foreground text-background text-sm font-medium px-8 py-3.5 rounded-full hover:bg-accent transition-colors duration-200 mt-2"
        >
          contact@tekiyo.fr
        </a>
      </div>

      {/* Bottom bar */}
      <div className="w-full flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-border">
        <span className="text-muted text-xs">© {year} Tekiyo. All rights reserved.</span>
        <div className="flex items-center gap-6">
          {['GitHub', 'LinkedIn', 'Instagram'].map((link) => (
            <a
              key={link}
              href="#"
              className="text-muted hover:text-subtle text-xs transition-colors duration-200 tracking-wide"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
