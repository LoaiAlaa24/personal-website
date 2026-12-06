import React, { useEffect, useRef, useState } from 'react';
import {
  CpuChipIcon,
  CircleStackIcon,
  CommandLineIcon,
  ChatBubbleLeftRightIcon,
} from '@heroicons/react/24/outline';

// Lightweight hero background.
// Everything animates with CSS transform/opacity only (GPU-composited, no layout or
// paint per frame), positions are fixed percentages (no resize listener, no
// re-randomizing on render), animations pause when the hero is off-screen, and
// they are disabled entirely for users who prefer reduced motion (see index.css).

const codeSnippets = [
  { text: 'from langgraph import Agent', top: '14%', left: '6%', delay: '0s', duration: '18s' },
  { text: 'rag_pipeline.run()', top: '72%', left: '10%', delay: '4s', duration: '22s' },
  { text: 'llm.generate(context)', top: '22%', left: '62%', delay: '8s', duration: '20s' },
  { text: 'vector_db.query()', top: '82%', left: '58%', delay: '2s', duration: '24s' },
];

const icons = [
  { Icon: CpuChipIcon, color: 'text-primary-400', top: '30%', left: '42%', delay: '0s' },
  { Icon: CircleStackIcon, color: 'text-primary-400', top: '60%', left: '30%', delay: '3s' },
  { Icon: CommandLineIcon, color: 'text-primary-400', top: '12%', left: '85%', delay: '6s' },
  { Icon: ChatBubbleLeftRightIcon, color: 'text-primary-400', top: '78%', left: '88%', delay: '9s' },
];

const nodes = [
  { top: '18%', left: '28%', delay: '0s' },
  { top: '40%', left: '12%', delay: '1.2s' },
  { top: '55%', left: '50%', delay: '2.4s' },
  { top: '35%', left: '75%', delay: '3.6s' },
  { top: '68%', left: '70%', delay: '4.8s' },
  { top: '88%', left: '38%', delay: '6s' },
];

const particles = [
  { top: '25%', delay: '0s', duration: '14s' },
  { top: '50%', delay: '5s', duration: '16s' },
  { top: '75%', delay: '10s', duration: '15s' },
];

const AnimatedBackground: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`hero-bg absolute inset-0 overflow-hidden pointer-events-none ${visible ? '' : 'hero-bg-paused'}`}
    >
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(74, 85, 214, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(74, 85, 214, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Static circuit lines (no per-frame path redraws) */}
      <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          {[
            ['g1', '#4A55D6'],
            ['g2', '#4A55D6'],
            ['g3', '#4A55D6'],
          ].map(([id, color]) => (
            <linearGradient key={id} id={id} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={color} stopOpacity="0" />
              <stop offset="50%" stopColor={color} stopOpacity="0.6" />
              <stop offset="100%" stopColor={color} stopOpacity="0" />
            </linearGradient>
          ))}
        </defs>
        <path d="M0,20 Q30,30 60,20 T100,20" stroke="url(#g1)" strokeWidth="0.3" fill="none" vectorEffect="non-scaling-stroke" />
        <path d="M0,50 Q40,60 80,50 T100,50" stroke="url(#g2)" strokeWidth="0.3" fill="none" vectorEffect="non-scaling-stroke" />
        <path d="M0,80 Q35,90 70,80 T100,80" stroke="url(#g3)" strokeWidth="0.3" fill="none" vectorEffect="non-scaling-stroke" />
      </svg>

      {/* Floating code (hidden on small screens) */}
      {codeSnippets.map((s) => (
        <div
          key={s.text}
          className="hero-float hidden md:block absolute text-sm font-mono text-gray-400/60 whitespace-nowrap"
          style={{ top: s.top, left: s.left, animationDelay: s.delay, animationDuration: s.duration }}
        >
          {s.text}
        </div>
      ))}

      {/* Floating icons */}
      {icons.map(({ Icon, color, top, left, delay }, i) => (
        <div
          key={i}
          className={`hero-float hidden sm:block absolute ${color}`}
          style={{ top, left, animationDelay: delay, animationDuration: '16s' }}
        >
          <Icon className="h-8 w-8 opacity-30" />
        </div>
      ))}

      {/* Pulsing nodes */}
      {nodes.map((n, i) => (
        <div
          key={i}
          className="hero-pulse absolute w-3 h-3 rounded-full bg-gradient-to-r from-primary-400 to-primary-500"
          style={{ top: n.top, left: n.left, animationDelay: n.delay }}
        />
      ))}

      {/* Data particles crossing the screen */}
      {particles.map((p, i) => (
        <div
          key={i}
          className="hero-particle absolute left-0 w-2 h-2 rounded-full bg-gradient-to-r from-primary-400 to-primary-400"
          style={{ top: p.top, animationDelay: p.delay, animationDuration: p.duration }}
        />
      ))}
    </div>
  );
};

export default AnimatedBackground;
