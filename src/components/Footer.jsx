import React from 'react';
import { Database, Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="py-12 px-6 border-t border-white/5 bg-slate-950">
            <div className="container mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-2">
                    <Database className="w-5 h-5 text-cyan-500" />
                    <span className="text-xl font-bold">
                        San<span className="text-cyan-500">duru</span>
                    </span>
                </div>

                <div className="text-sm text-slate-500 font-medium">
                    © {new Date().getFullYear()} Sanduru. All rights reserved. Built with React & AI.
                </div>

                <div className="flex items-center gap-4">
                    <a href="#" className="p-2 text-slate-400 hover:text-cyan-400 transition-colors">
                        <Github className="w-5 h-5" />
                    </a>
                    <a href="#" className="p-2 text-slate-400 hover:text-cyan-400 transition-colors">
                        <Linkedin className="w-5 h-5" />
                    </a>
                    <a href="#" className="p-2 text-slate-400 hover:text-cyan-400 transition-colors">
                        <Mail className="w-5 h-5" />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
