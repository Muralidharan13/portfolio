'use client'

export function Services() {
  const services = [
    {
      title: 'Web Development',
      description: 'Custom websites and web applications built with modern technologies for optimal performance and user experience.',
      features: ['Responsive Design', 'SEO Optimized', 'Fast Loading', 'Secure'],
      icon: '🚀',
    },
    {
      title: 'Digital Marketing',
      description: 'Strategic digital marketing campaigns designed to increase brand visibility and drive qualified traffic.',
      features: ['SEO Strategy', 'Content Marketing', 'Social Media', 'Analytics'],
      icon: '📊',
    },
    {
      title: 'UI/UX Design',
      description: 'Beautiful and intuitive user interfaces with exceptional user experiences that convert visitors into customers.',
      features: ['Prototyping', 'User Research', 'Wireframing', 'Design Systems'],
      icon: '✨',
    },
    {
      title: 'E-Commerce Solutions',
      description: 'Complete e-commerce platforms with payment integration, inventory management, and marketing automation.',
      features: ['Store Setup', 'Payment Gateway', 'Inventory', 'Marketing Tools'],
      icon: '🛍️',
    },
    {
      title: 'Mobile Development',
      description: 'Native and cross-platform mobile applications for iOS and Android with seamless user experiences.',
      features: ['iOS/Android', 'Cross-Platform', 'App Store', 'Push Notifications'],
      icon: '📱',
    },
    {
      title: 'Consultation & Strategy',
      description: 'Expert advice on digital transformation, technology stack selection, and business growth strategies.',
      features: ['Tech Audit', 'Strategy Planning', 'Growth Hacking', 'Mentoring'],
      icon: '💡',
    },
  ]

  return (
    <section id="services" className="py-24 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16 text-center">
          <h2 className="text-5xl md:text-6xl font-black mb-4 text-foreground">
            Services
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Comprehensive solutions tailored to your business needs, combining technical expertise with strategic thinking.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 rounded-lg border border-border bg-card hover-glow transition-all duration-300 flex flex-col"
            >
              {/* Icon */}
              <div className="text-5xl mb-4">{service.icon}</div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-foreground/70 mb-6 flex-grow">
                {service.description}
              </p>

              {/* Features */}
              <div className="space-y-2 pt-4 border-t border-border/30">
                {service.features.map((feature) => (
                  <div key={feature} className="flex items-center text-sm text-foreground/80">
                    <span className="w-2 h-2 rounded-full bg-primary mr-3"></span>
                    {feature}
                  </div>
                ))}
              </div>

              {/* CTA */}
              <button className="mt-6 w-full py-2 px-4 rounded-lg border border-primary/30 text-primary hover:bg-primary/10 transition-all font-medium text-sm">
                Learn More →
              </button>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-foreground/70 mb-6 text-lg">
            Ready to get started?
          </p>
          <a
            href="#contact"
            className="inline-block px-8 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover-glow transition-all"
          >
            Schedule a Free Consultation
          </a>
        </div>
      </div>
    </section>
  )
}
