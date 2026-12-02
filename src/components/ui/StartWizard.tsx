import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { getWizardRecommendation, wizardCopy, wizardGoals, wizardPersonas } from '../../data/home';
import { uiText } from '../../data/i18n';
import { ActionRowButton, ActionRowGroup } from './ActionRowButton';

type StepDirection = 'next' | 'prev';

export function StartWizard() {
  const { t } = useLanguage();
  const [personaId, setPersonaId] = useState<string | null>(null);
  const [goalId, setGoalId] = useState<string | null>(null);
  const [direction, setDirection] = useState<StepDirection>('next');
  const [animTick, setAnimTick] = useState(0);

  const recommendation = personaId && goalId ? getWizardRecommendation(personaId, goalId) : null;
  const stepKey = !personaId ? 'step1' : !goalId ? 'step2' : 'step3';
  const stepAnimClass =
    animTick > 0 ? (direction === 'next' ? 'carousel-slide-next' : 'carousel-slide-prev') : '';

  function selectPersona(id: string) {
    setDirection('next');
    setAnimTick((n) => n + 1);
    setPersonaId(id);
  }

  function selectGoal(id: string) {
    setDirection('next');
    setAnimTick((n) => n + 1);
    setGoalId(id);
  }

  function goBackToStep1() {
    setDirection('prev');
    setAnimTick((n) => n + 1);
    setPersonaId(null);
  }

  function goBackToStep2() {
    setDirection('prev');
    setAnimTick((n) => n + 1);
    setGoalId(null);
  }

  function resetWizard() {
    setDirection('prev');
    setAnimTick((n) => n + 1);
    setPersonaId(null);
    setGoalId(null);
  }

  return (
    <section
      aria-labelledby="wizard-heading"
      className="card-elevated overflow-hidden rounded-[24px]"
    >
      <div className="p-6 sm:p-8 sm:pb-6">
        <div className="space-y-1.5 pb-4">
          <h2 id="wizard-heading" className="text-2xl font-extrabold text-[var(--color-ink-primary)] sm:text-3xl">
            {t(wizardCopy.heading)}
          </h2>
          <p className="text-base text-[var(--color-ink-secondary)]">
            {t(wizardCopy.subheading)}
          </p>
        </div>

        <div className="overflow-hidden">
          <div key={`${stepKey}-${animTick}`} className={stepAnimClass}>
            {/* Step 1: Persona */}
            {!personaId ? (
              <div className="mt-2 space-y-3">
                <p className="text-sm font-bold text-[var(--color-brand-primary)]">
                  {t(wizardCopy.step1Title)}
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {wizardPersonas.map((p) => (
                    <article
                      key={p.id}
                      className="card-elevated card-elevated-interactive action-card rounded-[18px] bg-[var(--color-canvas)]"
                    >
                      <div className="action-card__body space-y-1.5 p-5">
                        <h3 className="text-base font-extrabold text-[var(--color-ink-primary)]">{t(p.label)}</h3>
                        <p className="text-sm text-[var(--color-ink-secondary)]">{t(p.description)}</p>
                      </div>
                      <ActionRowButton onClick={() => selectPersona(p.id)} tone="primary">
                        {t(uiText.selectOption)}
                      </ActionRowButton>
                    </article>
                  ))}
                </div>
              </div>
            ) : !goalId ? (
              /* Step 2: Goal */
              <div className="mt-2 space-y-3">
                <p className="text-sm font-bold text-[var(--color-brand-primary)]">
                  {t(wizardCopy.step2Title)}
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {wizardGoals.map((g) => (
                    <article
                      key={g.id}
                      className="card-elevated card-elevated-interactive action-card rounded-[18px] bg-[var(--color-canvas)]"
                    >
                      <div className="action-card__body space-y-1.5 p-5">
                        <h3 className="text-base font-extrabold text-[var(--color-ink-primary)]">{t(g.label)}</h3>
                        <p className="text-sm text-[var(--color-ink-secondary)]">{t(g.description)}</p>
                      </div>
                      <ActionRowButton onClick={() => selectGoal(g.id)} tone="primary">
                        {t(uiText.selectOption)}
                      </ActionRowButton>
                    </article>
                  ))}
                </div>
              </div>
            ) : recommendation ? (
              /* Step 3: Recommendation */
              <div className="mt-2 space-y-4">
                <p className="text-sm font-bold text-[var(--color-brand-primary)]">
                  {t(wizardCopy.resultTitle)}
                </p>

                <div className="action-card rounded-[20px] bg-[var(--color-brand-surface)] shadow-inner">
                  <div className="action-card__body p-5">
                    <h3 className="text-lg font-extrabold text-[var(--color-ink-primary)]">{t(recommendation.title)}</h3>
                    <ul className="mt-3 space-y-2 text-base leading-relaxed text-[var(--color-ink-primary)]">
                      {recommendation.steps.map((step, idx) => (
                        <li key={idx}>{t(step)}</li>
                      ))}
                    </ul>
                  </div>

                  {recommendation.secondaryActionLabel && recommendation.secondaryRoute ? (
                    <ActionRowGroup>
                      <ActionRowButton to={recommendation.primaryRoute} tone="primary">
                        {t(recommendation.primaryActionLabel)}
                      </ActionRowButton>
                      <ActionRowButton to={recommendation.secondaryRoute} tone="secondary">
                        {t(recommendation.secondaryActionLabel)}
                      </ActionRowButton>
                    </ActionRowGroup>
                  ) : (
                    <ActionRowButton to={recommendation.primaryRoute} tone="primary">
                      {t(recommendation.primaryActionLabel)}
                    </ActionRowButton>
                  )}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {/* Bottom Wizard Navigation Row when past Step 1 */}
      {personaId && !goalId ? (
        <ActionRowButton onClick={goBackToStep1} tone="secondary" leadingBack>
          {t(wizardCopy.backButton)}
        </ActionRowButton>
      ) : null}

      {personaId && goalId ? (
        <ActionRowGroup>
          <ActionRowButton onClick={goBackToStep2} tone="secondary" leadingBack>
            {t(wizardCopy.backButton)}
          </ActionRowButton>
          <ActionRowButton onClick={resetWizard} tone="secondary" leadingBack>
            {t(wizardCopy.resetButton)}
          </ActionRowButton>
        </ActionRowGroup>
      ) : null}
    </section>
  );
}
