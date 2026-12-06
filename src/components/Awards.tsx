import React from 'react';
import { motion } from 'framer-motion';
import { TrophyIcon, AcademicCapIcon } from '@heroicons/react/24/outline';

const Awards: React.FC = () => {
  return (
    <section id="awards" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mb-12 max-w-3xl"
        >
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 mb-4">
            Awards & Certifications
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl">
            Recognition and continuous learning achievements
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto"
        >
          <motion.div
            className="bg-primary-50 p-8 rounded-lg text-center shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <div className="relative rounded-lg overflow-hidden mb-6 shadow-md">
              <img loading="lazy" decoding="async" 
                src="/personal_images/facebook hackathon/IMG_1866.webp" 
                alt="Facebook Hackathon Award"
                className="w-full h-48 object-contain hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-600 to-transparent opacity-20"></div>
            </div>
            <TrophyIcon className="h-12 w-12 text-primary-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Facebook Hackathon
            </h3>
            <p className="text-primary-600 font-semibold text-lg mb-4">3rd Place Winner</p>
            <p className="text-gray-600">
              Demonstrated innovation and technical excellence in a competitive hackathon environment
            </p>
          </motion.div>

          <motion.div
            className="bg-primary-50 p-8 rounded-lg text-center shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <AcademicCapIcon className="h-16 w-16 text-primary-600 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              DeepLearning.AI Specialization
            </h3>
            <p className="text-primary-600 font-semibold text-lg mb-4">Andrew Ng Course</p>
            <p className="text-gray-600">
              Completed comprehensive machine learning and deep learning specialization program
            </p>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default Awards;