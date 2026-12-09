import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

const Experience: React.FC = () => {
  const [imageIndices, setImageIndices] = useState<{[key: number]: number}>({});
  // Each role opens independently so clicking one never collapses a role above it
  // (which would shift the page). The current role starts open.
  const [openRoles, setOpenRoles] = useState<Set<number>>(() => new Set([0]));
  const toggleRole = (index: number) =>
    setOpenRoles(prev => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });

  const handleNextImage = (expIndex: number, totalImages: number) => {
    setImageIndices(prev => ({
      ...prev,
      [expIndex]: ((prev[expIndex] || 0) + 1) % totalImages
    }));
  };

  const handlePrevImage = (expIndex: number, totalImages: number) => {
    setImageIndices(prev => ({
      ...prev,
      [expIndex]: ((prev[expIndex] || 0) - 1 + totalImages) % totalImages
    }));
  };

  const experiences = [
    {
      company: "Legartis GmbH",
      position: "GTM Engineer / AI Engineer",
      location: "Leipzig, Germany",
      period: "Oct 2025 – Nov 2026",
      description: [
        "Built an enrichment and ICP-qualification agent (Claude + Clay MCP + agentic web research) that resolves, verifies, and de-duplicates company and contact records, scores them against the ICP, and auto-routes high-fit accounts to the matching rep, cutting time-to-first-touch from 3 days to instant outreach.",
        "Designed an agentic meeting-intelligence pipeline that syncs Grain call recordings (MCP) and HubSpot email threads into a unified customer wiki, extracts SUGAARR metrics, and writes them back to CRM — replacing 8 hrs/week of manual call review and feeding verbatim customer pain points to Product, Sales, and Customer Success.",
        "Built and shipped Charlie, a production RAG sales agent over a curated knowledge base, instrumented to log prospect questions as intent signals for reps deflecting 45% of inbound product questions.",
        "Engineered a multichannel outbound engine integrating Clay, Instantly, and HeyReach with per-account AI personalization and reply sync back to HubSpot, plus a self-serve prospecting agent so reps build ICP-matched lists without engineering.",
        "Owned the event-driven integration layer between product and HubSpot (n8n + Kafka): user/company creation, trial activity, in-product surveys, and lifecycle progression (Lead → MQL → Self-Service → SQL), with version control and review conventions."
      ],
      technologies: ["Claude", "Clay", "MCP", "AI Agents", "n8n", "Kafka", "HubSpot", "Grain", "Instantly", "HeyReach", "RAG"],
      image: "/personal_images/legartis/legartis.webp",
      images: null,
      logo: "/companies/legartis_logo.jpeg"
    },
    {
      company: "EFG Holding",
      position: "Senior Data Scientist",
      location: "Remote",
      period: "Dec 2024 – Feb 2026",
      description: [
        "Built LangGraph RAG agents with FastAPI on Azure integrated into Microsoft Power Automate, improving workflow efficiency by 70%",
        "Enabled multimodal retrieval (text + images + tables), used LangSmith, and evaluated performance with RAGAS",
        "Created and supervised internship program with students working on HR matching system and investment helper using LLMs and RAGs",
        "Conduct daily workshops teaching software engineering and AI concepts from basic to advanced level"
      ],
      technologies: ["LangGraph", "FastAPI", "Azure", "Microsoft Power Automate", "LangSmith", "RAGAS", "Mentoring", "Teaching"],
      image: "/personal_images/efg/efg-team.webp",
      images: null,
      logo: "/companies/EFG_Holding_5e28ead0a8.png"
    },
    {
      company: "Volkswagen Group",
      position: "AI Research and Development",
      location: "Wolfsburg, Germany (On-site)",
      period: "Dec 2023 – Sep 2024",
      description: [
        "Master thesis (graded 1.0): \"Simulation2Realism: Narrowing The Gap Between Simulation And Realism In Autonomous Driving\"",
        "Built complex corner case scenes in Unity and transformed them into realistic scenes using diffusion models, generating high-quality synthetic data for autonomous driving testing",
        "Presented the results to the Volkswagen Executive Board at the annual Future Mobility Days"
      ],
      technologies: ["Diffusion Models", "Generative AI", "Unity", "PyTorch", "Computer Vision", "Python", "Autonomous Driving"],
      image: null,
      images: [
        "/personal_images/volkswagen/volkswagen group.webp",
        "/personal_images/volkswagen/volkswagen group.webp"
      ],
      logo: "/companies/volkswagen_group.svg"
    },
    {
      company: "Hotdesk",
      position: "AI Software Engineer",
      location: "Dubai, UAE (Remote)",
      period: "Sep 2022 – Dec 2023",
      description: [
        "Built a booking recommendation engine using clustering, helping the business design more efficient subscription packages and increasing workspace switching among users",
        "Developed a CNN + OpenCV model that classifies co-working space images as good or bad against the company's quality criteria",
        "Owned SQL ETL pipelines and Google Data Studio dashboards that informed critical business decisions"
      ],
      technologies: ["Python", "Clustering", "Recommendation Systems", "CNN", "OpenCV", "SQL", "Pandas", "Google Data Studio"],
      image: "/personal_images/hotdesk/hotdesk.webp",
      images: null,
      logo: "/companies/hotdesk.png"
    },
    {
      company: "Stadtwerke München",
      position: "AI Software Engineer",
      location: "Munich, Germany (Hybrid)",
      period: "Oct 2022 – Nov 2023",
      description: [
        "Fine-tuned German BERT to classify incoming emails into 10 topics",
        "Built a PDF anonymization pipeline combining OCR with NER models (BERT, spaCy, Flair) fine-tuned on an internal SWM dataset",
        "Developed AI-driven solutions in PyTorch for enterprise process automation"
      ],
      technologies: ["PyTorch", "BERT", "NLP", "NER", "OCR", "spaCy", "Flair", "LLMs", "Regex"],
      image: "/personal_images/swm/swm.webp",
      images: null,
      logo: "/companies/swm.png"
    },
    {
      company: "KNOWRON",
      position: "Software Engineer",
      location: "Munich, Germany (Hybrid)",
      period: "Jul 2021 – Sep 2022",
      description: [
        "Built the dense passage retrieval search engine using Generative Pseudo Labeling (GPL), searching by semantic meaning instead of keyword overlap",
        "Built the KNOWRON and Voith apps (published on the App Store and Google Play) and the Control Suite web portal using the MERN stack",
        "Delivered on stakeholder KPIs that supported the company's fundraising"
      ],
      technologies: ["Dense Retrieval", "GPL", "Semantic Search", "NLP", "MERN Stack", "React Native", "Web Engineering"],
      image: "/personal_images/knowron/IMG_6487.webp",
      images: null,
      logo: "/companies/Knowron.png"
    },
    {
      company: "Extreme Solutions",
      position: "Software Engineer",
      location: "Cairo, Egypt",
      period: "Jul 2020 – Aug 2021",
      description: [
        "Developed mobile/web apps (e.g., American University in Cairo app) using React Native & ReactJS",
        "Built full-stack applications serving thousands of university students and faculty"
      ],
      technologies: ["React Native", "ReactJS", "Full-Stack Development", "Mobile Apps"],
      image: null,
      images: null,
      logo: "/companies/Extreme-Solution-Egypt.png"
    },
    {
      company: "The German University in Cairo",
      position: "Junior Teaching Assistant",
      location: "Cairo, Egypt",
      period: "Sep 2018 – Mar 2020",
      description: [
        "Taught CSEN101 to first semester students, covering Python basics and Object-Oriented Programming fundamentals",
        "Taught CSEN201 to second semester students, focusing on Java and advanced OOP concepts"
      ],
      technologies: ["Python", "Java", "OOP", "Teaching", "Programming Fundamentals"],
      image: "/personal_images/guc/package.webp",
      images: null,
      logo: "/companies/guc.png"
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-3xl">
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 mb-4">
            Experience
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl">
            Eight roles across research, product engineering, and go-to-market AI. Open any role for the details.
          </p>
        </div>

        <ol className="relative border-l border-gray-300 ml-3">
          {experiences.map((exp, index) => {
            const isOpen = openRoles.has(index);
            const panelId = `exp-panel-${index}`;
            const imgs = exp.images ?? (exp.image ? [exp.image] : []);
            const current = imageIndices[index] || 0;

            return (
              <li key={exp.company} className="relative pl-8 sm:pl-10 pb-4 last:pb-0">
                {/* Timeline marker: filled for the current role */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[7px] top-6 h-3.5 w-3.5 rounded-full border-2 ${
                    index === 0 ? 'bg-primary-600 border-primary-600' : 'bg-gray-50 border-gray-400'
                  }`}
                />

                <div className={`rounded-lg border bg-white transition-colors ${isOpen ? 'border-gray-300' : 'border-transparent hover:border-gray-200'}`}>
                  <button
                    type="button"
                    onClick={() => toggleRole(index)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full flex items-center gap-4 p-4 sm:p-5 text-left rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                  >
                    <div className="h-11 w-11 flex-shrink-0 rounded-md border border-gray-200 bg-white flex items-center justify-center p-1.5">
                      {exp.logo && (
                        <img
                          loading="lazy"
                          decoding="async"
                          src={exp.logo}
                          alt=""
                          className="max-h-full max-w-full object-contain"
                        />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-4">
                        <h3 className="font-semibold text-gray-900 text-base sm:text-lg">{exp.position}</h3>
                        <span className="text-sm text-gray-500 whitespace-nowrap tabular-nums">{exp.period}</span>
                      </div>
                      <p className="text-sm text-gray-600 truncate">
                        <span className="font-medium text-primary-700">{exp.company}</span>
                        <span className="text-gray-400">, </span>
                        {exp.location}
                      </p>
                    </div>
                    <ChevronDownIcon
                      className={`h-5 w-5 flex-shrink-0 text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        key="panel"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 sm:px-5 pb-5 sm:pl-[5.25rem] grid gap-5 md:grid-cols-[1fr_14rem]">
                          <div>
                            <ul className="space-y-2 mb-4">
                              {exp.description.map((desc, descIndex) => (
                                <li key={descIndex} className="text-gray-600 leading-relaxed flex items-start">
                                  <span aria-hidden="true" className="mt-2.5 mr-3 h-1 w-1 flex-shrink-0 rounded-full bg-primary-600" />
                                  <span>{desc}</span>
                                </li>
                              ))}
                            </ul>
                            <div className="flex flex-wrap gap-1.5">
                              {exp.technologies.map((tech) => (
                                <span key={tech} className="px-2.5 py-0.5 bg-gray-100 text-gray-700 text-xs rounded-full">
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>

                          {imgs.length > 0 && (
                            <div className="relative rounded-md overflow-hidden self-start group">
                              <img
                                loading="lazy"
                                decoding="async"
                                src={imgs[current]}
                                alt={`${exp.company} team`}
                                className="w-full h-40 md:h-36 object-cover"
                              />
                              {imgs.length > 1 && (
                                <>
                                  <button
                                    type="button"
                                    aria-label="Previous photo"
                                    onClick={() => handlePrevImage(index, imgs.length)}
                                    className="absolute left-1.5 top-1/2 -translate-y-1/2 p-1.5 bg-black/40 hover:bg-black/60 rounded-full text-white"
                                  >
                                    <ChevronLeftIcon className="h-4 w-4" />
                                  </button>
                                  <button
                                    type="button"
                                    aria-label="Next photo"
                                    onClick={() => handleNextImage(index, imgs.length)}
                                    className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 bg-black/40 hover:bg-black/60 rounded-full text-white"
                                  >
                                    <ChevronRightIcon className="h-4 w-4" />
                                  </button>
                                </>
                              )}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
