import { useLanguage } from '../../context/LanguageContext';
import { uiText } from '../../data/i18n';

export function SkipLink() {
  const { t } = useLanguage();
  return (
    <a href="#main-content" className="skip-link">
      {t(uiText.skipToContent)}
    </a>
  );
}
