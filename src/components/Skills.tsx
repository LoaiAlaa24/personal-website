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
      color: "from-blue-500 to-cyan-600",
      skills: ["Python", "JavaScript", "TypeScript", "SQL", "C#", "Java"]
    },
    {
      title: "AI & Machine Learning",
      icon: <CpuChipIcon className="h-6 w-6" />,
      color: "from-purple-500 to-pink-600",
      skills: ["PyTorch", "TensorFlow", "LangChain", "Transformers", "OpenCV", "Stable Diffusion", "BERT", "Multi-Modal RAG Systems", "Computer Vision", "NLP"]
    },
    {
      title: "Web Development",
      icon: <DevicePhoneMobileIcon className="h-6 w-6" />,
      color: "from-green-500 to-teal-600",
      skills: ["React.js", "React Native", "FastAPI", "Flask", "Node.js", "HTML/CSS", "Tailwind CSS", "Material-UI"]
    },
    {
      title: "Cloud & DevOps",
      icon: <CloudIcon className="h-6 w-6" />,
      color: "from-orange-500 to-red-600",
      skills: ["Azure", "AWS", "GCP", "Docker", "Kubernetes", "CI/CD", "Microservices"]
    },
    {
      title: "Databases",
      icon: <CircleStackIcon className="h-6 w-6" />,
      color: "from-indigo-500 to-purple-600",
      skills: ["MongoDB", "PostgreSQL", "MySQL", "Vector Databases", "Redis", "Elasticsearch"]
    },
    {
      title: "Tools & Technologies",
      icon: <CommandLineIcon className="h-6 w-6" />,
      color: "from-cyan-500 to-blue-600",
      skills: ["Git", "LangGraph", "Unity", "Streamlit", "Jupyter", "LangSmith", "RAGAS", "LangSmith"]
    },
    {
      title: "GTM & Revenue Engineering",
      icon: <CpuChipIcon className="h-6 w-6" />,
      color: "from-emerald-500 to-teal-600",
      skills: ["HubSpot", "Clay", "n8n", "Kafka", "Grain", "Instantly", "HeyReach", "MCP", "Claude Agent SDK"]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Technical Skills
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto rounded-full"></div>
          <p className="text-lg text-gray-600 mt-6 max-w-2xl mx-auto">
            A comprehensive toolkit for building modern AI applications and scalable systems
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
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
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            AI Specializations
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { name: "Natural Language Processing", icon: <ChatBubbleLeftRightIcon className="h-9 w-9 mx-auto text-blue-600" />, color: "bg-blue-100" },
              { name: "Computer Vision", icon: <EyeIcon className="h-9 w-9 mx-auto text-green-600" />, color: "bg-green-100" },
              { name: "Generative AI", icon: <SparklesIcon className="h-9 w-9 mx-auto text-purple-600" />, color: "bg-purple-100" },
              { name: "Recommendation Systems", icon: <HandThumbUpIcon className="h-9 w-9 mx-auto text-orange-600" />, color: "bg-orange-100" },
              { name: "Agentic GTM Automation", icon: <BoltIcon className="h-9 w-9 mx-auto text-emerald-600" />, color: "bg-emerald-100" }
            ].map((specialization, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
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