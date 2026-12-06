import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarIcon, MapPinIcon, ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

const Experience: React.FC = () => {
  const [imageIndices, setImageIndices] = useState<{[key: number]: number}>({});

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
      period: "Oct 2025 – Present",
      description: [
        "Built an enrichment and ICP-qualification agent (Claude + Clay MCP + agentic web research) that resolves, verifies, and de-duplicates company and contact records, scores them against the ICP, and auto-routes high-fit accounts to the matching rep, cutting time-to-first-touch from 3 days to instant outreach.",
        "Designed an agentic meeting-intelligence pipeline that syncs Grain call recordings (MCP) and HubSpot email threads into a unified customer wiki, extracts SUGAARR metrics, and writes them back to CRM — replacing 8 hrs/week of manual call review and feeding verbatim customer pain points to Product, Sales, and Customer Success.",
        "Built and shipped Charlie, a production RAG sales agent over a curated knowledge base, instrumented to log prospect questions as intent signals for reps deflecting 45% of inbound product questions.",
        "Engineered a multichannel outbound engine integrating Clay, Instantly, and HeyReach with per-account AI personalization and reply sync back to HubSpot, plus a self-serve prospecting agent so reps build ICP-matched lists without engineering.",
        "Owned the event-driven integration layer between product and HubSpot (n8n + Kafka): user/company creation, trial activity, in-product surveys, and lifecycle progression (Lead → MQL → Self-Service → SQL), with version control and review conventions."
      ],
      technologies: ["Claude", "Clay", "MCP", "AI Agents", "n8n", "Kafka", "HubSpot", "Grain", "Instantly", "HeyReach", "RAG"],
      color: "from-emerald-500 to-cyan-600",
      image: "/personal_images/legartis/legartis.jpg",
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
      color: "from-blue-500 to-purple-600",
      image: "/personal_images/efg/efg-team.jpg",
      images: null,
      logo: "/companies/EFG_Holding_5e28ead0a8.png"
    },
    {
      company: "Volkswagen Group",
      position: "AI Research and Development",
      location: "Wolfsburg, Germany (On-site)",
      period: "Dec 2023 – Sep 2024",
      description: [
        "Master Thesis: \"Simulation2Realism: Narrowing The Gap Between Simulation And Realism In Autonomous Driving\"",
        "Conducted master thesis (graded 1.0) research focused on generating complex corner case datasets for autonomous driving algorithms using Diffusion Models",
        "Implemented complex corner case scenes in the Unity game engine and transformed them into realistic scenes using generative AI",
        "Generated high-quality synthetic data leveraging state-of-the-art diffusion models to enhance autonomous driving testing datasets"
      ],
      technologies: ["Diffusion Models", "Generative AI", "Unity", "PyTorch", "Computer Vision", "Python", "Autonomous Driving"],
      color: "from-green-500 to-teal-600",
      image: null,
      images: [
        "/personal_images/volkswagen/volkswagen group.gif",
        "/personal_images/volkswagen/volkswagen group.jpeg"
      ],
      logo: "/companies/volkswagen_group.svg"
    },
    {
      company: "Hotdesk",
      position: "AI Software Engineer",
      location: "Dubai, UAE (Remote)",
      period: "Sep 2022 – Dec 2023",
      description: [
        "Responsible for research and development of Machine Learning models using Python; built a booking recommendation system using clustering methods",
        "The recommendation engine enabled the business side to build more efficient subscription packages and increased the workspace change percentage for users",
        "Developed a CNN model combined with OpenCV that classifies images of co-working spaces as good or bad using the company's criteria",
        "Handled data ETL pipelines using SQL and visualized them in Google Data Studio to help the business side make critical decisions",
        "Built data-driven solutions using state-of-the-art software engineering paradigms"
      ],
      technologies: ["Python", "Clustering", "Recommendation Systems", "CNN", "OpenCV", "SQL", "Pandas", "Google Data Studio"],
      color: "from-orange-500 to-red-600",
      image: "/personal_images/hotdesk/hotdesk.jpg",
      images: null,
      logo: "/companies/hotdesk.png"
    },
    {
      company: "Stadtwerke München",
      position: "AI Software Engineer",
      location: "Munich, Germany (Hybrid)",
      period: "Oct 2022 – Nov 2023",
      description: [
        "Responsible for developing AI-driven solutions using PyTorch",
        "Implemented German email classification using NLP, classifying emails into 10 topics by fine-tuning German BERT",
        "Implemented a data anonymization model that takes PDF documents as input, uses OCR to extract text, and anonymizes it using NLP entity recognition",
        "Fine-tuned BERT, spaCy and Flair on an SWM NER dataset to build the data anonymization pipeline",
        "Utilized Regex to match complex data patterns"
      ],
      technologies: ["PyTorch", "BERT", "NLP", "NER", "OCR", "spaCy", "Flair", "LLMs", "Regex"],
      color: "from-indigo-500 to-purple-600",
      image: "/personal_images/swm/swm.gif",
      images: null,
      logo: "/companies/swm.png"
    },
    {
      company: "KNOWRON",
      position: "Software Engineer",
      location: "Munich, Germany (Hybrid)",
      period: "Jul 2021 – Sep 2022",
      description: [
        "Developed the NLP engine and built the dense passage retrieval search engine",
        "Built dense passage retrieval using Generative Pseudo Labeling (GPL), utilizing embeddings to search by semantic meaning instead of syntax overlap",
        "Built the KNOWRON and Voith apps that enable workers to search and retrieve documents for a specified machine",
        "Built the Control Suite web application, designed as the portal for the business side (companies, manufacturers, etc.)",
        "Met the KPIs set by stakeholders to help raise funding",
        "Used the MERN stack as the main development paradigm for the apps and the Control Suite",
        "Published the KNOWRON and Voith apps on the App Store and Google Play"
      ],
      technologies: ["Dense Retrieval", "GPL", "Semantic Search", "NLP", "MERN Stack", "React Native", "Web Engineering"],
      color: "from-cyan-500 to-blue-600",
      image: "/personal_images/knowron/IMG_6487.jpg",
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
      color: "from-pink-500 to-rose-600",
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
      color: "from-teal-500 to-green-600",
      image: "/personal_images/guc/package.jpeg",
      images: null,
      logo: "/companies/guc.png"
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Experience
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto rounded-full"></div>
          <p className="text-lg text-gray-600 mt-6 max-w-2xl mx-auto">
            My journey across leading tech companies, building AI systems that make a difference
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gray-300"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 top-1/2">
                  <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${exp.color} border-4 border-white shadow-lg`}></div>
                </div>

                {/* Content */}
                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group"
                  >
                    {/* Header */}
                    <div className="mb-4">
                      {/* <div className={`inline-block p-3 rounded-lg bg-gradient-to-r ${exp.color} mb-4`}>
                        <BriefcaseIcon className="h-6 w-6 text-white" />
                      </div> */}
                      
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {exp.position}
                      </h3>
                      
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
                        <div className="flex items-center">
                          {exp.logo && (
                            <img 
                              src={exp.logo} 
                              alt={`${exp.company} logo`}
                              className="w-5 h-5 object-contain mr-2"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.style.display = 'none';
                              }}
                            />
                          )}
                          <span className="font-semibold text-primary-600">
                            {exp.company}
                          </span>
                        </div>
                        <div className="flex items-center">
                          <MapPinIcon className="h-4 w-4 mr-1" />
                          {exp.location}
                        </div>
                        <div className="flex items-center">
                          <CalendarIcon className="h-4 w-4 mr-1" />
                          {exp.period}
                        </div>
                      </div>
                    </div>

                    {/* Image/Slider */}
                    {(exp.image || exp.images) && (
                      <div className="mb-6">
                        <div className="relative rounded-lg overflow-hidden shadow-md">
                          {exp.images && Array.isArray(exp.images) && exp.images.length > 1 ? (
                            // Multiple images - show slider
                            <>
                              <AnimatePresence mode="wait">
                                <motion.img
                                  key={`${index}-${imageIndices[index] || 0}`}
                                  src={exp.images![imageIndices[index] || 0]}
                                  alt={`${exp.company} experience - Image ${(imageIndices[index] || 0) + 1}`}
                                  className="w-full h-48 object-cover"
                                  initial={{ opacity: 0, x: 300 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  exit={{ opacity: 0, x: -300 }}
                                  transition={{ duration: 0.5, ease: "easeInOut" }}
                                />
                              </AnimatePresence>

                              {/* Navigation Arrows */}
                              <button
                                onClick={() => handlePrevImage(index, exp.images!.length)}
                                className="absolute left-2 top-1/2 transform -translate-y-1/2 p-2 bg-black/30 hover:bg-black/50 rounded-full text-white transition-all duration-300 opacity-0 group-hover:opacity-100"
                              >
                                <ChevronLeftIcon className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => handleNextImage(index, exp.images!.length)}
                                className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-black/30 hover:bg-black/50 rounded-full text-white transition-all duration-300 opacity-0 group-hover:opacity-100"
                              >
                                <ChevronRightIcon className="h-4 w-4" />
                              </button>

                              {/* Dots Indicator */}
                              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
                                {exp.images!.map((_, imgIndex) => (
                                  <button
                                    key={imgIndex}
                                    onClick={() => setImageIndices(prev => ({...prev, [index]: imgIndex}))}
                                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                                      imgIndex === (imageIndices[index] || 0)
                                        ? 'bg-white w-6'
                                        : 'bg-white/50 hover:bg-white/70'
                                    }`}
                                  />
                                ))}
                              </div>
                            </>
                          ) : (
                            // Single image
                            <img 
                              src={exp.image || (exp.images && exp.images[0]) || ''} 
                              alt={`${exp.company} experience`}
                              className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
                            />
                          )}
                        </div>
                      </div>
                    )}

                    {/* Description */}
                    <div className="mb-6">
                      <ul className="space-y-2">
                        {exp.description.map((desc, descIndex) => (
                          <li key={descIndex} className="text-gray-600 leading-relaxed flex items-start">
                            <span className="text-primary-600 mr-2 mt-2">•</span>
                            {desc}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-gray-100 text-gray-800 text-sm rounded-full border border-gray-200 hover:bg-gray-200 transition-all duration-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Spacer for the other half on desktop */}
                <div className="hidden md:block w-5/12"></div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary-50 to-blue-50 p-8 rounded-lg max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Collaborate?
            </h3>
            <p className="text-gray-600 mb-6">
              I'm always excited to work on challenging AI projects and build innovative solutions.
            </p>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors shadow-lg hover:shadow-xl"
            >
              Let's Work Together
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;