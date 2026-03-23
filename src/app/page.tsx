import Hero from '@/components/Hero'
import Nav from '@/components/Nav'
import Services from '@/components/Services'
import Work from '@/components/Work'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Nav />
      <Hero />
      <Services />
      <Work />
      <Footer />
    </main>
  )
}
