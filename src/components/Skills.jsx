import React from 'react';
import { motion } from 'framer-motion';

const skillCategories = [
    {
        title: 'Machine Intelligence',
        skills: [
            { name: 'Predictive Modeling & Regresssion', level: 95 },
            { name: 'Natural Language Processing (NLP)', level: 85 },
            { name: 'Clustering & Dimensionality Reduction', level: 90 },
            { name: 'Convolutional & Recurrent Architectures', level: 80 },
            { name: 'Production Deployment (Docker/K8s)', level: 75 },
        ],
    },
    {
        title: 'Data Infrastructure',
        skills: [
            { name: 'Advanced Python (Pandas/NumPy)', level: 98 },
            { name: 'Relational & Distributed SQL', level: 92 },
            { name: 'Enterprise Power BI Architecture', level: 95 },
            { name: 'Statistical Visualization (Seaborn)', level: 90 },
            { name: 'Big Data Pipeline Design', level: 70 },
        ],
    },
];

const Skills = () => {
    return (
        <section id="skills" className="section-padding bg-slate-900/10">
            <div className="container mx-auto max-w-7xl">
                <div className="text-center mb-24">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="text-[10px] items-center justify-center gap-3 flex font-bold uppercase tracking-[0.4em] text-cyan-500 mb-6"
                    >
                        <span className="w-8 h-[1px] bg-cyan-800" />
                        Core Capabilities
                        <span className="w-8 h-[1px] bg-cyan-800" />
                    </motion.h2>
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                        className="text-4xl md:text-6xl font-extrabold text-white tracking-tight"
                    >
                        Technical <span className="text-gradient">Infrastructure</span>
                    </motion.h3>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {skillCategories.map((category, catIdx) => (
                        <motion.div
                            key={catIdx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: catIdx * 0.2, ease: [0.22, 1, 0.36, 1] }}
                            className="p-10 glass rounded-[2.5rem] border-white/5 relative"
                        >
                            <h4 className="text-lg font-bold mb-12 flex items-center gap-4 text-white uppercase tracking-widest">
                                <span className="w-8 h-8 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-500 text-[10px] font-black">
                                    0{catIdx + 1}
                                </span>
                                {category.title}
                            </h4>
                            <div className="space-y-10">
                                {category.skills.map((skill, idx) => (
                                    <div key={idx} className="space-y-3">
                                        <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-widest">
                                            <span className="text-slate-400">{skill.name}</span>
                                            <span className="text-cyan-500">{skill.level}% Confidence</span>
                                        </div>
                                        <div className="h-[2px] w-full bg-slate-900 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${skill.level}%` }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: idx * 0.1 }}
                                                className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
