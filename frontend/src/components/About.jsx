import { motion } from 'framer-motion'
import { Code2, ShieldCheck, Database, Layers, Wrench, GraduationCap, Cpu, Award } from 'lucide-react'

export function About() {
  const technicalSkills = [
    { category: 'Java & Backend', icon: Code2, items: ['Java (Java 17)', 'Spring Boot', 'Spring RESTful Services', 'Microservices Architecture', 'Spring Integration'] },
    { category: 'Security & Cloud', icon: ShieldCheck, items: ['Spring Security', 'Keycloak', 'AWS Deployment', 'Authentication & Authorization'] },
    { category: 'Frontend', icon: Layers, items: ['React.js', 'Redux', 'JavaScript (ES6+)', 'HTML5 / CSS3', 'Tailwind CSS'] },
    { category: 'Databases & Storage', icon: Database, items: ['MySQL', 'DynamoDB', 'MongoDB', 'Database Optimization'] },
    { category: 'Event Streaming & Messaging', icon: Cpu, items: ['Apache Kafka', 'Event-Driven Architecture', 'Real-Time Producers'] },
    { category: 'DevOps & Tools', icon: Wrench, items: ['Maven', 'Git & GitHub', 'Jenkins (CI/CD)', 'Jira', 'Postman'] },
  ]

  const softSkills = ['Motivator', 'Team Player', 'Change Agent', 'Collaborator', 'Adaptable', 'Communicator']

  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden bg-background">
      <div className="absolute inset-0 pixel-grid opacity-5 pointer-events-none" />
      <div className="absolute top-1/3 -right-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-20">
        
        {/* Profile Header & Summary */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8 max-w-4xl"
        >
          <div className="inline-block px-4 py-1.5 bg-primary/20 rounded-full">
            <h2 className="text-primary text-xs font-bold uppercase tracking-[0.4em]">About Me</h2>
          </div>
          
          <h3 className="text-5xl md:text-7xl font-bold text-foreground tracking-tighter leading-tight">
            ENGINEERING <span className="text-primary">SCALABLE</span> SYSTEMS
          </h3>

          <p className="text-xl md:text-2xl text-muted-foreground font-medium leading-relaxed">
            Accomplished Software Engineer with <span className="text-foreground font-bold">3+ years of experience</span> in Java-based enterprise application development, backend microservices, and modern React.js. Performance-focused and cloud-ready, with strong expertise in <span className="text-primary font-bold">Spring Boot, Kafka real-time streaming, Spring Security, Keycloak</span>, and agile delivery.
          </p>
        </motion.div>

        {/* Technical Skills Grid */}
        <div className="space-y-8">
          <motion.h4 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-foreground tracking-tight flex items-center gap-3"
          >
            <Cpu className="text-primary w-8 h-8" />
            Technical Expertise
          </motion.h4>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technicalSkills.map((skillGroup, idx) => {
              const Icon = skillGroup.icon
              return (
                <motion.div
                  key={skillGroup.category}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-8 bg-card shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-border/50 rounded-3xl space-y-4 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h5 className="text-xl font-bold text-foreground">{skillGroup.category}</h5>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {skillGroup.items.map(item => (
                      <span key={item} className="px-3 py-1 bg-muted/60 text-foreground text-xs font-semibold rounded-full border border-border/30">
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Education & Soft Skills */}
        <div className="grid lg:grid-cols-2 gap-12 pt-6">
          {/* Education */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-10 bg-card shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-border/50 rounded-3xl space-y-6"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center shadow-md">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-primary uppercase tracking-widest">Education</h4>
                <h5 className="text-2xl font-bold text-foreground">BTech in Information Technology</h5>
              </div>
            </div>
            
            <div className="pt-2 space-y-2 border-t border-border/40">
              <p className="text-lg font-semibold text-foreground">Sri Manakula Vinayagar Engineering College</p>
              <p className="text-sm text-muted-foreground">Puducherry, Graduated 2023</p>
            </div>
          </motion.div>

          {/* Soft Skills */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-10 bg-card shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-border/50 rounded-3xl space-y-6 flex flex-col justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-primary uppercase tracking-widest">Core Competencies</h4>
                <h5 className="text-2xl font-bold text-foreground">Soft Skills & Leadership</h5>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4">
              {softSkills.map(skill => (
                <span key={skill} className="px-5 py-2 bg-primary/10 text-primary font-bold text-sm rounded-full border border-primary/20 shadow-sm">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  )
}
