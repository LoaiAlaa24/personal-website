import React from 'react';
import { ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline';

const CAL_BASE = 'https://cal.com/loay-nasser-wuvplg';

type Session = {
  title: string;
  slug: string;
  minutes: number;
  price: string;
  description: string;
};

const coffeeChat: Session = {
  title: 'Coffee career chat',
  slug: 'coffee-career-chat',
  minutes: 30,
  price: 'Free',
  description:
    'A relaxed chat about your career in AI or software: breaking into the field, moving to Germany, choosing your next role, or whatever you are stuck on.',
};

const interviewPrep: Session[] = [
  {
    title: 'Interview-ready plan: first steps',
    slug: 'interview-ready-plan-first-steps',
    minutes: 30,
    price: '€19',
    description: 'We map your target roles, review where you stand today, and leave with a personal prep plan.',
  },
  {
    title: 'System design mock interview',
    slug: 'system-design-mock-interview',
    minutes: 45,
    price: 'Free',
    description: 'A realistic system design round with detailed feedback on structure, trade-offs, and communication.',
  },
  {
    title: 'Coding mock interview',
    slug: 'coding-interview-mock-interview',
    minutes: 45,
    price: '€29',
    description: 'A timed coding round in interview conditions, followed by feedback on problem solving and code quality.',
  },
  {
    title: 'Interview-ready plan: follow-up',
    slug: 'interview-ready-plan-meeting',
    minutes: 45,
    price: '€19',
    description: 'A check-in on your plan: review progress, work through weak spots, and set the next steps.',
  },
];

const bookUrl = (slug: string) => `${CAL_BASE}/${slug}`;

const Booking: React.FC = () => {
  return (
    <section id="book" className="py-20 bg-gray-50 scroll-mt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-3xl">
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 mb-4">
            Book a session
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl">
            Want advice on your next career move, or practice before a big interview? Pick a time that works for you.
          </p>
        </div>

        {/* Free chat: the entry point, shown first and larger */}
        <div className="rounded-xl border border-primary-200 bg-white p-6 sm:p-8 mb-8 flex flex-col md:flex-row md:items-center gap-6">
          <div className="flex-1">
            <div className="flex items-baseline gap-3 mb-2">
              <h3 className="font-display text-2xl font-bold text-gray-900">{coffeeChat.title}</h3>
              <span className="text-sm font-semibold text-primary-700">{coffeeChat.price}</span>
            </div>
            <p className="text-gray-600 leading-relaxed max-w-xl">{coffeeChat.description}</p>
            <p className="text-sm text-gray-500 mt-2">{coffeeChat.minutes} minutes, video call</p>
          </div>
          <a
            href={bookUrl(coffeeChat.slug)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
          >
            Book a free chat
            <ArrowTopRightOnSquareIcon className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <h3 className="text-xl font-semibold text-gray-900 mb-4">Interview preparation</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {interviewPrep.map((s) => (
            <div key={s.slug} className="rounded-lg border border-gray-200 bg-white p-5 flex flex-col">
              <div className="flex items-baseline justify-between gap-4 mb-1">
                <h4 className="font-semibold text-gray-900">{s.title}</h4>
                <span className="font-semibold text-gray-900 tabular-nums">{s.price}</span>
              </div>
              <p className="text-sm text-gray-500 mb-3">{s.minutes} minutes</p>
              <p className="text-gray-600 text-sm leading-relaxed mb-5 flex-1">{s.description}</p>
              <a
                href={bookUrl(s.slug)}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start inline-flex items-center gap-1.5 text-primary-700 hover:text-primary-800 font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded"
              >
                Book this session
                <ArrowTopRightOnSquareIcon className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Booking;
