import { useLanguage } from '../context/LanguageContext';

export function LanguageSwitch() {
  const { language, setLanguage, copy } = useLanguage();

  return (
    <div className="language-switch" role="group" aria-label={copy.langLabel}>
      <button
        type="button"
        lang="en"
        aria-pressed={language === 'en'}
        onClick={() => setLanguage('en')}
      >
        EN
      </button>
      <button
        type="button"
        lang="gu"
        aria-pressed={language === 'gu'}
        onClick={() => setLanguage('gu')}
      >
        ગુજ
      </button>
    </div>
  );
}
