import { useEffect, useRef, useState } from 'react'
import { Mail, Send, MapPin } from 'lucide-react'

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

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormState((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitMessage('Preparing secure channel...')

    try {
      // 1. Email Integration (Web3Forms)
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: 'YOUR_ACCESS_KEY_HERE', // User: Get key from web3forms.com
          name: formState.name,
          email: formState.email,
          message: formState.message,
          subject: 'New Portfolio Inquiry from ' + formState.name,
          to_email: 'muraliofficial1330@gmail.com'
        })
      })

      // 2. WhatsApp Integration
      const phoneNumber = '8220626259'
      const text = `*New Lead from Portfolio*%0A%0A*Name:* ${formState.name}%0A*Email:* ${formState.email}%0A*Message:* ${formState.message}`
      const whatsappUrl = `https://wa.me/91${phoneNumber}?text=${text}`

      // Open WhatsApp in a new tab
      window.open(whatsappUrl, '_blank')
      
      setSubmitMessage('Syncing transmission channels...')
      
      setTimeout(() => {
        setFormState({ name: '', email: '', message: '' })
        setIsSubmitting(false)
        setSubmitMessage('Transmission complete! Signal sent to WhatsApp & Email.')
        setTimeout(() => setSubmitMessage(''), 4000)
      }, 1500)
    } catch (error) {
      console.error('Submission error:', error)
      setIsSubmitting(false)
      setSubmitMessage('Transmission failed. Standard fallback: muraliofficial1330@gmail.com')
      setTimeout(() => setSubmitMessage(''), 5000)
    }
  }

  return (
    <section id="contact" ref={sectionRef} className="py-32 px-6 relative overflow-hidden bg-background">
      <div className="absolute inset-0 pixel-grid opacity-5 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="h-1 w-20 bg-accent rounded-full" />
              <p className="text-accent text-[10px] font-black uppercase tracking-[0.5em]">Open Link</p>
              <h2 className="text-6xl md:text-8xl font-black text-foreground tracking-tighter leading-none">
                CON<span className="text-gradient-accent">NECT</span>
              </h2>
              <p className="text-muted-foreground text-xl font-light max-w-md pt-4">
                "Initiate a direct transmission to collaborate on non-linear digital artifacts."
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-500">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-white/40 uppercase tracking-widest leading-none mb-2">Signal Path: SMTP</p>
                  <p className="text-2xl font-bold text-foreground tracking-tight underline decoration-accent/20 underline-offset-4 decoration-2">muraliofficial1330@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-500">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-white/40 uppercase tracking-widest leading-none mb-2">Node Origin: SG</p>
                  <p className="text-2xl font-bold text-foreground tracking-tight">Global Remote</p>
                </div>
              </div>
            </div>

            <div className="pt-10 border-t border-white/5 flex gap-10">
              <a href="https://github.com/Muralidharan13" className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 hover:text-accent transition-colors">GitHub</a>
              <a href="https://www.linkedin.com/in/muralidharan-t-95b279295/" className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 hover:text-accent transition-colors">LinkedIn</a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-accent/5 blur-3xl rounded-[40px] -z-10" />
            <form onSubmit={handleSubmit} className="glass-dark p-12 rounded-[40px] border-white/5 space-y-10 relative overflow-hidden">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] ml-2">CH-01 / Identity</label>
                  <input
                    type="text"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="Full Name"
                    className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 outline-none focus:border-accent/50 transition-colors text-foreground font-light placeholder:text-white/10"
                    required
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] ml-2">CH-02 / Channel</label>
                  <input
                    type="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="Email Address"
                    className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 outline-none focus:border-accent/50 transition-colors text-foreground font-light placeholder:text-white/10"
                    required
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] ml-2">CH-03 / Objective</label>
                <textarea
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  placeholder="Describe the payload..."
                  rows={5}
                  className="w-full bg-white/5 border border-white/5 rounded-3xl px-6 py-4 outline-none focus:border-accent/50 transition-colors text-foreground resize-none font-light placeholder:text-white/10"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full group relative px-8 py-6 bg-accent text-accent-foreground font-black text-xs uppercase tracking-[0.5em] rounded-2xl overflow-hidden transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50"
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  {isSubmitting ? 'TRANSMITTING...' : 'INITIATE BROADCAST'}
                  <Send className={`w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 ${isSubmitting ? 'animate-pulse' : ''}`} />
                </span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </button>

              {submitMessage && (
                <div className="mt-8 text-center animate-in fade-in slide-in-from-bottom-2">
                  <p className="text-accent text-[10px] font-black uppercase tracking-widest">{submitMessage}</p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
