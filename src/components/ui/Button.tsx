/**
 * Button — Reusable button component with primary and ghost variants.
 * Has a hover fill animation and optional arrow icon.
 *
 * Owner: Developer
 * Non-developers should not need to change this file.
 */
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: 'primary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  showArrow?: boolean;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  ariaLabel?: string;
}

export default function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  showArrow = false,
  className = '',
  onClick,
  type = 'button',
  ariaLabel,
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 font-medium rounded-full transition-all duration-250 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';

  const variants = {
    primary:
      'bg-primary text-white hover:bg-primary-hover hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]',
    ghost:
      'bg-surface text-text-primary border border-border hover:bg-white hover:shadow-md hover:scale-[1.02] active:scale-[0.98]',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  const classes = cn(baseStyles, variants[variant], sizes[size], className);

  const content = (
    <>
      {children}
      {showArrow && (
        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={cn('group', classes)} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={cn('group', classes)}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
