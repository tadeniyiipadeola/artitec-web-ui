'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'

// Hero carousel images (Pexels - free for commercial use)
const heroImages = [
  { src: '/pexels-home-1.jpg', title: 'Modern Luxury', desc: 'Discover beautifully crafted homes in premier communities' },
  { src: '/pexels-home-5.jpg', title: 'Elegant Living', desc: 'Contemporary architecture meets everyday comfort' },
  { src: '/pexels-interior-1.jpg', title: 'Designer Interiors', desc: 'Thoughtfully designed spaces for modern living' },
  { src: '/pexels-home-8.jpg', title: 'Premium Estates', desc: 'Welcome home to elegance and sophistication' },
  { src: '/pexels-home-12.jpg', title: 'Architectural Excellence', desc: 'Make a lasting first impression' },
  { src: '/pexels-home-18.jpg', title: 'Classic Elegance', desc: 'Traditional design meets contemporary comfort' },
  { src: '/pexels-home-22.jpg', title: 'Dream Homes', desc: 'Find your perfect place to call home' },
  { src: '/pexels-modern-1.jpg', title: 'Contemporary Style', desc: 'Where innovation meets comfort' },
]

// Builder logos for social proof
const builders = [
  'Perry Homes', 'Toll Brothers', 'Lennar', 'PulteGroup', 
  'Meritage', 'Taylor Morrison', 'Ashton Woods', 'K. Hovnanian'
]

// Featured homes for the new section
const featuredHomes = [
  { src: '/pexels-home-3.jpg', title: 'The Meridian', beds: 4, baths: 3, sqft: '2,850', price: '$485,000' },
  { src: '/pexels-home-7.jpg', title: 'The Cascade', beds: 5, baths: 4, sqft: '3,200', price: '$625,000' },
  { src: '/pexels-home-15.jpg', title: 'The Summit', beds: 3, baths: 2, sqft: '2,100', price: '$395,000' },
  { src: '/pexels-home-20.jpg', title: 'The Paramount', beds: 4, baths: 3, sqft: '2,600', price: '$545,000' },
]

export default function LandingPage() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true)
  }, [])

  // Auto-rotate carousel
  useEffect(() => {
    if (!mounted) return
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [mounted])

  return (
    <div className="min-h-screen text-gray-400 font-sans antialiased selection:bg-[#D4B038]/30 selection:text-white bg-[#030303]">
      {/* Background Pattern - Gold Dot Grid (matching login page) */}
      <div className="fixed inset-0 pointer-events-none" style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(212, 176, 56, 0.15) 1px, transparent 0)',
        backgroundSize: '40px 40px'
      }} />
      
      {/* Ambient Glow Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#D4B038]/5 blur-[150px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#B88A21]/5 blur-[120px] rounded-full" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-4 md:px-8 transition-all duration-300 bg-[#0a0a0a]/60 backdrop-blur-xl border-b border-white/5">
        <div className="flex items-center gap-4 md:gap-8">
          <Link href="/" className="flex items-center gap-2 group">
            <Image src="/artitec-logo.png" alt="Artitec Logo" width={48} height={48} className="h-8 md:h-12 w-auto object-contain" unoptimized />
            <span className="font-serif text-xl md:text-2xl font-bold text-white">Artitec</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-6 text-[13px] font-medium text-gray-400">
            <Link href="/explore" className="hover:text-white transition-colors">Explore Map</Link>
            <Link href="#features" className="hover:text-white transition-colors">Features</Link>
            <Link href="#builders" className="hover:text-white transition-colors">For Builders</Link>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <Link href="/login" className="hidden sm:block text-[13px] font-medium text-white hover:text-gray-300 transition-colors">
            Log In
          </Link>
          <Link href="/beta" className="flex h-10 px-5 rounded-full bg-gradient-to-r from-[#D4B038] to-[#B88A21] text-black text-[13px] font-semibold items-center hover:from-[#FFEFB5] hover:to-[#D4B038] transition-all whitespace-nowrap shadow-lg shadow-[#D4B038]/20">
            Join the Beta
          </Link>
          
          {/* Mobile menu button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center text-white hover:text-gray-300 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="fixed top-16 left-0 right-0 z-40 bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-white/10 md:hidden">
          <div className="px-4 py-6 space-y-4">
            <Link href="/explore" className="block text-base font-medium text-gray-400 hover:text-white transition-colors">Explore Map</Link>
            <Link href="#features" className="block text-base font-medium text-gray-400 hover:text-white transition-colors">Features</Link>
            <Link href="#builders" className="block text-base font-medium text-gray-400 hover:text-white transition-colors">For Builders</Link>
            <div className="border-t border-white/10 pt-4 space-y-3">
              <Link href="/login" className="block text-base font-medium text-white hover:text-gray-300 transition-colors">Log In</Link>
              <Link href="/beta" className="block w-full h-12 px-4 rounded-full bg-gradient-to-r from-[#D4B038] to-[#B88A21] text-black text-base font-semibold flex items-center justify-center hover:from-[#FFEFB5] hover:to-[#D4B038] transition-all shadow-lg shadow-[#D4B038]/20">
                Join the Beta
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* ========== SECTION 1: HERO ========== */}
      <header className="relative pt-24 md:pt-32 pb-16 md:pb-20 px-4 md:px-8 border-b border-white/5 overflow-hidden">
        {/* Ambient Light Effects */}
        <div className="absolute top-0 right-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-[#D4B038]/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left: Text Content */}
            <div className="text-center lg:text-left animate-[slideUp_0.6s_ease-out]">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#D4B038]/30 bg-[#D4B038]/10 text-[#D4B038] text-xs font-medium mb-6">
                <span className="w-2 h-2 rounded-full bg-[#D4B038] animate-pulse" />
                <span>Launching in Atlanta Q1 2025 • Limited Beta Spots</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight mb-6 leading-[1.15]">
                <span className="text-gray-300">Where Home Buyers and Builders</span>{' '}
                <span className="bg-gradient-to-r from-[#FFEFB5] via-[#D4B038] to-[#B88A21] bg-clip-text text-transparent font-semibold">
                  Build Community Together.
                </span>
              </h1>

              <p className="text-base md:text-lg text-gray-500 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Discover your dream home, connect with neighbors before you move in, and be part of the community from day one.
              </p>

              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3 mb-8">
                <Link 
                  href="/beta" 
                  className="h-12 px-8 rounded-full bg-gradient-to-r from-[#FFEFB5] via-[#D4B038] to-[#B88A21] text-black text-sm font-semibold hover:from-[#FFEFB5] hover:via-[#FFEFB5] hover:to-[#D4B038] transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#D4B038]/30"
                >
                  Join the Beta
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link 
                  href="/explore" 
                  className="h-12 px-8 rounded-full border border-white/10 bg-white/5 text-white text-sm font-medium hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
                >
                  Explore the Map
                </Link>
              </div>

              {/* Waitlist Counter */}
              <div className="flex items-center justify-center lg:justify-start gap-3">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-[#D4B038]/30 to-[#B88A21]/30 border-2 border-[#030303] flex items-center justify-center">
                      <div className="w-6 h-6 rounded-full bg-gray-700" />
                    </div>
                  ))}
                  <div className="w-8 h-8 rounded-full bg-[#D4B038]/20 border-2 border-[#D4B038]/30 flex items-center justify-center text-[#D4B038] text-[10px] font-bold">
                    +
                  </div>
                </div>
                <p className="text-sm text-gray-500">
                  <span className="text-white font-medium">847+ people</span> already waiting
                </p>
              </div>
            </div>

            {/* Right: Image Carousel */}
            <div className="relative animate-[fadeIn_0.8s_ease-out]">
              <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl aspect-[4/5] md:aspect-[3/4] lg:h-[550px] bg-zinc-900">
                {/* Carousel Images - only render after mount to prevent IntersectionObserver issues */}
                {mounted && heroImages.map((image, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-700 ${
                      index === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                  >
                    <Image
                      src={image.src}
                      alt={image.title}
                      fill
                      className="object-cover"
                      priority={index < 2}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      unoptimized
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6 text-white">
                      <h3 className="text-xl md:text-2xl font-semibold mb-1">{image.title}</h3>
                      <p className="text-gray-300 text-sm">{image.desc}</p>
                    </div>
                  </div>
                ))}

                {/* Loading placeholder before mount */}
                {!mounted && (
                  <div className="absolute inset-0 bg-zinc-800 animate-pulse" />
                )}
                
                {/* Dots Indicator */}
                <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                  {heroImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`h-2 rounded-full transition-all ${
                        index === currentSlide 
                          ? 'w-6 bg-white' 
                          : 'w-2 bg-white/40 hover:bg-white/60'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ========== SECTION 2: SOCIAL PROOF ========== */}
      <section className="py-10 border-b border-white/5 overflow-hidden relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#030303] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#030303] to-transparent z-10 pointer-events-none" />
        
        <div className="mb-6 text-center">
          <p className="text-[11px] font-medium text-gray-500 uppercase tracking-widest">Trusted by the Nation&apos;s Top Builders</p>
        </div>

        {/* Scrolling Marquee */}
        <div className="flex gap-12 animate-[scroll_40s_linear_infinite] w-max items-center opacity-50 hover:opacity-80 transition-opacity">
          {[...builders, ...builders].map((builder, index) => (
            <span 
              key={index} 
              className="text-lg font-semibold text-white whitespace-nowrap"
              style={{ fontFamily: index % 2 === 0 ? 'serif' : 'sans-serif' }}
            >
              {builder}
            </span>
          ))}
        </div>

        <style jsx>{`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </section>

      {/* ========== SECTION 3: HOW IT WORKS ========== */}
      <section className="py-20 md:py-24 px-4 md:px-8 border-b border-white/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-medium text-white text-center mb-4 tracking-tight">
            How It Works
          </h2>
          <p className="text-gray-500 text-center mb-12 max-w-xl mx-auto">
            Three simple steps to find your home and your people
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-10 left-[16.67%] right-[16.67%] h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            {/* Step 1 */}
            <div className="text-center">
              <div className="relative w-24 h-24 mx-auto rounded-2xl overflow-hidden mb-5">
                <Image
                  src="/pexels-aerial-1.jpg"
                  alt="Explore Communities"
                  fill
                  className="object-cover"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#D4B038]/40 to-[#B88A21]/40" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-lg font-medium text-white mb-2">Explore Communities</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Browse the interactive map to discover new construction communities in your area
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="relative w-24 h-24 mx-auto rounded-2xl overflow-hidden mb-5">
                <Image
                  src="/pexels-lifestyle-1.jpg"
                  alt="Connect with Neighbors"
                  fill
                  className="object-cover"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/40 to-indigo-600/40" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-lg font-medium text-white mb-2">Connect with Neighbors</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Join community groups and meet your future neighbors before you even move in
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="relative w-24 h-24 mx-auto rounded-2xl overflow-hidden mb-5">
                <Image
                  src="/pexels-home-10.jpg"
                  alt="Find Your Home"
                  fill
                  className="object-cover"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/40 to-emerald-600/40" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
              </div>
              <h3 className="text-lg font-medium text-white mb-2">Find Your Home</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Save favorites, track availability, and move into a community that already feels like home
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== SECTION 4: FEATURES GRID ========== */}
      <section id="features" className="py-20 md:py-24 px-4 md:px-8 border-b border-white/5 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4B038]/5 blur-[150px] rounded-full pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-medium text-white mb-4 tracking-tight">
              Everything You Need to Find Home
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Artitec brings together the tools and community you need for your home buying journey
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {/* Feature 1: Interactive Map */}
            <div className="group p-6 md:p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-[#D4B038]/30 hover:bg-white/[0.04] transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 opacity-20 group-hover:opacity-30 transition-opacity">
                <Image
                  src="/pexels-home-2.jpg"
                  alt=""
                  fill
                  className="object-cover rounded-bl-3xl"
                  unoptimized
                />
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-[#D4B038]/10 flex items-center justify-center mb-5">
                  <svg className="w-6 h-6 text-[#D4B038]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l5.447 2.724A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-white mb-2">Interactive Map</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Explore available lots, see community boundaries, and view real-time development progress on our 3D map.
                </p>
              </div>
            </div>

            {/* Feature 2: Social Feed */}
            <div className="group p-6 md:p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-indigo-500/30 hover:bg-white/[0.04] transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 opacity-20 group-hover:opacity-30 transition-opacity">
                <Image
                  src="/pexels-home-4.jpg"
                  alt=""
                  fill
                  className="object-cover rounded-bl-3xl"
                  unoptimized
                />
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-5">
                  <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-white mb-2">Social Feed</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Connect with future neighbors, join community discussions, and get construction updates before you move in.
                </p>
              </div>
            </div>

            {/* Feature 3: Builder Profiles */}
            <div className="group p-6 md:p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-emerald-500/30 hover:bg-white/[0.04] transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 opacity-20 group-hover:opacity-30 transition-opacity">
                <Image
                  src="/pexels-home-6.jpg"
                  alt=""
                  fill
                  className="object-cover rounded-bl-3xl"
                  unoptimized
                />
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-5">
                  <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-white mb-2">Builder Profiles</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Research builders, view portfolios, read reviews, and message sales teams directly from their profiles.
                </p>
              </div>
            </div>

            {/* Feature 4: Save & Track */}
            <div className="group p-6 md:p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-rose-500/30 hover:bg-white/[0.04] transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 opacity-20 group-hover:opacity-30 transition-opacity">
                <Image
                  src="/pexels-interior-2.jpg"
                  alt=""
                  fill
                  className="object-cover rounded-bl-3xl"
                  unoptimized
                />
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-rose-500/10 flex items-center justify-center mb-5">
                  <svg className="w-6 h-6 text-rose-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-white mb-2">Save & Track</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Favorite lots, compare models, and get instant alerts when prices drop or new inventory is released.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== SECTION 5: FOR BUILDERS CTA ========== */}
      <section id="builders" className="py-20 md:py-24 px-4 md:px-8 border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#D4B038]/5 via-transparent to-indigo-500/5" />
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Image */}
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] hidden lg:block">
              <Image
                src="/pexels-home-11.jpg"
                alt="Beautiful community development"
                fill
                className="object-cover"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#030303]/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#D4B038]/20 border border-[#D4B038]/30 flex items-center justify-center">
                    <svg className="w-6 h-6 text-[#D4B038]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-medium">50+ Communities</p>
                    <p className="text-gray-400 text-sm">Already listed in Atlanta</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#D4B038]/30 bg-[#D4B038]/10 text-[#D4B038] text-xs font-medium mb-6">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5" />
                </svg>
                <span>For Builders & Developers</span>
              </div>

              <h2 className="text-2xl md:text-4xl font-medium text-white mb-4 tracking-tight">
                Showcase Your Communities.{' '}
                <span className="bg-gradient-to-r from-[#FFEFB5] via-[#D4B038] to-[#B88A21] bg-clip-text text-transparent">
                  Reach Ready Buyers.
                </span>
              </h2>
              
              <p className="text-gray-500 text-base md:text-lg mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                List your developments, engage with interested buyers, and build community excitement before the first home is complete. Join top builders already on Artitec.
              </p>

              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3">
                <Link 
                  href="/beta" 
                  className="h-12 px-8 rounded-full bg-gradient-to-r from-[#D4B038] to-[#B88A21] text-black text-sm font-semibold hover:from-[#FFEFB5] hover:to-[#D4B038] transition-all flex items-center justify-center gap-2"
                >
                  Partner With Us
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link 
                  href="/explore" 
                  className="h-12 px-8 rounded-full border border-white/10 bg-white/5 text-white text-sm font-medium hover:bg-white/10 transition-colors flex items-center justify-center"
                >
                  See How It Works
                </Link>
              </div>

              {/* Builder Benefits */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 text-left">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#D4B038]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-[#D4B038]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-white mb-1">Real-Time Analytics</h4>
                    <p className="text-xs text-gray-500">Track views, saves, and buyer interest</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#D4B038]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-[#D4B038]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-white mb-1">Direct Messaging</h4>
                    <p className="text-xs text-gray-500">Chat with qualified leads instantly</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#D4B038]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-[#D4B038]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-white mb-1">Community Building</h4>
                    <p className="text-xs text-gray-500">Create buzz before ground breaks</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== NEW SECTION: FEATURED HOMES ========== */}
      <section className="py-20 md:py-24 px-4 md:px-8 border-b border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-medium text-white mb-4 tracking-tight">
              Featured Homes
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Explore some of the stunning new construction homes available through Artitec
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredHomes.map((home, index) => (
              <div 
                key={index}
                className="group rounded-2xl overflow-hidden bg-white/[0.02] border border-white/5 hover:border-[#D4B038]/30 transition-all duration-300"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={home.src}
                    alt={home.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    unoptimized
                  />
                  <div className="absolute top-3 right-3">
                    <button className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white hover:text-rose-400 transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-white font-medium mb-1">{home.title}</h3>
                  <p className="text-[#D4B038] font-semibold mb-2">{home.price}</p>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span>{home.beds} beds</span>
                    <span>•</span>
                    <span>{home.baths} baths</span>
                    <span>•</span>
                    <span>{home.sqft} sqft</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link 
              href="/explore" 
              className="inline-flex h-12 px-8 rounded-full border border-[#D4B038]/30 bg-[#D4B038]/10 text-[#D4B038] text-sm font-medium hover:bg-[#D4B038]/20 transition-colors items-center justify-center gap-2"
            >
              View All Homes
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ========== SECTION 6: FINAL CTA + FOOTER ========== */}
      <section className="py-20 md:py-24 px-4 md:px-8 relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-[#D4B038]/10 blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-medium text-white mb-4 tracking-tight leading-tight">
            Your Future Neighbors{' '}
            <span className="bg-gradient-to-r from-[#FFEFB5] via-[#D4B038] to-[#B88A21] bg-clip-text text-transparent">
              Are Already Here.
            </span>
          </h2>
          
          <p className="text-gray-500 text-base md:text-lg mb-8 max-w-xl mx-auto">
            Join the beta and be among the first to experience a new way of finding your home and community.
          </p>

          <Link 
            href="/beta" 
            className="inline-flex h-14 px-10 rounded-full bg-gradient-to-r from-[#FFEFB5] via-[#D4B038] to-[#B88A21] text-black text-base font-semibold hover:from-[#FFEFB5] hover:via-[#FFEFB5] hover:to-[#D4B038] transition-all items-center justify-center gap-2 shadow-xl shadow-[#D4B038]/30"
          >
            Join the Beta — It&apos;s Free
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>

          <p className="text-xs text-gray-600 mt-6">
            847+ people already on the waitlist • Launching Q1 2025
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-10 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <Image src="/artitec-logo.png" alt="Artitec" width={32} height={32} className="h-8 w-auto" unoptimized />
              <span className="font-serif text-lg text-white font-bold">Artitec</span>
            </div>

            {/* Links */}
            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
              <Link href="/explore" className="hover:text-white transition-colors">Explore</Link>
              <Link href="/beta" className="hover:text-white transition-colors">Join Beta</Link>
              <Link href="/login" className="hover:text-white transition-colors">Log In</Link>
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
            </div>

            {/* Copyright */}
            <p className="text-xs text-gray-600">
              © 2024 Artitec Inc. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
