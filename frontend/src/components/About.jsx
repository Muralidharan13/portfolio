import { motion } from 'framer-motion'

export function About() {
  const skills = [
    'Full-Stack Development', 'SEO & Search Marketing', 'Social Media Strategy',
    'Conversion Optimization', 'Content Marketing', 'Analytics & Performance'
  ]

  return (
    <section id="about" className="py-20 px-6 relative overflow-hidden bg-background">
      <div className="absolute inset-0 pixel-grid opacity-5" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Left Text Block */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 space-y-10"
          >
            <div className="space-y-6">
              <div className="inline-block px-4 py-1.5 bg-primary/20 rounded-full mb-2">
                <h2 className="text-primary text-xs font-bold uppercase tracking-wide">Foundations</h2>
              </div>
              <h3 className="text-6xl md:text-[7rem] font-bold text-foreground tracking-tighter leading-none">
                GRO<span className="text-primary">WTH</span>
              </h3>
            </div>
            
            <div className="space-y-6 text-xl md:text-2xl text-muted-foreground font-medium max-w-xl leading-relaxed">
              <p>
                I bridge the gap between <span className="text-foreground font-medium italic">technical excellence</span> and <span className="text-foreground font-medium italic">market reach</span>.
              </p>
              <p>
                My mission is to build digital solutions that don't just look stunning, but also drive growth, engagement, and measurable results.
              </p>
            </div>
          </motion.div>

          {/* Right Skills Grid */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {skills.map((skill, index) => (
              <motion.div 
                key={skill} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                className="group relative p-6 bg-card shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-border/50 rounded-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/20 text-primary flex items-center justify-center font-bold text-xl">
                  {index + 1}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground">
                    {skill}
                  </h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
          
        </div>
      </div>
    </section>
  )
}
