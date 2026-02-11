import { motion } from "framer-motion";
import Reveal from "../components/Reveal";
import { FileText, Award, Lightbulb, BookOpen, PenTool } from "lucide-react";

const About = () => {
  return (
    <div className="space-y-12">
      <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-8 items-start">
        <Reveal className="space-y-4">
          <div className="pill bg-white/70 border border-ink/10 text-ink/70 w-fit">
            About · Biography
          </div>
          <h1 className="text-3xl sm:text-4xl font-heading text-ink">
            Science, innovation, and ecosystem leadership.
          </h1>
          <p className="text-lg text-ink/75 leading-relaxed">
            I am a biotechnology scientist and innovation leader with extensive
            experience in research translation, startup incubation,
            academic–industry collaboration, and ecosystem design.
          </p>
          <p className="text-lg text-ink/75 leading-relaxed">
            My journey is devoted to nurturing purpose-led ecosystems—where
            ideas are rooted in context, founders are guided by intent, and
            progress is measured not only by scale, but by sustainability,
            dignity, and long-term impact.
          </p>
          <p className="text-lg text-ink/75 leading-relaxed">
            I believe innovation is a responsibility, not just an outcome.
            Inspired by Indian wisdom and systems thinking, my work is guided by
            the idea that technology must serve life in its entirety—people,
            communities, and nature.
          </p>
        </Reveal>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.05, ease: "easeOut" }}
          className="glass rounded-3xl p-8 flex flex-col items-center text-center gap-4"
        >
          <img
            src="/photo.JPG"
            alt="photo"
            className="w-28 h-28 rounded-full object-cover"
          />
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-ink/60">
              Profile
            </p>
            <p className="text-xl font-semibold text-ink">
              Dr. Inv. Shivakiran Makam
            </p>
            <p className="text-ink/70 mt-2">
              Innovation is an outcome of creative mindset. Innovation and
              entrepreneurship are suffixes to science and technology.
            </p>
          </div>
          <div className="fade-divider" />
          <div className="grid grid-cols-2 gap-3 w-full text-left">
            <div>
              <p className="text-sm text-ink/60">Core Themes</p>
              <p className="font-semibold text-ink mt-1">Systems Thinking</p>
              <p className="font-semibold text-ink">Purpose-led Innovation</p>
            </div>
            <div>
              <p className="text-sm text-ink/60">Collaboration</p>
              <p className="font-semibold text-ink mt-1">
                Science ↔ Society Translation
              </p>
              <p className="font-semibold text-ink">Institution Building</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {[
          {
            heading: "Focus",
            body: "Translational science rooted in real-world constraints.",
          },
          {
            heading: "Leadership",
            body: "Calm, ethical decision-making across disciplines.",
          },
          {
            heading: "Mentorship",
            body: "Guiding students, founders, and teams with clarity and rigor.",
          },
        ].map((item) => (
          <Reveal
            key={item.heading}
            className="glass rounded-2xl p-5 card-hover"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-ink/50">
              {item.heading}
            </p>
            <p className="text-ink/75 mt-2 leading-relaxed">{item.body}</p>
          </Reveal>
        ))}
      </div>
      {/* Journey Section */}
      <div className="space-y-8">
        <Reveal>
          <div className="pill bg-white/70 border border-ink/10 text-ink/70 w-fit">
            Journey
          </div>
          <h2 className="text-2xl sm:text-3xl font-heading text-ink mt-3">
            From science to ecosystems and entrepreneurship
          </h2>
        </Reveal>

        <div className="space-y-6 text-lg text-ink/75 leading-relaxed">
          <Reveal>
            <p>
              My educational roots are grounded in Sri Sathya Sai value-based
              learning, followed by formal training in biology that shaped my
              understanding of the complexity and interconnectedness of life. My
              research journey deepened at the Defence Food Research Laboratory,
              where I worked on biotechnology and microbiology challenges
              related to diagnostics and biothreat preparedness.
            </p>
          </Reveal>

          <Reveal>
            <p>
              During this phase, I contributed to simplifying diagnostic systems
              for armed forces in biothreat scenarios. This work led to
              publications, patents, a Technology Group Award, and eventually a
              PhD along with a DRDO post-doctoral fellowship. These experiences
              reinforced my belief that research must translate into meaningful
              societal solutions.
            </p>
          </Reveal>

          <Reveal>
            <p>
              I later joined Vignan’s University, where I played multiple roles
              as scientist, associate dean, and founding CEO of a technology
              business incubator. My work focused on building research capacity,
              establishing incubation frameworks, drafting institutional
              policies, and creating sustainable campus initiatives such as
              biogas systems and biosafety structures.
            </p>
          </Reveal>

          <Reveal>
            <p>
              In 2018, I joined the Atal Incubation Centre at Sri
              Krishnadevaraya University. What began as a managerial role
              evolved into leading the centre as CEO. Over the years, I have
              worked with students, startups, faculty, and institutions to
              design scalable incubation models, support grassroots innovation,
              and build entrepreneurial ecosystems in smaller towns and rural
              regions.
            </p>
          </Reveal>

          <Reveal>
            <p>
              Our initiatives have inspired over one lakh students, supported
              dozens of startups and institutions, facilitated funding, and
              contributed to policy dialogues. I also had the privilege of
              representing India’s startup ecosystem in Startup20 under the G20
              and contributing to global policy discussions.
            </p>
          </Reveal>

          <Reveal>
            <p>
              My journey continues to be guided by the belief that strong
              institutions and purpose-driven ecosystems create lasting impact.
              As a biologist understands the importance of roots in building
              strong trees, I remain committed to nurturing foundational systems
              that enable innovation to serve society sustainably.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="space-y-8">
        {/* AWARDS */}
        <Reveal className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-teal/10 text-ink">
              <Award size={24} />
            </div>
            <h2 className="text-2xl font-heading text-ink">
              Awards & Recognition
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              "2024 — Under45 NextGen Healthcare Changemakers Award",
              "2013 — Technology Group Award, Defence Food Research Laboratory",
              "2019 — Best Research Paper Award, DFRL Mysore",
              "2008 — UGC CSIR Fellowships & academic distinctions",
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
        </Reveal>

        {/* BLOG */}
        <Reveal className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-teal/10 text-ink">
              <PenTool size={24} />
            </div>
            <h2 className="text-2xl font-heading text-ink">Writing & Blogs</h2>
          </div>
          <div className="glass p-6 rounded-2xl border border-ink/5 flex items-center justify-between group hover:bg-white/60 transition-colors">
            <div>
              <h3 className="text-lg font-semibold text-ink">
                LinkedIn Articles
              </h3>
              <p className="text-sm text-ink/60 mt-1">
                Updates on ecosystem building and policy.
              </p>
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
        </Reveal>
      </div>
    </div>
  );
};

export default About;
