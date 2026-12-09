import React from 'react';
import { motion } from 'framer-motion';
import { 
  DocumentArrowDownIcon,
  EyeIcon,
  CalendarIcon
} from '@heroicons/react/24/outline';

const References: React.FC = () => {
  const references = [
    {
      company: "Legartis",
      date: "November 30, 2026",
      quote: "Mr. Nasser always performed the tasks assigned to him to our full satisfaction. He also reliably handled requests from several departments in parallel. With his work, he made a valuable contribution to the quality of our CRM data and to the automation of our sales and reporting processes. We regret his departure.",
      logo: "/companies/legartis_logo.jpeg",
      certificateFile: "/certificates/Legartis - Reference Letter.pdf"
    },
    {
      company: "Volkswagen Group",
      date: "September 20, 2024",
      quote: "His performance far exceeded our expectations and requirements. He successfully presented his thesis at the Volkswagen Executive Board's Future Mobility Days. His conduct was consistently exemplary.",
      logo: "/companies/volkswagen_group.svg",
      certificateFile: "/certificates/VOLKSWAGEN GROUP - Arbeitszeugnis.pdf"
    },
    {
      company: "Stadtwerke München",
      date: "November 30, 2023", 
      quote: "He always completed tasks to our highest satisfaction. Particularly noteworthy are the components Mr. Nasser implemented, which now serve as essential building blocks in our ML pipelines.",
      logo: "/companies/swm.png",
      certificateFile: "/certificates/SWM - Arbeitszeugnis.pdf"
    },
    {
      company: "Hotdesk",
      date: "October 15, 2024",
      quote: "Loai is an exceptionally agile and self-driven talent. He was the mastermind behind our core ML recommendation model, delivering outstanding results and significantly enhancing user experience.",
      logo: "/companies/hotdesk.png", 
      certificateFile: "/certificates/Hotdesk - Employment Reference Form.pdf"
    }
  ];

  return (
    <section id="references" className="py-16 bg-white border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Reference Letters
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Official employer references documenting performance and achievements
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {references.map((ref, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-all duration-300 flex flex-col h-full"
            >
              {/* Company Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <span className="h-10 w-10 flex-shrink-0 rounded-md bg-white border border-gray-200 flex items-center justify-center p-1.5">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={ref.logo}
                    alt={`${ref.company} logo`}
                    className="max-h-full max-w-full object-contain"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                    }}
                  />
                  </span>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">
                      {ref.company}
                    </h4>
                    <div className="flex items-center text-xs text-gray-500">
                      <CalendarIcon className="h-3 w-3 mr-1" />
                      {ref.date}
                    </div>
                  </div>
                </div>
              </div>

              {/* Quote */}
              <blockquote className="text-gray-600 text-sm italic leading-relaxed mb-6 flex-1">
                "{ref.quote}"
              </blockquote>

              {/* Actions (pinned to the bottom so they line up across cards) */}
              <div className="flex space-x-2 mt-auto">
                <motion.a
                  href={ref.certificateFile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center px-3 py-2 bg-primary-600 hover:bg-primary-700 text-white text-xs font-medium rounded transition-colors"
                >
                  <EyeIcon className="h-3 w-3 mr-1" />
                  View
                </motion.a>
                <motion.a
                  href={ref.certificateFile}
                  download
                  className="flex-1 inline-flex items-center justify-center px-3 py-2 bg-gray-600 hover:bg-gray-700 text-white text-xs font-medium rounded transition-colors"
                >
                  <DocumentArrowDownIcon className="h-3 w-3 mr-1" />
                  Download
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default References;