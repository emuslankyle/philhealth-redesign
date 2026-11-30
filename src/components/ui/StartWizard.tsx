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
      className="card-elevated rounded-[24px] p-6 sm:p-8"
    >
      <div className="space-y-1.5 pb-4">
        <h2 id="wizard-heading" className="text-2xl font-extrabold text-[var(--color-ink-primary)] sm:text-3xl">
          {t(wizardCopy.heading)}
        </h2>
        <p className="text-base text-[var(--color-ink-secondary)]">
          {t(wizardCopy.subheading)}
        </p>
      </div>

      {/* Step 1: Persona */}
      {!personaId ? (
        <div className="mt-2 space-y-3">
          <p className="text-sm font-bold text-[var(--color-brand-primary)]">
            {t(wizardCopy.step1Title)}
          </p>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {wizardPersonas.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPersonaId(p.id)}
                className="btn-surface flex min-h-[72px] flex-col items-start justify-center rounded-[18px] px-5 py-4 text-left"
              >
                <span className="text-base font-extrabold text-[var(--color-ink-primary)]">{t(p.label)}</span>
                <span className="mt-1 text-sm text-[var(--color-ink-secondary)]">{t(p.description)}</span>
              </button>
            ))}
          </div>
        </div>
      ) : !goalId ? (
        /* Step 2: Goal */
        <div className="mt-2 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-bold text-[var(--color-brand-primary)]">
              {t(wizardCopy.step2Title)}
            </p>
            <button
              type="button"
              onClick={() => setPersonaId(null)}
              className="btn-surface inline-flex min-h-[44px] items-center gap-1 rounded-full px-4 text-sm font-bold"
            >
              <ChevronLeftIcon className="h-4 w-4" />
              <span>{t(wizardCopy.backButton)}</span>
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {wizardGoals.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setGoalId(g.id)}
                className="btn-surface flex min-h-[72px] flex-col items-start justify-center rounded-[18px] px-5 py-4 text-left"
              >
                <span className="text-base font-extrabold text-[var(--color-ink-primary)]">{t(g.label)}</span>
                <span className="mt-1 text-sm text-[var(--color-ink-secondary)]">{t(g.description)}</span>
              </button>
            ))}
          </div>
        </div>
      ) : recommendation ? (
        /* Step 3: Recommendation */
        <div className="mt-2 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-bold text-[var(--color-brand-primary)]">
              {t(wizardCopy.resultTitle)}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setGoalId(null)}
                className="btn-surface inline-flex min-h-[44px] items-center gap-1 rounded-full px-4 text-sm font-bold"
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
                className="btn-surface inline-flex min-h-[44px] items-center rounded-full px-4 text-sm font-bold"
              >
                {t(wizardCopy.resetButton)}
              </button>
            </div>
          </div>

          <div className="rounded-[20px] bg-[var(--color-brand-surface)] p-5 shadow-inner">
            <h3 className="text-lg font-extrabold text-[var(--color-ink-primary)]">{t(recommendation.title)}</h3>
            <ul className="mt-3 space-y-2 text-base leading-relaxed text-[var(--color-ink-primary)]">
              {recommendation.steps.map((step, idx) => (
                <li key={idx}>{t(step)}</li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to={recommendation.primaryRoute}
                className="btn-emerald inline-flex min-h-[44px] items-center rounded-full px-5 py-2.5 text-sm font-bold"
              >
                {t(recommendation.primaryActionLabel)}
              </Link>
              {recommendation.secondaryActionLabel && recommendation.secondaryRoute ? (
                <Link
                  to={recommendation.secondaryRoute}
                  className="btn-surface inline-flex min-h-[44px] items-center rounded-full px-5 py-2.5 text-sm font-bold"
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
