'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle, MapPin, Users, Zap } from 'lucide-react';
import PulseLink from '@/components/PulseLink';
import { CountUp, EASE, MaskLine, Reveal, RotatingWords, ScrollWords, SpotlightCard } from '@/components/motion';
import { useLanguage } from '@/context/LanguageContext';
import { APPS } from '@/lib/apps.config';

// Vidéos de fond gratuites (motionsites.ai/backgrounds) : la Terre vue de l'espace, puis un arc orange
const HERO_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260613_180732_a54afbf6-b30d-470e-861f-669871f09f67.mp4';
const CTA_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261021_005636_b3cfb8b5-d8a7-4627-b543-4194e24ab5b7.mp4';

const SERVICE_HREFS = ['/services#formations', '/services#infographies', '/services#sites-web'];
const SERVICE_IMAGES = [
  { src: '/realisations/formation-ia.jpg', w: 1600, h: 900, pos: 'center' },
  { src: '/realisations/business-ia-kit.jpg', w: 1080, h: 1080, pos: 'center 30%' },
  { src: '/realisations/sites-et-applications.jpg', w: 1400, h: 934, pos: 'center' },
];

const PROJECTS = [
  { link: 'https://carnet-djassa.vercel.app', image: '/projets/carnet-djassa.jpg' },
  { link: 'https://kaman-chantier.vercel.app', image: '/projets/kaman-chantier.jpg' },
  { link: 'https://ma-tontine-d2a32.web.app', image: '/projets/ma-tontine.jpg' },
];

const REASON_ICONS = [Zap, MapPin, Users, CheckCircle];

// Typographie française : espace insécable avant ? ! : ; (évite un « ? » seul en fin de titre)
const nbsp = (s: string) => s.replace(/ ([?!:;])/g, '\u00a0$1');

/* Vidéo de fond : apparaît en douceur une fois prête ; chargée seulement à l'approche si lazy */
function BackgroundVideo({
  src,
  lazy = false,
  className = '',
  shift = 0,
}: {
  src: string;
  lazy?: boolean;
  className?: string;
  /** décalage vertical de la vidéo, en % de sa hauteur */
  shift?: number;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [load, setLoad] = useState(!lazy);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!lazy || !ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: '400px' },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [lazy]);

  useEffect(() => {
    const v = ref.current;
    if (!v || !load) return;
    if (reduce) v.pause();
    else v.play().catch(() => {});
  }, [load, reduce]);

  return (
    <div className="absolute inset-0" style={shift ? { transform: `translateY(${shift}%) scale(${1 + Math.abs(shift) / 50})` } : undefined}>
    <video
      ref={ref}
      src={load ? src : undefined}
      autoPlay={!reduce}
      muted
      loop
      playsInline
      preload={lazy ? 'none' : 'auto'}
      aria-hidden="true"
      onCanPlay={() => setReady(true)}
      className={`absolute inset-0 w-full h-full object-cover transition-[opacity,transform] duration-[1800ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
        ready ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.06]'
      } ${className}`}
    />
    </div>
  );
}

function Eyebrow({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.25em] text-white/45">
      <span className="font-mono text-[#F4791F]">{index}</span>
      <span className="h-px w-8 bg-white/20" />
      {children}
    </p>
  );
}

function Sparkle({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2.6c.55 0 .88.55 1.08 2.1.62 4.7 1.52 5.6 6.22 6.22 1.55.2 2.1.53 2.1 1.08s-.55.88-2.1 1.08c-4.7.62-5.6 1.52-6.22 6.22-.2 1.55-.53 2.1-1.08 2.1s-.88-.55-1.08-2.1c-.62-4.7-1.52-5.6-6.22-6.22C3.15 12.88 2.6 12.55 2.6 12s.55-.88 2.1-1.08c4.7-.62 5.6-1.52 6.22-6.22.2-1.55.53-2.1 1.08-2.1Z" />
    </svg>
  );
}

export default function HomePage() {
  const { t } = useLanguage();
  const reduce = useReducedMotion();

  // Le contenu du haut s'efface et remonte légèrement quand on fait défiler
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%']);
  const heroFade = useTransform(scrollYProgress, [0, 0.75], [1, reduce ? 1 : 0]);

  const stats = [
    { value: 2, label: t.home.statCities },
    { value: 3, label: t.home.statExpertise },
    { value: APPS.length, label: t.home.statApps },
  ];

  const taglineWords = t.common.tagline.split(' ');

  const appear = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18, filter: 'blur(8px)' },
          animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
          transition: { duration: 1, delay, ease: EASE },
        };

  return (
    <div className="bg-[#050B1F] text-white">
      {/* ═════════ HERO ═════════ */}
      <section ref={heroRef} className="relative -mt-20 min-h-[100svh] flex flex-col overflow-hidden">
        <BackgroundVideo src={HERO_VIDEO} shift={9} />
        {/* voiles : lisibilité du menu en haut, fondu vers la section suivante en bas */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050B1F]/70 via-transparent to-transparent h-48" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050B1F] to-transparent" />
        <div className="grain" />

        <motion.div
          style={{ y: heroY, opacity: heroFade }}
          className="relative flex-1 flex flex-col items-center text-center px-5 pt-28 sm:pt-32 md:pt-36"
        >
          <motion.div {...appear(0.2)} className="glass inline-flex items-center gap-2.5 rounded-full pl-3 pr-4 py-1.5 text-[12.5px] text-white/85">
            <span className="live-dot" />
            {t.home.badge}
          </motion.div>

          <h1 className="mt-7 max-w-5xl font-medium tracking-[-0.045em] leading-[1.02] text-[clamp(2.4rem,6.4vw,5.6rem)]">
            <MaskLine delay={0.35}>
              {t.home.heroLead}{' '}
              <em className="font-serif font-normal italic tracking-[-0.02em] text-[1.06em] bg-gradient-to-b from-white to-[#9FB0D6] bg-clip-text text-transparent pr-[0.06em]">
                {t.home.heroAccent}
              </em>
            </MaskLine>
            <MaskLine delay={0.55}>
              <RotatingWords
                words={t.home.typewriter}
                wordClassName="bg-gradient-to-r from-[#ffb070] via-[#F4791F] to-[#ff9a4d] bg-clip-text text-transparent"
              />
            </MaskLine>
          </h1>

          <motion.p {...appear(0.85)} className="mt-6 max-w-[36rem] [text-shadow:0_1px_18px_rgba(5,11,31,0.9)] text-[15px] sm:text-[17px] leading-relaxed text-[#B9C6E6]">
            {t.home.description}
          </motion.p>

          <motion.div {...appear(1)} className="mt-9 flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <PulseLink href="/contact" className="btn btn-solid" pulseInterval={7000}>
              {t.common.requestService}
              <span className="btn-arrow">
                <ArrowRight size={15} strokeWidth={2.2} />
              </span>
            </PulseLink>
            <Link href="/services" className="btn btn-glass">
              {t.home.ctaServices}
            </Link>
          </motion.div>
        </motion.div>

        {/* bandeau de preuves, en bas du premier écran */}
        <div className="relative px-5 sm:px-10 pb-8 pt-14">
          <div className="max-w-[19rem] sm:max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 items-end">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                {...appear(1.15 + i * 0.12)}
                className={`flex items-baseline gap-3 justify-start sm:justify-center ${i === 0 ? 'sm:justify-start' : i === 2 ? 'sm:justify-end' : ''}`}
              >
                <CountUp to={s.value} className="text-3xl sm:text-4xl font-light tracking-tight min-w-[2.2ch] sm:min-w-0" />
                <span className="text-[13px] text-white/60 max-w-[17rem] text-left leading-snug">{s.label}</span>
              </motion.div>
            ))}
          </div>
          <div className="hidden md:flex justify-center mt-6">
            <span className="flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-white/40">
              <span className="scroll-cue relative block w-px h-8 bg-white/15 overflow-hidden" />
              {t.home.scrollHint}
            </span>
          </div>
        </div>
      </section>

      {/* ═════════ BANDEAU « APPRENEZ. AUTOMATISEZ. RÉUSSISSEZ. » ═════════ */}
      <section aria-label={t.common.tagline} className="marquee border-y border-white/10 py-6 sm:py-8 overflow-hidden">
        <div className="marquee-track" aria-hidden="true">
          {[0, 1].map(copy => (
            <div key={copy} className="flex items-center shrink-0">
              {[0, 1, 2].map(rep =>
                taglineWords.map((w, i) => (
                  <span key={`${copy}-${rep}-${i}`} className="flex items-center">
                    <span
                      className={`px-6 sm:px-10 text-[clamp(2.4rem,6vw,5rem)] font-medium tracking-[-0.04em] whitespace-nowrap ${
                        i === 1 ? 'font-serif italic font-normal text-[#F4791F]' : i === 2 ? 'text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.55)]' : 'text-white'
                      }`}
                    >
                      {w}
                    </span>
                    <Sparkle className="w-5 h-5 sm:w-7 sm:h-7 text-white/30 shrink-0" />
                  </span>
                )),
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ═════════ SERVICES ═════════ */}
      <section className="px-5 sm:px-8 py-24 sm:py-32">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-[1.2fr_1fr] gap-6 md:gap-16 items-end mb-12 sm:mb-16">
            <div>
              <Reveal>
                <Eyebrow index="01">{t.home.eyebrowServices}</Eyebrow>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="mt-5 text-[clamp(2.2rem,4.8vw,4rem)] font-medium tracking-[-0.04em] leading-[1.02]">
                  {t.home.servicesHeading}
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.16}>
              <p className="text-[#9FB0D6] text-base sm:text-lg leading-relaxed md:pb-2">{t.home.servicesSubtitle}</p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {t.home.services.map((s, i) => {
              const img = SERVICE_IMAGES[i];
              return (
                <Reveal key={s.title} delay={i * 0.1}>
                  <SpotlightCard className="h-full rounded-[28px] bg-[#0A1430] border border-white/[0.07]">
                    <Link href={SERVICE_HREFS[i]} className="group flex flex-col h-full rounded-[28px] overflow-hidden">
                      <div className="relative aspect-[16/11] overflow-hidden m-2 rounded-[22px]">
                        <Image
                          src={img.src}
                          alt={s.title}
                          width={img.w}
                          height={img.h}
                          sizes="(min-width: 768px) 33vw, 100vw"
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                          style={{ objectPosition: img.pos }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1430]/70 via-transparent to-transparent" />
                        <span className="absolute top-3 left-3 glass rounded-full px-3 py-1 text-[11px] font-mono text-white/85">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <div className="flex flex-col flex-1 px-6 pt-4 pb-6">
                        <h3 className="text-xl font-medium tracking-tight">{s.title}</h3>
                        <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#9FB0D6] flex-1">{s.description}</p>
                        <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white/80 group-hover:text-white transition-colors">
                          {t.common.learnMore.replace(/\s*→\s*$/, '')}
                          <span className="grid place-items-center w-7 h-7 rounded-full border border-white/15 transition-all duration-500 group-hover:bg-[#F4791F] group-hover:border-[#F4791F] group-hover:-rotate-45">
                            <ArrowRight size={14} />
                          </span>
                        </span>
                      </div>
                    </Link>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═════════ MANIFESTE + POURQUOI NOUS ═════════ */}
      <section className="px-5 sm:px-8 py-24 sm:py-32 border-t border-white/[0.07]">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <Eyebrow index="02">{t.home.eyebrowReasons}</Eyebrow>
          </Reveal>
          <ScrollWords
            text={t.home.reasonsSubtitle}
            className="mt-8 max-w-5xl text-[clamp(1.9rem,4.4vw,3.9rem)] font-medium tracking-[-0.035em] leading-[1.1]"
          />

          <h2 className="sr-only">{t.home.reasonsHeading}</h2>
          <ul className="mt-16 sm:mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-white/10">
            {t.home.reasons.map((r, i) => {
              const Icon = REASON_ICONS[i];
              return (
                <Reveal
                  as="li"
                  key={r.title}
                  delay={i * 0.08}
                  className="group relative pt-8 pb-10 sm:pr-8 border-b sm:border-b-0 border-white/10 lg:[&:not(:first-child)]:pl-8 lg:[&:not(:first-child)]:border-l sm:[&:nth-child(2n)]:pl-8 sm:[&:nth-child(2n)]:border-l"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid place-items-center w-11 h-11 rounded-full glass text-[#F4791F] transition-transform duration-500 group-hover:scale-110">
                      <Icon size={19} />
                    </span>
                    <span className="font-mono text-xs text-white/30">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="mt-7 text-lg font-medium tracking-tight">{r.title}</h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#9FB0D6]">{r.text}</p>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ═════════ PROJETS ═════════ */}
      <section className="px-5 sm:px-8 py-24 sm:py-32 border-t border-white/[0.07]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 sm:mb-16">
            <div>
              <Reveal>
                <Eyebrow index="03">{t.home.eyebrowProjects}</Eyebrow>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="mt-5 text-[clamp(2.2rem,4.8vw,4rem)] font-medium tracking-[-0.04em] leading-[1.02]">
                  {t.home.projectsHeading}
                </h2>
              </Reveal>
              <Reveal delay={0.14}>
                <p className="mt-4 max-w-md text-[#9FB0D6] text-base sm:text-lg leading-relaxed">{t.home.projectsSubtitle}</p>
              </Reveal>
            </div>
            <Reveal delay={0.2}>
              <Link href="/projets" className="btn btn-glass self-start">
                {t.home.viewAllProjects}
                <ArrowRight size={16} />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {t.home.projects.map((p, i) => {
              const meta = PROJECTS[i];
              return (
                <Reveal key={p.title} delay={i * 0.1}>
                  <a
                    href={meta.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block rounded-[28px] bg-[#0A1430] border border-white/[0.07] p-2 transition-colors duration-500 hover:border-white/20"
                  >
                    <div className="relative aspect-[960/560] rounded-[22px] overflow-hidden bg-white">
                      <Image
                        src={meta.image}
                        alt={p.title}
                        width={960}
                        height={520}
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                      />
                      <div className="absolute inset-0 bg-[#050B1F]/0 group-hover:bg-[#050B1F]/35 transition-colors duration-500" />
                      <span className="absolute right-3 bottom-3 grid place-items-center w-11 h-11 rounded-full bg-white text-[#050B1F] shadow-lg scale-75 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100 group-hover:opacity-100">
                        <ArrowUpRight size={18} />
                      </span>
                    </div>
                    <div className="px-4 pt-5 pb-4">
                      <h3 className="text-lg font-medium tracking-tight">{p.title}</h3>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-[#9FB0D6]">{p.description}</p>
                    </div>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═════════ APPEL À L'ACTION FINAL ═════════ */}
      <section className="relative overflow-hidden px-5 sm:px-8 pt-28 sm:pt-36 pb-40 sm:pb-56 text-center border-t border-white/[0.07]">
        <BackgroundVideo src={CTA_VIDEO} lazy className="object-[center_85%]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#050B1F] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050B1F] to-transparent" />
        <div className="grain" />
        <div className="relative max-w-3xl mx-auto">
          <Reveal>
            <h2 className="text-[clamp(2.4rem,6vw,5rem)] font-medium tracking-[-0.045em] leading-[1.02]">{nbsp(t.home.ctaFinalTitle)}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-[#B9C6E6] text-base sm:text-lg leading-relaxed max-w-xl mx-auto">{t.home.ctaFinalText}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <Link href="/contact" className="btn btn-solid mt-10 !h-14 !px-8 !text-base">
              {t.home.ctaFinalButton}
              <span className="btn-arrow">
                <ArrowRight size={15} strokeWidth={2.2} />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
