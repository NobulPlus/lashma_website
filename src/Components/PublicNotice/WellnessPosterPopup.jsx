import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { X, ArrowRight } from 'lucide-react';
import poster from '../../assets/images/annual-wellness-check-poster.jpg';

// Shows the Annual Wellness Check poster once per browser session, shortly after the site loads.
// To retire the popup, remove <WellnessPosterPopup /> from Layout.jsx.
// To show it again to people who already closed it, change DISMISS_KEY.
const DISMISS_KEY = 'wellnessPosterDismissed-2026-12';
const SHOW_DELAY_MS = 800;

const readDismissed = () => {
  try { return sessionStorage.getItem(DISMISS_KEY) === 'true'; } catch { return false; }
};
const saveDismissed = () => {
  try { sessionStorage.setItem(DISMISS_KEY, 'true'); } catch { /* storage blocked: popup just shows again next load */ }
};

const WellnessPosterPopup = () => {
  const [open, setOpen] = useState(false);
  const closeRef = useRef(null);

  useEffect(() => {
    if (readDismissed()) return undefined;
    const timer = setTimeout(() => setOpen(true), SHOW_DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    saveDismissed();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={close}
          className="fixed inset-0 z-[100000] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label="ILERA EKO Annual Wellness Check"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ type: 'spring', damping: 26, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute top-2.5 right-2.5 z-10 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
            >
              <X size={20} />
            </button>

            <img
              src={poster}
              alt="ILERA EKO Annual Wellness Check policy details: principal enrollee and spouse only; from the 2nd continuous policy year; full annual one-off premium payment required; screening only during the enrollee’s birth month; at designated medical screening centres."
              className="block w-full h-auto max-h-[72vh] object-contain bg-white"
            />

            <div className="flex items-center justify-between gap-3 px-4 py-3 border-t border-slate-100">
              <button
                type="button"
                onClick={close}
                className="text-sm font-medium text-slate-500 hover:text-slate-800 px-2 py-2"
              >
                Close
              </button>
              <Link
                to="/plan#wellness"
                onClick={close}
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white no-underline bg-gradient-to-r from-[#f28201] to-[#e65100] hover:opacity-95"
              >
                Learn more
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WellnessPosterPopup;
