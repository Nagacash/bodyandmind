import React from 'react';
import { Link } from 'react-router-dom';
import { STUDIO_INFO, WINTER_OFFER } from '../data/studioData';
import { PillarType } from '../types';
import { ArrowRight, Check } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { SectionLabel } from '../components/ui/SectionLabel';
import { GlassPanel } from '../components/ui/GlassPanel';
import { RevealOnScroll } from '../components/ui/RevealOnScroll';
import { FaqStructuredData } from '../components/PageMeta';
import { getRouteSeo } from '../lib/seo';

const ANGEBOTE_HERO_IMAGE = '/images/beach1.webp';

const ANGEBOTE_FAQ = [
  {
    question: 'Was kostet das Winterangebot bei body & mind?',
    answer:
      'FLOW oder FORM: 24 Einheiten für 2.640 € (FLOW, 110 € pro Einheit) bzw. 2.880 € (FORM, 120 € pro Einheit). Gültig vom 01.12.2026 bis 15.01.2027. Alle Preise inkl. MwSt.',
  },
  {
    question: 'Kann ich ein Probetraining buchen?',
    answer: `Ja. Das Probetraining kostet ${WINTER_OFFER.trialPrice} €.`,
  },
  {
    question: 'Kann ich Recovery separat buchen?',
    answer: `Ja. Der Recovery Zirkel kostet ${WINTER_OFFER.recoveryPrice} € und ist auch ohne Training buchbar.`,
  },
  {
    question: 'Gibt es Gruppenkurse oder nur 1:1 Training?',
    answer:
      'body & mind bietet ausschließlich privates 1:1 Personal Training im Studio an der Rothenbaumchaussee 156 in Hamburg-Rotherbaum — diskret und ohne Gruppenkurse.',
  },
  {
    question: 'Wo befindet sich das Studio?',
    answer:
      'Das Studio liegt an der Rothenbaumchaussee 156, 20149 Hamburg (Stadtteil Rotherbaum) mit guter ÖPNV- und PKW-Anbindung.',
  },
];

interface AngebotePageProps {
  onOpenBooking: (pillar?: PillarType, optionName?: string, customSummary?: string) => void;
}

export const AngebotePage: React.FC<AngebotePageProps> = ({ onOpenBooking }) => {
  const { answerLead } = getRouteSeo('/angebote');

  return (
    <div className="page-section-gap page-shell max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 font-body">
      <div className="space-y-4">
        <PageHero
          badge="ANGEBOTE"
          title="Transparente Konditionen für höchste Qualität."
          description={answerLead ?? 'Klar strukturierte Angebote ohne versteckte Kosten.'}
          imageSrc={ANGEBOTE_HERO_IMAGE}
          imageAlt="Angebote – Premium Personal Training Hamburg"
        />
        <p className="text-xs text-accent font-medium px-4 sm:px-0">{STUDIO_INFO.pAngvTaxNote}</p>
      </div>

      <RevealOnScroll>
        <section className="space-y-8">
          <div className="max-w-2xl space-y-2">
            <SectionLabel>Winterangebot · {WINTER_OFFER.period}</SectionLabel>
            <h2 className="font-display text-2xl sm:text-3xl text-white font-normal uppercase">
              {WINTER_OFFER.headline}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {WINTER_OFFER.packages.map((pkg) => (
              <div key={pkg.id} className="rounded-3xl p-6 sm:p-8 glass-panel space-y-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <h3 className="font-display text-xl font-normal text-white uppercase">{pkg.name}</h3>
                  <div className="text-xs text-muted font-medium">{pkg.units} Einheiten</div>
                  <div className="pt-2 border-t border-white/10 space-y-1">
                    <div className="font-display text-3xl font-normal text-white tabular-nums">
                      {pkg.total.toLocaleString('de-DE')} €
                    </div>
                    <div className="text-xs text-muted">{pkg.pricePerUnit} € pro Einheit</div>
                  </div>
                  <ul className="space-y-2.5 pt-2 text-xs text-muted">
                    {WINTER_OFFER.tiers.map((t) => (
                      <li key={t.units} className="flex items-start justify-between gap-2">
                        <span>{t.units} Einheiten</span>
                        <span className="font-mono text-white tabular-nums">{t[pkg.pillar].toLocaleString('de-DE')} €</span>
                      </li>
                    ))}
                    <li className="flex items-start justify-between gap-2">
                      <span>{pkg.units} Einheiten</span>
                      <span className="font-mono text-white tabular-nums">{pkg.total.toLocaleString('de-DE')} €</span>
                    </li>
                  </ul>
                </div>
                <div className="pt-4 border-t border-white/10">
                  <button
                    onClick={() =>
                      onOpenBooking(pkg.pillar, `${pkg.name} Winterangebot`, `${pkg.name} Winterangebot: ${pkg.units} Einheiten = ${pkg.total} €`)
                    }
                    className="w-full bg-accent hover:bg-accent-hover text-white py-3 rounded-none text-xs font-bold uppercase tracking-wider transition-[background-color,border-color,color,box-shadow,transform,opacity] cursor-pointer active:scale-[0.98] flex items-center justify-center gap-2"
                  >
                    <span>Winterangebot anfragen</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <p className="text-sm text-muted">Der Ernährungsplan ist ab dem 8-Wochen-Programm bereits enthalten.</p>
        </section>
      </RevealOnScroll>

      <RevealOnScroll>
        <GlassPanel className="p-8 sm:p-12 space-y-8">
          <div className="max-w-2xl space-y-2">
            <SectionLabel>Einzeln buchbar</SectionLabel>
            <h2 className="font-display text-2xl sm:text-3xl text-white font-normal uppercase">
              Probetraining & Recovery
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 glass-panel space-y-4 flex flex-col justify-between">
              <div className="space-y-2">
                <h3 className="font-display text-lg text-white font-normal uppercase">Probetraining</h3>
                <div className="font-display text-3xl text-white tabular-nums">{WINTER_OFFER.trialPrice} €</div>
              </div>
              <button
                onClick={() => onOpenBooking('GENERAL', 'Probetraining')}
                className="w-full bg-[#0F0F0F] border border-[#222222] hover:bg-accent text-white py-3 rounded-none text-xs font-bold uppercase tracking-wider transition-[background-color,border-color,color,box-shadow,transform,opacity] cursor-pointer active:scale-[0.98]"
              >
                Probetraining sichern
              </button>
            </div>
            <div className="p-6 glass-panel space-y-4 flex flex-col justify-between">
              <div className="space-y-2">
                <h3 className="font-display text-lg text-white font-normal uppercase">Recovery Zirkel</h3>
                <div className="font-display text-3xl text-white tabular-nums">{WINTER_OFFER.recoveryPrice} €</div>
              </div>
              <button
                onClick={() => onOpenBooking('RECOVERY', 'Recovery Zirkel')}
                className="w-full bg-[#0F0F0F] border border-[#222222] hover:bg-accent text-white py-3 rounded-none text-xs font-bold uppercase tracking-wider transition-[background-color,border-color,color,box-shadow,transform,opacity] cursor-pointer active:scale-[0.98]"
              >
                Recovery buchen
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 text-xs font-bold uppercase tracking-[0.15em] text-accent">
            <Link to="/flow" className="hover:text-white transition-colors">Mehr zu FLOW →</Link>
            <Link to="/form" className="hover:text-white transition-colors">Mehr zu FORM →</Link>
            <Link to="/recovery" className="hover:text-white transition-colors">Mehr zu Recovery →</Link>
          </div>
        </GlassPanel>
      </RevealOnScroll>

      <RevealOnScroll>
        <section className="max-w-3xl mx-auto space-y-6" aria-labelledby="angebote-faq-heading">
          <SectionLabel>Häufige Fragen</SectionLabel>
          <h2 id="angebote-faq-heading" className="font-display text-2xl text-white font-normal uppercase">
            FAQ zu den Angeboten
          </h2>
          <div className="space-y-4">
            {ANGEBOTE_FAQ.map((item) => (
              <details key={item.question} className="glass-panel p-5 group">
                <summary className="font-display text-base text-white cursor-pointer list-none flex justify-between gap-4">
                  {item.question}
                  <span className="text-accent text-xs shrink-0">+</span>
                </summary>
                <p className="text-sm text-muted leading-relaxed mt-3 pt-3 border-t border-[#222222]">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      </RevealOnScroll>

      <FaqStructuredData items={ANGEBOTE_FAQ} />
    </div>
  );
};
