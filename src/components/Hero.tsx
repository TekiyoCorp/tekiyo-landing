'use client'

import { useEffect, useRef } from 'react'

export default function Hero() {
  const orb1 = useRef<HTMLDivElement>(null)
  const orb2 = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const x = e.clientX / window.innerWidth
      const y = e.clientY / window.innerHeight
      if (orb1.current) {
        orb1.current.style.transform = `translate(${x * 30}px, ${y * 30}px)`
      }
      if (orb2.current) {
        orb2.current.style.transform = `translate(${-x * 20}px, ${-y * 20}px)`
      }
    }
    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16 overflow-hidden">
      {/* Ambient orbs */}
      <div
        ref={orb1}
        className="absolute top-1/4 left-1/3 w-[600px] h-[600px] rounded-full opacity-[0.07] blur-[120px] bg-accent pointer-events-none transition-transform duration-700 ease-out"
      />
      <div
        ref={orb2}
        className="absolute bottom-1/4 right-1/3 w-[500px] h-[500px] rounded-full opacity-[0.05] blur-[100px] bg-purple-400 pointer-events-none transition-transform duration-700 ease-out"
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* Badge */}
      <div className="glass px-4 py-1.5 rounded-full mb-8 animate-fade-in" style={{ animationDelay: '0.1s', opacity: 0 }}>
        <span className="text-subtle text-xs tracking-widest uppercase">
          Creative Digital Studio
        </span>
      </div>

      {/* Headline */}
      <h1
        className="text-center font-semibold tracking-tight text-balance max-w-4xl animate-fade-up"
        style={{
          fontSize: 'clamp(2.5rem, 7vw, 6rem)',
          lineHeight: 1.05,
          letterSpacing: '-0.03em',
          animationDelay: '0.2s',
          opacity: 0,
        }}
      >
        Build with{' '}
        <span
          className="relative inline-block"
          style={{
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            backgroundImage: 'linear-gradient(135deg, #d4ff00 0%, #a3e635 50%, #ffffff 100%)',
          }}
        >
          emotion
        </span>
        .
      </h1>

      {/* Subheadline */}
      <p
        className="text-subtle text-center text-base md:text-lg max-w-lg mt-6 leading-relaxed font-light animate-fade-up"
        style={{ animationDelay: '0.35s', opacity: 0 }}
      >
        We craft digital experiences that move people — from concept to pixel,
        obsessively refined.
      </p>

      {/* CTA row */}
      <div
        className="flex flex-col sm:flex-row items-center gap-4 mt-10 animate-fade-up"
        style={{ animationDelay: '0.5s', opacity: 0 }}
      >
        <a
          href="#work"
          className="bg-foreground text-background text-sm font-medium px-6 py-3 rounded-full hover:bg-accent transition-colors duration-200"
        >
          See our work
        </a>
        <a
          href="#contact"
          className="glass glass-hover text-foreground text-sm font-medium px-6 py-3 rounded-full"
        >
          Start a project
        </a>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in"
        style={{ animationDelay: '1.2s', opacity: 0 }}
      >
        <span className="text-muted text-[10px] tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-muted to-transparent" />
      </div>
    </section>
  )
}
