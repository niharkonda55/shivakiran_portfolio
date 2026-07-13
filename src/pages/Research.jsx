import { motion } from "framer-motion";
import { FlaskConical, Microscope, Shield, Leaf } from "lucide-react";
import Reveal from "../components/Reveal";
import Work from "./Work";

const researchAreas = [
  {
    title: "Low-cost Technologies for Affordable Diagnostics",
    description:
      "Focused on developing low-cost, field-deployable diagnostic platforms for rapid detection of infectious and biothreat agents. Work includes paper-based detection systems, antibody-based assays, and scalable technologies designed for defence and public health applications.",
    icon: <Microscope size={22} />,
  },
  {
    title: "Design of Vaccine Molecules for Biothreat Agents",
    description:
      "Research centered on the design and validation of vaccine molecules and therapeutic antibodies against high-risk pathogens such as Bacillus anthracis and other infectious agents. Contributions include patented technologies, and translational work for defence preparedness.",
    icon: <Shield size={22} />,
  },
  {
    title: "Design of Low-cost Sustainable Processes for Bioremediation",
    description:
      "Exploration of low-cost biological processes for environmental sustainability, including waste-to-energy systems, phytoremediation, and campus-scale circular solutions. Projects include biogas generation and ecological treatment models linking sustainability.",
    icon: <Leaf size={22} />,
  },
  {
    title: "Affordable Protein Production to Address Malnutrition",
    description:
      "Development of scalable and affordable protein solutions to address malnutrition and food security challenges. Research integrates biotechnology, process design, and social impact to enable accessible nutrition technologies.",
    icon: <FlaskConical size={22} />,
  },
];

const Research = () => {
  return (
    <div className="space-y-16">
      <Reveal className="space-y-4">
        <p className="text-sm uppercase tracking-[0.25em] text-navy/60 font-medium">
          Research
        </p>
        <h1 className="text-3xl font-heading text-navy leading-tight">
          Translational biotechnology focus areas
        </h1>
        <p className="text-charcoal/80 max-w-3xl text-lg leading-relaxed">
          Exploring the intersection of biotechnology, sustainability, and
          public health through innovative research and development.
        </p>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-6">
        {researchAreas.map((area, idx) => (
          <Reveal
            key={area.title}
            delay={idx * 0.05}
            className="glass rounded-xl p-6 border-l-4 border-gold bg-ivory/50 hover:shadow-card-hover transition-all group"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-xl bg-gold/10 text-navy group-hover:bg-gold group-hover:text-white transition-colors duration-300">
                {area.icon}
              </div>
              <h3 className="text-xl font-semibold text-navy group-hover:text-gold transition-colors">
                {area.title}
              </h3>
            </div>
            <p className="text-charcoal/70 leading-relaxed text-sm">
              {area.description}
            </p>
          </Reveal>
        ))}
      </div>

      {/* Visual Break with Placeholder */}
      {/* <Reveal className="w-full h-72 bg-ivory rounded-xl flex items-center justify-center border border-navy/5 shadow-inner my-10 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-navy/5 to-gold/5 opacity-50" />
        <span className="text-navy/20 italic font-heading text-xl z-10">
          Scientific Research / Lab Image Placeholder
        </span>

      </Reveal> */}
      <Reveal className="glass rounded-2xl overflow-hidden border border-gold/20 bg-gradient-to-br from-white to-ivory shadow-card-hover">
        <div className="grid lg:grid-cols-[1fr_280px]">
          <div className="p-8">
            <p className="text-sm uppercase tracking-[0.25em] text-gold font-medium mb-2">
              Research Leadership
            </p>

            <h2 className="text-3xl font-heading text-navy leading-tight mb-5">
              Building Stronger Research & Innovation Ecosystems
            </h2>

            {/* Publication Details */}
            <div className="border-l-2 border-gold/40 pl-5 mb-6 space-y-5">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-2">
                  Co-authored by
                </p>

                <p className="text-sm text-charcoal/80 leading-7">
                  <span className="font-semibold text-navy">
                    Dr. Inv. Shivakiran S. Makam
                  </span>{" "}
                  (Director – Strategy, Collaboration and Operations, Section Infin8 Foundation),{" "}
                  <span className="font-semibold text-navy">
                    Dr. Ananya Samajdar
                  </span>{" "}
                  (Deputy Director of Research), and{" "}
                  <span className="font-semibold text-navy">
                    Dr. Sanjeev Kenchaigol
                  </span>{" "}
                  (Research Fellow), GRAAM.
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-2">
                  Guided &amp; Mentored by
                </p>

                <p className="text-sm text-charcoal/80 leading-7">
                  <span className="font-semibold text-navy">
                    Ms. Preksha Thej
                  </span>{" "}
                  (Program Manager) and{" "}
                  <span className="font-semibold text-navy">
                    Dr. Nida Faruqui
                  </span>{" "}
                  (Programme Lead), Office of the Principal Scientific Adviser to the
                  Government of India.
                </p>
              </div>
            </div>

            <p className="text-charcoal/80 leading-relaxed mb-5">
              Beyond laboratory research, contributing to national conversations on
              strengthening research culture, innovation ecosystems, and institutional
              capacity in higher education. This work highlights practical strategies
              for enabling impactful research in emerging universities and colleges
              across India.
            </p>

            <p className="text-charcoal/70 leading-relaxed mb-8">
              The perspective discusses faculty development, interdisciplinary
              collaboration, industry partnerships, research infrastructure,
              innovation-driven education, and policy pathways that can empower
              Tier-2 and Tier-3 institutions to become centres of excellence for
              research and innovation.
            </p>

            <a
              href="https://graam.org.in/strengthening-research-and-innovation-ecosystems-in-tier-2-and-tier-3-institutions-challenges-and-emerging-pathways-in-indias-higher-education/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-navy px-6 py-3 text-white transition-all duration-300 hover:bg-gold hover:shadow-lg"
            >
              Read the Full Perspective
              <span className="text-lg">↗</span>
            </a>
          </div>

          <div className="bg-gradient-to-br from-gold/10 to-navy/5 flex items-center justify-center p-10">
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-gold/15 flex items-center justify-center mx-auto mb-5">
                <Microscope size={34} className="text-navy" />
              </div>

              <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium mb-2">
                Thought Leadership
              </p>

              <h3 className="font-heading text-xl text-navy mb-3">
                Research & Innovation
              </h3>

              <p className="text-sm text-charcoal/70">
                Strengthening research ecosystems through policy, collaboration, and innovation.
              </p>
            </div>
          </div>
        </div>
      </Reveal>
      <Reveal className="w-full h-[420px] rounded-2xl overflow-hidden border border-navy/5 shadow-inner flex items-center justify-center bg-ivory">
        <img
          src="/research_page.jpeg"
          alt="photo"
          className="w-[130%] h-full object-cover object-[50%_25%]"
        />
      </Reveal>

      {/* Work section added at the end */}
      <section id="work" className="scroll-mt-24 pt-10 border-t border-navy/5">
        <Work />
      </section>
    </div>
  );
};

export default Research;
