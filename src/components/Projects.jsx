import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, ArrowUpRight, Target, Zap, Waves } from 'lucide-react';

const projects = [
    {
        id: 1,
        title: 'Customer Churn Engine',
        category: 'Predictive Analytics',
        description: 'Enterprise-grade churn mitigation platform leveraging XGBoost with SHAP explainability kernels.',
        longDescription: 'Developed an automated pipeline that ingests high-velocity user activity and generates real-time retention scores. Integrated directly with CRM via REST hooks.',
        impact: '15.2% Reduction',
        metrics: [
            { label: 'Precision', value: '94.2%' },
            { label: 'Monthly ROI', value: '$45K' },
            { label: 'Latency', value: '12ms' }
        ],
        tools: ['Python', 'XGBoost', 'Kubernetes'],
        color: 'from-cyan-500 to-blue-600',
    },
    {
        id: 2,
        title: 'Supply Cycle Forecaster',
        category: 'Time Series Intelligence',
        description: 'Demand forecasting architecture optimizing global inventory across 50+ logistics nodes.',
        longDescription: 'Custom architecture utilizing Prophet and LSTM ensembles to predict seasonal variance with high confidence intervals.',
        impact: '20% Efficiency Gain',
        metrics: [
            { label: 'Accuracy', value: '89.5%' },
            { label: 'Nodes', value: '50+' },
            { label: 'Savings', value: '$1.2M' }
        ],
        tools: ['PyTorch', 'AWS', 'SQL'],
        color: 'from-blue-500 to-indigo-600',
    },
    {
        id: 3,
        title: 'Anomaly Flux Monitor',
        category: 'Security Intelligence',
        description: 'Transaction flux monitoring system detecting fraudulent patterns in sub-50ms intervals.',
        longDescription: 'Isolation Forest implementation running on distributed Spark clusters for real-time risk assessment in fintech environments.',
        impact: '98% Detection Rate',
        metrics: [
            { label: 'Recall', value: '98.5%' },
            { label: 'Thruput', value: '10K/s' },
            { label: 'Prevention', $value: '$800K' }
        ],
        tools: ['Spark', 'Kafka', 'TensorFlow'],
        color: 'from-blue-600 to-cyan-600',
    },
];

const ProjectCard = ({ project, index }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            className="group relative glass rounded-[2.5rem] p-10 flex flex-col h-full border-white/5 hover:border-white/10 transition-all duration-700 overflow-hidden"
        >
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

            <div className="flex justify-between items-start mb-8">
                <div className="flex flex-col gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-500/80">
                        {project.category}
                    </span>
                    <h4 className="text-3xl font-bold text-white tracking-tight">
                        {project.title}
                    </h4>
                </div>
                <div className="flex gap-4">
                    <motion.a
                        href="#"
                        className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center text-slate-500 hover:text-white hover:border-white/10 transition-all duration-500"
                    >
                        <Github size={18} />
                    </motion.a>
                </div>
            </div>

            <p className="text-slate-400 text-lg leading-relaxed mb-10 flex-grow font-medium">
                {project.description}
            </p>

            {/* Metrics Reveal */}
            <div className="space-y-6">
                <div className="flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                        <span key={tool} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-[10px] uppercase font-bold tracking-wider text-slate-400">
                            {tool}
                        </span>
                    ))}
                </div>

                <motion.div
                    animate={{ height: isHovered ? 'auto' : '64px' }}
                    className="overflow-hidden border-t border-white/5 pt-6"
                >
                    <div className="flex justify-between items-center bg-slate-900/40 p-5 rounded-2xl border border-white/5 mb-4">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-500">
                                <ArrowUpRight size={16} />
                            </div>
                            <span className="text-sm font-bold text-white">Impact</span>
                        </div>
                        <span className="text-sm font-bold text-cyan-500 uppercase tracking-widest">{project.impact}</span>
                    </div>

                    <AnimatePresence>
                        {isHovered && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 5 }}
                                className="grid grid-cols-3 gap-4"
                            >
                                {project.metrics.map((m, i) => (
                                    <div key={i} className="bg-slate-950/50 p-4 rounded-xl border border-white/5 text-center">
                                        <p className="text-[10px] uppercase font-bold text-slate-500 tracking-tighter mb-1">{m.label}</p>
                                        <p className="text-xs font-bold text-white">{m.value}</p>
                                    </div>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>
        </motion.div>
    );
};

const Projects = () => {
    return (
        <section id="projects" className="section-padding bg-slate-950">
            <div className="container mx-auto max-w-7xl">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-8">
                    <div className="max-w-xl">
                        <h2 className="text-[10px] items-center gap-3 flex font-bold uppercase tracking-[0.3em] text-cyan-500 mb-6">
                            <span className="w-10 h-[1px] bg-cyan-800" />
                            Intelligence Portfolio
                        </h2>
                        <h3 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
                            Selected <span className="text-gradient">Architectures</span>
                        </h3>
                    </div>
                    <p className="text-slate-500 max-w-sm text-lg font-medium leading-relaxed">
                        Exploring the intersection of high-fidelity data extraction and predictive confidence.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {projects.map((p, i) => (
                        <ProjectCard key={p.id} project={p} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
