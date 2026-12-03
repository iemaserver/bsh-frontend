import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plane, MapPin, ArrowRight } from 'lucide-react';
import { STUDY_ABROAD_COUNTRIES } from '@/data/studyAbroadData';

export default function StudyAbroadHome() {
    return (
        <div className="min-h-screen pt-24 pb-16">
            <section className="bg-gradient-to-br from-red-500/10 via-amber-500/10 to-yellow-500/10 py-16">
                <div className="container mx-auto px-6">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
                        <div className="w-16 h-16 bg-red-500/15 rounded-2xl flex items-center justify-center mx-auto mb-6">
                            <Plane className="w-8 h-8 text-red-700" />
                        </div>
                        <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">Study Abroad Program</h1>
                        <p className="text-muted-foreground max-w-3xl mx-auto">
                            Students of the Institute of Engineering & Management (IEM), Kolkata, take part in Study Abroad Programs at partner universities around the world. Choose a country below to see photographs and highlights.
                        </p>
                    </motion.div>
                </div>
            </section>

            <section className="py-12">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {STUDY_ABROAD_COUNTRIES.map((c, i) => (
                            <motion.div key={c.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                                <Link to={c.path} className="group block rounded-xl overflow-hidden border border-slate-200 bg-white shadow-sm hover:shadow-lg transition-shadow">
                                    <div className="aspect-[16/9] overflow-hidden bg-slate-100">
                                        <img src={c.cover} alt={c.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300" />
                                    </div>
                                    <div className="p-5">
                                        <h2 className="font-heading text-xl font-bold text-foreground">{c.name} <span className="text-sm font-medium text-muted-foreground">· {c.year}</span></h2>
                                        <p className="flex items-center gap-1.5 text-sm text-red-800 mt-1"><MapPin className="w-4 h-4" /> {c.university}</p>
                                        <p className="text-sm text-muted-foreground mt-3">{c.summary}</p>
                                        <span className="inline-flex items-center gap-1 text-sm font-medium text-primary mt-4">View program <ArrowRight className="w-4 h-4" /></span>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
