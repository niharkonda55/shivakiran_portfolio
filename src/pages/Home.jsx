import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Reveal from "../components/Reveal";
import Ecosystem from "./Ecosystem";

const Home = () => {
  return (
    <div className="space-y-20">
      <section className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-10">
          {/* <Reveal className="pill bg-gold/10 border border-gold/20 shadow-sm text-navy/80 w-fit">
            <span className="w-2 h-2 rounded-full bg-gold" />
            Biotechnology
          </Reveal> */}

          <Reveal delay={0.05} className="space-y-6">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading text-navy leading-tight">
              Biotechnology Scientist & Innovation Leader
            </h1>
            <p className="text-lg text-charcoal/80 leading-relaxed max-w-lg">
              Integrating modern science with systems thinking, ethics, and
              ancient wisdom to build purpose-driven solutions.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/contact"
              className="btn-gold flex items-center justify-center gap-2 text-navy hover:text-white"
            >
              Work With Me <ArrowRight size={18} />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center justify-center gap-2 px-6 py-2 rounded shadow-sm bg-white text-navy font-medium border border-navy/10 hover:-translate-y-0.5 transition-all hover:bg-ivory"
            >
              Read My Story
            </Link>
          </Reveal>

          <Reveal
            delay={0.12}
            as="p"
            className="text-base text-charcoal/70 max-w-xl border-l-2 border-gold/30 pl-4 py-1 italic"
          >
            "Translating research into real-world impact through thoughtful
            design, ethical leadership, and cross-disciplinary collaboration."
          </Reveal>

          <Reveal delay={0.14} className="grid sm:grid-cols-3 gap-5">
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
              <div
                key={item.title}
                className="glass rounded-xl p-5 border-t border-white/60"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-gold font-bold">
                  {item.title}
                </p>
                <p className="text-sm text-charcoal/80 mt-2 font-medium">
                  {item.text}
                </p>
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
          <div className="absolute inset-0 bg-gradient-to-br from-navy/5 to-gold/5 blur-3xl rounded-full scale-110" />
          <div className="relative glass rounded-3xl p-8 md:p-10 overflow-hidden border-t-4 border-gold shadow-2xl">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_20%_20%,#D4A017,transparent_25%),radial-gradient(circle_at_80%_0%,#1F3A5F,transparent_30%)]" />
            <div className="relative flex flex-col gap-8">
              {/* Hero Image / Placeholder */}
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-navy/10 shadow-inner bg-ivory flex items-center justify-center group relative">
                <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                {/* <span className="text-navy/20 italic font-heading text-2xl z-10">Hero Portrait Placeholder</span> */}

                <img
                  src="/photo.JPG"
                  alt="Dr. Shivakiran Makam"
                  className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700"
                />
              </div>

              <h3 className="text-2xl font-heading text-navy leading-snug">
                I am a Biotechnology Scientist, Innovation & Incubation Leader,
                and Policy & Ecosystem Architect.
              </h3>

              <div className="fade-divider opacity-40" />

              <p className="text-charcoal/80 leading-relaxed text-lg">
                I believe in the democratization of technology, backed by values
                for a sustainable future.
              </p>

              <div className="flex items-center gap-4 pt-2">
                <div>
                  <p className="font-bold text-navy text-lg">
                    Dr. Inv. Shivakiran Makam
                  </p>
                  <p className="text-sm text-charcoal/60">
                    Biotechnology | Systems | Ethics
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Ecosystem section added at the end */}
      <section
        id="ecosystem"
        className="scroll-mt-24 pt-10 border-t border-navy/5"
      >
        <Ecosystem />
      </section>
    </div>
  );
};

export default Home;
