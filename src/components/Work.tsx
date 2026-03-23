const projects = [
  {
    tag: 'E-Commerce',
    title: 'Maison Aurore',
    description: 'Luxury skincare brand. Headless Shopify, custom animations, 3D product viewer.',
    year: '2025',
  },
  {
    tag: 'SaaS',
    title: 'Je Suis Suivie',
    description: 'Personal safety app for women. Real-time alerts, geofencing, and emergency contacts.',
    year: '2025',
  },
  {
    tag: 'Agency',
    title: 'Tekiyo Studio',
    description: 'Our own identity. Next.js App Router, Framer Motion, and a design system built from scratch.',
    year: '2024',
  },
]

export default function Work() {
  return (
    <section id="work" className="px-6 py-24 md:py-32 max-w-6xl mx-auto">
      {/* Section header */}
      <div className="flex items-center gap-4 mb-16">
        <span className="text-accent text-xs tracking-widest uppercase font-medium">Selected work</span>
        <div className="h-px flex-1 bg-border" />
      </div>

      <div className="flex flex-col gap-0">
        {projects.map((p, i) => (
          <div
            key={p.title}
            className={`group flex flex-col md:flex-row md:items-center md:justify-between py-8 gap-4 cursor-pointer ${
              i < projects.length - 1 ? 'border-b border-border' : ''
            }`}
          >
            <div className="flex items-start md:items-center gap-6">
              <span className="text-muted text-xs font-mono mt-1 md:mt-0 w-12 shrink-0">{p.year}</span>
              <div className="flex flex-col gap-1">
                <h3 className="text-foreground font-medium text-lg tracking-tight group-hover:text-accent transition-colors duration-200">
                  {p.title}
                </h3>
                <p className="text-subtle text-sm font-light">{p.description}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 ml-18 md:ml-0 shrink-0">
              <span className="glass px-3 py-1 text-xs text-subtle rounded-full">{p.tag}</span>
              <span className="text-muted group-hover:text-foreground transition-colors duration-200 text-lg">↗</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
