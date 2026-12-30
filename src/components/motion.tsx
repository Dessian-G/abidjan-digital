'use client';

// Briques d'animation partagées (framer-motion). Toutes respectent « réduire les animations ».

import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';

export const EASE = [0.16, 1, 0.3, 1] as const;

/* Apparition en fondu + montée + flou quand l'élément entre à l'écran */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as = 'div',
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: 'div' | 'li' | 'section' | 'span';
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </Tag>
  );
}

/* Ligne de titre qui monte depuis une fente (masque) */
export function MaskLine({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <span className={`block overflow-hidden pb-[0.12em] -mb-[0.12em] ${className ?? ''}`}>
      <motion.span
        className="block"
        initial={reduce ? false : { y: '105%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 1.1, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/* Expressions qui se remplacent en fondu flou, sans faire bouger la mise en page :
   toutes les expressions sont empilées dans la même case, la plus longue fixe la taille. */
export function RotatingWords({
  words,
  interval = 2800,
  className,
  wordClassName,
  style,
}: {
  words: string[];
  interval?: number;
  className?: string;
  wordClassName?: string;
  style?: CSSProperties;
}) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || words.length < 2) return;
    const id = setInterval(() => setI(n => (n + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval, reduce]);

  return (
    <span className={`inline-grid ${className ?? ''}`} style={style} aria-live="polite">
      {words.map((w, n) => (
        <motion.span
          key={w}
          aria-hidden={n !== i}
          className={`[grid-area:1/1] whitespace-normal ${wordClassName ?? ''}`}
          initial={false}
          animate={
            n === i
              ? { opacity: 1, y: '0em', filter: 'blur(0px)' }
              : { opacity: 0, y: n === (i + words.length - 1) % words.length ? '-0.35em' : '0.35em', filter: 'blur(10px)' }
          }
          transition={{ duration: 0.75, ease: EASE }}
        >
          {w}
        </motion.span>
      ))}
    </span>
  );
}

/* Compteur qui monte jusqu'à la valeur quand il devient visible */
export function CountUp({ to, className }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const mv = useMotionValue(0);
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(mv, to, { duration: 1.6, ease: EASE, onUpdate: v => setVal(Math.round(v)) });
    return () => controls.stop();
  }, [inView, to, reduce, mv]);

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ''}`}>
      {reduce ? to : val}
    </span>
  );
}

/* Carte dont le liseré s'allume là où se trouve le curseur */
export function SpotlightCard({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <div ref={ref} onPointerMove={onMove} className={`spotlight ${className ?? ''}`}>
      {children}
    </div>
  );
}

/* Phrase dont les mots passent du gris au blanc au rythme du défilement */
function ScrollWord({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.25em]">
      {word}
    </motion.span>
  );
}

export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = text.split(' ');

  if (reduce) return <p className={className}>{text}</p>;

  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <ScrollWord key={`${w}-${i}`} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
      ))}
    </p>
  );
}
