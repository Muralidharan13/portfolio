import { useEffect, useRef, useState } from 'react'
import { 
  Code2, 
  Terminal, 
  Database, 
  Cpu, 
  Globe, 
  Layout, 
  Layers, 
  Zap,
  BookOpen,
  Framer,
  GitBranch,
  Flame,
  Wind
} from 'lucide-react'

const techStack = [
  { name: 'HTML5', icon: <div className="text-[#E34F26]"><Globe className="w-8 h-8" /></div>, category: 'Frontend' },
  { name: 'CSS3', icon: <div className="text-[#1572B6]"><Layout className="w-8 h-8" /></div>, category: 'Frontend' },
  { name: 'JavaScript', icon: <div className="text-[#F7DF1E]"><Code2 className="w-8 h-8" /></div>, category: 'Frontend' },
  { name: 'React', icon: <div className="text-[#61DAFB]"><Zap className="w-8 h-8" /></div>, category: 'Library' },
  { name: 'Redux', icon: <div className="text-[#764ABC]"><Layers className="w-8 h-8" /></div>, category: 'State' },
  { name: 'Tailwind', icon: <div className="text-[#06B6D4]"><Wind className="w-8 h-8" /></div>, category: 'Styling' },
  { name: 'Framer', icon: <div className="text-[#0055FF]"><Framer className="w-8 h-8" /></div>, category: 'Motion' },
  { name: 'Git', icon: <div className="text-[#F05032]"><GitBranch className="w-8 h-8" /></div>, category: 'Version' },
  { name: 'Firebase', icon: <div className="text-[#FFCA28]"><Flame className="w-8 h-8" /></div>, category: 'Backend' },
  { name: 'Node.js', icon: <div className="text-[#339933]"><Terminal className="w-8 h-8" /></div>, category: 'Runtime' },
  { name: 'C#', icon: <div className="text-[#239120]"><Cpu className="w-8 h-8" /></div>, category: 'Language' },
  { name: 'SQL Server', icon: <div className="text-[#CC2927]"><Database className="w-8 h-8" /></div>, category: 'Database' },
]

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
    title: 'Expert Coaching',
    description: 'Empowering the next generation of developers through hands-on full-stack training.',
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
    <section id="skills" ref={sectionRef} className="py-12 px-6 relative overflow-hidden bg-background">
      <div className="absolute inset-0 pixel-grid opacity-5" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20">
          <div className="space-y-4">
            <div className="h-1 w-20 bg-primary rounded-full" />
            <p className="text-primary text-[10px] font-semibold uppercase tracking-wide">Inventory</p>
            <h2 className="text-6xl md:text-8xl font-semibold text-foreground tracking-tight leading-none">
              SK<span className="text-gradient-accent">ILLS</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-xs text-lg font-light leading-tight italic">
            "A specialized toolkit engineered for high-performance scale."
          </p>
        </div>

        {/* 3D Tech Stack Grid */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-12 mb-40">
          {techStack.map((skill, index) => (
            <div 
              key={skill.name}
              className={`group flex flex-col items-center transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="w-24 h-24 glass-poly mb-4">
                <div className="bg-card shadow-sm border border-border-poly-inner flex items-center justify-center p-4">
                  <div className="group-hover:-translate-y-1 transition-transform duration-500">
                    {skill.icon}
                  </div>
                </div>
              </div>
              <h4 className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground group-hover:text-primary transition-colors">
                {skill.name}
              </h4>
            </div>
          ))}
        </div>

        {/* Services / Expertise */}
        <div className="space-y-4">
          <div className="mb-10">
            <p className="text-primary text-[10px] font-semibold uppercase tracking-wide mb-2">Domain Expertise</p>
            <div className="h-px w-full bg-muted/30 dark:bg-white/5" />
          </div>
          
          {services.map((service, index) => (
            <div
              key={service.index}
              className={`group relative py-12 border-t border-border flex flex-col md:flex-row md:items-center justify-between gap-10 transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150 + 1200}ms` }}
            >
              <div className="flex items-center gap-10">
                <span className="text-primary text-[10px] font-semibold tracking-wide font-mono opacity-40 group-hover:opacity-100 transition-opacity">
                  {service.index}
                </span>
                <h3 className="text-4xl md:text-5xl font-semibold text-foreground tracking-tight group-hover:translate-x-4 transition-transform duration-500">
                  {service.title}
                </h3>
              </div>
              
              <div className="md:max-w-md">
                <p className="text-muted-foreground text-lg font-light leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="absolute bottom-0 left-0 h-px w-0 bg-primary group-hover:w-full transition-all duration-700" />
            </div>
          ))}
          <div className="border-t border-border" />
        </div>
      </div>
    </section>
  )
}
