import { motion } from "framer-motion";
import { FileText, Award, Lightbulb, BookOpen, PenTool } from "lucide-react";
import Reveal from "../components/Reveal";

const Work = () => {
  return (
    <div className="space-y-12">
      {/* Header */}
      <Reveal className="space-y-3">
        <p className="text-sm uppercase tracking-[0.25em] text-ink/60">Work</p>
        <h1 className="text-3xl font-heading text-ink">
          Research contributions, patents, and impact
        </h1>
        <p className="text-ink/70 max-w-3xl">
          A selection of patents, publications, research initiatives, and
          recognitions across biotechnology, public health, and innovation
          ecosystems.
        </p>
      </Reveal>

      {/* PATENTS */}
      <Reveal className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-teal/10 text-ink">
            <Lightbulb size={24} />
          </div>
          <h2 className="text-2xl font-heading text-ink">Patents</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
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
              className="glass p-4 rounded-xl border border-ink/5 text-ink/80 text-sm leading-relaxed shadow-sm"
            >
              {patent}
            </motion.div>
          ))}
        </div>
      </Reveal>

      {/* PUBLICATIONS */}
      <Reveal className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-teal/10 text-ink">
            <FileText size={24} />
          </div>
          <h2 className="text-2xl font-heading text-ink">
            Selected Publications
          </h2>
        </div>
        <div className="space-y-3">
          {[
            "2024 — Recombinant OmpA cross-reactivity study, Journal of Pure and Applied Microbiology",
            "2020 — Neutralizing monoclonal antibody against Salmonella, Applied Microbiology & Biotechnology",
            "2019 — Bivalent protein protection against B. anthracis, Frontiers in Immunology",
            "2018 — IgY silica immunoassay platform, RSC Advances",
            "2016 — Paper-based detection of bacterial spores, Applied Microbiology & Biotechnology",
          ].map((pub, idx) => (
            <div
              key={idx}
              className="glass p-4 rounded-xl border border-ink/5 text-ink/80 text-sm leading-relaxed"
            >
              {pub}
            </div>
          ))}
        </div>
      </Reveal>

      {/* PROJECTS */}
      <Reveal className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-teal/10 text-ink">
            <BookOpen size={24} />
          </div>
          <h2 className="text-2xl font-heading text-ink">Projects</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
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
              text: "",
            },
            {
              title: "Affordable Protein Production",
              text: "",
            },
          ].map((project, idx) => (
            <div
              key={idx}
              className="glass p-5 rounded-2xl border border-ink/5 hover:shadow-md transition"
            >
              <h3 className="text-lg font-semibold text-ink mb-2">
                {project.title}
              </h3>
              <p className="text-ink/70 text-sm leading-relaxed">
                {project.text}
              </p>
            </div>
          ))}
        </div>
      </Reveal>

      {/* AWARDS */}
      {/* <Reveal className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-teal/10 text-ink">
            <Award size={24} />
          </div>
          <h2 className="text-2xl font-heading text-ink">Awards & Recognition</h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            '2024 — Under45 NextGen Healthcare Changemakers Award',
            '2013 — Technology Group Award, Defence Food Research Laboratory',
            'Best Research Paper Award, DFRL Mysore',
            'UGC CSIR Fellowships & academic distinctions',
          ].map((award, idx) => (
            <div
              key={idx}
              className="glass p-4 rounded-xl border border-ink/5 text-ink/80 flex items-center gap-3"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-teal shrink-0" />
              <span>{award}</span>
            </div>
          ))}
        </div>
      </Reveal> */}

      {/* BLOG */}
      {/* <Reveal className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-teal/10 text-ink">
            <PenTool size={24} />
          </div>
          <h2 className="text-2xl font-heading text-ink">Writing & Blogs</h2>
        </div>
        <div className="glass p-6 rounded-2xl border border-ink/5 flex items-center justify-between group hover:bg-white/60 transition-colors">
          <div>
            <h3 className="text-lg font-semibold text-ink">LinkedIn Articles</h3>
            <p className="text-sm text-ink/60 mt-1">Updates on ecosystem building and policy.</p>
          </div>
          <a
            href="https://www.linkedin.com/in/dr-inv-shivakiran-makam-5006a350/recent-activity/articles/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-full bg-teal/10 text-teal text-sm font-semibold group-hover:bg-teal group-hover:text-white transition-all"
          >
            View Articles
          </a>
        </div>
      </Reveal> */}
    </div>
  );
};

export default Work;
