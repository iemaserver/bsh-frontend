import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plane, Calendar, MapPin, X, ChevronLeft, ChevronRight, ArrowLeft } from 'lucide-react';
import { STUDY_ABROAD_PROGRAM, STUDY_ABROAD_DAYS } from '@/data/studyAbroadData';

export default function StudyAbroad() {
    const [activeDay, setActiveDay] = useState(STUDY_ABROAD_DAYS[0].id);
    const [lightboxIndex, setLightboxIndex] = useState(null);

    const day = STUDY_ABROAD_DAYS.find((d) => d.id === activeDay) || STUDY_ABROAD_DAYS[0];
    const photos = day.photos;
    const isDocs = day.layout === 'documents'; // tall images such as newspaper clippings

    const closeLightbox = () => {
        setLightboxIndex(null);
        document.body.style.overflow = 'auto';
    };
    const openLightbox = (i) => {
        setLightboxIndex(i);
        document.body.style.overflow = 'hidden';
    };
    const prev = () => setLightboxIndex((i) => (i === 0 ? photos.length - 1 : i - 1));
    const next = () => setLightboxIndex((i) => (i === photos.length - 1 ? 0 : i + 1));

    useEffect(() => {
        if (lightboxIndex === null) return undefined;
        const onKey = (e) => {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') prev();
            if (e.key === 'ArrowRight') next();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [lightboxIndex, photos.length]);

    useEffect(() => () => { document.body.style.overflow = 'auto'; }, []);

    return (
        <div className="min-h-screen pt-24 pb-16">
            <section className="bg-gradient-to-br from-red-500/10 via-amber-500/10 to-yellow-500/10 py-16">
                <div className="container mx-auto px-6">
                    <Link to="/study-abroad" className="inline-flex items-center gap-1 text-sm font-medium text-red-800 hover:underline mb-6">
                        <ArrowLeft className="w-4 h-4" /> All Study Abroad Programs
                    </Link>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
                        <div className="w-16 h-16 bg-red-500/15 rounded-2xl flex items-center justify-center mx-auto mb-6">
                            <Plane className="w-8 h-8 text-red-700" />
                        </div>
                        <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
                            {STUDY_ABROAD_PROGRAM.title}
                        </h1>
                        <p className="flex items-center justify-center gap-2 text-sm font-medium text-red-800 mb-4">
                            <MapPin className="w-4 h-4" /> {STUDY_ABROAD_PROGRAM.university}
                        </p>
                        <p className="text-muted-foreground max-w-3xl mx-auto">{STUDY_ABROAD_PROGRAM.intro}</p>
                    </motion.div>
                </div>
            </section>

            <section className="py-12">
                <div className="container mx-auto px-6">
                    <div className="flex flex-wrap justify-center gap-3 mb-10">
                        {STUDY_ABROAD_DAYS.map((d) => (
                            <button
                                key={d.id}
                                onClick={() => { setActiveDay(d.id); setLightboxIndex(null); }}
                                className={
                                    'px-5 py-2 rounded-full text-sm font-medium border transition-colors ' +
                                    (d.id === day.id
                                        ? 'bg-primary text-primary-foreground border-primary'
                                        : 'bg-white text-muted-foreground border-slate-200 hover:bg-muted')
                                }
                            >
                                {d.label} · {d.date}
                            </button>
                        ))}
                    </div>

                    <div className="text-center mb-8">
                        <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">{day.title}</h2>
                        <p className="flex items-center justify-center gap-2 text-muted-foreground mt-2">
                            <Calendar className="w-4 h-4" /> {day.date}
                        </p>
                        {day.description && <p className="text-muted-foreground max-w-2xl mx-auto mt-3">{day.description}</p>}
                    </div>

                    <div className={isDocs ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5' : 'grid grid-cols-1 md:grid-cols-2 gap-5'}>
                        {photos.map((p, i) => (
                            <motion.button
                                key={p.src}
                                type="button"
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.05 }}
                                onClick={() => openLightbox(i)}
                                className={
                                    'group text-left rounded-xl overflow-hidden border border-slate-200 bg-white shadow-sm hover:shadow-lg transition-shadow ' +
                                    (i === 0 && !isDocs ? 'md:col-span-2' : '')
                                }
                            >
                                <div className={isDocs ? 'overflow-hidden bg-slate-100 aspect-[3/4]' : 'overflow-hidden bg-slate-100'}>
                                    <img
                                        src={p.src}
                                        alt={p.caption}
                                        loading="lazy"
                                        className={isDocs ? 'w-full h-full object-contain object-top' : 'w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-300'}
                                    />
                                </div>
                                <p className="px-4 py-3 text-sm text-muted-foreground">{p.caption}</p>
                            </motion.button>
                        ))}
                    </div>
                </div>
            </section>

            {lightboxIndex !== null && (
                <div className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4" onClick={closeLightbox}>
                    <button className="absolute top-5 right-5 text-white p-2 rounded-full bg-white/10 hover:bg-white/20" onClick={closeLightbox} aria-label="Close">
                        <X className="w-6 h-6" />
                    </button>
                    {photos.length > 1 && (
                        <button className="absolute left-4 text-white p-2 rounded-full bg-white/10 hover:bg-white/20" onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous">
                            <ChevronLeft className="w-7 h-7" />
                        </button>
                    )}
                    <figure className="max-w-6xl max-h-full" onClick={(e) => e.stopPropagation()}>
                        <img src={photos[lightboxIndex].src} alt={photos[lightboxIndex].caption} className="max-h-[80vh] w-auto mx-auto rounded-lg" />
                        <figcaption className="text-center text-white/80 text-sm mt-3">{photos[lightboxIndex].caption}</figcaption>
                    </figure>
                    {photos.length > 1 && (
                        <button className="absolute right-4 text-white p-2 rounded-full bg-white/10 hover:bg-white/20" onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next">
                            <ChevronRight className="w-7 h-7" />
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}
