import React from 'react';
import { BookOpenCheck, ArrowLeft } from 'lucide-react';
import { SHOW_REVIEWER_BOARD } from '../../config/features';

interface Props {
  onBack: () => void;
  onNavigate: (view: 'home' | 'about' | 'methodology' | 'disclaimer' | 'contact' | 'privacy') => void;
}

export const EditorialPolicy: React.FC<Props> = ({ onBack, onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Home</span>
      </button>

      <div className="space-y-3 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
          <BookOpenCheck className="w-4 h-4" />
          <span>Editorial Governance</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
          Editorial Policy
        </h1>
        <p className="text-xs text-slate-500 font-mono">
          Last Updated: December 5, 2026
        </p>
      </div>

      <div className="text-sm text-slate-700 dark:text-slate-300 space-y-6 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            1. How Calculators &amp; Explanations Are Written
          </h2>
          <p>
            Every calculator page on <strong>Numeriq</strong> pairs an interactive browser-based equation with a plain-language overview, explicit mathematical notation, variable definitions, a worked example using concrete numbers, common input mistakes, FAQs, and external references.
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Primary Source Preference:</strong> Formulas, statutory thresholds, and physical constants are sourced from public government agencies (IRS, CFPB, HMRC, CRA, ATO, CDC, NIH/NHLBI), standards bodies (NIST, ISO, IEEE, WHO), peer-reviewed literature, and neutral academic references.
            </li>
            <li>
              <strong>Formula-to-Example Consistency:</strong> Worked examples are checked against the same TypeScript engine executed in your browser so printed steps match default interactive outputs.
            </li>
            <li>
              <strong>No Unsubstantiated Claims:</strong> Explanations avoid promotional promises and explicitly note rounding behavior, unit conventions, and domain limits (such as division by zero, daylight saving transitions, or lunar calendar +/-1 day variations).
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            2. Review, Updates &amp; Corrections
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Scheduled Annual Updates:</strong> Time-sensitive calculators (such as tax brackets, contribution ceilings, and statutory allowances) are scheduled for annual review after official revenue publications take effect.
            </li>
            <li>
              <strong>Automated Testing:</strong> Calculator specifications run through automated boundary checks (empty, zero, negative, extreme values, and invalid text) and independent formula regression tests prior to release.
            </li>
            <li>
              <strong>Corrections Policy:</strong> Confirmed formula bugs, outdated statutory figures, or broken external references are corrected promptly and reflected in the page&apos;s updated date. Report any issue to{' '}
              <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
                editorial@dryrun.example.com
              </code>
              .
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            3. What Numeriq Tools Are Not
          </h2>
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 text-amber-950 dark:text-amber-200 space-y-1.5">
            <p>
              <strong>Numeriq is an educational and analytical reference library — not a licensed advisor.</strong>
            </p>
            <ul className="list-disc pl-5 space-y-1 text-xs">
              <li>Financial and tax tools are <strong>not</strong> personalized financial, investment, tax, mortgage underwriting, or legal advice.</li>
              <li>Health, nutrition, and pregnancy tools are <strong>not</strong> medical diagnoses, clinical prescriptions, or substitutes for a licensed physician or registered dietitian.</li>
              <li>Engineering, electrical, HVAC, and construction tools are <strong>not</strong> stamped structural blueprints or replacements for local building codes.</li>
            </ul>
          </div>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            4. Advertising Independence
          </h2>
          <p>
            When display advertising (such as Google AdSense) is enabled after domain approval, editorial formulas, reference links, and calculation outputs remain strictly independent of advertisers. Numeriq does not alter formulas or rank results for commercial sponsorship.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            5. Editorial Ownership{SHOW_REVIEWER_BOARD ? ' & Reviewer Attribution' : ''}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Pending pre-launch publication details — to be replaced with verified operator details before public launch:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-xs font-mono bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
            <li>Publisher / Legal Entity: DryRun Numeriq Media LLC</li>
            <li>Managing Editor: DryRun Managing Editor, Managing Editor</li>
            {SHOW_REVIEWER_BOARD && (
              <>
                <li>Finance &amp; Tax Reviewer: </li>
                <li>Health &amp; Fitness Reviewer: </li>
              </>
            )}
            <li>Editorial Contact: editorial@dryrun.example.com</li>
          </ul>
        </section>

        <p className="text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200 dark:border-slate-800">
          Related pages:{' '}
          <a href="/about" onClick={(e) => { e.preventDefault(); onNavigate('about'); }} className="text-indigo-600 dark:text-indigo-400 underline">About</a>
          {' · '}
          <a href="/methodology" onClick={(e) => { e.preventDefault(); onNavigate('methodology'); }} className="text-indigo-600 dark:text-indigo-400 underline">Methodology</a>
          {' · '}
          <a href="/disclaimer" onClick={(e) => { e.preventDefault(); onNavigate('disclaimer'); }} className="text-indigo-600 dark:text-indigo-400 underline">Disclaimers</a>
          {' · '}
          <a href="/privacy" onClick={(e) => { e.preventDefault(); onNavigate('privacy'); }} className="text-indigo-600 dark:text-indigo-400 underline">Privacy Policy</a>
          {' · '}
          <a href="/contact" onClick={(e) => { e.preventDefault(); onNavigate('contact'); }} className="text-indigo-600 dark:text-indigo-400 underline">Contact</a>
        </p>
      </div>
    </div>
  );
};
