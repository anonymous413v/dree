/**
 * Utility functions for the Dreelio website.
 * 
 * Owner: Developer
 * Non-developers should not need to change this file.
 */

/**
 * Merges class names, filtering out falsy values.
 * A lightweight alternative to clsx/classnames.
 */
export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

/**
 * Formats a price string for display.
 */
export function formatPrice(price: string | null, fallback: string = 'Free'): string {
  return price || fallback;
}
