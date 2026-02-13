import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Me' },
  { to: '/research', label: 'Research' },
  // { to: '/ecosystem', label: 'Ecosystem' },
  { to: '/associations', label: 'Associations' },
  { to: '/contact', label: 'Work With Me' },
]

const NavLinkItem = ({ to, label, onClick }) => (
  <NavLink
    to={to}
    onClick={onClick}
    className={({ isActive }) =>
      `text-sm font-medium px-4 py-2 rounded-full transition-all duration-300 ${isActive
        ? 'text-navy bg-gold/10 font-semibold shadow-sm border border-gold/20'
        : 'text-navy/70 hover:text-navy hover:bg-ivory'
      }`
    }
  >
    {label}
  </NavLink>
)

const Navbar = () => {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-xl bg-white/90 border-b border-navy/5 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-full overflow-hidden shadow-md border border-navy/10 bg-white group-hover:border-gold/30 transition-colors">
            <img
              src="/client_logo.jpeg"
              alt="Client Logo"
              className="w-full h-full object-cover"
            />
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-navy/50 font-medium">
              Dr. Inv. Shivakiran Makam
            </p>
            <p className="text-lg font-heading font-semibold text-navy group-hover:text-gold transition-colors duration-300">
              Innovation Champion
            </p>
          </div>
        </Link>


        <nav className="hidden md:flex items-center gap-2">
          {links.map((link) => (
            <NavLinkItem key={link.to} {...link} />
          ))}
        </nav>

        <div className="md:hidden">
          <button
            type="button"
            aria-label="Toggle navigation"
            className="p-2 rounded-full border border-navy/10 bg-white text-navy shadow-sm hover:bg-ivory"
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white/95 border-t border-navy/5 shadow-lg overflow-hidden"
          >
            <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-2">
              {links.map((link) => (
                <NavLinkItem key={link.to} {...link} onClick={() => setOpen(false)} />
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
export default Navbar

