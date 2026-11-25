import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { getWizardRecommendation, wizardCopy, wizardGoals, wizardPersonas } from '../../data/home';
import { ChevronLeftIcon } from './Icons';

export function StartWizard() {
  const { t } = useLanguage();
  const [personaId, setPersonaId] = useState<string | null>(null);
  const [goalId, setGoalId] = useState<string | null>(null);

  const recommendation = personaId && goalId ? getWizardRecommendation(personaId, goalId) : null;

  return (
    <section
      aria-labelledby="wizard-heading"
      className="rounded-[14px] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] p-5 sm:p-6"
    >
      <div className="border-b border-[var(--color-border-subtle)] pb-3">
        <span className="inline-block rounded-[6px] bg-[var(--color-accent-gold)] px-3 py-1 text-xs font-bold text-[var(--color-ink-primary)]">
          {t(wizardCopy.heading)}
        </span>
        <h2 id="wizard-heading" className="mt-2 text-xl font-bold text-[var(--color-ink-primary)]">
          {t(wizardCopy.subheading)}
        </h2>
      </div>

      {/* Step 1: Persona */}
      {!personaId ? (
        <div className="mt-4 space-y-3">
          <p className="text-sm font-bold text-[var(--color-brand-primary-hover)]">
            {t(wizardCopy.step1Title)}
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {wizardPersonas.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPersonaId(p.id)}
                className="pressable flex min-h-[56px] flex-col items-start justify-center rounded-[10px] border border-[var(--color-border-control)] bg-[var(--color-canvas)] px-4 py-3 text-left hover:border-[var(--color-brand-primary)] hover:bg-[var(--color-brand-surface)]"
              >
                <span className="text-base font-bold text-[var(--color-ink-primary)]">{t(p.label)}</span>
                <span className="mt-0.5 text-xs text-[var(--color-ink-secondary)]">{t(p.description)}</span>
              </button>
            ))}
          </div>
        </div>
      ) : !goalId ? (
        /* Step 2: Goal */
        <div className="mt-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-bold text-[var(--color-brand-primary-hover)]">
              {t(wizardCopy.step2Title)}
            </p>
            <button
              type="button"
              onClick={() => setPersonaId(null)}
              className="inline-flex min-h-[44px] items-center gap-1 rounded-[8px] border border-[var(--color-border-control)] px-3 text-sm font-bold text-[var(--color-ink-primary)] hover:bg-[var(--color-canvas)]"
            >
              <ChevronLeftIcon className="h-4 w-4" />
              <span>{t(wizardCopy.backButton)}</span>
            </button>
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {wizardGoals.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setGoalId(g.id)}
                className="pressable flex min-h-[56px] flex-col items-start justify-center rounded-[10px] border border-[var(--color-border-control)] bg-[var(--color-canvas)] px-4 py-3 text-left hover:border-[var(--color-brand-primary)] hover:bg-[var(--color-brand-surface)]"
              >
                <span className="text-base font-bold text-[var(--color-ink-primary)]">{t(g.label)}</span>
                <span className="mt-0.5 text-xs text-[var(--color-ink-secondary)]">{t(g.description)}</span>
              </button>
            ))}
          </div>
        </div>
      ) : recommendation ? (
        /* Step 3: Recommendation */
        <div className="mt-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-bold text-[var(--color-brand-primary-hover)]">
              {t(wizardCopy.resultTitle)}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setGoalId(null)}
                className="inline-flex min-h-[44px] items-center gap-1 rounded-[8px] border border-[var(--color-border-control)] px-3 text-sm font-bold text-[var(--color-ink-primary)] hover:bg-[var(--color-canvas)]"
              >
                <ChevronLeftIcon className="h-4 w-4" />
                <span>{t(wizardCopy.backButton)}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setPersonaId(null);
                  setGoalId(null);
                }}
                className="inline-flex min-h-[44px] items-center rounded-[8px] border border-[var(--color-border-control)] px-3 text-sm font-bold text-[var(--color-ink-primary)] hover:bg-[var(--color-canvas)]"
              >
                {t(wizardCopy.resetButton)}
              </button>
            </div>
          </div>

          <div className="rounded-[10px] border border-[var(--color-brand-primary)] bg-[var(--color-brand-surface)] p-4">
            <h3 className="text-lg font-bold text-[var(--color-ink-primary)]">{t(recommendation.title)}</h3>
            <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[var(--color-ink-primary)]">
              {recommendation.steps.map((step, idx) => (
                <li key={idx}>{t(step)}</li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                to={recommendation.primaryRoute}
                className="pressable inline-flex min-h-[44px] items-center rounded-[10px] bg-[var(--color-brand-primary)] px-4 py-2 text-sm font-bold text-white hover:bg-[var(--color-brand-primary-hover)]"
              >
                {t(recommendation.primaryActionLabel)}
              </Link>
              {recommendation.secondaryActionLabel && recommendation.secondaryRoute ? (
                <Link
                  to={recommendation.secondaryRoute}
                  className="pressable inline-flex min-h-[44px] items-center rounded-[10px] border border-[var(--color-border-control)] bg-[var(--color-surface)] px-4 py-2 text-sm font-bold text-[var(--color-ink-primary)] hover:bg-[var(--color-canvas)]"
                >
                  {t(recommendation.secondaryActionLabel)}
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
