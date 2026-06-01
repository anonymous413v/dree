/**
 * Badge — Small label badge for section tags like "project management",
 * "financial management", "features", etc.
 *
 * Owner: Developer
 * Non-developers should not need to change this file.
 */

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export default function Badge({ children, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-block text-xs font-semibold uppercase tracking-widest text-accent ${className}`}
    >
      {children}
    </span>
  );
}
