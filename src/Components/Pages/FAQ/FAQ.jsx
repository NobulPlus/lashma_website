import React, { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Phone, MessageCircle, Mail, Siren, Video, X } from 'lucide-react';
import { faqs, faqTopics } from '../../../data/faqs';

// Turns URLs and email addresses inside an answer into links.
const LINK_RE = /(https?:\/\/[^\s;,]+[^\s;,.)]|www\.[a-z0-9.-]+\.[a-z]{2,}(?:\.[a-z]{2})?|[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/gi;

const Linkify = ({ text }) =>
  text.split(LINK_RE).map((part, i) => {
    if (i % 2 === 0) return part;
    const href = part.includes('@') && !part.startsWith('http')
      ? `mailto:${part}`
      : part.startsWith('http') ? part : `https://${part}`;
    return (
      <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="text-orange-600 underline underline-offset-2 hover:text-orange-700 break-all">
        {part}
      </a>
    );
  });

const tel = (text, number) => ({ text, href: `tel:${number}` });
const wa = (text) => ({ text, href: `https://wa.me/234${text.replace(/\D/g, '').slice(1)}`, external: true });
const mail = (text) => ({ text, href: `mailto:${text}` });

const contacts = [
  { icon: Phone, label: '24/7 Hotline', lines: [tel('0700-ILERAEKO (0700-45372-356)', '070045372356'), tel('0916-918-5920', '09169185920'), tel('0704-027-7029', '07040277029'), tel('0916-977-1641', '09169771641')] },
  { icon: MessageCircle, label: 'WhatsApp', lines: [wa('0704-535-8275'), wa('0704-616-0051')] },
  { icon: Mail, label: 'Email', lines: [mail('ileraeko@lashma.com'), mail('customercare@lashma.lagosstate.gov.ng')] },
  { icon: Siren, label: 'LASHMA AID (emergency, toll-free)', lines: [tel('080000-LASHMAAID (080000-527462243)', '080000527462243')] },
  { icon: Video, label: 'Telemedicine', lines: [tel('080000-EKOVBT (080000-356828)', '080000356828')] },
];

const topicCount = faqs.reduce((acc, f) => ({ ...acc, [f.topic]: (acc[f.topic] || 0) + 1 }), {});

const FaqRow = ({ item, isOpen, onToggle }) => (
  <div className={`rounded-xl border bg-white transition-colors ${isOpen ? 'border-orange-200 shadow-sm' : 'border-slate-200'}`}>
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      className="w-full flex items-start justify-between gap-4 px-5 py-4 text-left"
    >
      <span className={`font-semibold text-[15px] leading-snug ${isOpen ? 'text-orange-700' : 'text-slate-800'}`}>{item.q}</span>
      <span className={`mt-0.5 flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-500'}`}>
        <Plus size={16} className={`transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`} aria-hidden="true" />
      </span>
    </button>
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeInOut' }}
          className="overflow-hidden"
        >
          <div className="px-5 pb-5 text-sm leading-relaxed text-slate-600 m-0">
            <Linkify text={item.a} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

const FAQ = () => {
  const [searchParams] = useSearchParams();
  const initialTopic = faqTopics.some((t) => t.id === searchParams.get('topic')) ? searchParams.get('topic') : 'all';
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState(initialTopic);
  const [openId, setOpenId] = useState(null);

  const results = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return faqs.filter((f) => {
      if (topic !== 'all' && f.topic !== topic) return false;
      if (!words.length) return true;
      const hay = `${f.q} ${f.a}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    });
  }, [query, topic]);

  // Group results by topic, in the topic order.
  const grouped = useMemo(
    () => faqTopics
      .map((t) => ({ ...t, items: results.filter((f) => f.topic === t.id) }))
      .filter((g) => g.items.length),
    [results],
  );

  return (
    <>
      <Helmet>
        <title>LASHMA | ILERA EKO Frequently Asked Questions</title>
        <meta
          name="description"
          content="Official answers to ILERA EKO questions: activation, registration, payments, benefits, changing hospital, approvals, drugs, wellness screening, emergencies, telemedicine and complaints."
        />
        <link rel="canonical" href="/faq" />
      </Helmet>

      {/* Hero */}
      <section className="bg-[#0d1528] pt-28 pb-14 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-amber-400 mb-3">Help centre</p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-heading leading-tight mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-white/80 text-base sm:text-lg mb-8">
            Official answers to {faqs.length} common questions about ILERA EKO, from activation and payments to changing your hospital.
          </p>

          <label htmlFor="faq-search" className="sr-only">Search questions</label>
          <div className="relative max-w-xl mx-auto">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
              id="faq-search"
              type="search"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setOpenId(null); }}
              placeholder="Search, e.g. activation, change hospital, refund"
              className="w-full rounded-full bg-white pl-11 pr-11 py-3.5 text-[15px] text-slate-800 placeholder:text-slate-400 shadow-lg outline-none focus:ring-4 focus:ring-orange-400/40"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-4 sm:px-6 py-10 sm:py-14">
        <div className="max-w-6xl mx-auto grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="min-w-0">
            {/* Topic filter */}
            <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter by topic">
              {[{ id: 'all', label: 'All topics' }, ...faqTopics].map((t) => {
                const active = topic === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => { setTopic(t.id); setOpenId(null); }}
                    aria-pressed={active}
                    className={`rounded-full px-3.5 py-1.5 text-sm font-medium border transition-colors ${active ? 'bg-orange-500 border-orange-500 text-white' : 'bg-white border-slate-200 text-slate-600 hover:border-orange-300 hover:text-orange-700'}`}
                  >
                    {t.label}
                    <span className={`ml-1.5 text-xs ${active ? 'text-white/80' : 'text-slate-400'}`}>
                      {t.id === 'all' ? faqs.length : topicCount[t.id]}
                    </span>
                  </button>
                );
              })}
            </div>

            {grouped.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
                <p className="text-slate-700 font-semibold mb-1">No questions match “{query}”.</p>
                <p className="text-slate-500 text-sm m-0">Try a shorter word, or contact Customer Service using the details on this page.</p>
              </div>
            ) : (
              <div className="space-y-10">
                {grouped.map((g) => (
                  <div key={g.id}>
                    <h2 className="text-lg font-bold text-slate-900 font-heading mb-3 text-left">
                      {g.label}
                      <span className="ml-2 text-sm font-medium text-slate-400">{g.items.length}</span>
                    </h2>
                    <div className="space-y-2.5">
                      {g.items.map((item) => (
                        <FaqRow
                          key={item.id}
                          item={item}
                          isOpen={openId === item.id}
                          onToggle={() => setOpenId(openId === item.id ? null : item.id)}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Contacts */}
          <aside className="lg:sticky lg:top-24 self-start">
            <div className="rounded-2xl bg-white border border-slate-200 p-5">
              <h2 className="text-base font-bold text-slate-900 font-heading mb-1 text-left">Still need help?</h2>
              <p className="text-sm text-slate-500 mb-4">Use only these official ILERA EKO channels.</p>
              <ul className="space-y-4 m-0 p-0 list-none">
                {contacts.map(({ icon: Icon, label, lines }) => (
                  <li key={label} className="flex gap-3">
                    <span className="flex-shrink-0 w-9 h-9 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-0.5">{label}</p>
                      {lines.map((line) => (
                        <a
                          key={line.text}
                          href={line.href}
                          target={line.external ? '_blank' : undefined}
                          rel={line.external ? 'noopener noreferrer' : undefined}
                          className="block text-sm text-slate-700 hover:text-orange-600 break-all leading-6"
                        >
                          {line.text}
                        </a>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-5 pt-4 border-t border-slate-100 text-xs text-slate-500 m-0">
                Never pay into a personal account. LASHMA staff will not ask for your OTP, password or PIN.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
};

export default FAQ;
