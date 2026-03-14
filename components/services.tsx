'use client'

import { useEffect, useRef, useState } from 'react'
import { Code2, Zap, TrendingUp, Palette } from 'lucide-react'

export function Services() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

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

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const services = [
    {
      icon: Code2,
      title: 'Web Development',
      description: 'Custom websites and applications built with modern technologies for optimal performance and user experience.',
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Beautiful, intuitive interfaces designed with accessibility and user engagement as priorities.',
    },
    {
      icon: Zap,
      title: 'Performance Optimization',
      description: 'Speed and efficiency optimization to ensure your digital products perform at their peak.',
    },
    {
      icon: TrendingUp,
      title: 'Digital Marketing',
      description: 'Strategic marketing solutions including SEO, content strategy, and conversion optimization.',
    },
  ]

  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-24 px-6 bg-background"
    >
      <div className="max-w-6xl mx-auto">
        <div className={`space-y-4 mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}>
          <p className="text-accent text-sm font-medium tracking-widest uppercase">What I Offer</p>
          <h2 className="text-5xl md:text-6xl font-black text-foreground">
            Services <span className="text-accent">&</span> Expertise
          </h2>
        </div>

        <div className={`grid md:grid-cols-2 gap-8 transition-all duration-1000 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}>
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="group bg-card rounded-xl border border-border p-8 hover:border-accent hover-glow transition-all duration-300"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
