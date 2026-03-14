'use client'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const links = [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <footer className="bg-secondary/30 border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-8">
          {/* Branding */}
          <div>
            <h3 className="text-2xl font-bold text-primary mb-2">Muralidharan</h3>
            <p className="text-foreground/70">
              Creating digital solutions that drive real business results.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-foreground/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-4">Let's Work Together</h4>
            <p className="text-foreground/70 mb-4">
              Ready to start your next project? Reach out and let's create something great.
            </p>
            <a
              href="mailto:muralidharan@example.com"
              className="inline-block px-6 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover-glow transition-all"
            >
              Get in Touch
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8">
          {/* Bottom info */}
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-foreground/60 text-sm">
              © {currentYear} Muralidharan. All rights reserved.
            </p>

            {/* Social links */}
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="text-foreground/60 hover:text-primary transition-colors text-sm">
                LinkedIn
              </a>
              <a href="#" className="text-foreground/60 hover:text-primary transition-colors text-sm">
                GitHub
              </a>
              <a href="#" className="text-foreground/60 hover:text-primary transition-colors text-sm">
                Twitter
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
