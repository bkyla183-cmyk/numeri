import React from 'react';
import { BookOpen, ArrowLeft } from 'lucide-react';

interface Props {
  onBack: () => void;
  onNavigate: (view: 'home' | 'calculators' | 'categories' | 'blog' | 'contact' | 'about' | 'disclaimer') => void;
}

export const Methodology: React.FC<Props> = ({ onBack, onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors cursor-pointer nq-focus-ring rounded"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Home</span>
      </button>

      <div className="space-y-3 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
          <BookOpen className="w-4 h-4" />
          <span>Computational Methodology</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
          Numeriq Calculation Methodology &amp; Reference Standards
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
          How Numeriq structures published equations, 64-bit floating-point arithmetic, boundary handling, and primary reference sources across every domain.
        </p>
      </div>

      <section className="space-y-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          1. Arithmetic Precision &amp; Execution
        </h2>
        <p>
          All calculators run locally inside your browser using IEEE 754 double-precision arithmetic (~15–17 significant decimal digits). Intermediate steps retain full machine precision and round only for final display.
        </p>
      </section>

      <section className="space-y-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          2. Domain Standards &amp; Primary Sources
        </h2>
        <ul className="space-y-2 pl-5 list-disc">
          <li>
            <strong>Mathematics &amp; Geometry:</strong> Closed-form Euclidean mensuration, trigonometric identities, and algebraic definitions referenced against NIST Digital Library of Mathematical Functions (DLMF) and Wolfram MathWorld.
          </li>
          <li>
            <strong>Finance &amp; Tax:</strong> Declining-balance amortization, compounding periods, and published statutory schedules (IRS Revenue Procedures, HMRC, CRA, ATO, and CFPB disclosures) stamped with their active calendar year.
          </li>
          <li>
            <strong>Health &amp; Fitness:</strong> Standardized demographic equations (BMI, Mifflin-St Jeor, US Navy body fat, Karvonen heart rate) documented alongside explicit clinical limitations and non-medical advisory notices.
          </li>
          <li>
            <strong>Science &amp; Unit Conversions:</strong> Exact SI / BIPM conversion factors (NIST SP 811) and CODATA fundamental physical constants.
          </li>
        </ul>
      </section>

      <section className="space-y-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          3. Domain Boundaries &amp; Error Handling
        </h2>
        <p>
          Every tool checks non-numeric entries, zero divisors, negative square-root radicands, and invalid geometric conditions (such as triangle inequality violations) before returning outputs, preventing NaN or Infinity leaks.
        </p>
      </section>

      <div className="p-6 rounded-2xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Related Documentation
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Review domain disclaimers or report a formula edge case on Numeriq.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('about');
            }}
            className="nq-focus-ring px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-600 text-xs font-semibold text-slate-800 dark:text-slate-200"
          >
            About Numeriq
          </a>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('contact');
            }}
            className="nq-focus-ring px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold"
          >
            Report an Issue
          </a>
        </div>
      </div>
    </div>
  );
};
