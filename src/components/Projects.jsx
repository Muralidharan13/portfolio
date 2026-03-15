import { useEffect, useRef, useState } from 'react'

import { ArrowUpRight } from 'lucide-react'

const projects = [
  {
    title: 'SS40 Network',
    category: 'Networking Platform',
    description: 'A modern futuristic tech-driven networking platform designed for seamless connections.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop',
    link: 'https://ss40network.com/',
    size: 'lg',
    tags: ['Next.js', 'Networking', 'Futuristic UI'],
  },
  {
    title: 'Sarguru Organics',
    category: 'Website',
    description: 'Organic farming and sustainable product showcase platform.',
    image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=2000&auto=format&fit=crop',
    link: 'https://sarguruorganics.com/',
    size: 'sm',
    tags: ['Sustainability', 'Organic', 'Web'],
  },
  {
    title: 'TKS School',
    category: 'Website',
    description: 'Modern educational portal for student and faculty management.',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2000&auto=format&fit=crop',
    link: 'https://tksmatricschool.org/',
    size: 'sm',
    tags: ['EdTech', 'Education', 'Portal'],
  },
  {
    title: 'To & To Packers & Movers',
    category: 'Website',
    description: 'Comprehensive logistics platform for residential and commercial relocation services.',
    image: '/toto-logo.png',
    link: 'https://toandtopackersandmovers.com/',
    size: 'sm',
    tags: ['Logistics', 'Service', 'Booking'],
  },
  {
    title: 'Loan Agency',
    category: 'Website',
    description: 'Financial services platform for streamlined loan applications.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=2000&auto=format&fit=crop',
    link: 'https://balajiloanagency.com/',
    size: 'sm',
    tags: ['Finance', 'Banking', 'Web'],
  },
  {
    title: 'VPS Pumps Corp',
    category: 'Irrigation',
    description: 'Specialized high-performance pumps and smart irrigation solutions marketplace.',
    image: '/vps-pumps-new.png',
    link: 'https://balajiloanagency.de/',
    size: 'sm',
    tags: ['AgriTech', 'Industrial', 'Pumps'],
  },
  {
    title: 'To & To Core Cutting',
    category: 'Website',
    description: 'Industrial precision core cutting and construction services platform.',
    image: '/toto-logo.png',
    link: 'https://toandtocorecutting.com/',
    size: 'sm',
    tags: ['Industrial', 'Service', 'Construction'],
  },
]

export function Projects() {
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

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="projects" ref={sectionRef} className="py-24 px-6 relative overflow-hidden bg-background">
      {/* Background Enhancements */}
      <div className="absolute inset-0 pixel-grid opacity-20 pointer-events-none" />
      <div 
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{ 
          backgroundImage: 'url(https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2000)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/20 rounded-full blur-[160px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-6">
          <div className="space-y-4">
            <div className="h-1 w-20 bg-accent rounded-full" />
            <p className="text-accent text-[10px] font-black uppercase tracking-[0.5em]">Selected Works</p>
            <h2 className="text-6xl md:text-8xl font-black text-foreground tracking-tighter leading-none">
              RECENT <span className="text-gradient-accent">PROJECTS</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-xs text-lg font-light leading-tight italic">
            "A collection of technical artifacts and digital works."
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`relative group ${
                project.size === 'lg' ? 'md:col-span-12 lg:col-span-8' : 'md:col-span-12 lg:col-span-4'
              } transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-[40px] glass-dark border-white/10 group-hover-glow transition-all duration-700 bg-[#0a0a0a]">
                {/* Image Overlay with robust img tag and smart background for logos */}
                <div className={`absolute inset-0 w-full h-full ${project.image.endsWith('.png') ? 'bg-white p-12' : ''}`}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className={`w-full h-full ${project.image.endsWith('.png') ? 'object-contain' : 'object-cover'} transition-transform duration-1000 group-hover:scale-105 opacity-100`}
                    loading="lazy"
                  />
                </div>
                
                {/* Lighter Content Overlay for better visibility - only for non-logos or adjusted for logos */}
                <div className={`absolute inset-0 z-10 bg-gradient-to-t ${project.image.endsWith('.png') ? 'from-black/60' : 'from-black/95'} via-black/30 to-transparent`} />
                
                <div className="absolute inset-0 z-20 p-10 flex flex-col justify-end gap-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[9px] font-black uppercase tracking-widest text-white border border-white/20 px-2 py-1 rounded-full bg-black/40 backdrop-blur-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="w-full flex items-end justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="text-3xl md:text-4xl font-black text-white tracking-tighter group-hover:text-accent transition-colors truncate mb-1 drop-shadow-2xl">
                        {project.title}
                      </h3>
                      <p className="text-white/80 text-xs font-medium tracking-tight max-w-xs line-clamp-2 drop-shadow-xl">
                        {project.description}
                      </p>
                    </div>
                    <a 
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 w-14 h-14 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center -rotate-45 group-hover:rotate-0 group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-500 shadow-2xl"
                    >
                      <ArrowUpRight className="w-6 h-6" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
