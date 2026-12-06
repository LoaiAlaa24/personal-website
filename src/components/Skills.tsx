import React from 'react';
import { motion } from 'framer-motion';
import { 
  CodeBracketIcon, 
  CpuChipIcon, 
  CloudIcon, 
  CommandLineIcon,
  CircleStackIcon,
  DevicePhoneMobileIcon,
  ChatBubbleLeftRightIcon,
  EyeIcon,
  SparklesIcon,
  HandThumbUpIcon,
  BoltIcon
} from '@heroicons/react/24/outline';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <CodeBracketIcon className="h-6 w-6" />,
      color: "from-primary-600 to-primary-700",
      skills: ["Python", "JavaScript", "TypeScript", "SQL", "C#", "Java"]
    },
    {
      title: "AI & Machine Learning",
      icon: <CpuChipIcon className="h-6 w-6" />,
      color: "from-primary-600 to-primary-700",
      skills: ["PyTorch", "TensorFlow", "LangChain", "Transformers", "OpenCV", "Stable Diffusion", "BERT", "Multi-Modal RAG Systems", "Computer Vision", "NLP"]
    },
    {
      title: "Web Development",
      icon: <DevicePhoneMobileIcon className="h-6 w-6" />,
      color: "from-primary-600 to-primary-700",
      skills: ["React.js", "React Native", "FastAPI", "Flask", "Node.js", "HTML/CSS", "Tailwind CSS", "Material-UI"]
    },
    {
      title: "Cloud & DevOps",
      icon: <CloudIcon className="h-6 w-6" />,
      color: "from-primary-600 to-primary-700",
      skills: ["Azure", "AWS", "GCP", "Docker", "Kubernetes", "CI/CD", "Microservices"]
    },
    {
      title: "Databases",
      icon: <CircleStackIcon className="h-6 w-6" />,
      color: "from-primary-600 to-primary-700",
      skills: ["MongoDB", "PostgreSQL", "MySQL", "Vector Databases", "Redis", "Elasticsearch"]
    },
    {
      title: "Tools & Technologies",
      icon: <CommandLineIcon className="h-6 w-6" />,
      color: "from-primary-600 to-primary-700",
      skills: ["Git", "LangGraph", "Unity", "Streamlit", "Jupyter", "LangSmith", "RAGAS", "LangSmith"]
    },
    {
      title: "GTM & Revenue Engineering",
      icon: <CpuChipIcon className="h-6 w-6" />,
      color: "from-primary-600 to-primary-700",
      skills: ["HubSpot", "Clay", "n8n", "Kafka", "Grain", "Instantly", "HeyReach", "MCP", "Claude Agent SDK"]
    }
  ];


  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mb-12 max-w-3xl"
        >
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 mb-4">
            Technical Skills
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl">
            A comprehensive toolkit for building modern AI applications and scalable systems
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              {/* Category Header */}
              <div className="flex items-center mb-6">
                <div className={`p-2 rounded-lg bg-gradient-to-r ${category.color} mr-4`}>
                  <div className="text-white">
                    {category.icon}
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-900">
                  {category.title}
                </h3>
              </div>

              {/* Skills List */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className={`px-3 py-1 bg-gradient-to-r ${category.color} text-white text-xs font-medium rounded-full border border-gray-200 hover:bg-opacity-90 transition-all duration-200`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* AI Specializations */}
        <motion.div
          className="mt-20"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            AI Specializations
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { name: "Natural Language Processing", icon: <ChatBubbleLeftRightIcon className="h-9 w-9 mx-auto text-primary-600" />, color: "bg-primary-100" },
              { name: "Computer Vision", icon: <EyeIcon className="h-9 w-9 mx-auto text-primary-600" />, color: "bg-primary-100" },
              { name: "Generative AI", icon: <SparklesIcon className="h-9 w-9 mx-auto text-primary-600" />, color: "bg-primary-100" },
              { name: "Recommendation Systems", icon: <HandThumbUpIcon className="h-9 w-9 mx-auto text-primary-600" />, color: "bg-primary-100" },
              { name: "Agentic GTM Automation", icon: <BoltIcon className="h-9 w-9 mx-auto text-primary-600" />, color: "bg-primary-100" }
            ].map((specialization, index) => (
              <motion.div
                key={index}
                className={`${specialization.color} p-6 rounded-lg text-center`}
              >
                <div className="mb-3">{specialization.icon}</div>
                <h4 className="font-semibold text-gray-900 text-sm">
                  {specialization.name}
                </h4>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Skills;