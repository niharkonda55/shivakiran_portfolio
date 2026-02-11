import { motion } from 'framer-motion'
import { FlaskConical, Microscope, Shield, Leaf } from 'lucide-react'
import Reveal from '../components/Reveal'

const researchAreas = [
  {
    title: 'Low-cost Technologies for Affordable Diagnostics',
    description: 'Focused on developing low-cost, field-deployable diagnostic platforms for rapid detection of infectious and biothreat agents. Work includes paper-based detection systems, antibody-based assays, and scalable technologies designed for defence and public health applications.',
    icon: <Microscope size={22} />,
  },
  {
    title: 'Design of Vaccine Molecules for Biothreat Agents',
    description: 'Research centered on the design and validation of vaccine molecules and therapeutic antibodies against high-risk pathogens such as Bacillus anthracis and other infectious agents. Contributions include patented technologies, and translational work for defence preparedness.',
    icon: <Shield size={22} />,
  },
  {
    title: 'Design of Low-cost Sustainable Processes for Bioremediation',
    description: 'Exploration of low-cost biological processes for environmental sustainability, including waste-to-energy systems, phytoremediation, and campus-scale circular solutions. Projects include biogas generation and ecological treatment models linking sustainability.',
    icon: <Leaf size={22} />,
  },
  {
    title: 'Affordable Protein Production to Address Malnutrition',
    description: 'Development of scalable and affordable protein solutions to address malnutrition and food security challenges. Research integrates biotechnology, process design, and social impact to enable accessible nutrition technologies.',
    icon: <FlaskConical size={22} />,
  },
]

const Research = () => {
  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.25em] text-ink/60">Research</p>
        <h1 className="text-3xl font-heading text-ink">Translational biotechnology focus areas</h1>
        <p className="text-ink/70 max-w-3xl">
          Focused on applicable science that bridges discovery and deployment. Each area
          below includes placeholder descriptions that can be expanded with detailed findings and
          outcomes.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {researchAreas.map((area, idx) => (
          <Reveal
            key={area.title}
            delay={idx * 0.05}
            className="glass rounded-2xl p-6 border border-ink/5"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 rounded-xl bg-teal/10 text-ink">{area.icon}</div>
              <h3 className="text-xl font-semibold text-ink">{area.title}</h3>
            </div>
            <p className="text-ink/70 leading-relaxed">{area.description}</p>
          </Reveal>
        ))}
      </div>
    </div>
  )
}

export default Research
