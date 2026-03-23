const services = [
  {
    number: '01',
    title: 'Web Design',
    description:
      'Pixel-perfect interfaces built on clarity and intent. Every detail considered, nothing left to chance.',
  },
  {
    number: '02',
    title: 'Development',
    description:
      'Next.js, Supabase, Stripe — a modern stack that scales. Fast, reliable, and maintainable by design.',
  },
  {
    number: '03',
    title: 'Brand Identity',
    description:
      'Visual systems that communicate before a word is read. Logos, typography, colour, and motion working as one.',
  },
  {
    number: '04',
    title: 'E-Commerce',
    description:
      'Conversion-optimised storefronts that feel premium. Your product deserves a stage worthy of its quality.',
  },
]

export default function Services() {
  return (
    <section id="services" className="px-6 py-24 md:py-32 max-w-6xl mx-auto">
      {/* Section header */}
      <div className="flex items-center gap-4 mb-16">
        <span className="text-accent text-xs tracking-widest uppercase font-medium">Services</span>
        <div className="h-px flex-1 bg-border" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border rounded-2xl overflow-hidden">
        {services.map((s) => (
          <div
            key={s.number}
            className="glass glass-hover p-8 md:p-10 flex flex-col gap-4 cursor-default"
          >
            <span className="text-accent font-mono text-xs tracking-widest">{s.number}</span>
            <h3 className="text-foreground font-semibold text-xl tracking-tight">{s.title}</h3>
            <p className="text-subtle text-sm leading-relaxed font-light">{s.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
