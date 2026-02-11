import { Link } from 'react-router-dom'
import { Linkedin, Mail, BookOpen } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="border-t border-ink/5 bg-white/80 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-10">
          
          {/* Brand */}
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-ink/60">
            Dr. Shivakiran Makam
            </p>
            <p className="text-xl font-semibold text-ink">
              Biotechnology Scientist & Innovation Leader
            </p>
            <p className="text-sm text-ink/60 mt-2 max-w-sm">
              Exploring science, systems thinking, and ethical innovation.
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            <a
              href="https://www.linkedin.com/in/dr-inv-shivakiran-makam-5006a350" target="_blank" rel="noopener noreferrer"
              className="p-3 rounded-full border border-ink/10 bg-white text-ink hover:-translate-y-0.5 transition-transform shadow-sm"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            {/* <a
              href="https://scholar.google.com" target="_blank" rel="noopener noreferrer"
              className="p-3 rounded-full border border-ink/10 bg-white text-ink hover:-translate-y-0.5 transition-transform shadow-sm"
              aria-label="Google Scholar"
            >
              <BookOpen size={20} />
            </a> */}
            <a
              href="mailto:shivasaimsk@gmail.com" target="_blank" rel="noopener noreferrer"
              className="p-3 rounded-full border border-ink/10 bg-white text-ink hover:-translate-y-0.5 transition-transform shadow-sm"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>

          {/* Developed by Cybersphere */}
          <div className="text-center lg:text-right">
            <p className="text-sm uppercase tracking-wide text-ink/60">
              Developed by
            </p>
            <a
              href="https://cybersphere.co.in"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex flex-col items-center lg:items-end gap-2"
            >
              <span className="inline-block h-16 w-40 overflow-hidden rounded-md border border-ink/10 bg-white shadow-sm">
                <img
                  src="/cybersphere_logo.png"
                  alt="Cybersphere Services"
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="text-sm font-medium text-ink/70 hover:text-ink transition-colors">
                Cybersphere Services Pvt. Ltd.
              </span>
            </a>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-10 text-sm text-ink/60">
          <div className="flex items-center gap-4">
            <Link to="/about" className="hover:text-ink transition-colors">
              About
            </Link>
            <Link to="/research" className="hover:text-ink transition-colors">
              Research
            </Link>
            <Link to="/contact" className="hover:text-ink transition-colors">
              Work With Me
            </Link>
          </div>
          <p>© {new Date().getFullYear()} Dr. Shivakiran Makam All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
