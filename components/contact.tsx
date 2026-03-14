'use client'

import { useEffect, useRef, useState } from 'react'
import { Mail, Send } from 'lucide-react'

export function Contact() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormState((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    setTimeout(() => {
      setSubmitMessage('Thank you! I\'ll get back to you soon.')
      setFormState({ name: '', email: '', message: '' })
      setIsSubmitting(false)
      
      setTimeout(() => setSubmitMessage(''), 3000)
    }, 1000)
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 px-6 bg-background"
    >
      <div className="max-w-3xl mx-auto">
        <div className={`space-y-4 mb-16 text-center transition-all duration-1000 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}>
          <p className="text-accent text-sm font-medium tracking-widest uppercase">Get In Touch</p>
          <h2 className="text-5xl md:text-6xl font-black text-foreground">
            Let's Work <span className="text-accent">Together</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Have a project in mind or want to collaborate? I'd love to hear from you.
          </p>
        </div>

        <div className={`grid md:grid-cols-2 gap-12 transition-all duration-1000 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}>
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-accent/10 rounded-lg">
                  <Mail className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <a href="mailto:muraliofficial1330@gmail.com" className="text-foreground font-bold hover:text-accent transition-colors">
                    muraliofficial1330@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-8 border-t border-border">
              <p className="text-sm font-bold text-accent uppercase">Connect</p>
              <div className="flex gap-4">
                {[
                  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/muralidharan-t-95b279295/' },
                  { name: 'GitHub', url: 'https://github.com/Muralidharan13' },
                ].map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-card border border-border rounded-lg text-muted-foreground hover:text-accent hover:border-accent transition-colors text-sm font-medium"
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6 bg-card rounded-xl border border-border p-8">
            <div>
              <label htmlFor="name" className="block text-sm font-bold text-foreground mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formState.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition-colors"
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-bold text-foreground mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formState.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition-colors"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-bold text-foreground mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formState.message}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition-colors resize-none"
                placeholder="Your message..."
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full px-6 py-3 bg-accent text-accent-foreground font-bold rounded-lg hover:shadow-lg hover-glow transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <Send size={18} />
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>

            {submitMessage && (
              <p className="text-center text-accent font-medium text-sm">{submitMessage}</p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
