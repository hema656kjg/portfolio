import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, Target } from 'lucide-react';

const experiences = [
    {
        role: 'Principal Data Strategist',
        company: 'FinTech Solutions Corp',
        period: '2022 - Present',
        description: 'Directing automated risk assessment and fraud mitigation systems for high-freq trading environments.',
        achievements: [
            'Engineered a neural-link fraud pipeline reducing exposure by 22% ($2.4M/yr).',
            'Architected centralized executive intelligence dashboards for C-suite operations.',
            'Optimized query throughput by 40% using distributed indexing strategies.',
        ],
    },
    {
        role: 'ML Systems Engineer',
        company: 'Neural Data Labs',
        period: '2020 - 2022',
        description: 'Implementation of deep learning architectures for predictive supply chain optimization.',
        achievements: [
            'Deployed proprietary demand-forecast models with 92% confidence intervals.',
            'Containerized and orchestrated 10+ data-intensive microservices via K8s.',
            'Reduced model inference overhead by 45% through aggressive weight quantization.',
        ],
    },
    {
        role: 'Analytics Consultant',
        company: 'Global Systems Inc',
        period: '2019 - 2020',
        description: 'Consultative data cleaning and operational KPI visualization for Fortune 500 logistics clusters.',
        achievements: [
            'Standardized SQL extraction logic for fragmented multi-region datasets.',
            'Developed 15+ automated Power BI reporting environments.',
        ],
    },
];

const Experience = () => {
    return (
        <section id="experience" className="section-padding bg-slate-950">
            <div className="container mx-auto max-w-5xl">
                <div className="text-center mb-24">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="text-[10px] items-center justify-center gap-3 flex font-bold uppercase tracking-[0.4em] text-cyan-500 mb-6"
                    >
                        <span className="w-8 h-[1px] bg-cyan-800" />
                        Professional Record
                        <span className="w-8 h-[1px] bg-cyan-800" />
                    </motion.h2>
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                        className="text-4xl md:text-6xl font-extrabold text-white tracking-tight"
                    >
                        Career <span className="text-gradient">Timeline</span>
                    </motion.h3>
                </div>

                <div className="relative space-y-12 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-[1px] before:bg-gradient-to-b before:from-transparent before:via-slate-800 before:to-transparent">
                    {experiences.map((exp, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                            className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group`}
                        >
                            {/* Central Indicator */}
                            <div className="flex items-center justify-center w-3 h-3 rounded-full border border-cyan-500/50 bg-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.5)] z-10 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 absolute left-4 md:left-1/2 top-8" />

                            {/* Content Card */}
                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] p-10 glass rounded-[2.5rem] border-white/5 hover:border-white/10 transition-all duration-700 ml-16 md:ml-0">
                                <div className="flex flex-col mb-6">
                                    <div className="flex justify-between items-start mb-2">
                                        <h4 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-500">
                                            {exp.role}
                                        </h4>
                                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-white/5 px-3 py-1.5 rounded-lg h-fit">
                                            {exp.period}
                                        </span>
                                    </div>
                                    <p className="text-cyan-500 font-bold text-[10px] uppercase tracking-[0.2em]">{exp.company}</p>
                                </div>

                                <p className="text-slate-400 text-base mb-8 leading-relaxed font-medium">
                                    {exp.description}
                                </p>

                                <ul className="space-y-4">
                                    {exp.achievements.map((item, iIdx) => (
                                        <li key={iIdx} className="flex gap-4 items-start">
                                            <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-800 shrink-0" />
                                            <span className="text-sm text-slate-300 leading-relaxed">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
