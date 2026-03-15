import { useEffect, useRef, useState } from 'react'

export function Experience() {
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

  const experience = [
    {
      period: 'Aug 2025 – Present',
      role: 'Full Stack Development Trainer',
      company: 'Xebia',
      description: 'Delivering hands-on training programs in Full Stack Development, teaching HTML, CSS, JavaScript, React.js, and Node.js. Mentoring students to build real-world projects and industry-ready applications.',
      tags: ['Full Stack', 'React', 'Node.js', 'Training'],
      index: '01'
    },
    {
      period: '2024 – Present',
      role: 'Freelance Web Developer',
      company: 'Independent Freelancer',
      description: 'Designing and developing responsive websites and portfolio platforms for startups and personal brands.',
      tags: ['Web Development', 'Freelancing', 'Portfolio Websites'],
      index: '02'
    },
    {
      period: '2023 – 2024',
      role: 'Software Developer',
      company: 'Cloud Logic Technologies',
      description: 'Developed web applications using ASP.NET Web Forms and MS SQL Server. Built modular C# backend components and implemented WCF service endpoints. Assisted in deployment, configuration, testing, and technical support.',
      tags: ['ASP.NET', 'C#', 'MS SQL Server', 'WCF'],
      index: '03'
    }
  ]

  return (
    <section id="experience" ref={sectionRef} className="py-32 px-6 relative overflow-hidden bg-background">
      {/* Space-like background elements */}
      <div className="absolute inset-0 pixel-grid opacity-10 pointer-events-none" />
      <div className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] animate-pulse-slow-reverse" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Title */}
        <div className={`mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
          <div className="h-1 w-12 bg-accent rounded-full mb-4" />
          <h2 className="text-sm font-black text-accent tracking-[0.6em] uppercase mb-2">Trajectory</h2>
          <h3 className="text-7xl md:text-9xl font-black text-foreground tracking-tighter leading-none">
            PRO<span className="text-gradient-accent">FILE</span>
          </h3>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Main Timeline Column */}
          <div className="lg:col-span-7 space-y-12">
            {experience.map((item, idx) => (
              <div 
                key={idx}
                className={`group relative p-8 glass border-white/5 rounded-[32px] transition-all duration-1000 hover:bg-white/5 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
                style={{ transitionDelay: `${idx * 200}ms` }}
              >
                <div className="absolute -top-6 -left-6 text-6xl font-black text-white/5 group-hover:text-accent/10 transition-colors pointer-events-none">
                  {item.index}
                </div>
                
                <div className="space-y-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <span className="text-xs font-black text-accent tracking-[0.3em] uppercase">{item.period}</span>
                    <h4 className="text-xl font-bold text-white/90">{item.company}</h4>
                  </div>
                  
                  <h5 className="text-3xl md:text-4xl font-black text-foreground tracking-tight group-hover:text-accent transition-colors">
                    {item.role}
                  </h5>
                  
                  <p className="text-muted-foreground text-lg font-light leading-relaxed max-w-xl">
                    {item.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 pt-4">
                    {item.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 text-[10px] font-black uppercase tracking-widest bg-accent-foreground/5 text-accent/80 rounded-full border border-accent/10">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Neon Glow Corner */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-[40px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>

          {/* Floating Highlight Card Column */}
          <div className="lg:col-span-5 relative">
            <div className={`lg:sticky lg:top-32 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
              <div className="group relative p-10 glass-dark border-accent/20 rounded-[40px] overflow-hidden hover-glow transition-all duration-700">
                {/* Background Animation */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent opacity-50" />
                <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-accent/5 rounded-full blur-3xl animate-pulse" />
                
                <div className="relative space-y-8">
                  <div className="h-1 w-20 bg-accent rounded-full animate-pulse" />
                  
                  <p className="text-2xl md:text-3xl font-light text-foreground leading-[1.4] italic">
                    "Building modern <span className="text-accent font-medium">web applications</span> and empowering students through practical <span className="text-accent font-medium">full stack development training</span>."
                  </p>
                  
                  <div className="space-y-4 pt-6">
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">Core Focus</p>
                    <div className="flex flex-wrap gap-3">
                      {['Full Stack', 'Training', 'Web Development'].map(tag => (
                        <div key={tag} className="flex items-center gap-2">
                          <div className="h-1 w-1 bg-accent rounded-full" />
                          <span className="text-xs font-black uppercase tracking-widest text-white/70">{tag}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-8 right-8 w-12 h-12 border-t-2 border-r-2 border-accent/20 rounded-tr-xl" />
              </div>

              {/* Unique Detail */}
              <div className="mt-8 flex items-center justify-between px-8 py-4 glass border-white/5 rounded-2xl opacity-40 hover:opacity-100 transition-opacity cursor-default">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Active Research</span>
                <div className="flex gap-1">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="h-1 w-1 bg-accent animate-bounce" style={{ animationDelay: `${i * 0.2}s` }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
