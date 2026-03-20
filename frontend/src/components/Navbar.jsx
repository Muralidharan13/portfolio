import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/#about' },
    { name: 'Experience', href: '/#experience' },
    { name: 'Projects', href: '/#projects' },
  ]

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/' && !location.hash
    if (path.startsWith('/#')) {
      const hash = path.substring(1)
      return location.pathname === '/' && location.hash === hash
    }
    return location.pathname === path
  }

  return (
    <nav className={`fixed top-0 w-full z-[100] transition-all duration-300 ${scrolled ? 'bg-background/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo area */}
        <Link 
          to="/" 
          onClick={() => setIsOpen(false)}
          className="flex items-center gap-2 group"
        >
          <div className="w-10 h-10 bg-primary text-primary-foreground font-bold text-xl rounded-full flex items-center justify-center transform group-hover:rotate-12 transition-transform shadow-md border-2 border-background">
            M
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground transition-colors">
            Port<span className="text-primary">folio</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex gap-8 items-center bg-card shadow-[0_4px_20px_rgb(0,0,0,0.03)] px-8 py-3 rounded-full border border-border/50">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`text-sm tracking-wide transition-all font-bold ${
                  isActive(item.href) ? 'text-primary' : 'text-foreground/70 hover:text-primary hover:-translate-y-0.5'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <a 
            href="/#contact"
            className="px-6 py-3 bg-foreground text-background text-sm font-bold tracking-wide rounded-full shadow-md hover:bg-primary hover:text-primary-foreground transition-all hover:-translate-y-0.5"
          >
            Contact Now
          </a>
        </div>

        {/* Mobile Menu Button - unchanged */}
        <button
          className="md:hidden w-10 h-10 flex items-center justify-center bg-card shadow-sm border border-border rounded-full text-foreground hover:bg-primary hover:text-primary-foreground transition-all relative z-[110]"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-background/98 backdrop-blur-xl transition-all duration-500 md:hidden flex justify-center items-center ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none translate-y-8'
      }`}>
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navItems.map((item, index) => (
            <Link
              key={item.name}
              to={item.href}
              style={{ transitionDelay: `${index * 50}ms` }}
              className={`text-4xl font-bold tracking-tight transition-all duration-500 ${
                isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              } ${
                isActive(item.href) ? 'text-primary scale-110' : 'text-foreground hover:text-primary'
              }`}
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <a
            href="/#contact"
            onClick={() => setIsOpen(false)}
            style={{ transitionDelay: `${navItems.length * 50}ms` }}
            className={`mt-4 px-8 py-4 bg-primary text-primary-foreground text-lg font-bold tracking-wide rounded-full shadow-lg transition-all duration-500 ${
              isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            Contact Now
          </a>
        </div>
      </div>
    </nav>
  )
}
