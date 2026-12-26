import React, { useEffect, useState } from 'react';
import { motion, useScroll } from 'framer-motion';

const links = ['About', 'Now', 'Focus', 'Education', 'Experience', 'Leadership', 'Certifications', 'Skills', 'Work', 'Contact'];

export function NavBar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    links.forEach((l) => {
      const el = document.getElementById(l.toLowerCase());
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const items = links.map((l) => (
    <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}
      className={`hover:text-gold transition-colors ${active === l.toLowerCase() ? 'text-gold' : 'text-lightest'}`}>
      {l}
    </a>
  ));

  return (
    <header className="fixed top-0 w-full z-50 bg-navy/90 backdrop-blur border-b border-surface">
      <nav className="max-w-[1200px] mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#" className="text-gold font-display font-bold text-xl">Astitva.Engineer</a>
        <div className="hidden xl:flex gap-4 text-sm uppercase tracking-widest">{items}</div>
        <button className="xl:hidden text-gold font-mono" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </nav>
      {open && <div className="xl:hidden flex flex-col gap-4 px-6 pb-6 uppercase text-sm">{items}</div>}
      <motion.div className="h-[2px] bg-gold origin-left" style={{ scaleX: scrollYProgress }} />
    </header>
  );
}

const Title = ({ children }) => <h2 className="text-3xl font-bold mb-10">{children}</h2>;

export function Now() {
  const cards = [
    ['Working on', 'AI transformation in the Project Management Office at M3M India.'],
    ['Exploring', 'Generative AI and automation for everyday business workflows.'],
    ['Open to', 'Conversations on AI transformation, strategy and project management.'],
  ];
  return (
    <section id="now" className="py-20">
      <Title>What I’m doing now</Title>
      <div className="grid md:grid-cols-3 gap-6">
        {cards.map(([h, t]) => (
          <div key={h} className="bg-surface rounded p-6 transition-transform hover:-translate-y-1">
            <h3 className="font-bold mb-2">{h}</h3>
            <p>{t}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const areas = {
  'AI & Automation': 'AI transformation, intelligent automation and generative AI applied to real business problems.',
  'Project Management': 'PMO work: tracking, reporting and keeping teams aligned.',
  'Business Improvement': 'Process improvement and data-backed decision-making.',
  'Supply Chain': 'Procurement transformation, vendor onboarding and supplier performance.',
  'Engineering': 'Technology-driven operations, plant systems and mechanical design.',
};

export function FocusAreas() {
  const [tab, setTab] = useState(Object.keys(areas)[0]);
  return (
    <section id="focus" className="py-20">
      <Title>Focus areas</Title>
      <div className="flex flex-wrap gap-3 mb-6">
        {Object.keys(areas).map((k) => (
          <button key={k} onClick={() => setTab(k)} aria-pressed={tab === k}
            className={`px-4 py-2 rounded border transition-colors ${tab === k ? 'bg-gold text-navy border-gold' : 'border-surface text-lightest hover:border-gold'}`}>
            {k}
          </button>
        ))}
      </div>
      <motion.p key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="bg-surface rounded p-6 text-lg">
        {areas[tab]}
      </motion.p>
    </section>
  );
}
