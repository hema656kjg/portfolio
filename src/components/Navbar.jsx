import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Database } from 'lucide-react';
import { cn } from '../lib/utils';
import Magnetic from './Magnetic';

const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <motion.div
                className="fixed top-0 left-0 right-0 h-[2px] bg-cyan-500 origin-left z-[60]"
                style={{ scaleX }}
            />
            <nav
                className={cn(
                    'fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-5',
                    isScrolled ? 'bg-slate-950/90 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent'
                )}
            >
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <motion.a
                        href="#"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex items-center gap-2.5 group"
                    >
                        <div className="p-2 glass rounded-xl group-hover:bg-cyan-500/10 transition-colors duration-500">
                            <Database className="w-5 h-5 text-cyan-500" />
                        </div>
                        <span className="text-lg font-bold tracking-tight">
                            San<span className="text-cyan-500">duru</span>
                        </span>
                    </motion.a>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-10">
                        {navLinks.map((link, idx) => (
                            <Magnetic key={link.name} strength={0.2}>
                                <a
                                    href={link.href}
                                    className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-white transition-colors duration-300"
                                >
                                    {link.name}
                                </a>
                            </Magnetic>
                        ))}

                        <Magnetic strength={0.3}>
                            <a
                                href="#contact"
                                className="px-6 py-2.5 rounded-full bg-white text-slate-950 text-xs font-bold uppercase tracking-wider hover:bg-cyan-500 hover:text-white transition-all duration-300 shadow-xl shadow-white/5"
                            >
                                Hire Me
                            </a>
                        </Magnetic>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden p-2 text-slate-400 hover:text-white transition-colors"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                <motion.div
                    initial={false}
                    animate={isMobileMenuOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
                    className={cn(
                        "md:hidden absolute top-full left-0 w-full bg-slate-950 border-b border-white/5 overflow-hidden transition-all duration-500",
                        !isMobileMenuOpen && "pointer-events-none h-0"
                    )}
                >
                    <div className="flex flex-col p-8 gap-6 items-center">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-sm font-bold uppercase tracking-widest text-slate-400 hover:text-cyan-400"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>
                </motion.div>
            </nav>
        </>
    );
};

export default Navbar;
