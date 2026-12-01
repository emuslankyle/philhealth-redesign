import type { MouseEvent } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { uiText } from '../../data/i18n';

export function SkipLink() {
  const { t } = useLanguage();

  function handleSkip(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    const mainEl = document.getElementById('main-content');
    if (mainEl) {
      mainEl.focus({ preventScroll: false });
      mainEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <a href="#main-content" onClick={handleSkip} className="skip-link">
      {t(uiText.skipToContent)}
    </a>
  );
}
