import { motion } from 'framer-motion'

export function Experience() {
  const experience = [
    {
      period: 'Aug 2025 – Present',
      role: 'Technical Trainer',
      company: 'Xebia (Contract)',
      description: 'Developing and delivering advanced technical training programs. Focusing on full-stack development, modern architectural patterns, and engineering excellence for professional growth.',
      tags: ['Technical Training', 'Full Stack', 'Architecture', 'Mentorship'],
      index: '01'
    },
    {
      period: '2024 – Present',
      role: 'Freelance Web Dev & Marketer',
      company: 'Independent Professional',
      description: 'Designing high-converting websites and executing targeted digital marketing campaigns. Specialized in SEO, PPC, and brand positioning for startups.',
      tags: ['Web Dev', 'SEO', 'PPC', 'Growth Marketing'],
      index: '02'
    },
    {
      period: '2023 – 2024',
      role: 'Software Developer',
      company: 'Cloud Logic Technologies',
      description: 'Optimized web application performance and database architecture. Built scalable backend systems using ASP.NET and C# focused on business efficiency.',
      tags: ['ASP.NET', 'C#', 'SQL Server', 'Performance'],
      index: '03'
    }
  ]

  return (
    <section id="experience" className="py-12 px-6 relative overflow-hidden bg-background">
      {/* Space-like background elements */}
      <div className="absolute inset-0 pixel-grid opacity-10 pointer-events-none" />
      <div className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] animate-pulse-slow-reverse" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Title */}
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16"
        >
          <div className="inline-block px-4 py-1.5 bg-primary/20 rounded-full mb-6">
            <h2 className="text-primary text-xs font-bold uppercase tracking-[0.6em]">Trajectory</h2>
          </div>
          <h3 className="text-5xl md:text-7xl font-bold text-foreground tracking-tighter leading-none">
            PRO<span className="text-primary">FILE</span>
          </h3>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Main Timeline Column */}
          <div className="lg:col-span-7 space-y-8">
            {experience.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: idx * 0.15, ease: "easeOut" }}
                className="group relative p-8 bg-card shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-border/50 rounded-2xl transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]"
              >
                <div className="absolute -top-6 -left-6 w-12 h-12 bg-primary text-primary-foreground font-bold text-xl rounded-full flex items-center justify-center shadow-lg transform transition-transform group-hover:scale-110">
                  {item.index}
                </div>
                
                <div className="space-y-4 pt-2">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <span className="inline-block px-3 py-1 bg-muted rounded-full text-xs font-bold text-foreground/70 uppercase tracking-wide">{item.period}</span>
                    <h4 className="text-xl font-bold text-primary">{item.company}</h4>
                  </div>
                  
                  <h5 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight">
                    {item.role}
                  </h5>
                  
                  <p className="text-muted-foreground text-lg font-medium leading-relaxed max-w-xl">
                    {item.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 pt-4">
                    {item.tags.map(tag => (
                      <span key={tag} className="px-4 py-1.5 text-xs font-bold uppercase tracking-wide bg-background text-foreground/80 rounded-full border border-border">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Floating Highlight Card Column */}
          <div className="lg:col-span-5 relative">
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="lg:sticky lg:top-32"
            >
              <div className="relative p-10 bg-foreground text-background rounded-3xl overflow-hidden shadow-2xl">
                {/* Background Decoration */}
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary rounded-full blur-[80px] opacity-40 mix-blend-screen" />
                
                <div className="relative z-10 space-y-8">
                  <div className="w-fit px-6 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-lg">
                    <span className="text-foreground font-bold text-2xl tracking-tight">100%</span>
                  </div>
                  
                  <h3 className="text-3xl md:text-4xl font-bold text-background leading-[1.2]">
                    Growth-Driven Digital Solutions
                  </h3>
                  
                  <p className="text-lg text-background/80 font-medium leading-relaxed">
                    Combining technical expertise with marketing intelligence to deliver digital engines that perform, scale, and convert.
                  </p>
                  
                  <div className="space-y-4 pt-6 border-t border-background/20">
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-foreground text-xs font-bold">✓</div>
                      <span className="font-semibold text-background">Proven Success</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-foreground text-xs font-bold">✓</div>
                      <span className="font-semibold text-background">Architectural Precision</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
