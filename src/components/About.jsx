import { useEffect, useRef, useState } from 'react'

export function About() {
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

  const skills = [
    'Frontend Architecture', 'Full-stack Strategy', 'UI/UX Orchestration',
    'Node.js Ecosystem', 'Cloud Native Systems', 'Performance Engineering'
  ]

  return (
    <section id="about" ref={sectionRef} className="py-32 px-6 relative overflow-hidden bg-background">
      <div className="absolute inset-0 pixel-grid opacity-5" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className={`space-y-6 text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="space-y-6">
            <div className="h-1 w-20 bg-accent rounded-full mx-auto" />
            <p className="text-accent text-[10px] font-black uppercase tracking-[0.5em]">Foundations</p>
            <h2 className="text-6xl md:text-[8rem] font-black text-foreground tracking-tighter leading-none">
              ARTE<span className="text-gradient-accent">FACT</span>
            </h2>
          </div>
          
          <div className="space-y-8 text-xl md:text-3xl text-muted-foreground font-light leading-relaxed max-w-2xl mx-auto">
            <p>
              My practice revolves around the intersection of <span className="text-foreground font-medium italic">aesthetic elegance</span> and <span className="text-foreground font-medium italic">technical precision</span>.
            </p>
            <p>
              I architect digital artifacts that aren't just tools, but unconventional experiences designed to scale and endure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-12">
            {skills.map((skill, index) => (
              <div 
                key={skill} 
                className={`group relative p-8 glass border-white/5 rounded-3xl transition-all duration-500 hover:scale-[1.02] hover:bg-white/10 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="absolute top-6 right-8 text-4xl font-black text-white/5 group-hover:text-accent/20 transition-colors">
                  {(index + 1).toString().padStart(2, '0')}
                </div>
                
                <div className="space-y-4">
                  <div className="h-1 w-12 bg-accent/30 rounded-full group-hover:w-20 group-hover:bg-accent transition-all duration-500" />
                  <p className="text-2xl font-black uppercase tracking-tight text-white/80 group-hover:text-white transition-colors">
                    {skill.split(' ').map((word, i) => (
                      <span key={i} className="block">{word}</span>
                    ))}
                  </p>
                </div>

                {/* Subtle corner accent */}
                <div className="absolute bottom-0 right-0 w-16 h-16 bg-gradient-to-br from-transparent to-accent/5 rounded-br-3xl transition-opacity opacity-0 group-hover:opacity-100" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
