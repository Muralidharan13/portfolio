import { useEffect, useRef, useState } from 'react'

const services = [
  {
    index: 'S-01',
    title: 'Systems Architecture',
    description: 'Engineering resilient, scalable digital frameworks from the ground up.',
  },
  {
    index: 'S-02',
    title: 'Interface Orchestration',
    description: 'Crafting fluid, non-linear user journeys that merge brand and technology.',
  },
  {
    index: 'S-03',
    title: 'Full-Stack Transmission',
    description: 'End-to-end development focused on high-performance data streams.',
  },
  {
    index: 'S-04',
    title: 'Digital Strategy',
    description: 'Distilling complex market signals into tactical digital products.',
  },
]

export function Skills() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="services" ref={sectionRef} className="py-32 px-6 relative overflow-hidden bg-background">
      <div className="absolute inset-0 pixel-grid opacity-5" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-10">
          <div className="space-y-4">
            <div className="h-1 w-20 bg-accent rounded-full" />
            <p className="text-accent text-[10px] font-black uppercase tracking-[0.5em]">Capabilities</p>
            <h2 className="text-6xl md:text-8xl font-black text-foreground tracking-tighter leading-none">
              STR<span className="text-gradient-accent">EAM</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-xs text-lg font-light leading-tight italic">
            "A stream of technical services designed for the non-linear web."
          </p>
        </div>

        <div className="space-y-4">
          {services.map((service, index) => (
            <div
              key={service.index}
              className={`group relative py-12 border-t border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-10 transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="flex items-center gap-10">
                <span className="text-accent text-[10px] font-black tracking-[0.3em] font-mono opacity-40 group-hover:opacity-100 transition-opacity">
                  {service.index}
                </span>
                <h3 className="text-4xl md:text-5xl font-black text-foreground tracking-tighter group-hover:translate-x-4 transition-transform duration-500">
                  {service.title}
                </h3>
              </div>
              
              <div className="md:max-w-md">
                <p className="text-muted-foreground text-lg font-light leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="absolute bottom-0 left-0 h-px w-0 bg-accent group-hover:w-full transition-all duration-700" />
            </div>
          ))}
          <div className="border-t border-white/5" />
        </div>
      </div>
    </section>
  )
}
