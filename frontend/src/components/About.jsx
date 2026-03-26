import { motion } from 'framer-motion'

export function About() {
  const skills = [
    'Full-Stack Development', 'SEO & Search Marketing', 'Social Media Strategy',
    'Conversion Optimization', 'Content Marketing', 'Analytics & Performance'
  ]

  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden bg-background">
      <div className="absolute inset-0 pixel-grid opacity-5" />
      
      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-10"
        >
          <div className="space-y-6 flex flex-col items-center">
            <div className="inline-block px-4 py-1.5 bg-primary/20 rounded-full mb-2">
              <h2 className="text-primary text-xs font-bold uppercase tracking-wide">Foundations</h2>
            </div>
            <h3 className="text-6xl md:text-[7rem] font-bold text-foreground tracking-tighter leading-none">
              GRO<span className="text-primary">WTH</span>
            </h3>
          </div>
          
          <div className="space-y-6 text-xl md:text-2xl text-muted-foreground font-medium mx-auto leading-relaxed">
            <p>
              I bridge the gap between <span className="text-foreground font-medium italic">technical excellence</span> and <span className="text-foreground font-medium italic">market reach</span>.
            </p>
            <p>
              My mission is to build digital solutions that don't just look stunning, but also drive growth, engagement, and measurable results.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
