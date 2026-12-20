import type { LucideIcon } from 'lucide-react';
import type { ComponentProps } from 'react';

import { Button } from './Button';
import styles from './Button.module.css';

type IconButtonProperties = Omit<ComponentProps<typeof Button>, 'children' | 'aria-label'> & {
  icon: LucideIcon;
  label: string;
  size?: 'regular' | 'compact';
};

export function IconButton({
  icon: Icon,
  label,
  size = 'regular',
  variant = 'ghost',
  className,
  ...properties
}: IconButtonProperties) {
  const classes = [styles.iconOnly, size === 'compact' ? styles.compact : undefined, className]
    .filter(Boolean)
    .join(' ');

  return (
    <Button {...properties} variant={variant} className={classes} aria-label={label}>
      <Icon size={size === 'compact' ? 12 : 24} aria-hidden="true" />
    </Button>
  );
}
