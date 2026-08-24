import { motion } from 'framer-motion'

export function Hero() {
  return (
    <section className="relative py-24 w-full bg-background flex items-center min-h-[90vh] overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
        
        {/* Left Content Column */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", staggerChildren: 0.15 }}
          className="flex-1 space-y-8 text-left"
        >
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="inline-block px-6 py-2 bg-primary/20 rounded-full shadow-sm border border-primary/20"
          >
            <span className="text-primary text-sm font-bold uppercase tracking-wide">
              Java Full Stack & Microservices Engineer (3+ Yrs Exp)
            </span>
          </motion.div>

          <div className="space-y-4">
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-6xl md:text-[7rem] font-bold text-foreground tracking-tighter leading-[0.85] mb-6"
            >
              <span className="block">MURALI</span>
              <span className="text-primary block mt-2">DHARAN T</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 0.8, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-xl md:text-2xl text-foreground font-medium max-w-xl leading-relaxed"
            >
              Building <span className="text-primary font-bold italic">scalable enterprise applications</span> with Java, Spring Boot, Microservices, Kafka, and <span className="text-primary font-bold italic">modern React.js</span>.
            </motion.p>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 pt-6"
          >
            <a
              href="#projects"
              className="px-8 py-4 bg-foreground justify-center text-background font-bold tracking-wide rounded-full shadow-lg transition-all hover:bg-primary hover:text-primary-foreground hover:-translate-y-1 group flex items-center gap-3"
            >
              View Portfolio
              <span className="ml-2 font-normal text-lg transition-transform group-hover:translate-x-1">→</span>
            </a>
            
            <a
              href="#contact"
              className="px-8 py-4 justify-center bg-card border border-border/50 text-foreground font-bold tracking-wide rounded-full shadow-sm transition-all hover:bg-primary/10 hover:border-primary hover:text-primary hover:-translate-y-1 block text-center"
            >
              Start Project
            </a>
          </motion.div>
        </motion.div>
        {/* Right Image/Graphic Column */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="flex-1 relative w-full flex justify-center lg:justify-end"
        >
          {/* Aesthetic Circle Background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] md:w-[500px] md:h-[500px] bg-primary/20 rounded-full" />
          
          <div className="relative z-10 w-full max-w-md aspect-square bg-card rounded-[40px] shadow-2xl overflow-hidden border-4 border-white transform rotate-2 hover:rotate-0 transition-all duration-700 group">
             {/* Profile Image */}
             <img 
               src="/profile.jpg" 
               alt="Muralidharan Profile" 
               className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
             />
             {/* Inner border/shadow overlay for a premium feel */}
             <div className="absolute inset-0 border-[6px] border-white/10 rounded-[40px] pointer-events-none" />
          </div>
          
          {/* Decorative Float Elements */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute -top-10 right-10 w-20 h-20 bg-primary/30 rounded-full blur-xl"
          />
          <motion.div 
            animate={{ y: [0, 20, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-10 left-10 w-32 h-32 bg-secondary/30 rounded-full blur-2xl"
          />
        </motion.div>
        
      </div>
    </section>
  )
}
