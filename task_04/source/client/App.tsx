import { Settings } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { IconButton } from './appearance/components/IconButton';
import { Game } from './game/Game';
import { defaultMoves } from './game/types';
import type { GameMove } from './game/types';
import { SettingsDialog } from './settings/SettingsDialog';
import styles from './App.module.css';

export default function App() {
  const { t: translate } = useTranslation();
  const [moves, setMoves] = useState(defaultMoves);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [configurationVersion, setConfigurationVersion] = useState(0);

  function applySettings(newMoves: GameMove[]) {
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
          onApply={applySettings}
          onClose={() => setIsSettingsOpen(false)}
        />
      )}
    </>
  );
}
