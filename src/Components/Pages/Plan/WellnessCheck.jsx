import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Users, CalendarCheck, CreditCard, Cake, Building2, RefreshCw, ArrowRight, ImageIcon } from 'lucide-react';
import poster from '../../../assets/images/annual-wellness-check-poster.jpg';

// Content from the official "ILERA EKO Annual Wellness Check: Policy Details" poster.
const rules = [
  { icon: Users, title: 'Who qualifies', text: 'The principal enrollee and their spouse only.' },
  { icon: CalendarCheck, title: 'When it starts', text: 'From your 2nd continuous policy year.' },
  { icon: CreditCard, title: 'Payment', text: 'You must pay the full annual premium in one payment, not in instalments.' },
  { icon: Cake, title: 'Timing', text: 'Screening is available only during the enrollee’s birth month.' },
  { icon: Building2, title: 'Where', text: 'At designated medical screening centres.' },
];

const WellnessCheck = () => (
  <section id="wellness" className="bg-[#fff8ef] border-y border-orange-100">
    <div className="section-container">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] items-center max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-orange-700 mb-3">Annual Wellness Check</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading leading-tight mb-4 text-left">
            A yearly health check for you and your spouse
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6">
            Your health matters. ILERA EKO provides annual medical screening for eligible enrollees and their spouses, to help you stay healthy.
          </p>

          <div className="flex items-start gap-3 rounded-xl bg-white border border-orange-200 p-4 mb-7">
            <RefreshCw size={20} className="text-orange-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm text-slate-700 m-0">
              <strong className="text-slate-900">Keep your policy continuously renewed</strong> to maintain your eligibility.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/faq?topic=wellness"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white no-underline bg-gradient-to-r from-[#f28201] to-[#e65100] shadow-lg shadow-orange-500/30 hover:-translate-y-0.5 transition-all"
            >
              Screening questions answered
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a
              href={poster}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-slate-800 no-underline bg-white border border-slate-300 hover:border-orange-300 hover:bg-orange-50 transition-colors"
            >
              <ImageIcon size={16} aria-hidden="true" />
              View official poster
            </a>
          </div>
        </motion.div>

        <ul className="grid gap-3 sm:grid-cols-2 m-0 p-0 list-none">
          {rules.map(({ icon: Icon, title, text }, i) => (
            <motion.li
              key={title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className={`rounded-2xl bg-white border border-orange-100 p-5 shadow-sm ${i === rules.length - 1 ? 'sm:col-span-2' : ''}`}
            >
              <span className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center mb-3">
                <Icon size={20} aria-hidden="true" />
              </span>
              <h3 className="text-base font-bold text-slate-900 font-heading mb-1">{title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed m-0">{text}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default WellnessCheck;
