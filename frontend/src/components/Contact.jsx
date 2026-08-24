import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Send, MapPin, Phone } from 'lucide-react'

export function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormState((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitMessage('Preparing transmission...')

    try {
      // 1. Email Integration (Web3Forms)
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: 'YOUR_ACCESS_KEY_HERE',
          name: formState.name,
          email: formState.email,
          message: formState.message,
          subject: 'New Portfolio Inquiry from ' + formState.name,
          to_email: 'muralidharant1330@gmail.com'
        })
      })

      // 2. WhatsApp Integration
      const phoneNumber = '9092624386'
      const text = `*New Inquiry from Portfolio*%0A%0A*Name:* ${formState.name}%0A*Email:* ${formState.email}%0A*Message:* ${formState.message}`
      const whatsappUrl = `https://wa.me/91${phoneNumber}?text=${text}`

      window.open(whatsappUrl, '_blank')
      
      setSubmitMessage('Syncing transmission channels...')
      
      setTimeout(() => {
        setFormState({ name: '', email: '', message: '' })
        setIsSubmitting(false)
        setSubmitMessage('Transmission complete! Message dispatched to Email & WhatsApp.')
        setTimeout(() => setSubmitMessage(''), 4000)
      }, 1500)
    } catch (error) {
      console.error('Submission error:', error)
      setIsSubmitting(false)
      setSubmitMessage('Transmission failed. Direct email: muralidharant1330@gmail.com')
      setTimeout(() => setSubmitMessage(''), 5000)
    }
  }

  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden bg-muted/30">
      <div className="absolute inset-0 pixel-grid opacity-5 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-12"
          >
            <div className="space-y-6">
              <div className="inline-block px-4 py-1.5 bg-primary/20 rounded-full mb-2">
                <p className="text-primary text-[10px] font-black uppercase tracking-[0.5em]">Get In Touch</p>
              </div>
              <h2 className="text-6xl md:text-8xl font-black text-foreground tracking-tighter leading-none">
                CON<span className="text-primary">NECT</span>
              </h2>
              <p className="text-muted-foreground text-xl font-light max-w-md pt-4">
                "Open for high-impact software engineering roles, microservices architecture, and technical collaborations."
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 bg-card shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground group-hover:-translate-y-1 transition-all duration-300">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wide leading-none mb-2">Email</p>
                  <a href="mailto:muralidharant1330@gmail.com" className="text-xl font-bold text-foreground tracking-tight underline decoration-primary/30 underline-offset-4 decoration-2 hover:text-primary transition-colors block">
                    muralidharant1330@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 bg-card shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground group-hover:-translate-y-1 transition-all duration-300">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wide leading-none mb-2">Phone</p>
                  <a href="tel:+919092624386" className="text-xl font-bold text-foreground tracking-tight hover:text-primary transition-colors block">
                    +91 9092624386
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 bg-card shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground group-hover:-translate-y-1 transition-all duration-300">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wide leading-none mb-2">Location</p>
                  <p className="text-xl font-bold text-foreground tracking-tight">Chennai, India</p>
                </div>
              </div>
            </div>

            <div className="pt-6 flex gap-6">
              <a href="https://www.linkedin.com/in/muralidharan-t-95b279295/" target="_blank" rel="noopener noreferrer" className="px-6 py-2 rounded-full border border-border text-sm font-bold uppercase tracking-wide text-foreground bg-card hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all shadow-sm">LinkedIn</a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-3xl -z-10" />
            <form onSubmit={handleSubmit} className="bg-card shadow-xl p-10 md:p-12 rounded-3xl border border-border/50 space-y-8 relative overflow-hidden">
              <h3 className="text-2xl font-bold text-foreground mb-6">Send a Message</h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wide ml-4">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full bg-muted/40 border-2 border-transparent focus:bg-background focus:border-primary rounded-full px-6 py-4 outline-none transition-all text-foreground font-medium placeholder:text-muted-foreground/60 shadow-inner"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wide ml-4">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full bg-muted/40 border-2 border-transparent focus:bg-background focus:border-primary rounded-full px-6 py-4 outline-none transition-all text-foreground font-medium placeholder:text-muted-foreground/60 shadow-inner"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wide ml-4">Message</label>
                <textarea
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  placeholder="How can I help you?"
                  rows={4}
                  className="w-full bg-muted/40 border-2 border-transparent focus:bg-background focus:border-primary rounded-3xl px-6 py-4 outline-none transition-all text-foreground resize-none font-medium placeholder:text-muted-foreground/60 shadow-inner"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-8 py-5 bg-foreground text-background font-bold tracking-wide text-sm rounded-full shadow-lg transition-all hover:bg-primary hover:text-primary-foreground hover:-translate-y-1 active:scale-[0.98] disabled:opacity-50 group flex items-center justify-center gap-3"
              >
                {isSubmitting ? 'Sending Request...' : 'Send Message'}
                <Send className={`w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 ${isSubmitting ? 'animate-pulse' : ''}`} />
              </button>

              {submitMessage && (
                <div className="pt-4 text-center animate-in fade-in slide-in-from-bottom-2">
                  <p className="text-primary text-xs font-bold uppercase tracking-wide">{submitMessage}</p>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
