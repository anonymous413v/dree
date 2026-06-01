/**
 * IntegrationIcon — Single integration logo circle with hover lift effect.
 *
 * Owner: Developer
 * Non-developers should not need to change this file.
 */
import Image from 'next/image';

interface IntegrationIconProps {
  src: string;
  alt: string;
}

export default function IntegrationIcon({ src, alt }: IntegrationIconProps) {
  return (
    <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-white border border-border flex items-center justify-center transition-all duration-200 hover:scale-110 hover:shadow-lg flex-shrink-0">
      <Image src={src} alt={alt} width={32} height={32} className="w-8 h-8" />
    </div>
  );
}
