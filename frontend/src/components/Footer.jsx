import { Link } from 'react-router-dom'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-background relative py-12 px-6 border-t border-border">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-4 gap-12 mb-20">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-xl font-semibold text-foreground tracking-tight">
              Muralidharan<span className="text-muted-foreground/50 font-light">'s Portfolio</span>
            </h3>
            <p className="text-muted-foreground text-sm font-light max-w-sm leading-relaxed">
              Architecting digital experiences through technical precision and visionary design.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.linkedin.com/in/muralidharan-t-95b279295/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-card shadow-sm border border-border rounded-lg text-xs font-bold uppercase tracking-wide hover:text-primary transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/Muralidharan13"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-card shadow-sm border border-border rounded-lg text-xs font-bold uppercase tracking-wide hover:text-primary transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>

          {/* Navigation Items */}
          <div className="space-y-6">
            <p className="font-semibold text-foreground text-xs uppercase tracking-wide">Navigation</p>
            <ul className="space-y-4">
              {['About', 'Projects', 'Skills', 'Contact'].map((link) => (
                <li key={link}>
                  <Link 
                    to={link === 'Projects' ? '/projects' : link === 'Contact' ? '/contact' : `/#${link.toLowerCase()}`} 
                    className="text-muted-foreground hover:text-primary transition-all text-sm font-light"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <p className="font-semibold text-foreground text-xs uppercase tracking-wide">Status</p>
            <div className="p-6 bg-card border-border shadow-sm rounded-2xl border-border space-y-2">
              <p className="text-primary text-xs font-bold uppercase tracking-wide">Available</p>
              <p className="text-muted-foreground text-xs font-light">Open for high-impact collaborations and architectural lead roles.</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent mb-12" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-6">
          <p className="text-muted-foreground text-[10px] font-bold uppercase tracking-wide opacity-50">
            © {currentYear} MURALIDHARAN. ARCHITECTING DIGITAL EXCELLENCE.
          </p>
        </div>
      </div>
    </footer>
  )
}
