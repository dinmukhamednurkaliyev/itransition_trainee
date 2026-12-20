import type { ComponentPropsWithoutRef } from 'react';

import styles from './TextInput.module.css';

type TextInputProperties = Omit<ComponentPropsWithoutRef<'input'>, 'type'>;

export function TextInput({ className, ...properties }: TextInputProperties) {
  const classes = [styles.input, className].filter(Boolean).join(' ');

  return <input {...properties} type="text" className={classes} />;
}
