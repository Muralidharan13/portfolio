'use client'

export function About() {
  const skills = [
    { category: 'Frontend', skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
    { category: 'Backend', skills: ['Node.js', 'Express', 'PostgreSQL', 'API Design'] },
    { category: 'Marketing', skills: ['SEO', 'Content Strategy', 'Analytics', 'Brand Growth'] },
    { category: 'Tools', skills: ['Git', 'Figma', 'AWS', 'Docker'] },
  ]

  return (
    <section id="about" className="py-24 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16">
          <h2 className="text-5xl md:text-6xl font-black mb-4 text-foreground">
            About Me
          </h2>
          <div className="w-24 h-1 bg-primary rounded-full"></div>
        </div>

        {/* About content */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
              I'm a passionate web developer and digital marketing specialist with 5+ years of experience creating digital solutions that drive real business results.
            </p>
            <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
              My approach combines technical excellence with strategic thinking, ensuring every project I work on is not just beautiful, but also highly effective at achieving business goals.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              When I'm not coding or strategizing, you'll find me exploring new technologies, contributing to open source, or sharing insights on digital trends.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            <div className="p-6 rounded-lg bg-background/50 border border-primary/20 hover-glow">
              <div className="text-4xl font-black text-primary mb-2">50+</div>
              <p className="text-foreground/70 font-medium">Projects Completed</p>
            </div>
            <div className="p-6 rounded-lg bg-background/50 border border-primary/20 hover-glow">
              <div className="text-4xl font-black text-primary mb-2">30+</div>
              <p className="text-foreground/70 font-medium">Happy Clients</p>
            </div>
            <div className="p-6 rounded-lg bg-background/50 border border-primary/20 hover-glow">
              <div className="text-4xl font-black text-primary mb-2">5+</div>
              <p className="text-foreground/70 font-medium">Years Experience</p>
            </div>
            <div className="p-6 rounded-lg bg-background/50 border border-primary/20 hover-glow">
              <div className="text-4xl font-black text-primary mb-2">100%</div>
              <p className="text-foreground/70 font-medium">Client Satisfaction</p>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div>
          <h3 className="text-2xl font-bold mb-8 text-foreground">Technical Skills</h3>
          <div className="grid md:grid-cols-4 gap-6">
            {skills.map((skillGroup) => (
              <div
                key={skillGroup.category}
                className="p-6 rounded-lg bg-background/50 border border-primary/20 hover-glow"
              >
                <h4 className="text-lg font-bold text-primary mb-4">{skillGroup.category}</h4>
                <ul className="space-y-2">
                  {skillGroup.skills.map((skill) => (
                    <li key={skill} className="text-foreground/70 text-sm">
                      • {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
