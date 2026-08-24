import { motion } from 'framer-motion'
import { Briefcase, CheckCircle2 } from 'lucide-react'

export function Experience() {
  const experiences = [
    {
      period: 'April 2023 – August 2026',
      role: 'Software Engineer',
      company: 'Sense App',
      description: 'Engineered high-performance backend microservices and profile UI capabilities. Focused on real-time event streaming, database migration, and secure data workflows.',
      bullets: [
        'UI Enhancement & Data Integrity: Implemented enhanced profile UI with new DB columns, editable fields, and seamless data consistency.',
        'Dynamic Data Rendering: Built dynamic retrieval and rendering of former code on profile pages for accurate workflow display.',
        'Secure Data Management: Developed delete mode functionality with backend validation for secure data updates directly from UI.',
        'Real-Time Data Streaming: Created Kafka producers for real-time data capture and publishing structured messages to Kafka topics.',
        'Legacy System Optimization: Led MySQL decommissioning and code refactoring, eliminating legacy dependencies and reducing technical debt.'
      ],
      tags: ['Java 17', 'Spring Boot', 'Apache Kafka', 'MySQL Decommissioning', 'Microservices', 'React.js'],
      index: '01'
    },
    {
      period: 'Internship',
      role: 'Software Engineering Intern',
      company: 'AllDigi Tech Limited (Ranger Apparel)',
      description: 'Gained comprehensive hands-on training in full-stack web development and REST API integration.',
      bullets: [
        'Frontend Development: Built responsive UI layouts using HTML, CSS, JavaScript, and modern component structures.',
        'Backend & APIs: Developed Java and Spring Boot REST APIs with database integration and CRUD operations.',
        'System Integration: Explored how frontend applications seamlessly communicate with backend services via RESTful APIs.'
      ],
      tags: ['Java', 'Spring Boot', 'REST APIs', 'JavaScript', 'SQL', 'CRUD'],
      index: '02'
    }
  ]

  return (
    <section id="experience" className="py-24 px-6 relative overflow-hidden bg-background">
      <div className="absolute inset-0 pixel-grid opacity-10 pointer-events-none" />
      <div className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16 space-y-4"
        >
          <div className="inline-block px-4 py-1.5 bg-primary/20 rounded-full">
            <h2 className="text-primary text-xs font-bold uppercase tracking-[0.6em]">Career Trajectory</h2>
          </div>
          <h3 className="text-5xl md:text-7xl font-bold text-foreground tracking-tighter leading-none">
            WORK <span className="text-primary">EXPERIENCE</span>
          </h3>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Main Timeline Column */}
          <div className="lg:col-span-8 space-y-10">
            {experiences.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: idx * 0.15, ease: "easeOut" }}
                className="group relative p-8 md:p-10 bg-card shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-border/50 rounded-3xl transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgb(0,0,0,0.08)] space-y-6"
              >
                <div className="absolute -top-5 -left-5 w-12 h-12 bg-primary text-primary-foreground font-bold text-xl rounded-2xl flex items-center justify-center shadow-lg transform transition-transform group-hover:scale-110">
                  {item.index}
                </div>
                
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-2">
                  <span className="inline-block w-fit px-4 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-wide">
                    {item.period}
                  </span>
                  <h4 className="text-xl font-bold text-muted-foreground">{item.company}</h4>
                </div>
                
                <div>
                  <h5 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight mb-3">
                    {item.role}
                  </h5>
                  <p className="text-muted-foreground text-base md:text-lg font-medium leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Bullet Points */}
                <div className="space-y-3 pt-2 border-t border-border/40">
                  {item.bullets.map((bullet, bIdx) => (
                    <div key={bIdx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <p className="text-sm md:text-base text-foreground/90 font-medium leading-normal">
                        {bullet}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {item.tags.map(tag => (
                    <span key={tag} className="px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide bg-background text-foreground/80 rounded-full border border-border">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Floating Highlight Card Column */}
          <div className="lg:col-span-4 relative">
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="lg:sticky lg:top-32"
            >
              <div className="relative p-10 bg-card border border-border shadow-xl rounded-3xl overflow-hidden space-y-8">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center font-bold text-2xl shadow-lg">
                  <Briefcase className="w-8 h-8" />
                </div>
                
                <h3 className="text-3xl font-bold text-foreground leading-tight">
                  3+ Years Enterprise Experience
                </h3>
                
                <p className="text-base text-muted-foreground font-medium leading-relaxed">
                  Specialized in building scalable Java Spring Boot microservices, Kafka event pipelines, DB migrations, and modern UI integration.
                </p>
                
                <div className="space-y-4 pt-4 border-t border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold">✓</div>
                    <span className="font-semibold text-foreground text-sm">Microservices & Kafka</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold">✓</div>
                    <span className="font-semibold text-foreground text-sm">Spring Security & Keycloak</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold">✓</div>
                    <span className="font-semibold text-foreground text-sm">CI/CD & Cloud Deployment</span>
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
