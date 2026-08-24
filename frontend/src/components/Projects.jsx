import { motion } from 'framer-motion'
import { ArrowUpRight, Cpu, Layers } from 'lucide-react'

const featuredProjects = [
  {
    title: 'Strikeo E-Commerce Platform',
    category: 'Microservices & Cloud Backend',
    period: '06/2024 – Present',
    description: 'Enterprise e-commerce platform back-end built with Java, Spring Boot, and microservices architecture. Features product catalog, search, deals, and 3D product visualization. Uses Apache Kafka for asynchronous communication, deployed on AWS with Jenkins CI/CD pipelines.',
    tags: ['Java 17', 'Spring Boot', 'Microservices', 'Apache Kafka', 'AWS', 'Jenkins CI/CD', 'REST APIs'],
    featured: true
  },
  {
    title: 'Boltz.bio Healthcare Platform',
    category: 'AI-Driven Healthcare & Drug Discovery',
    period: '06/2023 – 05/2024',
    description: 'AI-driven healthcare and drug-discovery platform backend. Developed core healthcare workflow microservices, real-time event streaming with Apache Kafka, production issue debugging via AWS logs, and AI-assisted development productivity.',
    tags: ['Java', 'Spring Boot', 'Microservices', 'Apache Kafka', 'AI Integration', 'AWS Logs', 'Jenkins'],
    featured: true
  }
]

const webProjects = [
  {
    title: 'SS40 Network',
    category: 'Growth Platform',
    description: 'A high-performance digital networking platform designed for lead generation and brand authority.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop',
    link: 'https://ss40network.com/',
    tags: ['Next.js', 'Lead Gen', 'Growth Strategy'],
  },
  {
    title: 'Sarguru Organics',
    category: 'E-commerce Website',
    description: 'SEO-optimized organic farming showcase platform with a focus on conversion and user engagement.',
    image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=2000&auto=format&fit=crop',
    link: 'https://sarguruorganics.com/',
    tags: ['E-commerce', 'SEO', 'Conversion'],
  },
  {
    title: 'TKS School',
    category: 'Educational Portal',
    description: 'Modern educational management system built for scalability and automated administrative outreach.',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2000&auto=format&fit=crop',
    link: 'https://tksmatricschool.org/',
    tags: ['EdTech', 'Automation', 'Portal'],
  },
  {
    title: 'To & To Packers & Movers',
    category: 'Service Booking',
    description: 'Conversion-focused logistics platform for streamlined residential and commercial relocation leads.',
    image: '/toto-logo.png',
    link: 'https://toandtopackersandmovers.com/',
    tags: ['Logistics', 'Lead Gen', 'Booking UI'],
  },
  {
    title: 'Loan Agency',
    category: 'Financial Lead Gen',
    description: 'Data-driven financial services platform optimized for high-volume loan applications and tracking.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=2000&auto=format&fit=crop',
    link: 'https://balajiloanagency.com/',
    tags: ['Finance', 'Data Tracking', 'PPC Landing'],
  },
  {
    title: 'VPS Pumps Corp',
    category: 'Marketplace',
    description: 'High-visibility industrial marketplace for smart irrigation solutions and performance components.',
    image: '/vps-pumps-new.png',
    link: 'https://balajiloanagency.de/',
    tags: ['AgriTech', 'Industrial', 'Marketplace'],
  },
  {
    title: 'To & To Core Cutting',
    category: 'Business Website',
    description: 'Industry-leading construction services platform built to dominate local search results.',
    image: '/toto-logo.png',
    link: 'https://toandtocorecutting.com/',
    tags: ['Industrial', 'SEO', 'Construction'],
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6 relative overflow-hidden bg-background">
      <div className="absolute inset-0 pixel-grid opacity-10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[160px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10 space-y-16">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <div className="space-y-4">
            <div className="inline-block px-4 py-1.5 bg-primary/20 rounded-full">
              <h2 className="text-primary text-[10px] font-bold uppercase tracking-[0.5em]">Artifacts & Systems</h2>
            </div>
            <h3 className="text-6xl md:text-8xl font-black text-foreground tracking-tighter leading-none">
              FEATURED <span className="text-primary">PROJECTS</span>
            </h3>
          </div>
          <p className="text-muted-foreground max-w-xs text-lg font-light leading-tight italic">
            "Enterprise backend platforms and full-stack digital solutions."
          </p>
        </motion.div>

        {/* Featured Enterprise Backend Projects */}
        <div className="space-y-8">
          <div className="flex items-center gap-3">
            <Cpu className="w-6 h-6 text-primary" />
            <h4 className="text-2xl font-bold text-foreground">Enterprise Backend Systems</h4>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {featuredProjects.map((proj, idx) => (
              <motion.div
                key={proj.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="p-8 md:p-10 bg-card border border-border/60 shadow-lg rounded-3xl space-y-6 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden flex flex-col justify-between"
              >
                <div className="space-y-4 z-10 relative">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="px-3.5 py-1 bg-primary/20 text-primary text-xs font-bold uppercase tracking-wide rounded-full">
                      {proj.category}
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground">{proj.period}</span>
                  </div>

                  <h3 className="text-3xl font-bold text-foreground tracking-tight">
                    {proj.title}
                  </h3>

                  <p className="text-muted-foreground text-base leading-relaxed">
                    {proj.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-border/40 z-10 relative">
                  {proj.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-muted/60 text-foreground/90 text-xs font-semibold rounded-full border border-border/30">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Web Solutions Carousel */}
        <div className="space-y-8 pt-8">
          <div className="flex items-center gap-3">
            <Layers className="w-6 h-6 text-primary" />
            <h4 className="text-2xl font-bold text-foreground">Client Web Applications</h4>
          </div>

          <div className="flex overflow-x-auto gap-8 pb-8 pt-2 px-2 -mx-2 snap-x snap-mandatory hide-scrollbar">
            {webProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ type: "spring", stiffness: 100, damping: 20, delay: index * 0.08 }}
                className="w-[85vw] sm:w-[420px] shrink-0 snap-center md:snap-start bg-card shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-border/50 rounded-3xl flex flex-col group hover:-translate-y-2 hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-500 overflow-hidden"
              >
                <div className={`relative aspect-[16/10] overflow-hidden w-full ${project.image.endsWith('.png') ? 'bg-white p-12' : 'bg-muted/50'}`}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className={`w-full h-full transition-transform duration-700 group-hover:scale-110 ${project.image.endsWith('.png') ? 'object-contain' : 'object-cover'}`}
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-background/90 backdrop-blur-md text-foreground text-[10px] font-bold uppercase tracking-wide rounded-full shadow-sm">
                      {project.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-8 flex flex-col flex-grow justify-between gap-6 bg-card relative">
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map(tag => (
                        <span key={tag} className="text-[10px] font-bold uppercase tracking-wide text-foreground/70 bg-muted px-3 py-1.5 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-foreground tracking-tight mb-2 group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground text-sm font-medium leading-relaxed line-clamp-2">
                        {project.description}
                      </p>
                    </div>
                  </div>
                  
                  <div className="pt-4">
                    <a 
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex justify-between items-center w-full px-6 py-4 bg-muted/50 rounded-2xl group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300"
                    >
                      <span className="text-sm font-bold uppercase tracking-wide">View Live</span>
                      <div className="shrink-0 w-8 h-8 bg-background rounded-full flex items-center justify-center text-foreground group-hover:rotate-45 transition-transform duration-300 shadow-sm">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
