'use client';

import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Mail } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  const linkCls = 'text-white/55 hover:text-white transition-colors';

  return (
    <footer className="relative overflow-hidden bg-[#050B1F] text-white border-t border-white/[0.07] pt-16 sm:pt-20">
      {/* Téléphone : 2 colonnes (marque et contact en pleine largeur) · tablette : marque au-dessus + 3 colonnes · ordinateur : 4 colonnes */}
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1.2fr] gap-8 sm:gap-10">
        {/* Marque */}
        <div className="col-span-2 sm:col-span-3 lg:col-span-1">
          <div className="flex items-center gap-3 mb-5">
            <span className="grid place-items-center w-11 h-11 rounded-full bg-white overflow-hidden shrink-0">
              <Image src="/logo-mark.jpg" alt="" width={44} height={44} className="object-cover" />
            </span>
            <span className="font-semibold text-lg tracking-tight">
              Abidjan Digital<span className="font-normal text-white/55">.ia</span>
            </span>
          </div>
          <p className="font-serif italic text-xl text-white/85 mb-3">{t.common.tagline}</p>
          <p className="text-sm text-white/45 leading-relaxed max-w-xs">{t.footer.description}</p>
        </div>

        {/* Services */}
        <div>
          <h4 className="mb-4 text-[11px] font-medium uppercase tracking-[0.25em] text-[#F4791F]">{t.footer.servicesHeading}</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/services#formations" className={linkCls}>{t.footer.services.formations}</Link></li>
            <li><Link href="/services#infographies" className={linkCls}>{t.footer.services.infographies}</Link></li>
            <li><Link href="/services#sites-web" className={linkCls}>{t.footer.services.sitesWeb}</Link></li>
          </ul>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="mb-4 text-[11px] font-medium uppercase tracking-[0.25em] text-[#F4791F]">{t.footer.navHeading}</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/" className={linkCls}>{t.nav.home}</Link></li>
            <li><Link href="/services" className={linkCls}>{t.nav.services}</Link></li>
            <li><Link href="/projets" className={linkCls}>{t.nav.projects}</Link></li>
            <li><Link href="/guides" className={linkCls}>{t.nav.guides}</Link></li>
            <li><Link href="/a-propos" className={linkCls}>{t.nav.about}</Link></li>
            <li><Link href="/contact" className={linkCls}>{t.nav.contact}</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="col-span-2 sm:col-span-1">
          <h4 className="mb-4 text-[11px] font-medium uppercase tracking-[0.25em] text-[#F4791F]">{t.footer.contactHeading}</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <Mail size={15} className="mt-0.5 shrink-0 text-[#4FB52B]" />
              <a href="mailto:abidjandigital.ia@gmail.com" className={`${linkCls} [overflow-wrap:anywhere]`}>
                abidjandigital.ia@gmail.com
              </a>
            </li>
            <li className="flex items-start gap-2.5 text-white/55">
              <MapPin size={15} className="mt-0.5 shrink-0 text-[#4FB52B]" />
              <span>{t.footer.locationUS}</span>
            </li>
            <li className="flex items-start gap-2.5 text-white/55">
              <MapPin size={15} className="mt-0.5 shrink-0 text-[#4FB52B]" />
              <span>{t.footer.locationCI}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 mt-14 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row gap-2 justify-between text-xs text-white/35">
        <span>© {new Date().getFullYear()} Abidjan Digital.ia — {t.footer.rights}</span>
        <span>Fort Worth · Abidjan</span>
      </div>

      {/* Grand nom de marque en filigrane, coupé par le bas de la page */}
      <div aria-hidden="true" className="relative select-none pointer-events-none mt-6 -mb-[0.22em] text-center leading-none">
        <span className="block whitespace-nowrap font-semibold tracking-[-0.06em] text-[clamp(3rem,13.5vw,12.5rem)] bg-gradient-to-b from-white/[0.12] to-white/[0.01] bg-clip-text text-transparent">
          Abidjan Digital
        </span>
      </div>
    </footer>
  );
}
