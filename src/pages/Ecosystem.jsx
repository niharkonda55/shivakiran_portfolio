import { motion } from 'framer-motion'
import { Building2, Landmark, Users2, Network } from 'lucide-react'
import Reveal from '../components/Reveal'

const themes = [
  {
    title: 'Incubator & ecosystem building',
    description: 'Led the design and growth of incubation ecosystems supporting startups, students, and institutions across science and technology domains.',
    icon: <Building2 size={22} />,
  },
  {
    title: 'Academic–innovation integration',
    description: 'Worked with universities and research institutions to connect science, entrepreneurship, and real-world problem solving.',
    icon: <Users2 size={22} />,
  },
  {
    title: 'Policy & national initiatives',
    description: 'Contributed to national and global innovation initiatives including Startup20 under the G20 and strategic advisory collaborations.',
    icon: <Landmark size={22} />,
  },
  {
    title: 'Grassroots entrepreneurship',
    description: 'Focused on enabling innovation and entrepreneurship in smaller towns and rural regions through mentorship, programs, and partnerships.',
    icon: <Network size={22} />,
  },
]


const Ecosystem = () => {
  return (
    <div className="space-y-12">
      <Reveal className="space-y-4">
        <p className="text-sm uppercase tracking-[0.25em] text-navy/60 font-medium">Ecosystem</p>
        <h1 className="text-3xl sm:text-4xl font-heading text-navy leading-tight">Building Innovation Ecosystems</h1>
        <p className="text-charcoal/80 max-w-3xl text-lg leading-relaxed">
          Building purpose-driven innovation ecosystems across academia, startups, and policy platforms,
          with a focus on translating science into sustainable societal impact.
        </p>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-5">
        {themes.map((item, idx) => (
          <Reveal
            key={item.title}
            delay={idx * 0.05}
            className="glass rounded-xl p-6 border-l-4 border-gold bg-ivory/50 hover:shadow-card-hover transition-all"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-xl bg-gold/10 text-navy">{item.icon}</div>
              <h3 className="text-xl font-semibold text-navy">{item.title}</h3>
            </div>
            <p className="text-charcoal/70 leading-relaxed text-sm">{item.description}</p>
          </Reveal>
        ))}
      </div>
    </div>
  )
}
export default Ecosystem
