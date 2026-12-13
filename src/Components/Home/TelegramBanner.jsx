import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, AlertCircle, Maximize2, X, ExternalLink } from 'lucide-react';
import telegramPoster from '../../assets/images/ilera2.jpeg';

const TELEGRAM_LINK_1 = 'https://t.me/+lekAYsTw4EUxNjdk';
const TELEGRAM_LINK_2 = 'https://t.me/+fkTX69Sfou9iNzE0';

const benefits = [
  'Official ILERA EKO updates and announcements',
  'Understand your healthcare benefits and coverage',
  'Guidance on enrolment, activation and renewals',
  'Health information and guidance on accessing care',
];

const TelegramBanner = () => {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsLightboxOpen(false);
      }
    };
    if (isLightboxOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isLightboxOpen]);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-sky-50 via-white to-blue-50 text-slate-900 py-16 md:py-24 border-y border-sky-100">
      {/* Soft background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 right-[8%] -translate-y-1/2 w-[30rem] h-[30rem] rounded-full blur-3xl opacity-[0.14]"
          style={{ background: '#0ea5e9' }}
        />
        <div
          className="absolute -bottom-24 left-[8%] w-80 h-80 rounded-full blur-3xl opacity-[0.08]"
          style={{ background: '#f28201' }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          {/* Left Column: Details & Join Links */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            {/* Eyebrow & Audience Tag */}
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-[0.14em] uppercase bg-sky-100 text-sky-800 border border-sky-200">
                <Send className="w-3.5 h-3.5 text-sky-600" />
                Official Telegram Community
              </span>
              <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-900 border border-amber-200">
                Individual &amp; Family Enrollees Only
              </span>
            </div>

            {/* Headline */}
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15] mb-4">
              Stay Connected with{' '}
              <span
                className="inline-block"
                style={{
                  WebkitTextFillColor: 'transparent',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  backgroundImage: 'linear-gradient(to right, #0284c7, #0369a1)',
                }}
              >
                ILERA EKO
              </span>
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6 max-w-xl">
              Stay informed and make the most of your ILERA EKO healthcare coverage. Join our official Telegram channel for timely updates and enrollee guidance.
            </p>

            {/* 4 Key Benefits */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7 max-w-xl list-none p-0">
              {benefits.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 bg-white/90 border border-slate-200/80 rounded-xl px-3.5 py-3 shadow-sm"
                >
                  <CheckCircle2 className="w-4 h-4 text-sky-600 flex-shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-slate-700 leading-snug">{item}</span>
                </li>
              ))}
            </ul>

            {/* Direct Notice Callout */}
            <div className="flex items-start gap-3 bg-rose-50 border border-rose-200 rounded-xl px-4 py-3 mb-7 max-w-xl">
              <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-rose-950 leading-relaxed m-0">
                <strong>Note:</strong> Strictly for <strong>Direct Individual/Family Enrollees</strong> (self-sponsored and not registered through a company, group, or association).
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
              <a
                href={TELEGRAM_LINK_1}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-bold text-white text-sm bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 shadow-lg shadow-sky-500/25 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 no-underline"
              >
                <Send className="w-4 h-4" />
                <span>Join Telegram (Group 1)</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>

              <a
                href={TELEGRAM_LINK_2}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-bold text-sky-800 text-sm bg-white hover:bg-sky-50 border border-sky-300 hover:border-sky-400 shadow-sm hover:-translate-y-0.5 transition-all duration-300 no-underline"
              >
                <Send className="w-4 h-4 text-sky-600" />
                <span>Join Telegram (Group 2)</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Flyer Image Preview (Click to expand & scan QR) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center"
          >
            <div
              onClick={() => setIsLightboxOpen(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setIsLightboxOpen(true)}
              aria-label="View full Telegram community flyer and QR codes"
              className="group relative cursor-pointer rounded-2xl overflow-hidden shadow-2xl shadow-sky-900/15 ring-1 ring-slate-900/10 hover:ring-sky-400/70 transition-all duration-300 max-w-sm sm:max-w-md w-full bg-white"
              title="Click to expand flyer & scan QR code"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-end justify-center pb-6">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/80 text-white text-xs font-semibold backdrop-blur-md border border-white/20 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <Maximize2 className="w-3.5 h-3.5 text-sky-400" />
                  Click to Expand &amp; Scan QR Code
                </span>
              </div>

              <img
                src={telegramPoster}
                alt="ILERA EKO Official Telegram Community Flyer for Individual and Family Enrollees"
                className="w-full h-auto object-cover transform group-hover:scale-[1.02] transition-transform duration-500 block"
                loading="lazy"
              />
            </div>
          </motion.div>

        </div>
      </div>

      {/* Lightbox / Fullscreen Modal */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsLightboxOpen(false)}
            className="fixed inset-0 z-[99999] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Official Telegram Community Flyer"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-sky-400/40"
            >
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Close flyer"
                className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-sky-400"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-2 sm:p-3 bg-slate-950 flex justify-center items-center">
                <img
                  src={telegramPoster}
                  alt="ILERA EKO Official Telegram Community Flyer Full Resolution"
                  className="max-h-[80vh] w-auto max-w-full object-contain rounded-lg shadow-lg"
                />
              </div>

              <div className="px-5 py-3.5 bg-slate-900 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-center sm:text-left">
                  <p className="text-white text-sm font-bold font-heading m-0">
                    ILERA EKO Official Telegram Community
                  </p>
                  <p className="text-xs text-slate-400 m-0">
                    Scan either QR code or click a link to join
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <a
                    href={TELEGRAM_LINK_1}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-white bg-sky-600 hover:bg-sky-500 shadow transition-colors no-underline"
                  >
                    <span>Group 1</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href={TELEGRAM_LINK_2}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 shadow transition-colors no-underline"
                  >
                    <span>Group 2</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default TelegramBanner;

