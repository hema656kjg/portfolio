import React, { useCallback } from 'react';
import { motion } from 'framer-motion';
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { ChevronRight, Github, Linkedin, Mail } from 'lucide-react';
import Magnetic from './Magnetic';

const Hero = () => {
    const particlesInit = useCallback(async engine => {
        await loadSlim(engine);
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3,
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
        }
    };

    return (
        <section id="home" className="relative min-h-[100vh] flex items-center justify-center overflow-hidden pt-20">
            {/* Subtle Data Grid Background */}
            <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

            {/* Background Particles - Extremely Subtle */}
            <div className="absolute inset-0 z-0">
                <Particles
                    id="tsparticles"
                    init={particlesInit}
                    options={{
                        background: { color: { value: "transparent" } },
                        fpsLimit: 120,
                        particles: {
                            color: { value: "#0ea5e9" },
                            links: {
                                color: "#0ea5e9",
                                distance: 200,
                                enable: true,
                                opacity: 0.1,
                                width: 0.5,
                            },
                            move: {
                                enable: true,
                                speed: 0.4,
                                direction: "none",
                                outModes: { default: "out" },
                            },
                            number: { density: { enable: true, area: 1000 }, value: 40 },
                            opacity: { value: 0.15 },
                            shape: { type: "circle" },
                            size: { value: { min: 0.5, max: 1.5 } },
                        },
                        detectRetina: true,
                    }}
                />
            </div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="container mx-auto px-6 relative z-10 text-center"
            >
                <motion.div variants={itemVariants} className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-cyan-500/5 border border-cyan-500/10 text-cyan-500 text-[10px] uppercase font-bold tracking-[0.2em] mb-12">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                    </span>
                    Intelligence & Analytics Systems
                </motion.div>

                <motion.h1
                    variants={itemVariants}
                    className="text-6xl md:text-8xl font-extrabold tracking-tight mb-8 leading-[0.95]"
                >
                    Predictive <br />
                    <span className="text-gradient">Intelligence</span>
                </motion.h1>

                <motion.p
                    variants={itemVariants}
                    className="text-lg md:text-xl text-slate-400 mb-14 max-w-2xl mx-auto leading-relaxed font-medium"
                >
                    Transforming high-velocity data into actionable enterprise intelligence.
                    Expert in high-dimensional modeling and deployment.
                </motion.p>

                <motion.div
                    variants={itemVariants}
                    className="flex flex-col sm:flex-row items-center justify-center gap-6"
                >
                    <Magnetic strength={0.3}>
                        <a
                            href="#projects"
                            className="group px-10 py-5 rounded-2xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-sm tracking-wider uppercase transition-all duration-500 flex items-center gap-3 shadow-2xl shadow-cyan-500/20"
                        >
                            Examine Projects
                            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </a>
                    </Magnetic>

                    <Magnetic strength={0.2}>
                        <a
                            href="#contact"
                            className="px-10 py-5 rounded-2xl glass glass-hover text-white font-bold text-sm tracking-wider uppercase transition-all duration-500"
                        >
                            Inquire
                        </a>
                    </Magnetic>
                </motion.div>

                <motion.div
                    variants={itemVariants}
                    className="mt-20 flex items-center justify-center gap-8 text-slate-500"
                >
                    <a href="#" className="hover:text-white transition-colors"><Github size={20} /></a>
                    <a href="#" className="hover:text-white transition-colors"><Linkedin size={20} /></a>
                    <a href="#" className="hover:text-white transition-colors"><Mail size={20} /></a>
                </motion.div>
            </motion.div>

            {/* Hero Visual Blobs */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10 pointer-events-none overflow-hidden">
                <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-500/10 blur-[150px] rounded-full"
                />
                <motion.div
                    animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.2, 0.1] }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full"
                />
            </div>
        </section>
    );
};

export default Hero;
