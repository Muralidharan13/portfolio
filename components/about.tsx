'use client'

import { useEffect, useRef, useState } from 'react'

export function About() {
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

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 px-6 bg-background"
    >
      <div className="max-w-6xl mx-auto">
        <div className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-1000 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}>
          {/* Left content */}
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-accent text-sm font-medium tracking-widest uppercase">About Me</p>
              <h2 className="text-5xl md:text-6xl font-black text-foreground">
                Building Digital
                <span className="text-accent"> Experiences</span>
              </h2>
            </div>

            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
              <p>
                I'm a passionate web developer and digital marketing specialist with a keen eye for design and user experience. With over 5 years of experience, I've helped businesses transform their digital presence.
              </p>
              <p>
                My expertise spans frontend development, performance optimization, and strategic digital marketing campaigns. I believe in creating not just beautiful websites, but functional, accessible digital products.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="space-y-2">
                <p className="text-3xl font-black text-accent">50+</p>
                <p className="text-muted-foreground text-sm">Projects Completed</p>
              </div>
              <div className="space-y-2">
                <p className="text-3xl font-black text-accent">40+</p>
                <p className="text-muted-foreground text-sm">Happy Clients</p>
              </div>
            </div>
          </div>

          {/* Right - Tech Stack */}
          <div className="bg-card rounded-2xl p-8 border border-border hover-glow">
            <h3 className="text-2xl font-bold text-foreground mb-6">Tech Stack</h3>
            <div className="space-y-4">
              {[
                { category: 'Frontend', skills: 'React, Next.js, TypeScript, Tailwind CSS' },
                { category: 'Backend', skills: 'Node.js, Express, PostgreSQL, APIs' },
                { category: 'Tools', skills: 'Git, Docker, Figma, Vercel' },
                { category: 'Marketing', skills: 'SEO, Analytics, Content Strategy' },
              ].map((item) => (
                <div key={item.category} className="space-y-2">
                  <p className="font-bold text-accent text-sm">{item.category}</p>
                  <p className="text-muted-foreground text-sm">{item.skills}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
