import type { ComponentPropsWithRef } from 'react';

import styles from './Button.module.css';

type ButtonProperties = ComponentPropsWithRef<'button'> & {
  variant?: 'primary' | 'secondary' | 'ghost';
  tone?: 'default' | 'danger';
};

export function Button({
  variant = 'secondary',
  tone = 'default',
  type = 'button',
  className,
  ...properties
}: ButtonProperties) {
  const classes = [
    styles.button,
    styles[variant],
    tone === 'danger' ? styles.danger : undefined,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return <button {...properties} type={type} className={classes} />;
}
