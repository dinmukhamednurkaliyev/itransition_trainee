import { ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { RoundPreparation, RoundReveal } from '../../shared/contracts';
import { Button } from '../appearance/components/Button';
import { verifyRoundCommitment } from './fair-play';
import styles from './FairPlay.module.css';

type FairPlayProperties = {
  preparation: RoundPreparation;
  reveal?: RoundReveal;
  computerMoveName?: string;
};

type VerificationState =
  | { status: 'idle' }
  | { status: 'checking' }
  | {
      status: 'finished';
      calculatedCommitment: string;
      isValid: boolean;
    }
  | { status: 'error' };

export function FairPlay({ preparation, reveal, computerMoveName }: FairPlayProperties) {
  const { t: translate } = useTranslation();
  const [verification, setVerification] = useState<VerificationState>({
    status: 'idle',
  });

  async function verify() {
    if (!reveal || verification.status === 'checking') {
      return;
    }

    setVerification({ status: 'checking' });

    try {
      const result = await verifyRoundCommitment(preparation, reveal);

      setVerification({
        status: 'finished',
        ...result,
      });
    } catch {
      setVerification({ status: 'error' });
    }
  }

  return (
    <section className={styles.fairPlay}>
      <header className={styles.heading}>
        <ShieldCheck className={styles.icon} aria-hidden="true" />

        <div className={styles.headingContent}>
          <h3 className={styles.title}>{translate('fairPlay.title')}</h3>

          <p className={styles.description}>
            {reveal ? translate('fairPlay.revealed') : translate('fairPlay.pending')}
          </p>
        </div>
      </header>

      <div className={styles.field}>
        <p className={styles.label}>{translate('fairPlay.commitment')}</p>

        <code className={styles.value}>{preparation.commitment}</code>
      </div>

      {reveal && (
        <>
          <Button
            disabled={verification.status === 'checking'}
            onClick={() => {
              void verify();
            }}
          >
            <ShieldCheck aria-hidden="true" />

            {verification.status === 'checking'
              ? translate('fairPlay.verifying')
              : translate('fairPlay.verify')}
          </Button>

          {verification.status === 'finished' && (
            <p className={styles.verification} data-valid={verification.isValid} role="status">
              {verification.isValid ? translate('fairPlay.verified') : translate('fairPlay.failed')}
            </p>
          )}

          {verification.status === 'error' && (
            <p className={styles.error} role="alert">
              {translate('fairPlay.error')}
            </p>
          )}

          <details className={styles.details}>
            <summary className={styles.summary}>{translate('fairPlay.details')}</summary>

            <div className={styles.detailsContent}>
              {computerMoveName !== undefined && (
                <div className={styles.field}>
                  <p className={styles.label}>{translate('game.computerMove')}</p>

                  <p className={styles.value}>{computerMoveName}</p>
                </div>
              )}

              <div className={styles.field}>
                <p className={styles.label}>{translate('fairPlay.computerMoveId')}</p>

                <code className={styles.value}>{reveal.computerMoveId}</code>
              </div>

              <div className={styles.field}>
                <p className={styles.label}>{translate('fairPlay.secretKey')}</p>

                <code className={styles.value}>{reveal.secretKey}</code>
              </div>

              {verification.status === 'finished' && (
                <div className={styles.field}>
                  <p className={styles.label}>{translate('fairPlay.calculatedCommitment')}</p>

                  <code className={styles.value}>{verification.calculatedCommitment}</code>
                </div>
              )}
            </div>
          </details>
        </>
      )}
    </section>
  );
}
