import { useTranslation } from 'react-i18next';

import type { Theme } from '../appearance/theme';
import styles from './AppearanceSettings.module.css';

type AppearanceSettingsProperties = {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
};

export function AppearanceSettings({ theme, onThemeChange }: AppearanceSettingsProperties) {
  const { t: translate, i18n } = useTranslation();

  return (
    <section className={styles.section} aria-labelledby="settings-appearance-title">
      <header className={styles.heading}>
        <h3 id="settings-appearance-title" className={styles.title}>
          {translate('settings.appearance')}
        </h3>

        <p className={styles.description}>{translate('settings.appearanceDescription')}</p>
      </header>

      <div className={styles.fields}>
        <label className={styles.field}>
          <span>{translate('settings.language')}</span>

          <select
            className={styles.select}
            value={i18n.resolvedLanguage === 'ru' ? 'ru' : 'en'}
            onChange={(event) => {
              void i18n.changeLanguage(event.currentTarget.value);
            }}
          >
            <option value="en">English</option>
            <option value="ru">Русский</option>
          </select>
        </label>

        <label className={styles.field}>
          <span>{translate('settings.theme')}</span>

          <select
            className={styles.select}
            value={theme}
            onChange={(event) => {
              const selectedTheme = event.currentTarget.value;

              if (selectedTheme === 'light' || selectedTheme === 'dark') {
                onThemeChange(selectedTheme);
              }
            }}
          >
            <option value="light">{translate('settings.lightTheme')}</option>
            <option value="dark">{translate('settings.darkTheme')}</option>
          </select>
        </label>
      </div>
    </section>
  );
}
