import { useState } from 'react'
import { Quote, PenLine, Building2, ChevronDown, ExternalLink } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Reveal from '../components/Reveal'

const writings = [
  {
    title: 'Science to society',
    text: 'My work explores the journey from scientific discovery to societal application. From diagnostics and vaccine research to incubation ecosystems, the focus remains on translating knowledge into solutions.',
  },
  {
    title: 'Building innovation ecosystems',
    text: 'Through incubators and policy engagement, I have worked to nurture purpose-led entrepreneurship. The goal is to enable students, researchers, and founders to transform ideas into impactful ventures.',
  },
  {
    title: 'Research and knowledge contributions',
    text: 'My contributions include patents, publications, and collaborative research across biotechnology and public health domains. These efforts aim to strengthen preparedness and sustainability.',
  },
]

/* ============================= */
/* ASSOCIATIONS DATA */
/* ============================= */

const associations = [
  {
    category: 'National Initiatives',
    items: [
      { name: 'Atal Incubation Centre – Sri Krishnadevaraya University (AIM)', description: 'Fostering innovation and entrepreneurship under the Atal Innovation Mission.', link: '#' },
      { name: 'Strategic Alliances, Office of the Principal Scientific Advisor', description: 'Collaborating on national science and technology initiatives.', link: '#' },
      { name: 'Startup20 – G20', description: 'Engaging with global startup ecosystems and policy frameworks.', link: '#' },
      { name: 'Healthcare Continuum', description: 'Advancing healthcare solutions through strategic partnerships.', link: '#' },
      { name: 'International Federation of Inventors’ Association', description: 'Supporting inventors and innovation on an international scale.', link: '#' },
    ],
  },
  {
    category: 'Indic Knowledge / Bharathiya Jnana Parampara',
    items: [
      { name: 'Sri Maharshi Institute of Vedic Technology', description: 'Exploring ancient Indian scientific traditions and applications.', link: '#' },
      { name: 'Krishibharatham', description: 'Promoting sustainable agricultural practices.', link: '#' },
      { name: 'Khetivalah', description: 'Innovation in farming and rural development.', link: '#' },
      { name: 'Jambudvipa Indigenous Resources Foundation', description: 'Preserving and utilizing indigenous resources for sustainable development.', link: '#' },
    ],
  },
  {
    category: 'Innovation & Entrepreneurship',
    items: [
      { name: 'Section Infin8 Foundation', description: 'Supporting deep tech and social impact startups.', link: '#' },
      { name: 'First World Community', description: 'Building a global community of innovators.', link: '#' },
      { name: 'Directorial Advisors Consortium', description: 'Providing strategic advisory for growth and governance.', link: '#' },
      { name: 'Tumkur Innovation Incubation and Entrepreneurship Council', description: 'Nurturing local talent and startups in Tumkur region.', link: '#' },
      { name: 'ICFAI University', description: 'Academic and research collaborations.', link: '#' },
    ],
  },
  {
    category: 'Healthcare Innovation',
    items: [
      { name: 'Makers Nests Pvt Ltd', description: 'Developing medical devices and healthcare hardware.', link: '#' },
      { name: 'Innaumation Pvt Ltd', description: 'Innovative solutions for healthcare challenges.', link: '#' },
      { name: 'Cellf Therapeutics Pvt Ltd', description: 'Advancements in cellular therapeutics and regenerative medicine.', link: '#' },
    ],
  },
]

const OrganizationCard = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div
      className={`group rounded-xl border border-transparent hover:border-gold/20 bg-ivory shadow-sm hover:shadow-card-hover transition-all duration-300 overflow-hidden cursor-pointer ${isOpen ? 'border-gold/20 shadow-md' : ''}`}
      onClick={() => setIsOpen(!isOpen)}
    >
      <div className="p-4 flex items-center gap-4">
        {/* Circular Logo Placeholder */}
        <div className="shrink-0 w-12 h-12 rounded-full bg-charcoal/5 flex items-center justify-center text-xs font-medium text-navy/40">
          Logo
        </div>

        <div className="flex-1">
          <h3 className="text-base font-semibold text-navy group-hover:text-gold transition-colors duration-200">
            {item.name}
          </h3>
        </div>

        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-gold/60"
        >
          <ChevronDown size={20} />
        </motion.div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <div className="px-4 pb-5 pl-[4.5rem]">
              <p className="text-sm text-charcoal/70 leading-relaxed mb-3">
                {item.description}
              </p>
              <a
                href={item.link}
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-gold hover:text-navy transition-colors uppercase tracking-wide"
              >
                Visit Website <ExternalLink size={12} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const Associations = () => {
  return (
    <div className="space-y-16">

      {/* ================= HEADER ================= */}
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.25em] text-navy/60 font-medium">
          Associations
        </p>

        <h1 className="text-3xl md:text-4xl font-heading text-navy">
          Institutional & Innovation Collaborations
        </h1>

        <p className="text-charcoal/70 max-w-3xl text-lg leading-relaxed">
          Engaged across national initiatives, research networks, innovation ecosystems,
          and healthcare ventures — working towards translating science into impact
          through collaboration, incubation, and knowledge systems.
        </p>
      </div>

      {/* ================= QUOTE ================= */}
      <div className="glass rounded-2xl p-8 flex items-start gap-6 border-l-4 border-gold bg-ivory/50">
        <Quote className="text-gold shrink-0 mt-1" size={40} />
        <p className="text-xl font-heading italic text-navy/80 leading-relaxed">
          “If my dream is a bird, then innovation and entrepreneurship are the two wings.
          The direction is guided by human values, the claws being dharma, and the bird
          uses the aerodynamic advantage of prevailing socio-economic winds.”
        </p>
      </div>

      {/* ================= WRITINGS ================= */}
      <div className="grid md:grid-cols-3 gap-6">
        {writings.map((item, idx) => (
          <Reveal
            key={item.title}
            delay={idx * 0.05}
            className="glass rounded-xl p-6 flex flex-col gap-4 hover:shadow-card-hover transition-all duration-300 border-t border-white/50"
          >
            <div className="flex items-center gap-2 text-gold">
              <PenLine size={18} />
              <p className="text-xs uppercase tracking-wider text-navy/50 font-semibold">
                Perspective
              </p>
            </div>

            <h3 className="text-lg font-semibold text-navy leading-tight">
              {item.title}
            </h3>

            <p className="text-sm text-charcoal/70 leading-relaxed">
              {item.text}
            </p>
          </Reveal>
        ))}
      </div>

      {/* ================= ASSOCIATION LIST ================= */}
      <div className="space-y-12">
        {associations.map((group, idx) => (
          <div key={group.category} className="space-y-6">
            <Reveal delay={0.1}>
              <div className="flex items-center gap-3 border-b border-navy/10 pb-2">
                <Building2 className="text-gold" size={24} />
                <h2 className="text-2xl font-heading text-navy">
                  {group.category}
                </h2>
              </div>
            </Reveal>

            <div className="grid md:grid-cols-2 gap-4">
              {group.items.map((item, i) => (
                <Reveal key={item.name} delay={i * 0.05}>
                  <OrganizationCard item={item} />
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* ================= IMAGE PLACEHOLDER EXAMPLE ================= */}
      <Reveal className="w-full h-64 bg-ivory rounded-xl flex items-center justify-center border border-navy/5 shadow-inner">
        <span className="text-navy/30 italic font-heading text-lg">Image placeholder</span>
      </Reveal>

    </div>
  )
}

export default Associations
