'use client'

import { useEffect, useState } from 'react'

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-background flex items-center justify-center pt-20">
      {/* Background animated text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-center">
          <h1
            className={`text-9xl md:text-9xl font-black text-muted/20 opacity-0 transition-opacity duration-1000 ${
              isLoaded ? 'opacity-100' : ''
            }`}
            style={{ letterSpacing: '-0.02em', textTransform: 'uppercase' }}
          >
            PORTFOLIO
          </h1>
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center space-y-6">
        <div className={`space-y-4 opacity-0 transition-all duration-1000 ${isLoaded ? 'opacity-100' : 'translate-y-10'}`}>
          <p className="text-accent text-lg font-medium tracking-widest uppercase">Welcome</p>
          <h2 className="text-5xl md:text-7xl font-black text-foreground leading-tight text-balance">
            Muralidharan
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Web Developer & Digital Marketing Specialist
          </p>
        </div>

        <div
          className={`pt-8 opacity-0 transition-all duration-1000 delay-300 ${
            isLoaded ? 'opacity-100' : 'translate-y-10'
          }`}
        >
          <a
            href="#projects"
            className="inline-flex items-center justify-center px-8 py-3 bg-accent text-accent-foreground font-bold rounded-lg hover:shadow-lg hover-glow transition-all duration-300 group"
          >
            View My Work
            <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 transition-all duration-1000 delay-500 ${
          isLoaded ? 'opacity-100' : ''
        }`}
      >
        <div className="animate-bounce">
          <svg
            className="w-6 h-6 text-accent"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </div>
    </section>
  )
}
