import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { NavBar, FocusAreas, Now } from './Extras.jsx';

const projects = [
  {
    title: 'AI-Driven Procurement Decision System',
    description: 'Developed an end-to-end ML-based procurement pipeline using 10,000+ records, achieving R² 0.985 across Linear Regression, Random Forest, and XGBoost models. Built a supplier performance management tool using weighted KPIs, and created a Streamlit dashboard for real-time predictions and vendor evaluation.',
    tech: ['Python', 'XGBoost', 'Scikit-learn', 'Streamlit', 'Pandas'],
  },
  {
    title: 'Automated Vegetable Transplanter',
    description: 'Developed an automated vegetable transplanter for the SAEINDIA Tifan\'25 competition to address manual farming inefficiencies. Features include a gantry-based pickup system, a digging mechanism for precise sapling placement, and an optimal soil covering system.',
    tech: ['Arduino', 'Servo Motor', 'Mechanical Design', 'Automation'],
  }
];

const education = [
  {
    degree: 'B.Tech. in Mechanical Engineering, Minor in AI and ML',
    institution: 'National Institute of Technology Delhi',
    period: 'Nov 2022 - June 2026',
    description: 'CGPA: 8.39/10. Minor taken with Computer Science Engineering, Aug 2024 - June 2026.',
  },
  { degree: 'Intermediate', institution: 'UP Board', period: '2019 - 2021' },
  { degree: 'High School', institution: 'UP Board', period: '2019' }
];

const experience = [
  {
    role: 'Management Trainee, PMO',
    company: 'M3M India Private Limited, Noida',
    period: 'June 2026 - Present',
    description: [
      'Working on AI transformation within the Project Management Office.',
      'Supporting business operations through project tracking and reporting.',
      'Building experience in project tracking, management reporting and cross-functional coordination.',
      'Bringing AI and automation into everyday corporate workflows.'
    ],
    tech: ['AI Transformation', 'Project Management', 'Reporting']
  },
  {
    role: 'Intern, Sourcing & Procurement',
    company: 'GE Vernova, Noida, Uttar Pradesh, India',
    period: 'Jan 2026 - June 2026',
    description: [
      'Supporting sourcing and procurement operations by assisting with purchase order processing, vendor onboarding, ARC activities, and ERP data updates.',
      'Coordinated with vendors and cross-functional teams to track order status, resolve routine issues, and support on-time fulfilment.'
    ],
    tech: ['Procurement', 'ERP', 'Vendor Management']
  },
  {
    role: 'Summer Intern',
    company: 'NISM (National Institute of Securities Markets), Mumbai, India',
    period: 'June 2025 - July 2025',
    description: [
      'Developed a Python script for analysing candlestick patterns and key indicators (MACD, EMA, RSI).',
      'Visualised financial market data in Power BI.',
      'Studied securities market architecture, with an industrial visit and project work.',
      'Learned and applied Technical analysis and fundamental analysis on securities market data.'
    ],
    tech: ['Python', 'Data Analysis', 'Finance']
  },
  {
    role: 'Summer Training',
    company: 'NTPC Tanda, Uttar Pradesh, India',
    period: 'June 2024 - July 2024',
    description: [
      'Worked in the BMD division and gained exposure to thermal power plant operations, including boiler and turbine systems.',
      'Learned about fault diagnosis, maintenance procedures, and plant safety protocols and built practical understanding of large-scale industrial operations and equipment reliability.'
    ],
    tech: ['Plant Operations', 'Maintenance', 'Equipment Reliability']
  }
];

const skills = [
  {
    category: 'Tools',
    items: ['Microsoft Project', 'Claude Cowork', 'Excel', 'Power BI', 'SAP', 'SSP Jagger', 'EYTC']
  },
  {
    category: 'Procurement & Sourcing',
    items: ['Purchase order processing', 'Vendor onboarding', 'Supplier coordination', 'Procurement operations', 'Order tracking']
  },
  {
    category: 'Programming & Analytics',
    items: ['MATLAB', 'Python', 'Machine Learning', 'Data analysis']
  },
  {
    category: 'Core Strengths',
    items: ['Project management', 'Communication', 'Cross-functional coordination', 'Problem-solving', 'Attention to detail', 'Ownership mindset']
  }
];

export default function App() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 150]);

  return (
    <div className="min-h-screen bg-navy font-sans text-slate selection:bg-gold selection:text-navy">
      <NavBar />

      <main className="max-w-[1200px] mx-auto px-6">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col justify-center relative pt-20">
          <motion.div
            style={{ y: y1 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.645, 0.045, 0.355, 1] }}
          >
            <p className="text-gold font-mono mb-5 text-sm md:text-base tracking-wider uppercase">Hi I am</p>
            <h1 className="text-5xl md:text-7xl font-bold font-display text-lightest mb-4 tracking-tighter">
              Astitva
            </h1>
            <h2 className="text-4xl md:text-6xl font-bold font-display text-slate mb-6 tracking-tight">
              AI Transformation & Business Automation
            </h2>
            <p className="max-w-2xl text-lg text-slate mb-10 leading-[1.6]">
              Management Trainee in the <span className="text-aquamarine">Project Management Office at M3M India Private Limited</span>, working on AI transformation.
            </p>
            <div className="flex items-center gap-6 mt-2">
              <a href="#contact" className="bg-gold text-navy font-medium px-8 py-4 rounded transition-all duration-300 hover:bg-gold/90 hover:-translate-y-1 shadow-ambient hover:shadow-ambient-hover inline-block">
                Get In Touch
              </a>
              <a href="https://linkedin.com/in/astitvakgupta" target="_blank" rel="noreferrer" className="text-slate hover:text-gold transition-all duration-300 hover:-translate-y-1 p-2" aria-label="LinkedIn">
                <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7"><title>LinkedIn</title><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
            </div>
          </motion.div>
        </section>

        {/* About */}
        <section id="about" className="py-[120px]">
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-3xl font-display font-bold text-lightest">01. About Me</h2>
            <div className="h-[1px] bg-surface flex-grow max-w-[300px]"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <p className="mb-4 leading-[1.6]">
                I am a Management Trainee in the Project Management Office at M3M India Private Limited, where I work on AI transformation. A Mechanical Engineering graduate of NIT Delhi with a minor in AI and Machine Learning, I bring experience in procurement, data analysis and industrial operations from GE Vernova, NISM and NTPC.
              </p>
            </div>
            <div className="relative group mx-auto w-3/4 md:w-full max-w-[300px]">
              <div className="absolute inset-0 border-2 border-gold translate-x-4 translate-y-4 rounded transition-transform duration-300 group-hover:translate-x-2 group-hover:translate-y-2"></div>
              <div className="relative aspect-square rounded border border-surface flex items-center justify-center overflow-hidden transition-all duration-500">
                <div className="w-full h-full bg-navy/20 group-hover:bg-transparent absolute inset-0 transition-colors duration-500 z-10 pointer-events-none"></div>
                <img src="/Profile.jpeg" alt="Astitva" className="w-full h-full object-cover object-top z-0 relative grayscale-[30%] group-hover:grayscale-0 transition-all duration-500" />
              </div>
            </div>
          </div>
        </section>

        <Now />
        <FocusAreas />

        {/* Education */}
        <section id="education" className="py-[120px]">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-display font-bold text-lightest">02. Education</h2>
            <div className="h-[1px] bg-surface flex-grow max-w-[300px]"></div>
          </div>
          <div className="space-y-12">
            {education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.645, 0.045, 0.355, 1] }}
                className="group relative"
              >
                <div className="md:grid md:grid-cols-[1fr_3fr] gap-8 items-start">
                  <div className="mb-2 md:mb-0 text-slate font-mono text-sm md:mt-8">
                    {edu.period}
                  </div>
                  <div className="bg-surface rounded p-8 shadow-ambient transition-all duration-300 hover:-translate-y-1 hover:shadow-ambient-hover border border-transparent hover:border-surface">
                    <h3 className="text-xl font-display font-bold text-lightest group-hover:text-aquamarine transition-colors">
                      {edu.degree}
                    </h3>
                    <div className="text-gold font-medium mb-4 mt-1">{edu.institution}</div>
                    <p className="text-slate leading-[1.6]">
                      {edu.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="py-[120px]">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-display font-bold text-lightest">03. Experience</h2>
            <div className="h-[1px] bg-surface flex-grow max-w-[300px]"></div>
          </div>
          <div className="relative border-l border-surface ml-4 md:ml-0 md:pl-0 space-y-12 pb-4 mt-8">
            {experience.map((job, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.645, 0.045, 0.355, 1] }}
                className="relative pl-8 md:pl-0 group"
              >
                <div className="md:grid md:grid-cols-[1fr_3fr] gap-8 items-start">
                  <div className="mb-2 md:mb-0 text-slate font-mono text-sm md:mt-1 md:text-right md:pr-12 relative">
                    <span className="hidden md:block absolute right-[-6px] top-1.5 w-[11px] h-[11px] rounded-full bg-navy border-2 border-gold z-10 transition-colors duration-300 group-hover:bg-gold group-hover:shadow-[0_0_10px_rgba(197,160,89,0.5)]"></span>
                    {job.period}
                  </div>
                  <div className="relative">
                    <span className="md:hidden absolute left-[-37.5px] top-1.5 w-[11px] h-[11px] rounded-full bg-navy border-2 border-gold z-10 transition-colors duration-300 group-hover:bg-gold group-hover:shadow-[0_0_10px_rgba(197,160,89,0.5)]"></span>
                    <h3 className="text-xl font-display font-bold text-lightest group-hover:text-aquamarine transition-colors">
                      {job.role}
                    </h3>
                    <div className="text-gold font-medium mb-4">{job.company}</div>
                    <ul className="text-slate leading-[1.6] space-y-2 mb-6">
                      {job.description.map((desc, j) => (
                        <li key={j} className="flex gap-2">
                          <span className="text-gold mt-1 text-xs">▹</span>
                          <span>{desc}</span>
                        </li>
                      ))}
                    </ul>
                    <ul className="flex flex-wrap gap-3 font-mono text-xs text-slate">
                      {job.tech.map((t, k) => (
                        <li key={k} className="bg-surface/50 border border-surface px-3 py-1 rounded text-lightest">{t}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="leadership" className="py-20">
          <h2 className="text-3xl font-bold mb-10">Leadership</h2>
          <div className="bg-surface rounded p-8 transition-transform hover:-translate-y-1">
            <h3 className="text-xl font-bold">General Secretary</h3>
            <div className="text-gold">FinVision Club, NIT Delhi</div>
          </div>
        </section>

        <section id="certifications" className="py-20">
          <h2 className="text-3xl font-bold mb-10">Certifications & Languages</h2>
          <ul className="grid md:grid-cols-2 gap-4">
            {['Introduction to Prompt Engineering for Generative AI', 'Tax Planning for Salaried Employees', 'CDAC', '3D Printing', 'German (Elementary)'].map((c) => (
              <li key={c} className="bg-surface rounded p-5 text-lightest transition-transform hover:-translate-y-1">{c}</li>
            ))}
          </ul>
        </section>

        {/* Skills */}
        <section id="skills" className="py-[120px]">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-display font-bold text-lightest">04. Skills</h2>
            <div className="h-[1px] bg-surface flex-grow max-w-[300px]"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {skills.map((skillGroup, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.645, 0.045, 0.355, 1] }}
                className="bg-surface rounded p-8 shadow-ambient hover:shadow-ambient-hover transition-all duration-300 hover:-translate-y-1"
              >
                <h3 className="text-xl font-display font-bold text-lightest mb-6 group-hover:text-aquamarine transition-colors">
                  {skillGroup.category}
                </h3>
                <ul className="space-y-3 text-slate leading-[1.6]">
                  {skillGroup.items.map((item, j) => (
                    <li key={j} className="flex gap-3 items-start">
                      <span className="text-gold text-xs mt-1">▹</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Selected Works */}
        <section id="work" className="py-[120px]">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-display font-bold text-lightest">05. Selected Works</h2>
            <div className="h-[1px] bg-surface flex-grow max-w-[300px]"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.645, 0.045, 0.355, 1] }}
                className="bg-surface rounded p-8 shadow-ambient transition-all duration-300 hover:-translate-y-2 hover:shadow-ambient-hover group flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 text-gold">
                      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
                    </svg>
                  </div>
                  <h3 className="text-2xl font-display font-bold text-lightest mb-3 group-hover:text-gold transition-colors">{project.title}</h3>
                  <p className="text-slate mb-6 text-[15px] leading-[1.6]">
                    {project.description}
                  </p>
                </div>
                <ul className="flex flex-wrap gap-3 font-mono text-xs text-slate mt-auto">
                  {project.tech.map((t, i) => (
                    <li key={i}>{t}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-[120px] max-w-2xl mx-auto text-center">
          <h2 className="text-gold font-mono mb-5 text-sm md:text-base tracking-wider uppercase">06. What's Next?</h2>
          <h3 className="text-4xl md:text-5xl font-bold font-display text-lightest mb-6">Get In Touch</h3>
          <p className="text-slate text-lg mb-12 leading-[1.6]">
            Whether you have a question, want to discuss a project, or just want to say hi, my inbox is always open. I'll try my best to get back to you!
          </p>
          <form action="https://api.web3forms.com/submit" method="POST" className="flex flex-col gap-6 text-left">
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
            <input type="hidden" name="access_key" value="4bd885e9-1e2f-4118-aa19-651711c88164" />
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="font-mono text-sm text-lightest">Name</label>
                <input type="text" id="name" name="name" className="bg-surface/50 border border-surface rounded px-4 py-3 text-lightest focus:outline-none focus:border-gold transition-colors" placeholder="John Doe" required />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="font-mono text-sm text-lightest">Email</label>
                <input type="email" id="email" name="email" className="bg-surface/50 border border-surface rounded px-4 py-3 text-lightest focus:outline-none focus:border-gold transition-colors" placeholder="john@example.com" required />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="font-mono text-sm text-lightest">Message</label>
              <textarea id="message" name="message" rows="5" className="bg-surface/50 border border-surface rounded px-4 py-3 text-lightest focus:outline-none focus:border-gold transition-colors resize-none" placeholder="Hello..." required></textarea>
            </div>
            <button type="submit" className="bg-gold text-navy font-medium px-8 py-4 rounded transition-all duration-300 hover:bg-gold/90 hover:-translate-y-1 shadow-ambient hover:shadow-ambient-hover w-max mx-auto mt-4">
              Send Message
            </button>
          </form>
        </section>

        {/* Footer */}
        <footer className="py-8 text-center text-slate font-mono text-sm mt-20">
          <p className="text-gold">© {new Date().getFullYear()} Astitva.Engineer</p>
        </footer>
      </main>
    </div>
  );
}
