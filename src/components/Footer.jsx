import { Link } from 'react-router-dom'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-background relative py-20 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-4 gap-12 mb-20">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-xl font-black text-foreground tracking-tighter">
              Muralidharan<span className="text-muted-foreground/50 font-light">'s Portfolio</span>
            </h3>
            <p className="text-muted-foreground text-sm font-light max-w-sm leading-relaxed">
              Architecting digital experiences through technical precision and visionary design.
            </p>
            <div className="flex gap-4">
              {['LinkedIn', 'GitHub'].map(social => (
                <a
                  key={social}
                  href="#"
                  className="px-4 py-2 glass border-white/5 rounded-lg text-xs font-bold uppercase tracking-widest hover:text-accent transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Items */}
          <div className="space-y-6">
            <p className="font-black text-foreground text-xs uppercase tracking-[0.3em]">Navigation</p>
            <ul className="space-y-4">
              {['About', 'Projects', 'Skills', 'Contact'].map((link) => (
                <li key={link}>
                  <Link 
                    to={link === 'Projects' ? '/projects' : link === 'Contact' ? '/contact' : `/#${link.toLowerCase()}`} 
                    className="text-muted-foreground hover:text-accent transition-all text-sm font-light"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <p className="font-black text-foreground text-xs uppercase tracking-[0.3em]">Status</p>
            <div className="p-6 glass-dark rounded-2xl border-white/5 space-y-2">
              <p className="text-accent text-xs font-bold uppercase tracking-widest">Available</p>
              <p className="text-muted-foreground text-xs font-light">Open for high-impact collaborations and architectural lead roles.</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/5 to-transparent mb-12" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-6">
          <p className="text-muted-foreground text-[10px] font-bold uppercase tracking-[0.5em] opacity-50">
            © {currentYear} MURALIDHARAN. ARCHITECTING DIGITAL EXCELLENCE.
          </p>
        </div>
      </div>
    </footer>
  )
}
