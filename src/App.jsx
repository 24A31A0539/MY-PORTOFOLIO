import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { personalInfo, skillsCategories, projects, experiences, certifications, achievements } from './data';

// Custom Icons
const CodeIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>;
const LayoutIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>;
const ServerIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>;
const DataIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>;
const CloudIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"></path></svg>;
const BrainIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"></path><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"></path></svg>;
const BookIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>;
const ShieldIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>;

const GithubIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>;
const LinkedinIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>;
const MailIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>;
const ChevronRightIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"></polyline></svg>;
const ExternalLinkIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>;
const DownloadIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>;
const TrophyIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"></path></svg>;

const iconMap = {
  Code2: <CodeIcon />,
  LayoutTemplate: <LayoutIcon />,
  Server: <ServerIcon />,
  Database: <DataIcon />,
  Cloud: <CloudIcon />,
  BrainCircuit: <BrainIcon />,
  BookOpen: <BookIcon />,
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } }
};

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-[#fafafa] min-h-screen text-slate-900 font-sans">
      
      {/* Background glow effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-teal-100/60 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-sky-100/60 blur-[120px]" />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-4 shadow-sm' : 'py-6'}`}>
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 flex justify-between items-center">
          <a href="#" className="font-heading font-extrabold text-2xl tracking-tighter text-slate-900">
            Jalaganika<span className="text-teal-600">.</span>
          </a>
          <div className="hidden md:flex items-center gap-10">
            {['About', 'Skills', 'Projects', 'Experience'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-[15px] font-semibold text-slate-600 hover:text-teal-600 transition-colors">
                {item}
              </a>
            ))}
            <a 
              href={personalInfo.resumeUrl} 
              target="_blank" 
              rel="noreferrer"
              className="px-6 py-2.5 rounded-xl text-[15px] font-bold bg-teal-600 text-white hover:bg-teal-700 transition-all shadow-[0_4px_12px_rgba(13,148,136,0.2)] hover:shadow-[0_4px_16px_rgba(13,148,136,0.4)] flex items-center gap-2"
            >
              <DownloadIcon />
              Resume
            </a>
          </div>
        </div>
      </nav>

      <main className="relative z-10">
        
        {/* HERO SECTION */}
        <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 max-w-[1200px] mx-auto pt-24 pb-12">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-4xl">
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-8 bg-white border border-teal-100 shadow-sm w-fit px-5 py-2.5 rounded-full">
              <span className="relative flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-teal-500"></span>
              </span>
              <span className="text-teal-700 font-bold text-sm tracking-wide uppercase">Open for opportunities</span>
            </motion.div>
            
            <motion.h1 variants={fadeUp} className="font-heading text-5xl md:text-7xl lg:text-[5.5rem] font-extrabold text-slate-900 leading-[1.1] tracking-tight mb-8">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-sky-600">Jalaganika</span>
              <br className="hidden md:block"/> {personalInfo.surname}.
            </motion.h1>
            
            <motion.p variants={fadeUp} className="text-xl md:text-2xl text-slate-600 font-medium mb-12 max-w-2xl leading-relaxed">
              {personalInfo.introTitle} <br className="hidden md:block"/>
              {personalInfo.introSubtitle}
            </motion.p>
            
            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-5">
              <a href="#projects" className="px-8 py-4 rounded-xl bg-slate-900 text-white text-lg font-bold hover:bg-slate-800 transition-colors flex items-center gap-2 shadow-lg shadow-slate-900/10">
                View Projects <ChevronRightIcon />
              </a>
              <a href={personalInfo.resumeUrl} target="_blank" rel="noreferrer" className="px-8 py-4 rounded-xl bg-teal-50 text-teal-700 border-2 border-teal-200 text-lg font-bold hover:bg-teal-100 transition-colors flex items-center gap-2 shadow-sm">
                <DownloadIcon /> My Resume
              </a>
              <div className="flex items-center gap-3 pl-4 mt-4 sm:mt-0">
                <SocialLink href={personalInfo.github} icon={<GithubIcon />} />
                <SocialLink href={personalInfo.linkedin} icon={<LinkedinIcon />} />
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* ABOUT & RESUME SECTION */}
        <section id="about" className="py-28 px-6 md:px-12 max-w-[1200px] mx-auto border-t border-slate-200/60">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="font-heading text-4xl md:text-5xl font-extrabold text-slate-900 mb-16 tracking-tight">About Me</motion.h2>
            <div className="grid lg:grid-cols-[2fr_1fr] gap-16 items-start">
              <motion.div variants={fadeUp} className="space-y-6 text-[1.125rem] text-slate-600 leading-[1.8] font-medium">
                {personalInfo.about.split('\n\n').map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </motion.div>
              
              <motion.div variants={fadeUp} className="glass-card rounded-3xl p-10 border border-teal-100 bg-gradient-to-br from-white to-teal-50/50 flex flex-col items-center text-center shadow-xl shadow-teal-900/5">
                <div className="w-20 h-20 bg-teal-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-teal-600/20 mb-8">
                  <DownloadIcon />
                </div>
                <h3 className="font-heading text-2xl font-bold text-slate-900 mb-4">My Resume</h3>
                <p className="text-slate-500 mb-8 font-medium leading-relaxed">Grab a copy of my resume to see my full technical background and academic details.</p>
                <a 
                  href={personalInfo.resumeUrl} 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-full py-4 rounded-xl bg-teal-600 text-white text-[15px] font-bold hover:bg-teal-700 transition-colors shadow-md shadow-teal-500/20 uppercase tracking-widest"
                >
                  Download PDF
                </a>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="py-28 px-6 md:px-12 max-w-[1200px] mx-auto border-t border-slate-200/60">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="font-heading text-4xl md:text-5xl font-extrabold text-slate-900 mb-16 tracking-tight">Technical Skills</motion.h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {skillsCategories.map((category, i) => (
                <motion.div 
                  key={i}
                  variants={fadeUp}
                  className="glass-card rounded-3xl p-8 flex flex-col gap-6 bg-white border border-slate-100 shadow-md shadow-slate-200/50 hover:border-teal-300 hover:shadow-xl hover:shadow-teal-900/5 transition-all duration-300"
                >
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 rounded-2xl bg-teal-50/80 text-teal-600 flex items-center justify-center border border-teal-100/50">
                      {iconMap[category.icon]}
                    </div>
                    <h3 className="font-heading text-xl font-bold text-slate-900">{category.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {category.skills.map((skill, j) => (
                      <span key={j} className="px-4 py-2 text-[13px] font-bold bg-slate-50 text-slate-700 rounded-xl border border-slate-200/60">
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="py-28 px-6 md:px-12 max-w-[1200px] mx-auto border-t border-slate-200/60">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="font-heading text-4xl md:text-5xl font-extrabold text-slate-900 mb-16 tracking-tight">Featured Work</motion.h2>
            
            <div className="space-y-16">
              {projects.map((project, i) => (
                <motion.div 
                  key={i} 
                  variants={fadeUp}
                  className="group rounded-[2rem] overflow-hidden bg-white border border-slate-200 shadow-lg shadow-slate-200/50 flex flex-col lg:flex-row hover:border-teal-300 hover:shadow-2xl hover:shadow-teal-900/10 transition-all duration-500"
                >
                  {/* Image side */}
                  <div className="lg:w-5/12 relative h-72 lg:h-auto overflow-hidden bg-slate-100 border-b lg:border-b-0 lg:border-r border-slate-100">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  {/* Text content side */}
                  <div className="lg:w-7/12 p-10 lg:p-14 flex flex-col justify-center">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                      <h3 className="font-heading text-2xl lg:text-3xl font-extrabold text-slate-900 group-hover:text-teal-700 transition-colors">
                        {project.title}
                      </h3>
                      {project.date && (
                        <span className="text-sm font-bold text-teal-600 bg-teal-50 border border-teal-100 px-3 py-1 rounded-full w-fit">
                          {project.date}
                        </span>
                      )}
                    </div>
                    
                    <p className="text-slate-600 text-lg leading-[1.8] mb-8 font-medium">
                      {project.desc}
                    </p>
                    
                    <div className="flex flex-wrap gap-3 mb-10">
                      {project.tech.map((tech, j) => (
                        <span key={j} className="px-4 py-2 text-[13px] font-bold bg-teal-50/50 text-teal-700 rounded-xl border border-teal-100/50">
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center gap-5 mt-auto">
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-7 py-3.5 rounded-xl bg-slate-900 text-white text-[15px] font-bold hover:bg-teal-600 transition-all shadow-md">
                          <GithubIcon /> View Code
                        </a>
                      )}
                      {project.live && (
                        <a href={project.live} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-7 py-3.5 rounded-xl border-2 border-slate-200 text-slate-700 text-[15px] font-bold hover:border-teal-600 hover:text-teal-700 transition-all">
                          <ExternalLinkIcon /> Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* EXPERIENCE, CERTIFICATIONS & ACHIEVEMENTS */}
        <section id="experience" className="py-28 px-6 md:px-12 max-w-[1200px] mx-auto border-t border-slate-200/60">
          
          {/* Experience Grid */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="mb-24">
            <motion.h2 variants={fadeUp} className="font-heading text-4xl md:text-5xl font-extrabold text-slate-900 mb-16 tracking-tight">Experience</motion.h2>
            <div className="grid lg:grid-cols-3 gap-8">
              {experiences.map((exp, i) => (
                <motion.div key={i} variants={fadeUp} className="p-10 rounded-[2rem] bg-white border border-slate-200 shadow-md shadow-slate-200/50 hover:border-teal-300 hover:shadow-xl hover:shadow-teal-900/5 transition-all duration-300 flex flex-col">
                  <h4 className="font-heading text-2xl font-extrabold text-slate-900 mb-3">{exp.role}</h4>
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-teal-600 text-base font-bold">{exp.company}</span>
                    {exp.date && (
                      <span className="text-xs font-semibold text-slate-400 bg-slate-50 border border-slate-100 px-2.5 py-1 rounded-lg">
                        {exp.date}
                      </span>
                    )}
                  </div>
                  <p className="text-slate-600 text-[15px] leading-[1.8] font-medium mt-auto">
                    {exp.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="grid xl:grid-cols-2 gap-16 xl:gap-24">
            {/* Certifications Grid */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
              <motion.h2 variants={fadeUp} className="font-heading text-3xl md:text-4xl font-extrabold text-slate-900 mb-12 tracking-tight">Certifications</motion.h2>
              <div className="space-y-5">
                {certifications.map((cert, i) => (
                  <motion.div key={i} variants={fadeUp} className="p-7 rounded-2xl flex items-center gap-6 border border-slate-200 bg-white shadow-sm hover:border-teal-300 hover:shadow-md transition-all duration-300">
                    <div className="w-14 h-14 rounded-xl bg-teal-50/80 flex items-center justify-center text-teal-600 shrink-0 border border-teal-100/50">
                      <ShieldIcon />
                    </div>
                    <span className="text-slate-700 font-bold text-lg">{cert}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            {/* Achievements List */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
              <motion.h2 variants={fadeUp} className="font-heading text-3xl md:text-4xl font-extrabold text-slate-900 mb-12 tracking-tight">Achievements</motion.h2>
              <div className="space-y-5">
                {achievements.map((achievement, i) => (
                  <motion.div key={i} variants={fadeUp} className="p-7 rounded-2xl flex items-start gap-6 border border-slate-200 bg-white shadow-sm hover:border-teal-300 hover:shadow-md transition-all duration-300">
                    <div className="w-10 h-10 rounded-xl bg-teal-50/80 flex items-center justify-center text-teal-600 shrink-0 mt-0.5 border border-teal-100/50">
                      <TrophyIcon />
                    </div>
                    <span className="text-slate-700 font-semibold text-[15px] leading-[1.7]">{achievement}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
            
        </section>

        {/* CTA / CONTACT */}
        <section id="contact" className="py-32 px-6 md:px-12 max-w-[1200px] mx-auto text-center border-t border-slate-200/60">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="max-w-3xl mx-auto">
            <motion.h2 variants={fadeUp} className="font-heading text-5xl md:text-6xl font-extrabold text-slate-900 mb-8 tracking-tight">Let's build together.</motion.h2>
            <motion.p variants={fadeUp} className="text-xl md:text-2xl text-slate-600 font-medium mb-12 leading-relaxed">
              Currently open for new opportunities. Whether you have a questions my inbox is always open.
            </motion.p>
            <motion.div variants={fadeUp} className="flex justify-center">
              <a href={`mailto:${personalInfo.email}`} className="inline-flex items-center gap-3 px-12 py-5 rounded-2xl bg-teal-600 text-white font-bold hover:bg-teal-700 transition-all shadow-[0_8px_30px_rgba(13,148,136,0.25)] hover:shadow-[0_8px_40px_rgba(13,148,136,0.4)] text-[17px]">
                Say Hello <MailIcon />
              </a>
            </motion.div>
          </motion.div>
        </section>
        
      </main>

      {/* Footer */}
      <footer className="py-12 text-center border-t border-slate-200/60 relative z-10 bg-white">
        <div className="flex justify-center gap-10 mb-8">
          <a href={personalInfo.github} target="_blank" rel="noreferrer" className="text-slate-500 font-bold hover:text-teal-600 transition-colors">GitHub</a>
          <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="text-slate-500 font-bold hover:text-teal-600 transition-colors">LinkedIn</a>
          <a href={personalInfo.leetcode} target="_blank" rel="noreferrer" className="text-slate-500 font-bold hover:text-teal-600 transition-colors">LeetCode</a>
        </div>
        <p className="text-[15px] text-slate-400 font-medium tracking-wide">
          Designed & Built by Jalaganika Yarramsetti © 2026
        </p>
      </footer>
    </div>
  );
}

function SocialLink({ icon, href }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noreferrer"
      className="w-14 h-14 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-teal-50 hover:text-teal-700 hover:border-teal-200 transition-all shadow-sm"
    >
      {icon}
    </a>
  );
}
