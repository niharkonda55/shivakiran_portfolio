import { Quote, PenLine, Building2 } from 'lucide-react'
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
      'Atal Incubation Centre – Sri Krishnadevaraya University (AIM)',
      'Strategic Alliances, Office of the Principal Scientific Advisor',
      'Startup20 – G20',
      'Healthcare Continuum',
      'International Federation of Inventors’ Association',
    ],
  },
  {
    category: 'Indic Knowledge / Bharathiya Jnana Parampara',
    items: [
      'Sri Maharshi Institute of Vedic Technology',
      'Krishibharatham',
      'Khetivalah',
      'Jambudvipa Indigenous Resources Foundation',
    ],
  },
  {
    category: 'Innovation & Entrepreneurship',
    items: [
      'Section Infin8 Foundation',
      'First World Community',
      'Directorial Advisors Consortium',
      'Tumkur Innovation Incubation and Entrepreneurship Council',
      'ICFAI University',
    ],
  },
  {
    category: 'Healthcare Innovation',
    items: [
      'Makers Nests Pvt Ltd',
      'Innaumation Pvt Ltd',
      'Cellf Therapeutics Pvt Ltd',
    ],
  },
]

const Associations = () => {
  return (
    <div className="space-y-14">

      {/* ================= HEADER ================= */}
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.25em] text-ink/60">
          Associations
        </p>

        <h1 className="text-3xl font-heading text-ink">
          Institutional & Innovation Collaborations
        </h1>

        <p className="text-ink/70 max-w-3xl">
          Engaged across national initiatives, research networks, innovation ecosystems,
          and healthcare ventures — working towards translating science into impact
          through collaboration, incubation, and knowledge systems.
        </p>
      </div>

      {/* ================= QUOTE ================= */}
      <div className="glass rounded-2xl p-6 flex items-start gap-4">
        <Quote className="text-teal shrink-0 mt-1" size={40} />
        <p className="text-lg text-ink/80 leading-relaxed">
          “If my dream is a bird, then innovation and entrepreneurship are the two wings.
          The direction is guided by human values, the claws being dharma, and the bird
          uses the aerodynamic advantage of prevailing socio-economic winds.”
        </p>
      </div>

      {/* ================= WRITINGS ================= */}
      <div className="grid md:grid-cols-3 gap-5">
        {writings.map((item, idx) => (
          <Reveal
            key={item.title}
            delay={idx * 0.05}
            className="glass rounded-2xl p-6 flex flex-col gap-3"
          >
            <div className="flex items-center gap-2 text-teal">
              <PenLine size={18} />
              <p className="text-xs uppercase tracking-wider text-ink/60">
                Perspective
              </p>
            </div>

            <h3 className="text-xl font-semibold text-ink">
              {item.title}
            </h3>

            <p className="text-ink/70 leading-relaxed">
              {item.text}
            </p>
          </Reveal>
        ))}
      </div>

      {/* ================= ASSOCIATION LIST ================= */}
      <div className="space-y-8">
        {associations.map((group, idx) => (
          <Reveal
            key={group.category}
            delay={idx * 0.05}
            className="glass rounded-2xl p-7"
          >
            <div className="flex items-center gap-3 mb-4">
              <Building2 className="text-teal" size={20} />
              <h2 className="text-xl font-semibold text-ink">
                {group.category}
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-x-10 gap-y-3">
              {group.items.map((item) => (
                <p
                  key={item}
                  className="text-ink/80 leading-relaxed flex items-start gap-2"
                >
                  <span className="text-teal mt-[6px] text-sm">●</span>
                  {item}
                </p>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  )
}

export default Associations
