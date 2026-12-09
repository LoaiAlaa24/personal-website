import React from 'react';
import { ArrowDownIcon, BriefcaseIcon, CalendarDaysIcon, DocumentArrowDownIcon, EnvelopeIcon } from '@heroicons/react/24/outline';
import AnimatedBackground from './AnimatedBackground';
import EuTopUniversityIcon from './EuTopUniversityIcon';
import { scrollToSection } from '../utils/scrollToSection';

const Hero: React.FC = () => {
  const scrollToNext = () => scrollToSection('#about');

  const handleDownloadResume = () => {
    // Download the actual CV
    const link = document.createElement('a');
    link.href = '/cv/Loay_Nasser_Enhanced_CV.pdf';
    link.download = 'Loay_Nasser_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleGetInTouch = () => scrollToSection('#contact');

  return (
    <section id="home" className="min-h-[65vh] flex items-center justify-center relative bg-gradient-to-br from-gray-50 via-white to-gray-100 overflow-hidden">
      {/* Animated Background */}
      <AnimatedBackground />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-8 items-center">
          {/* Text column */}
          <div className="lg:col-span-3 text-center lg:text-left order-2 lg:order-1">
            <div
              className="mb-8"
            >
              <h1
                className="text-4xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6"
              >
                <span className="block">Hi, I'm</span>
                <span className="block text-primary-700">
                  Loay Nasser
                </span>
              </h1>

              <p
                className="text-xl sm:text-2xl lg:text-3xl text-gray-600 mb-8 max-w-4xl mx-auto lg:mx-0 leading-relaxed"
              >
                Senior AI Engineer
              </p>

              <p
                className="text-lg sm:text-xl text-gray-500 mb-8 max-w-5xl mx-auto lg:mx-0 leading-relaxed"
              >
                Turning research into products and pipelines into revenue.
              </p>
            </div>

            <div
              className="flex flex-col sm:flex-row sm:flex-wrap gap-4 justify-center lg:justify-start items-center mb-8"
            >
              <button
                onClick={handleDownloadResume}
                className="inline-flex items-center px-6 py-4 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors shadow-lg hover:shadow-xl"
              >
                <DocumentArrowDownIcon className="h-5 w-5 mr-2" />
                Download Resume
              </button>

              <a
                href="#book"
                onClick={(e) => { e.preventDefault(); scrollToSection('#book'); }}
                className="inline-flex items-center px-6 py-4 border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white font-medium rounded-lg transition-colors"
              >
                <CalendarDaysIcon className="h-5 w-5 mr-2" />
                Book a Session
              </a>

              <button
                onClick={handleGetInTouch}
                className="inline-flex items-center px-6 py-4 border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white font-medium rounded-lg transition-colors"
              >
                <EnvelopeIcon className="h-5 w-5 mr-2" />
                Get in Touch
              </button>
            </div>

            {/* Credentials */}
            <ul className="flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-3 mb-8 text-sm sm:text-base text-gray-700">
              <li className="flex items-center gap-2">
                <EuTopUniversityIcon className="h-9 w-9 flex-shrink-0 drop-shadow-sm" />
                <span><span className="font-semibold text-gray-900">TUM</span> Top University in the EU</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="h-9 w-9 rounded-full bg-white border border-gray-200 flex items-center justify-center">
                  <BriefcaseIcon className="h-4 w-4 text-primary-700" aria-hidden="true" />
                </span>
                <span><span className="font-semibold text-gray-900">7+ Years</span> of Experience</span>
              </li>
            </ul>

            <div
              className="flex justify-center lg:justify-start space-x-6 mb-12 lg:mb-0"
            >
              <a
                href="https://github.com/loaynasserr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-primary-600 transition-colors"
              >
                <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" clipRule="evenodd" />
                </svg>
              </a>
              <a
                href="https://linkedin.com/in/loaynaser"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-primary-600 transition-colors"
              >
                <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a
                href="mailto:loay.nasserr@gmail.com"
                className="text-gray-600 hover:text-primary-600 transition-colors"
              >
                <EnvelopeIcon className="h-8 w-8" />
              </a>
            </div>
          </div>

          {/* Portrait column */}
          <div
            className="lg:col-span-2 order-1 lg:order-2 relative flex justify-center"
          >
            <div className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-primary-300 blur-3xl opacity-30" />
            <img
              src="/personal_images/founder.webp"
              alt="Loay Nasser"
              className="hero-photo relative z-10 w-56 sm:w-72 lg:w-80 drop-shadow-2xl select-none"
              draggable={false}
            />
          </div>
        </div>
      </div>

      <button
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-gray-500 hover:text-primary-600 transition-colors"
      >
        <div className="motion-safe:animate-bounce">
          <ArrowDownIcon className="h-8 w-8" />
        </div>
      </button>
    </section>
  );
};

export default Hero;