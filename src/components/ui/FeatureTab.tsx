/**
 * FeatureTab — Pill-shaped tab button used inside feature sections.
 * Active state has a bottom border/highlight.
 *
 * Owner: Developer
 * Non-developers should not need to change this file.
 */

import { cn } from '@/lib/utils';

interface FeatureTabProps {
  label: string;
  isActive: boolean;
  onClick?: () => void;
}

export default function FeatureTab({ label, isActive, onClick }: FeatureTabProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-200',
        isActive
          ? 'bg-primary text-white'
          : 'bg-surface text-text-secondary hover:text-text-primary hover:bg-white'
      )}
    >
      {label}
    </button>
  );
}
