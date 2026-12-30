'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { Lang } from '@/lib/i18n';

const EASE = [0.16, 1, 0.3, 1] as const;

function LangToggle({ lang, setLang, className = '' }: { lang: Lang; setLang: (l: Lang) => void; className?: string }) {
  return (
    <div className={`relative flex items-center rounded-full border border-white/15 bg-white/5 p-0.5 text-xs font-semibold ${className}`}>
      {(['fr', 'en'] as const).map(code => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className="relative px-3 py-1.5 rounded-full transition-colors"
          style={{ color: lang === code ? '#0E2A63' : 'rgba(255,255,255,0.6)' }}
        >
          {lang === code && (
            <motion.span
              layoutId="lang-pill"
              className="absolute inset-0 rounded-full bg-white"
              transition={{ type: 'spring', stiffness: 500, damping: 38 }}
            />
          )}
          <span className="relative">{code.toUpperCase()}</span>
        </button>
      ))}
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const { lang, setLang, t } = useLanguage();

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/services', label: t.nav.services },
    { href: '/projets', label: t.nav.projects },
    { href: '/applications', label: t.nav.applications },
    { href: '/guides', label: t.nav.guides },
    { href: '/boutique', label: t.nav.boutique },
    { href: '/a-propos', label: t.nav.about },
    { href: '/contact', label: t.nav.contact },
  ];

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Menu téléphone : bloque le défilement derrière, se ferme avec Échap
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 px-3 sm:px-5 pt-3 pb-3 pointer-events-none">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE }}
        className={`glass pointer-events-auto relative z-[60] max-w-6xl mx-auto h-14 rounded-full flex items-center justify-between pl-2 pr-2 sm:pr-2.5 transition-[background-color,box-shadow] duration-500 ${
          scrolled || open ? '![background:rgba(5,11,31,0.88)]' : ''
        }`}
      >
        <Link href="/" className="flex items-center gap-2.5 min-w-0 shrink-0 rounded-full pr-2" aria-label="Abidjan Digital.ia — accueil">
          <span className="grid place-items-center w-10 h-10 rounded-full bg-white overflow-hidden shrink-0">
            <Image src="/logo-mark.jpg" alt="" width={40} height={40} className="object-cover" priority />
          </span>
          <span className="hidden min-[375px]:block font-semibold text-[15px] tracking-tight whitespace-nowrap text-white">
            Abidjan Digital<span className="font-normal text-white/60">.ia</span>
          </span>
        </Link>

        {/* Navigation ordinateur */}
        <nav className="hidden lg:flex items-center gap-0.5" aria-label="Navigation principale">
          {navLinks.map(({ href, label }) => {
            const active = isActive(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={`relative whitespace-nowrap px-3 py-2 rounded-full text-[13.5px] transition-colors ${
                  active ? 'text-white' : 'text-white/65 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-white/10 border border-white/10"
                    transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                  />
                )}
                <span className="relative">{label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <LangToggle lang={lang} setLang={setLang} />
          <Link href="/contact" className="btn btn-solid hidden xl:inline-flex !h-10 !px-4 !text-[13.5px]">
            {t.common.requestService}
          </Link>
          {/* Bouton menu téléphone */}
          <button
            type="button"
            className="lg:hidden grid place-items-center w-10 h-10 rounded-full border border-white/15 bg-white/5 text-white"
            onClick={() => setOpen(o => !o)}
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            aria-controls="menu-mobile"
          >
            <span className="relative block w-4 h-3">
              <span className={`absolute left-0 top-0 h-[1.5px] w-4 bg-current rounded transition-transform duration-300 ${open ? 'translate-y-[5.25px] rotate-45' : ''}`} />
              <span className={`absolute left-0 top-[5.25px] h-[1.5px] w-4 bg-current rounded transition-opacity duration-200 ${open ? 'opacity-0' : ''}`} />
              <span className={`absolute left-0 bottom-0 h-[1.5px] w-4 bg-current rounded transition-transform duration-300 ${open ? '-translate-y-[5.25px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </motion.div>

      {/* Menu téléphone plein écran */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            className="lg:hidden fixed inset-0 z-50 pointer-events-auto bg-[#050B1F]/85 backdrop-blur-2xl flex flex-col justify-center px-6 pt-24 pb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav className="flex flex-col" aria-label="Navigation mobile">
              {navLinks.map(({ href, label }, i) => (
                <motion.div
                  key={href}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.04 * i, ease: EASE }}
                >
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    className={`flex items-baseline gap-4 py-3 border-b border-white/10 text-[1.7rem] font-medium tracking-tight ${
                      isActive(href) ? 'text-white' : 'text-white/60'
                    }`}
                  >
                    <span className="text-xs font-mono text-white/35 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                    {label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: EASE }}
            >
              <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-solid w-full mt-8 !h-13">
                {t.common.requestService}
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
