import { useEffect, useRef, useState } from 'react'

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section className="relative min-h-[90vh] w-full overflow-hidden bg-background pt-12 pb-12 flex items-center">
      {/* Dynamic Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className="glow-blob w-[800px] h-[800px] bg-accent/20 -top-1/4 -left-1/4"
          style={{ animationDelay: '0s' }}
        />
        <div 
          className="glow-blob w-[600px] h-[600px] bg-blue-500/10 bottom-0 -right-20"
          style={{ animationDelay: '-2s' }}
        />
      </div>

      {/* Grid Texture */}
      <div className="absolute inset-0 pixel-grid pointer-events-none" />

      {/* Main content - Centered Layout */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 flex flex-col items-center text-center space-y-8">
        <div className={`space-y-4 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="space-y-6">
            <h1 className="text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.85]">
              <span className="text-gradient block">MURALI</span>
              <span className="text-gradient-accent block mt-2">DHARAN</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-light tracking-tight max-w-2xl mx-auto pt-4 leading-relaxed">
              Crafting <span className="text-foreground font-medium italic">unconventional</span> digital experiences through technical precision and architectural excellence.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-12">
            <a
              href="#projects"
              className="group relative px-10 py-5 bg-accent text-accent-foreground font-black text-xs uppercase tracking-[0.4em] rounded-2xl overflow-hidden transition-all hover:scale-105 active:scale-95"
            >
              <span className="relative z-10">View Portfolio</span>
              <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
            </a>
            
            <a
              href="#contact"
              className="px-10 py-5 glass border-white/5 rounded-2xl text-[10px] font-black uppercase tracking-[0.4em] hover:bg-white/10 transition-all"
            >
              Start Project
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
