'use client'

export function Projects() {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with real-time inventory management and advanced analytics.',
      tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
      image: 'bg-gradient-to-br from-primary/20 to-primary/5',
      year: '2024',
    },
    {
      title: 'SaaS Analytics Dashboard',
      description: 'Interactive dashboard for real-time data visualization with custom reporting capabilities.',
      tags: ['Next.js', 'TypeScript', 'D3.js', 'AWS'],
      image: 'bg-gradient-to-br from-primary/20 to-primary/5',
      year: '2024',
    },
    {
      title: 'Digital Marketing Platform',
      description: 'All-in-one marketing automation tool for campaign management and performance tracking.',
      tags: ['React', 'Firebase', 'Express', 'Machine Learning'],
      image: 'bg-gradient-to-br from-primary/20 to-primary/5',
      year: '2023',
    },
    {
      title: 'Mobile App Development',
      description: 'Cross-platform mobile application with seamless sync across devices.',
      tags: ['React Native', 'Firebase', 'Redux', 'Analytics'],
      image: 'bg-gradient-to-br from-primary/20 to-primary/5',
      year: '2023',
    },
    {
      title: 'Brand Website Redesign',
      description: 'Modern, responsive website redesign that increased engagement by 150%.',
      tags: ['Next.js', 'Tailwind CSS', 'CMS Integration', 'SEO'],
      image: 'bg-gradient-to-br from-primary/20 to-primary/5',
      year: '2023',
    },
    {
      title: 'AI Content Generator',
      description: 'Intelligent content creation tool powered by advanced language models.',
      tags: ['Next.js', 'OpenAI API', 'TypeScript', 'Stripe'],
      image: 'bg-gradient-to-br from-primary/20 to-primary/5',
      year: '2024',
    },
  ]

  return (
    <section id="projects" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16">
          <h2 className="text-5xl md:text-6xl font-black mb-4 text-foreground">
            Featured Work
          </h2>
          <div className="w-24 h-1 bg-primary rounded-full"></div>
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group rounded-lg border border-border overflow-hidden bg-card hover-glow transition-all duration-300 cursor-pointer"
            >
              {/* Project image placeholder */}
              <div className={`${project.image} h-48 relative overflow-hidden`}>
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Project content */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <span className="text-xs font-medium text-primary/60">{project.year}</span>
                </div>

                <p className="text-foreground/70 text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* View project link */}
                <button className="mt-4 w-full py-2 px-4 rounded-lg border border-primary/30 text-primary hover:bg-primary/10 transition-all font-medium text-sm">
                  View Project →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-foreground/70 mb-6">Want to see more?</p>
          <a
            href="#contact"
            className="inline-block px-8 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover-glow transition-all"
          >
            Start Your Project
          </a>
        </div>
      </div>
    </section>
  )
}
