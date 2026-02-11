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
    <div className="space-y-8">
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.25em] text-ink/60">Ecosystem</p>
        <h1 className="text-3xl font-heading text-ink">Building Innovation Ecosystems</h1>
        <p className="text-ink/70 max-w-3xl">
          Building purpose-driven innovation ecosystems across academia, startups, and policy platforms,
          with a focus on translating science into sustainable societal impact.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {themes.map((item, idx) => (
          <Reveal
            key={item.title}
            delay={idx * 0.05}
            className="glass rounded-2xl p-6 border border-ink/5"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 rounded-xl bg-teal/10 text-ink">{item.icon}</div>
              <h3 className="text-xl font-semibold text-ink">{item.title}</h3>
            </div>
            <p className="text-ink/70 leading-relaxed">{item.description}</p>
          </Reveal>
        ))}
      </div>
    </div>
  )
}

export default Ecosystem
