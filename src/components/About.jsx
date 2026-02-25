import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Brain, BarChart3, Database, TrendingUp } from 'lucide-react';

const Counter = ({ value, duration = 2 }) => {
    const [count, setCount] = useState(0);
    const numericValue = parseInt(value);
    const suffix = value.replace(numericValue.toString(), '');

    useEffect(() => {
        let start = 0;
        const end = numericValue;
        const increment = end / (duration * 60);
        const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
                setCount(end);
                clearInterval(timer);
            } else {
                setCount(Math.floor(start));
            }
        }, 1000 / 60);
        return () => clearInterval(timer);
    }, [numericValue]);

    return <>{count}{suffix}</>;
};

const stats = [
    { label: 'Deployed Models', value: '15+', icon: Brain },
    { label: 'Data Analyzed', value: '500GB+', icon: Database },
    { label: 'Impact Factor', value: '25%', icon: TrendingUp },
    { label: 'Analytics Reports', value: '40+', icon: BarChart3 },
];

const About = () => {
    return (
        <section id="about" className="section-padding bg-slate-950 relative overflow-hidden">
            <div className="container mx-auto max-w-7xl relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <h2 className="text-[10px] items-center gap-3 flex font-bold uppercase tracking-[0.3em] text-cyan-500 mb-6">
                            <span className="w-10 h-[1px] bg-cyan-800" />
                            Organizational Impact
                        </h2>
                        <h3 className="text-4xl md:text-5xl font-bold mb-10 leading-[1.1] tracking-tight text-white">
                            Synthesizing <span className="text-gradient">Decision Intelligence</span> <br />
                            from Architectural Data.
                        </h3>

                        <div className="space-y-6 text-slate-400 text-lg leading-relaxed font-medium">
                            <p>
                                Bridging technical rigor with organizational objectives, I construct enterprise-scale ML systems
                                that operate with precision. My focus is on the complete data lifecycle—from ingestion to
                                predictive inference.
                            </p>
                            <p>
                                Specializing in high-dimensional datasets, I deploy solutions that optimize revenue cycles and
                                mitigate risk through automated statistical modeling and deep learning architectures.
                            </p>
                        </div>

                        <div className="mt-12 flex gap-8 border-t border-white/5 pt-10">
                            <div>
                                <p className="text-white font-bold text-2xl tracking-tighter mb-1">98.4%</p>
                                <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Model Uptime</p>
                            </div>
                            <div>
                                <p className="text-white font-bold text-2xl tracking-tighter mb-1">0.45ms</p>
                                <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Inference Latency</p>
                            </div>
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-2 gap-6">
                        {stats.map((stat, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                                className="p-10 glass rounded-[2.5rem] group hover:border-cyan-500/20 transition-all duration-500 flex flex-col items-center text-center"
                            >
                                <div className="w-12 h-12 rounded-2xl bg-cyan-500/5 flex items-center justify-center text-cyan-500 mb-6 group-hover:scale-110 transition-transform duration-500">
                                    <stat.icon size={24} />
                                </div>
                                <div className="text-4xl font-extrabold text-white mb-2 tracking-tighter">
                                    <Counter value={stat.value} />
                                </div>
                                <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold leading-relaxed">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
