import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import BackgroundFX from './components/BackgroundFX'
import Hero from './components/Hero'
import Collections from './components/Collections'
import HowItWorks from './components/HowItWorks'
import Highlights from './components/Highlights'
import Testimonials from './components/Testimonials'
import InstagramGrid from './components/InstagramGrid'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

export default function App() {
  useEffect(() => {
    document.body.classList.remove('theme-pastel-pop', 'theme-candy-pop', 'theme-sunset-pop')
    document.body.classList.add('theme-logo-pop')
    localStorage.setItem('theme', 'theme-logo-pop')
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <BackgroundFX />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Collections />
        <HowItWorks />
        <Highlights />
        <Testimonials />
        <InstagramGrid />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}
