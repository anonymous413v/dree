/**
 * Custom 404 Page — Page not found with matching site design.
 * Has a subtle animated background element (floating keyframe).
 *
 * Owner: Developer
 * Non-developers should not need to change this file.
 */
import Link from 'next/link';
import Button from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Floating background element */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-30 animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-blue-200 rounded-full blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative text-center px-5 md:px-8">
        <p className="text-8xl md:text-9xl font-bold text-text-primary/10 mb-4">404</p>
        <h1 className="text-2xl md:text-3xl font-bold text-text-primary mb-4">
          Page not found
        </h1>
        <p className="text-base text-text-secondary mb-8 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Button href="/" variant="primary" size="lg">
          Back to Home
        </Button>
      </div>
    </div>
  );
}
