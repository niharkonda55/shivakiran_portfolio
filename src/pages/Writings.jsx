import { motion } from 'framer-motion'
import Reveal from '../components/Reveal'
import { Quote, PenLine } from 'lucide-react'
import Work from './Work'

const writings = [
  {
    title: 'Science to society',
    text: 'My work explores the journey from scientific discovery to societal application. From diagnostics and vaccine research to incubation ecosystems, the focus remains on translating knowledge into solutions.',
  },
  {
    title: 'Building innovation ecosystems',
    text: 'Through incubators, policy engagement, I have worked to nurture purpose-led entrepreneurship. The goal is to enable students, researchers, and founders to transform ideas into impactful ventures.',
  },
  {
    title: 'Research and knowledge contributions',
    text: 'My contributions include patents, publications, and collaborative research across biotechnology and public health domains. These efforts aim to strengthen preparedness, sustainability.',
  },
]


const Writings = () => {
  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.25em] text-ink/60">Writings & Beliefs</p>
        <h1 className="text-3xl font-heading text-ink">Thought leadership and reflections</h1>
        <p className="text-ink/70 max-w-3xl">
          We have inspired 1 Lakh + students, handholding 40+ higher educational institutes, 42 startups, generated and curates 1000+ ideas, facilitated 250 Lakh funding to the startups, setup 06 incubators.
        </p>
      </div>

      <div className="space-y-4">
        <div className="glass rounded-2xl p-6 flex items-start gap-3">
          <Quote className="text-teal" size={42} />
          <p className="text-lg text-ink/80 leading-relaxed">
            “If my dream is a bird, then Innovation and entrepreneurship are the two wings, the direction is towards north-bound,
            given by human values, the claws being dharma and the bird uses aerodynamic advantage of
            the wind comparable to the prevailing socio-economic conditions”
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {writings.map((item, idx) => (
            <Reveal
              key={item.title}
              delay={idx * 0.05}
              className="glass rounded-2xl p-5 flex flex-col gap-3"
            >
              <div className="flex items-center gap-2 text-teal">
                <PenLine size={18} />
                {/* <p className="text-sm font-semibold uppercase tracking-wide text-ink">Placeholder</p> */}
              </div>
              <h3 className="text-xl font-semibold text-ink">{item.title}</h3>
              <p className="text-ink/70 leading-relaxed">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
      {/* Work section added at the end */}
      <section id="work" className="scroll-mt-24">
        <Work />
      </section>
    </div>
  )
}

export default Writings

