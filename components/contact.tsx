'use client'

import { useState } from 'react'

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Placeholder for form submission logic
    console.log('Form submitted:', formData)
    setIsSubmitted(true)
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({ name: '', email: '', subject: '', message: '' })
    }, 3000)
  }

  const contactInfo = [
    {
      label: 'Email',
      value: 'muralidharan@example.com',
      href: 'mailto:muralidharan@example.com',
      icon: '✉️',
    },
    {
      label: 'Phone',
      value: '+1 (555) 123-4567',
      href: 'tel:+15551234567',
      icon: '📞',
    },
    {
      label: 'Location',
      value: 'San Francisco, CA',
      href: '#',
      icon: '📍',
    },
  ]

  const socialLinks = [
    { name: 'LinkedIn', url: '#', icon: 'in' },
    { name: 'GitHub', url: '#', icon: 'gh' },
    { name: 'Twitter', url: '#', icon: 'tw' },
    { name: 'Instagram', url: '#', icon: 'ig' },
  ]

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16 text-center">
          <h2 className="text-5xl md:text-6xl font-black mb-4 text-foreground">
            Let's Connect
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Have a project in mind? Let's discuss how we can create something amazing together.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-card border border-border text-foreground placeholder-foreground/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-card border border-border text-foreground placeholder-foreground/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-card border border-border text-foreground placeholder-foreground/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  placeholder="Project inquiry"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg bg-card border border-border text-foreground placeholder-foreground/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover-glow transition-all"
              >
                {isSubmitted ? 'Message Sent!' : 'Send Message'}
              </button>
            </form>
          </div>

          {/* Contact info */}
          <div className="space-y-8">
            {/* Contact info cards */}
            <div className="space-y-4">
              {contactInfo.map((info) => (
                <a
                  key={info.label}
                  href={info.href}
                  className="flex items-start p-4 rounded-lg border border-border bg-card hover-glow transition-all"
                >
                  <span className="text-3xl mr-4">{info.icon}</span>
                  <div>
                    <p className="text-sm text-foreground/70 font-medium">{info.label}</p>
                    <p className="text-lg font-semibold text-foreground hover:text-primary transition-colors">
                      {info.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* Social links */}
            <div>
              <p className="text-foreground font-medium mb-4">Follow My Work</p>
              <div className="flex gap-4">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    aria-label={link.name}
                    className="w-12 h-12 rounded-lg border border-border bg-card hover:bg-primary/20 hover:border-primary transition-all flex items-center justify-center text-foreground hover:text-primary"
                  >
                    {link.icon === 'in' && <span className="font-bold">in</span>}
                    {link.icon === 'gh' && <span>gh</span>}
                    {link.icon === 'tw' && <span>𝕏</span>}
                    {link.icon === 'ig' && <span>@</span>}
                  </a>
                ))}
              </div>
            </div>

            {/* Additional info */}
            <div className="p-6 rounded-lg border border-primary/20 bg-primary/5">
              <p className="text-foreground/80 leading-relaxed">
                Response time: I typically reply within 24 hours. For urgent matters, feel free to call directly. Looking forward to collaborating with you!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
