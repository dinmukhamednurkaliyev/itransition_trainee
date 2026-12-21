import { Settings } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { IconButton } from './appearance/components/IconButton';
import { applyTheme } from './appearance/theme';
import type { Theme } from './appearance/theme';
import { Game } from './game/Game';
import { defaultMoves } from './game/types';
import type { GameMove } from './game/types';
import { SettingsDialog } from './settings/SettingsDialog';
import styles from './App.module.css';

export default function App() {
  const { t: translate } = useTranslation();
  const [moves, setMoves] = useState(defaultMoves);
  const [theme, setTheme] = useState<Theme>('light');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [configurationVersion, setConfigurationVersion] = useState(0);

  function changeTheme(newTheme: Theme) {
    applyTheme(newTheme);
    setTheme(newTheme);
  }

  function applySettings(newMoves: GameMove[]) {
    if (newMoves === moves) {
      return;
    }

    setMoves(newMoves);
    setConfigurationVersion((currentVersion) => currentVersion + 1);
  }

  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.title}>{translate('game.title')}</h1>

        <IconButton
          icon={Settings}
          label={translate('settings.title')}
          onClick={() => setIsSettingsOpen(true)}
        />
      </header>

      <main className={styles.content}>
        <Game key={configurationVersion} moves={moves} />
      </main>

      <footer className={styles.footer}>
        <p>{translate('footer.description')}</p>
      </footer>

      {isSettingsOpen && (
        <SettingsDialog
          moves={moves}
          theme={theme}
          onThemeChange={changeTheme}
          onApply={applySettings}
          onClose={() => setIsSettingsOpen(false)}
        />
      )}
    </>
  );
}
