'use client'

import { useEffect, useRef, useState } from 'react'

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

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with real-time inventory management and payment integration',
      tags: ['Next.js', 'React', 'PostgreSQL', 'Stripe'],
      image: 'bg-gradient-to-br from-cyan-500/20 to-blue-600/20',
    },
    {
      title: 'SaaS Dashboard',
      description: 'Analytics dashboard for B2B clients with real-time data visualization and reporting',
      tags: ['React', 'TypeScript', 'D3.js', 'Node.js'],
      image: 'bg-gradient-to-br from-purple-500/20 to-pink-600/20',
    },
    {
      title: 'Mobile App Design',
      description: 'Cross-platform mobile application with intuitive user interface and smooth animations',
      tags: ['React Native', 'Firebase', 'UI/UX'],
      image: 'bg-gradient-to-br from-green-500/20 to-emerald-600/20',
    },
    {
      title: 'Brand Website',
      description: 'Modern marketing website with SEO optimization and conversion-focused design',
      tags: ['Next.js', 'Tailwind CSS', 'SEO', 'Performance'],
      image: 'bg-gradient-to-br from-orange-500/20 to-red-600/20',
    },
    {
      title: 'Content Management System',
      description: 'Headless CMS with advanced content scheduling and multi-language support',
      tags: ['Node.js', 'MongoDB', 'GraphQL', 'React'],
      image: 'bg-gradient-to-br from-indigo-500/20 to-purple-600/20',
    },
    {
      title: 'Digital Marketing Suite',
      description: 'Integrated platform for email campaigns, social media management, and analytics',
      tags: ['React', 'AWS', 'Node.js', 'PostgreSQL'],
      image: 'bg-gradient-to-br from-pink-500/20 to-rose-600/20',
    },
  ]

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-24 px-6 bg-background"
    >
      <div className="max-w-6xl mx-auto">
        <div className={`space-y-4 mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}>
          <p className="text-accent text-sm font-medium tracking-widest uppercase">Featured Work</p>
          <h2 className="text-5xl md:text-6xl font-black text-foreground">
            Selected <span className="text-accent">Projects</span>
          </h2>
        </div>

        <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-1000 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}>
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-card rounded-xl border border-border overflow-hidden hover:border-accent transition-all duration-300 hover-glow cursor-pointer"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Project Image */}
              <div className={`w-full h-48 ${project.image} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent group-hover:from-accent/20 transition-all duration-300" />
              </div>

              {/* Project Info */}
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-secondary text-muted-foreground text-xs rounded-full border border-border group-hover:border-accent group-hover:text-accent transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover arrow */}
              <div className="px-6 pb-4">
                <div className="inline-flex items-center text-accent text-sm font-bold group-hover:translate-x-1 transition-transform">
                  View Project <span className="ml-2">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
