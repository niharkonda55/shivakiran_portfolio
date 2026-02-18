import { motion } from "framer-motion";
import Reveal from "../components/Reveal";
import { Award, PenTool } from "lucide-react";

const About = () => {
  return (
    <div className="space-y-16">
      <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-10 items-start">
        <Reveal className="space-y-6">
          <div className="pill bg-ivory border border-navy/10 text-navy/70 w-fit font-medium">
            About · Biography
          </div>
          <h1 className="text-3xl sm:text-4xl font-heading text-navy leading-tight">
            Science, innovation, and ecosystem leadership.
          </h1>
          <div className="space-y-4 text-lg text-charcoal/80 leading-relaxed">
            <p>
              I am a biotechnology scientist and innovation leader with
              extensive experience in research translation, startup incubation,
              academic–industry collaboration, and ecosystem design.
            </p>
            <p>
              My journey is devoted to nurturing purpose-led ecosystems—where
              ideas are rooted in context, founders are guided by intent, and
              progress is measured not only by scale, but by sustainability,
              dignity, and long-term impact.
            </p>
            <p>
              I believe innovation is a responsibility, not just an outcome.
              Inspired by Indian wisdom and systems thinking, my work is guided
              by the idea that technology must serve life in its
              entirety—people, communities, and nature.
            </p>
          </div>
        </Reveal>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.05, ease: "easeOut" }}
          className="glass rounded-3xl p-8 flex flex-col items-center text-center gap-6 border-t-4 border-gold bg-white/80"
        >
          <img
            src="/photo.JPG"
            alt="photo"
            className="w-28 h-28 rounded-full object-cover"
          />
          {/* Image Placeholder */}
          {/* <div className="w-32 h-32 rounded-full bg-ivory border-2 border-gold/20 flex items-center justify-center shadow-inner relative overflow-hidden group">
            <div className="absolute inset-0 bg-gold/5 group-hover:bg-gold/10 transition-colors duration-300" />
            <span className="text-xs font-medium text-navy/30 uppercase tracking-widest z-10">Photo</span>
          </div> */}

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-gold font-bold mb-2">
              Profile
            </p>
            <p className="text-2xl font-heading text-navy">
              Dr. Inv. Shivakiran Makam
            </p>
            <p className="text-charcoal/70 mt-3 text-sm italic">
              "Innovation is an outcome of creative mindset. Innovation and
              entrepreneurship are suffixes to science and technology."
            </p>
          </div>

          <div className="fade-divider opacity-50" />

          <div className="grid grid-cols-2 gap-4 w-full text-left">
            <div>
              <p className="text-xs uppercase text-navy/40 tracking-wider mb-1">
                Core Themes
              </p>
              <p className="font-semibold text-navy text-sm">
                Systems Thinking
              </p>
              <p className="font-semibold text-navy text-sm">
                Purpose-led Innovation
              </p>
            </div>
            <div>
              <p className="text-xs uppercase text-navy/40 tracking-wider mb-1">
                Collaboration
              </p>
              <p className="font-semibold text-navy text-sm">
                Science ↔ Society
              </p>
              <p className="font-semibold text-navy text-sm">
                Institution Building
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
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
            className="glass rounded-xl p-6 card-hover border-t border-white/50"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-gold font-semibold">
              {item.heading}
            </p>
            <p className="text-charcoal/80 mt-3 leading-relaxed">{item.body}</p>
          </Reveal>
        ))}
      </div>

      {/* Journey Section */}
      <div className="space-y-10">
        <Reveal>
          <div className="pill bg-ivory border border-navy/10 text-navy/70 w-fit font-medium">
            Journey
          </div>
          <h2 className="text-3xl font-heading text-navy mt-4">
            From science to ecosystems and entrepreneurship
          </h2>
        </Reveal>

        <div className="space-y-6 text-lg text-charcoal/80 leading-relaxed border-l-2 border-gold/20 pl-6 md:pl-10">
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

      {/* Visual Break with Placeholder */}
      <Reveal className="w-full h-[420px] rounded-2xl overflow-hidden border border-navy/5 shadow-inner flex items-center justify-center bg-ivory">
        <img
          src="/about_2.jpeg"
          alt="photo"
          className="w-[130%] h-full object-cover object-[50%_25%]"
        />
      </Reveal>

      <div className="space-y-8">
        {/* AWARDS */}
        <Reveal className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-gold/10 text-navy">
              <Award size={24} />
            </div>
            <h2 className="text-2xl font-heading text-navy">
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
                className="glass p-5 rounded-xl border border-navy/5 text-charcoal/90 flex items-start gap-3 hover:shadow-card-hover transition-all"
              >
                <span className="w-2 h-2 rounded-full bg-gold shrink-0 mt-2" />
                <span className="leading-snug">{award}</span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* BLOG */}
        <Reveal className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-gold/10 text-navy">
              <PenTool size={24} />
            </div>
            <h2 className="text-2xl font-heading text-navy">Writing & Blogs</h2>
          </div>
          <div className="glass p-8 rounded-2xl border border-navy/5 flex flex-col sm:flex-row sm:items-center justify-between group hover:bg-white transition-colors shadow-sm hover:shadow-card">
            <div className="mb-4 sm:mb-0">
              <h3 className="text-xl font-semibold text-navy">
                LinkedIn Articles
              </h3>
              <p className="text-charcoal/60 mt-2">
                Updates on ecosystem building, policy insights, and thought
                leadership.
              </p>
            </div>
            <a
              href="https://www.linkedin.com/in/dr-inv-shivakiran-makam-5006a350/recent-activity/articles/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 rounded bg-navy text-white text-sm font-medium hover:bg-gold transition-colors duration-300 shadow-sm"
            >
              View Articles
            </a>
          </div>
        </Reveal>
        {/* VIDEO */}
        <Reveal className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-gold/10 text-navy">
              <PenTool size={24} />
            </div>
            <h2 className="text-2xl font-heading text-navy">Featured Talk</h2>
          </div>

          <div className="glass p-6 md:p-8 rounded-2xl border border-navy/5 shadow-sm hover:shadow-card transition-all">
            {/* VIDEO FRAME */}
            <div className="w-full aspect-video rounded-xl overflow-hidden mb-5 bg-ivory">
              <iframe
                src="https://www.youtube.com/embed/1DgNyi5g9S0"
                title="Featured talk"
                className="w-full h-full"
                allowFullScreen
              />
            </div>

            {/* TEXT + BUTTON */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-navy">
                  Transforming Ex-Servicemen into Businessmen | Dr. M.S.
                  Shivakiran | TICE TV
                </h3>
                <p className="text-charcoal/60 mt-1 text-sm">
                  In this captivating discussion, Dr. M.S. Shivakiran, Chief of
                  Atal Incubation Centre SKU takes us on an inspiring journey
                  through the heart of innovation, shedding light on the
                  incredible work they are doing to nurture and elevate
                  startups.
                </p>
              </div>

              <a
                href="https://www.youtube.com/watch?v=1DgNyi5g9S0"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded bg-navy text-white text-sm font-medium hover:bg-gold transition-colors duration-300 shadow-sm"
              >
                Watch on YouTube
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
};

export default About;
