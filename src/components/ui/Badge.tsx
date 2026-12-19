import type { ReactNode } from 'react';
import type { NodeTone } from '../../types/content';

interface BadgeProps {
  tone?: NodeTone;
  children: ReactNode;
}

export function Badge({ tone = 'ultramarine', children }: BadgeProps) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}
