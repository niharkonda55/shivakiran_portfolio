import { Link } from 'react-router-dom'
import { Linkedin, Mail, BookOpen } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="border-t border-navy/5 bg-white/90 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Top Section */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-12">

          {/* Brand */}
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-navy/50 font-medium">
              Dr. Inv. Shivakiran Makam
            </p>
            <p className="text-xl font-heading font-semibold text-navy">
              Biotechnology Scientist & Innovation Leader
            </p>
            <p className="text-sm text-charcoal/60 max-w-sm leading-relaxed">
              Exploring science, systems thinking, and ethical innovation for a sustainable tomorrow.
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com/in/dr-inv-shivakiran-makam-5006a350" target="_blank" rel="noopener noreferrer"
              className="p-3 rounded-full border border-navy/10 bg-white text-navy hover:text-gold hover:border-gold/30 hover:-translate-y-0.5 transition-all shadow-sm"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:shivasaimsk@gmail.com" target="_blank" rel="noopener noreferrer"
              className="p-3 rounded-full border border-navy/10 bg-white text-navy hover:text-gold hover:border-gold/30 hover:-translate-y-0.5 transition-all shadow-sm"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>

          {/* Developed by Cybersphere */}
          <div className="text-center lg:text-right">
            <p className="text-xs uppercase tracking-wide text-navy/40 font-medium">
              Developed by
            </p>
            <a
              href="https://cybersphere.co.in"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex flex-col items-center lg:items-end gap-2 group"
            >
              <span className="inline-block h-12 w-32 overflow-hidden rounded border border-navy/5 bg-white shadow-sm group-hover:shadow-md transition-all p-1">
                <img
                  src="/cybersphere_logo.png"
                  alt="Cybersphere Services"
                  className="h-full w-full object-contain opacity-80 group-hover:opacity-100 transition-opacity"
                />
              </span>
              <span className="text-xs font-medium text-navy/60 group-hover:text-navy transition-colors">
                Cybersphere Services Pvt. Ltd.
              </span>
            </a>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-3 pt-3">

          {/* SDG icons row */}
          <div className="flex flex-wrap items-center gap-4 mb-3">
            {[
              '/sdg_goals/sdg3.png',
              '/sdg_goals/sdg4.png',
              '/sdg_goals/sdg8.png',
              '/sdg_goals/sdg9.png',
              '/sdg_goals/sdg17.png',
            ].map((src, i) => (
              <img
                key={i}
                src={src}
                alt="SDG"
                className="h-16 md:h-20 w-auto object-contain"
              />
            ))}
          </div>

          {/* text + copyright row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 text-charcoal/60">

            <p className="text-xs">
              Contributing to global Sustainable Development Goals through research, innovation, and ecosystem building.
            </p>

            <p className="text-sm">
              © {new Date().getFullYear()} All rights reserved.
            </p>

          </div>

        </div>


      </div>


    </footer >
  )
}
export default Footer
