import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Linkedin, Github, Download, CheckCircle2 } from 'lucide-react';
import Magnetic from './Magnetic';

const Contact = () => {
    const [formStatus, setFormStatus] = useState('idle'); // idle, sending, success

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormStatus('sending');
        // Simulate API call
        setTimeout(() => {
            setFormStatus('success');
            setTimeout(() => setFormStatus('idle'), 3000);
        }, 1500);
    };

    return (
        <section id="contact" className="section-padding bg-slate-950 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-600/5 blur-[150px] rounded-full -z-10" />

            <div className="container mx-auto max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <h2 className="text-[10px] items-center gap-3 flex font-bold uppercase tracking-[0.3em] text-cyan-500 mb-6 font-sans">
                            <span className="w-10 h-[1px] bg-cyan-800" />
                            Inquiry Pipeline
                        </h2>
                        <h3 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-10 leading-tight">
                            Initiate <span className="text-gradient">Strategic</span> <br />
                            Collaboration.
                        </h3>

                        <p className="text-slate-400 text-lg mb-12 leading-relaxed max-w-md font-medium">
                            Actively seeking high-impact data initiatives and consulting engagements worldwide.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-center gap-6 group">
                                <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-cyan-500 group-hover:bg-cyan-500 group-hover:text-slate-950 transition-all duration-500">
                                    <Mail size={22} />
                                </div>
                                <div>
                                    <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-1">Direct Channel</p>
                                    <p className="text-white font-bold text-lg">sanduru.data@enterprise.ai</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-6 group">
                                <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-cyan-500 group-hover:bg-cyan-500 group-hover:text-slate-950 transition-all duration-500">
                                    <MapPin size={22} />
                                </div>
                                <div>
                                    <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-1">Operation Zone</p>
                                    <p className="text-white font-bold text-lg">Distributed / Global Remote</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-16">
                            <Magnetic strength={0.2}>
                                <button className="flex items-center gap-3 px-8 py-4 glass glass-hover rounded-2xl text-white font-bold text-xs uppercase tracking-widest transition-all group">
                                    <Download size={18} className="group-hover:translate-y-0.5 transition-transform" />
                                    Request Full Portfolio (PDF)
                                </button>
                            </Magnetic>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                        className="p-10 glass rounded-[2.5rem] border-white/5 relative bg-slate-950/40"
                    >
                        <form onSubmit={handleSubmit} className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Principal Name</label>
                                    <input
                                        type="text"
                                        placeholder="Johnathan Doe"
                                        required
                                        className="w-full px-6 py-5 bg-slate-950/50 border border-white/5 rounded-2xl text-white placeholder:text-slate-700 focus:outline-none focus:border-cyan-500/50 transition-all font-medium"
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Enterprise Email</label>
                                    <input
                                        type="email"
                                        placeholder="corp@entity.com"
                                        required
                                        className="w-full px-6 py-5 bg-slate-950/50 border border-white/5 rounded-2xl text-white placeholder:text-slate-700 focus:outline-none focus:border-cyan-500/50 transition-all font-medium"
                                    />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Inquiry Vector</label>
                                <input
                                    type="text"
                                    placeholder="Service Inquiry / Strategic Collaboration"
                                    required
                                    className="w-full px-6 py-5 bg-slate-950/50 border border-white/5 rounded-2xl text-white placeholder:text-slate-700 focus:outline-none focus:border-cyan-500/50 transition-all font-medium"
                                />
                            </div>

                            <div className="space-y-3">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Intelligence Scope</label>
                                <textarea
                                    rows="4"
                                    placeholder="Define the data challenge or project requirements..."
                                    required
                                    className="w-full px-6 py-5 bg-slate-950/50 border border-white/5 rounded-2xl text-white placeholder:text-slate-700 focus:outline-none focus:border-cyan-500/50 transition-all font-medium resize-none"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={formStatus !== 'idle'}
                                className="w-full py-5 rounded-2xl bg-white text-slate-950 font-bold text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 shadow-2xl hover:bg-cyan-500 hover:text-white group"
                            >
                                {formStatus === 'idle' && (
                                    <>
                                        Transmit Inquiry
                                        <Send size={14} className="group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                                {formStatus === 'sending' && "Processing..."}
                                {formStatus === 'success' && (
                                    <>
                                        Inquiry Received
                                        <CheckCircle2 size={16} />
                                    </>
                                )}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
