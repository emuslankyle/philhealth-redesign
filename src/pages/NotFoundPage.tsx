import { PageHeroBanner } from '../components/layout/PageHeroBanner';
import { ActionRowButton, ActionRowStack } from '../components/ui/ActionRowButton';
import { useLanguage } from '../context/LanguageContext';

export function NotFoundPage() {
  const { lang } = useLanguage();

  return (
    <div>
      <PageHeroBanner
        breadcrumbs={[
          { label: { en: 'Home', fil: 'Tahanan' }, to: '/' },
          { label: { en: 'Page Not Found', fil: 'Hindi Nahanap ang Pahina' } },
        ]}
        title={lang === 'fil' ? 'Hindi Nahanap ang Pahina (404)' : 'Page Not Found (404)'}
        subtitle={
          lang === 'fil'
            ? 'Paumanhin, hindi makita ang pahinang hinahanap mo. Puwede kang bumalik sa pangunahing pahina o pumili ng seksyon sa ibaba.'
            : 'Sorry, we could not find the page you requested. Return to the Home page or choose one of our main sections below.'
        }
      />

      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="card-elevated action-card overflow-hidden rounded-[24px]">
          <div className="action-card__body p-6 sm:p-8">
            <p className="max-w-[65ch] text-base leading-relaxed text-[var(--color-ink-primary)]">
              {lang === 'fil'
                ? 'Gamitin ang search bar sa itaas o buksan ang alinman sa mga pangunahing pahina ng PhilHealth Portal.'
                : 'Use the search bar above or open one of the primary PhilHealth Portal sections.'}
            </p>
          </div>

          <ActionRowStack>
            <ActionRowButton to="/" tone="primary">
              {lang === 'fil' ? 'Bumalik sa Tahanan (Home)' : 'Return to Home'}
            </ActionRowButton>
            <ActionRowButton to="/benefits" tone="secondary">
              {lang === 'fil' ? 'Mga Benepisyo' : 'Benefits'}
            </ActionRowButton>
            <ActionRowButton to="/members" tone="secondary">
              {lang === 'fil' ? 'Mga Miyembro' : 'Members'}
            </ActionRowButton>
            <ActionRowButton to="/partners/collecting" tone="secondary">
              {lang === 'fil' ? 'Collecting Partners' : 'Collecting Partners'}
            </ActionRowButton>
            <ActionRowButton to="/online-services" tone="secondary">
              {lang === 'fil' ? 'Serbisyong Online' : 'Online Services'}
            </ActionRowButton>
          </ActionRowStack>
        </div>
      </div>
    </div>
  );
}
