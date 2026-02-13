import { motion } from "framer-motion";
import { FileText, Lightbulb, BookOpen } from "lucide-react";
import Reveal from "../components/Reveal";

const Work = () => {
  return (
    <div className="space-y-16">
      {/* Header */}
      <Reveal className="space-y-4">
        <p className="text-sm uppercase tracking-[0.25em] text-navy/60 font-medium">Work</p>
        <h1 className="text-3xl font-heading text-navy leading-tight">
          Research contributions, patents, and impact
        </h1>
        <p className="text-charcoal/80 max-w-3xl text-lg leading-relaxed">
          A selection of patents, publications, research initiatives, and
          recognitions across biotechnology, public health, and innovation
          ecosystems.
        </p>
      </Reveal>

      {/* PATENTS */}
      <Reveal className="space-y-8">
        <div className="flex items-center gap-3 border-b border-navy/10 pb-2">
          <div className="p-2.5 rounded-lg bg-gold/10 text-navy">
            <Lightbulb size={24} />
          </div>
          <h2 className="text-2xl font-heading text-navy">Patents</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {[
            "Paper-Based Method for Identifying Bacterial Endospores and Applications (India Patent Grant: 333961)",
            "A Monoclonal Antibody Specific for Rea1-C of Bacillus Anthracis and a Process for Preparation  (India Patent Grant: 305081)",
            "Monoclonal antibody as a therapeutic molecule against Bacillus anthracis (India Patent Application: 373088)",
            "Development of candidate chimeric vaccine PA-BclA of Bacillus anthracis (India Patent Application: 201611026385)",
            "Process of the development of an aptamer-IgY hybrid system for the specific detection of Staphylococcal Enterotoxin B (SEB) (India Patent Application: 355278)",
            "A Simple and Universal Method for Integration of PCR Fragments into Adjacent or Overlapping Restriction Sites (India Patent Application: 402655)",
          ].map((patent, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -4 }}
              className="glass p-6 rounded-xl border-l-4 border-gold bg-ivory shadow-sm hover:shadow-card-hover transition-all text-charcoal/90 text-sm leading-relaxed"
            >
              <span className="text-navy font-semibold block mb-2">Patent {idx + 1}</span>
              {patent}
            </motion.div>
          ))}
        </div>
      </Reveal>

      {/* Image Placeholder */}
      <Reveal className="w-full h-64 bg-ivory rounded-xl flex items-center justify-center border border-navy/5 shadow-inner my-8">
        <span className="text-navy/30 italic font-heading text-lg">Lab / Research Image Placeholder</span>
      </Reveal>

      {/* PUBLICATIONS */}
      <Reveal className="space-y-8">
        <div className="flex items-center gap-3 border-b border-navy/10 pb-2">
          <div className="p-2.5 rounded-lg bg-gold/10 text-navy">
            <FileText size={24} />
          </div>
          <h2 className="text-2xl font-heading text-navy">
            Selected Publications
          </h2>
        </div>
        <div className="space-y-4">
          {[
            "2024 — Recombinant OmpA cross-reactivity study, Journal of Pure and Applied Microbiology",
            "2020 — Neutralizing monoclonal antibody against Salmonella, Applied Microbiology & Biotechnology",
            "2019 — Bivalent protein protection against B. anthracis, Frontiers in Immunology",
            "2018 — IgY silica immunoassay platform, RSC Advances",
            "2016 — Paper-based detection of bacterial spores, Applied Microbiology & Biotechnology",
          ].map((pub, idx) => (
            <div
              key={idx}
              className="glass p-5 rounded-xl border border-navy/5 text-charcoal/80 text-sm leading-relaxed hover:bg-white transition-colors flex items-center gap-4"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0"></span>
              {pub}
            </div>
          ))}
        </div>
      </Reveal>

      {/* PROJECTS */}
      <Reveal className="space-y-8">
        <div className="flex items-center gap-3 border-b border-navy/10 pb-2">
          <div className="p-2.5 rounded-lg bg-gold/10 text-navy">
            <BookOpen size={24} />
          </div>
          <h2 className="text-2xl font-heading text-navy">Projects</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {[
            {
              title: "Vaccine Development Research",
              text: "Construction and studies on vaccine potential of chimeric protein molecules comprising immunodominant regions of outer membrane proteins of Enterobacteriaceae for application as broad-spectrum vaccine against Salmonella, Shigella, E. coli and Proteus sp.",
            },
            {
              title: "Waste-to-Energy Biogas Systems",
              text: "An innovative project aiming to fuse the waste water treatment and generation of biogas by phytoremediation.",
            },
            {
              title: "Energy Security Initiatives",
              text: "Strategic initiatives focused on sustainable energy solutions and policy frameworks for long-term security.",
            },
            {
              title: "Affordable Protein Production",
              text: "Researching scalable methods for high-quality protein production to address nutritional challenges in developing regions.",
            },
          ].map((project, idx) => (
            <div
              key={idx}
              className="glass p-6 rounded-xl border border-navy/5 hover:shadow-card-hover transition-all duration-300 bg-white/50"
            >
              <h3 className="text-lg font-semibold text-navy mb-3 group-hover:text-gold transition-colors">
                {project.title}
              </h3>
              <p className="text-charcoal/70 text-sm leading-relaxed">
                {project.text || "Coming soon..."}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  );
};

export default Work;
