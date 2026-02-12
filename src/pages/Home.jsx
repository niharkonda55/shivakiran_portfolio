import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  Sparkles,
  BookOpen,
  FlaskConical,
} from "lucide-react";
import Reveal from "../components/Reveal";
import Ecosystem from "./Ecosystem";
// const navCards = [
//   {
//     title: 'About',
//     description: 'Background, values, and the path that shapes my work.',
//     to: '/about',
//     icon: <Compass className="text-teal" size={20} />,
//   },
//   {
//     title: 'Research',
//     description: 'Focus areas in diagnostics, biothreat mitigation, and sustainability.',
//     to: '/research',
//     icon: <FlaskConical className="text-teal" size={20} />,
//   },
//   {
//     title: 'Ecosystem',
//     description: 'Building bridges between academia, startups, and policy.',
//     to: '/ecosystem',
//     icon: <Sparkles className="text-teal" size={20} />,
//   },
//   {
//     title: 'Associations',
//     description: 'Reflections on ethics, systems, and leadership.',
//     to: '/associations',
//     icon: <BookOpen className="text-teal" size={20} />,
//   },
// ]

const Home = () => {
  return (
    <div className="space-y-16">
      <section className="grid lg:grid-cols-2 gap-10 items-center">
        <div className="space-y-8">
          <Reveal className="pill bg-white/70 border border-ink/10 shadow-sm text-ink/70">
            <span className="w-2 h-2 rounded-full bg-teal" />
            Biotechnology
          </Reveal>

          <Reveal delay={0.05} className="space-y-4">
            <h1 className="text-4xl sm:text-5xl font-bold text-ink leading-tight">
              Biotechnology Scientist & Innovation Leader
            </h1>
            <p className="text-lg text-ink/80 leading-relaxed">
              Integrating modern science with systems thinking, ethics, and
              ancient wisdom to build purpose-driven solutions.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col sm:flex-row gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-ink text-white font-semibold shadow-md hover:-translate-y-0.5 transition-transform"
            >
              Work With Me <ArrowRight size={18} />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white text-ink font-semibold border border-ink/10 hover:-translate-y-0.5 transition-transform"
            >
              Read My Story
            </Link>
          </Reveal>

          <Reveal
            delay={0.12}
            as="p"
            className="text-base text-ink/75 max-w-2xl"
          >
            Translating research into real-world impact through thoughtful
            design, ethical leadership, and cross-disciplinary collaboration.
          </Reveal>

          <Reveal delay={0.14} className="grid sm:grid-cols-3 gap-4">
            {[
              {
                title: "Translation",
                text: "Research to deployment pathways.",
              },
              {
                title: "Ecosystems",
                text: "Academia–industry–policy bridges.",
              },
              {
                title: "Ethics",
                text: "Purpose-led, systems-informed design.",
              },
            ].map((item) => (
              <div key={item.title} className="glass rounded-2xl p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-ink/50">
                  {item.title}
                </p>
                <p className="text-sm text-ink/75 mt-2">{item.text}</p>
              </div>
            ))}
          </Reveal>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.05, ease: "easeOut" }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-ink/20 to-teal/16 blur-3xl rounded-full" />
          <div className="relative glass rounded-3xl p-8 md:p-10 overflow-hidden">
            <div className="absolute inset-0 opacity-25 bg-[radial-gradient(circle_at_20%_20%,#1aa297,transparent_25%),radial-gradient(circle_at_80%_0%,#0b1b2b,transparent_30%)]" />
            <div className="relative flex flex-col gap-6">
              {/* <p className="text-sm uppercase tracking-[0.3em] text-ink/60">Perspective</p> */}
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-ink/10 shadow-md">
                <img
                  src="/photo.JPG"
                  alt="photo"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl text-ink leading-snug">
                I am a Biotechnology Scientist-Innovation & Incubation
                leader-Policy & Ecosystem Architect.
              </h3>
              <div className="fade-divider" />
              <p className="text-ink/70 leading-relaxed">
                I believe in the democratization of technology, backed by values
                for sustainable future.
              </p>
              <div className="flex items-center gap-3 pt-1">
                {/* <div className="w-12 h-12 rounded-full bg-gradient-to-br from-ink to-slate" /> */}
                <div>
                  <p className="font-semibold text-ink">
                    Dr. Inv. Shivakiran Makam
                  </p>
                  <p className="text-sm text-ink/60">
                    Biotechnology | Systems | Ethics
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* <section className="space-y-6">
        <Reveal className="flex items-center justify-between">
          <h2 className="text-2xl font-heading text-ink">Explore the work</h2>
          <span className="text-sm text-ink/60">Navigation shortcuts</span>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {navCards.map((card, idx) => (
            <motion.div
              key={card.to}
              initial={{ y: 16, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: 'easeOut' }}
              className="glass rounded-2xl p-5 group hover:-translate-y-1 transition-transform"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="p-2 rounded-lg bg-teal/10 border border-ink/5">{card.icon}</div>
                <ArrowRight
                  size={18}
                  className="text-ink/50 group-hover:text-ink transition-colors"
                />
              </div>
              <h3 className="text-lg font-semibold text-ink mb-2">{card.title}</h3>
              <p className="text-sm text-ink/70 leading-relaxed">{card.description}</p>
              <Link
                to={card.to}
                className="mt-4 inline-flex items-center gap-1 text-sm text-teal font-semibold"
              >
                Open
              </Link>
            </motion.div>
          ))}
        </div>
      </section> */}
      {/* Ecosystem section added at the end */}
      <section id="ecosystem" className="scroll-mt-24">
        <Ecosystem />
      </section>
    </div>
  );
};

export default Home;
