import { useState } from "react";
import {
  Quote,
  PenLine,
  Building2,
  ChevronDown,
  ExternalLink,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "../components/Reveal";

const writings = [
  {
    title: "Science to society",
    text: "My work explores the journey from scientific discovery to societal application. From diagnostics and vaccine research to incubation ecosystems, the focus remains on translating knowledge into solutions.",
  },
  {
    title: "Building innovation ecosystems",
    text: "Through incubators and policy engagement, I have worked to nurture purpose-led entrepreneurship. The goal is to enable students, researchers, and founders to transform ideas into impactful ventures.",
  },
  {
    title: "Research and knowledge contributions",
    text: "My contributions include patents, publications, and collaborative research across biotechnology and public health domains. These efforts aim to strengthen preparedness and sustainability.",
  },
];

/* ============================= */
/* ASSOCIATIONS DATA */
/* ============================= */

const associations = [
  {
    category: "National Initiatives",
    items: [
      {
        name: "Atal Incubation Centre – Sri Krishnadevaraya University (AIM)",
        logo: "/association_logo/aic_sku.png",
        description: `As the manager and further CEO of AIC-SKU, played a significant role in designing the incubator, the policies, frameworks and best practices. I also designed a very successful and scalable business models for the incubator which was hailed by experts from this domain and our donors. It took us nearly 03 years to come up with a vision statement for our incubator which is to reverse migration of talent by entrepreneurial ecosystem through innovation and the use of technology in small towns and villages.
                        
                      I have motivated 100,000+ students, supported 100+ startups, 45 incubatees, handholding 40 Higher Educational Institutions, 06 universities, supported development of 8 technologies and conducted 100+ programs. 
                      Some of the unique initiatives that I promoted-Enablement of Ex-servicemen through Entrepreneurship; capacity-building for the teachers; Business training in vernacular languages and such others that foster entrepreneurial ecosystem at the bottom of the pyramid`,
        link: "https://www.tice.news/tice-tv/atal-incubation-centre-sri-krishnadevaraya-university-tier-ii-tier-iii-startups",
      },
      {
        name: "Strategic Alliances, Office of the Principal Scientific Advisor",
        logo: "/association_logo/sa.png",
        description: `As the white-collar volunteer and subject matter expert, I am involved in designing and executing the national initiatives such as RuTAGe Smart Village Centre, mission UTTHAN and miTTi Innovation Labs. Under these initiatives, my role is primarily to strategize, design the program, create partnership bridges and execution.`,
        link: "#",
      },
      {
        name: "Startup20 – G20",
        logo: "/association_logo/g20.png",
        description: `It is also noteworthy to mention that I have been elected among all the CEOs of AICs & ACICs (100+) to represent Indian startup ecosystem in Startup20 under G20. I was a co-chair for alliance taskforce where I also authored first ever Policy Communique for startups on global stage. This communique has permanently become part of G20 resolution during India’s presidency in 2023. In 2024, I was selected by the Mission Director to represent India in Startup20, Brazil.`,
        link: "https://www.g20startup20.org/",
      },
      {
        name: "Healthcare Continuum",
        // logo: '/association_logo/healthcare.png',
        description: `The purpose of Healthcare Continuum is Driving healthcare evolution with the Healthcare Continuum Portal Construct—a global knowledge-sharing platform. Connecting stakeholders, fostering collaboration, and democratizing information. Advocate for inclusivity, incentives, and continuous improvement.
                        
                      Under Healthcare Continuum, Global South Healthcare Journal is an international peer-reviewed journal with the aim to publish latest healthcare-related scholarly content of significant impact. The journal is envisioned as a Collaborative Journal for Healthcare Outreach in Global South.
                      I offer my support and advise to Healthcare Continuum.`,
        link: "#",
      },
      {
        name: "International Federation of Inventors’ Association",
        logo: "/association_logo/ifia.png",
        description: `IFIA-Bharat is the Indian chapter of the International Federation of Inventors’ Associations (IFIA) — a global non-profit organisation founded in 1968 to promote innovation, invention and the interests of inventors worldwide. IFIA enjoys observer status with major international bodies like WIPO and the United Nations Economic and Social Council and maintains a presence in over 175 countries through member organisations.
                        
                        I am a board member of IFIA-Bharat and the First Indian citizen to be awarded ‘INV’ title by IFIA. As the board member, I support the organization in strategy, ecosystem development, though leadership, and capacity development.`,
        link: "https://ifiabharat.com/",
      },
    ],
  },
  {
    category: "Indic Knowledge / Bharathiya Jnana Parampara",
    items: [
      {
        name: "Sri Maharshi Institute of Vedic Technology",
        logo: "/association_logo/srivt.jpg",
        description: `Srimaharshi Research Institute of Vedic Technology, famously known as SRIVT is a non-profit organization established in the year 2005 with an aim of unravelling the scientific and technical dimensions of Vedas and other ancient Indian scriptures. SRIVT’s main aim is to bridge the gap between Ancient Sciences with its modern counterparts enabling the scientists to explore the scientific perspective of Vedas. 
                        SRIVT has developed about 58 technologies in nanomaterials which are largely used in defence, space and construction fields. Some of the notable clients are DRDO, ISRO.
                        I am a member of Innovation, Incubation and Industrialization Committee.`,
        link: "http://srivt.in/",
      },
      {
        name: "Krishibharatham",
        logo: "/association_logo/krishibharatham.jpg",
        description: `Agriculture has been playing a vital role in the economy of Ancient Bharath. The extensive branch of knowledge in Agriculture called *Vaarta*. Krishibhatharam works based on traditional Indian agricultural knowledge. Krishibharatham work on soil fertility, productivity, quality management. We recommend exploring the integration of ancient wisdom and the ancient concept of soil management as a model for sustainable development of agriculture in India.`,
        link: "https://www.instagram.com/krishibharatham/?hl=en",
      },
      {
        name: "Jambudvipa Indigenous Resources Foundation",
        logo: "/association_logo/jambudvipa.jpeg",
        description: `Key architect and founder of Jambudvipa Foundation. Our vision is to revive, preserve, and proliferate India’s indigenous agricultural wisdom by safeguarding native seeds, curating genetic and traditional knowledge, and empowering communities and entrepreneurs to co-create a resilient, regenerative, and sovereign food and farming future. Conserving native seeds, digitally documenting genetic data, traditional agrarian practices, validating time-tested practices of ayurveda/vrukshayurveda and other Indic wisdom are the mandates of this foundation. 
                        Curating novel processing methods, designing suitable machinery and deploying them to the communities is our north star goal.`,
        link: "#",
      },
    ],
  },
  {
    category: "Innovation & Entrepreneurship",
    items: [
      {
        name: "Section Infin8 Foundation",
        logo: "/association_logo/sectioninfin.jpg",
        description: `As the director, my vision is to elevate Tier-2 and Tier-3 regions of the nation into dynamic centers of 
                        innovation and entrepreneurship for holistic development. For that, Section Infin8 Foundation is the ideal platform set up in Mangalore.`,
        link: "https://sectioninfin8.org/",
      },
      {
        name: "Tumkur Innovation Incubation and Entrepreneurship Council",
        logo: "/association_logo/tiiec.png",
        description: `Karnataka’s first incubator setup in a state-run university and the first to focus on problems in plantation value chain. 
                        As a board member, I have played a significant role in designing, compliance, structuring and capacity building of the incubator board, executive team.`,
        link: "https://www.tiiec.in/",
      },
      {
        name: "Directorial Advisors Consortium",
        logo: "/association_logo/dac.png",
        description: `This organization is created under the patronage of Jus. MN Venkatachalaiah to lead and serve the Leadership Community 
                        and Business Entities through Advocacy, Education, Ethical Business Practices and tools for success.
                        
                        As a Patron member, I work with DAC in strategy and collaboration.`,
        link: "https://directorialadvisors.com/",
      },
      {
        name: "First World Community",
        logo: "/association_logo/fwc.jpg",
        description: `FWC aims to ignite 5,000 startups by 2028, fostering a limitless, toxic-free entrepreneurial India while uniting the world through innovation, sustainability, 
                        and collective ambition. Led by Dr. CK Ashok Kumar, founding team of Cavin Kare group of companies, FWC committed to create startup culture in Tamil Nadu. 
                        
                      I actively contribute my time, community and advise to various works under FWC.`,
        link: "https://www.firstworldcommunity.org/",
      },
      {
        name: "Institute of Inspiring Innovations",
        logo: "/association_logo/iii.png",
        description: `The Institute of Inspiring Innovation (iii) is a new-age institute nurturing new age leaders through Innovation, Intrapreneurship and Entrepreneurship. 
                        Innovation is a necessity now, and is a part and parcel of every sector. There is the potential to innovate in every person and you need a platform to nurture that potential. 
                        The Institute of Inspiring Innovation is that platform. The individuals associated with helping you develop the potential are our coaches. 
                        They play the role of catalysts and come with a rich background of real-life experiences, global exposure and have gone through the process of what it takes to innovate.`,
        link: "https://www.iii.today/",
      },
    ],
  },
  {
    category: "Healthcare Innovation",
    items: [
      {
        name: "Makers Nests Pvt Ltd",
        logo: "/association_logo/makersnest.png",
        description: `Makers Nest Private Limited is an innovation hub promoting, facilitating and driving the ideas, designs, innovations, products & services, 
                        entrepreneurship and learning in the field of medical, healthcare and life sciences. Makers Nest Private Limited empowers 
                        the medical & healthcare industry to develop and implement the newer perspective, approach, and way of working leading to innovation and compassion.`,
        link: "https://www.makersnests.com/",
      },
      {
        name: "Innaumation Pvt Ltd",
        logo: "/association_logo/innaumation.png",
        description: `Innaumation Medical Devices Private Limited is a Bangalore based medical device startup working in the area of voice restoration for throat cancer patients. 
                        The main objective of the company is to make science affordable, affable and accessible. `,
        link: "https://innaumation.com/",
      },
      {
        name: "Cellf Therapeutics Pvt Ltd",
        logo: "/association_logo/cellf.png",
        description: `Cellf Therapeutics Pvt Ltd is a holistic biopharmaceutical platform that creates sustainable value across the entire healthcare ecosystem and transform the way people perceive wellness and wellbeing. 
                        Cellf is dedicated to developing high-efficiency, cost effective products to help people enjoy healthier and productive lives.`,
        link: "https://cellf.in/",
      },
    ],
  },
];

const OrganizationCard = ({ item, isOpen, onToggle }) => {
  return (
    <div
      onClick={onToggle}
      className={`group rounded-xl border border-transparent hover:border-gold/20 bg-ivory shadow-sm hover:shadow-card-hover transition-all duration-300 overflow-hidden cursor-pointer ${
        isOpen ? "border-gold/20 shadow-md" : ""
      }`}
    >
      <div className="p-4 flex items-center gap-4">
        {/* Circular Logo Placeholder */}
        <div className="shrink-0 w-14 h-14 rounded-full bg-white border border-navy/10 flex items-center justify-center overflow-hidden shadow-sm">
          {item.logo ? (
            <img
              src={item.logo}
              alt={item.name}
              className="w-full h-full object-contain p-2"
            />
          ) : (
            <span className="text-xs text-navy/40">Logo</span>
          )}
        </div>

        <div className="flex-1">
          <h3 className="text-base font-semibold text-navy group-hover:text-gold transition-colors duration-200">
            {item.name}
          </h3>
        </div>

        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-gold/60"
        >
          <ChevronDown size={20} />
        </motion.div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="px-4 pb-5 pl-[4.5rem]">
              <p className="text-sm text-charcoal/70 leading-relaxed mb-3 whitespace-pre-line">
                {item.description}
              </p>

              <a
                href={item.link}
                target={item.link !== "#" ? "_blank" : undefined}
                rel={item.link !== "#" ? "noopener noreferrer" : undefined}
                onClick={(e) => {
                  e.stopPropagation();
                  if (item.link === "#") e.preventDefault();
                }}
                className={`inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide transition-colors
            ${
              item.link === "#"
                ? "text-charcoal/40 cursor-default"
                : "text-gold hover:text-navy"
            }`}
              >
                Visit Website <ExternalLink size={12} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Associations = () => {
  const [openIndex, setOpenIndex] = useState(null);
  return (
    <div className="space-y-16">
      {/* ================= HEADER ================= */}
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.25em] text-navy/60 font-medium">
          Associations
        </p>

        <h1 className="text-3xl md:text-4xl font-heading text-navy">
          Institutional & Innovation Collaborations
        </h1>

        <p className="text-charcoal/70 max-w-3xl text-lg leading-relaxed">
          Engaged across national initiatives, research networks, innovation
          ecosystems, and healthcare ventures — working towards translating
          science into impact through collaboration, incubation, and knowledge
          systems.
        </p>
      </div>

      {/* ================= QUOTE ================= */}
      <div className="glass rounded-2xl p-8 flex items-start gap-6 border-l-4 border-gold bg-ivory/50">
        <Quote className="text-gold shrink-0 mt-1" size={40} />
        <p className="text-xl font-heading italic text-navy/80 leading-relaxed">
          “If my dream is a bird, then innovation and entrepreneurship are the
          two wings. The direction is guided by human values, the claws being
          dharma, and the bird uses the aerodynamic advantage of prevailing
          socio-economic winds.”
        </p>
      </div>

      {/* ================= IMAGE PLACEHOLDER EXAMPLE ================= */}
      {/* <Reveal className="w-full h-64 bg-ivory rounded-xl flex items-center justify-center border border-navy/5 shadow-inner">
        <span className="text-navy/30 italic font-heading text-lg">Image placeholder</span>
      </Reveal> */}

      <Reveal className="w-full h-[420px] rounded-2xl overflow-hidden border border-navy/5 shadow-inner flex items-center justify-center bg-ivory">
        <img
          src="/association_page.jpeg"
          alt="photo"
          className="w-[130%] h-full object-cover object-[50%_25%]"
        />
      </Reveal>

      {/* ================= WRITINGS ================= */}
      <div className="grid md:grid-cols-3 gap-6">
        {writings.map((item, idx) => (
          <Reveal
            key={item.title}
            delay={idx * 0.05}
            className="glass rounded-xl p-6 flex flex-col gap-4 hover:shadow-card-hover transition-all duration-300 border-t border-white/50"
          >
            <div className="flex items-center gap-2 text-gold">
              <PenLine size={18} />
              <p className="text-xs uppercase tracking-wider text-navy/50 font-semibold">
                Perspective
              </p>
            </div>

            <h3 className="text-lg font-semibold text-navy leading-tight">
              {item.title}
            </h3>

            <p className="text-sm text-charcoal/70 leading-relaxed">
              {item.text}
            </p>
          </Reveal>
        ))}
      </div>

      {/* ================= ASSOCIATION LIST ================= */}
      <div className="space-y-12">
        {associations.map((group, idx) => (
          <div key={group.category} className="space-y-6">
            <Reveal delay={0.1}>
              <div className="flex items-center gap-3 border-b border-navy/10 pb-2">
                <Building2 className="text-gold" size={24} />
                <h2 className="text-2xl font-heading text-navy">
                  {group.category}
                </h2>
              </div>
            </Reveal>

            <div className="grid md:grid-cols-2 whitespace-pre-line gap-4">
              {group.items.map((item, i) => {
                const index = `${idx}-${i}`; // unique id across groups

                return (
                  <Reveal key={item.name} delay={i * 0.05}>
                    <OrganizationCard
                      item={item}
                      isOpen={openIndex === index}
                      onToggle={() =>
                        setOpenIndex(openIndex === index ? null : index)
                      }
                    />
                  </Reveal>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Associations;
