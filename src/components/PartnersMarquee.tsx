'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

const partners = [
  { name: '0G', src: '/logos/0G.png' },
  { name: 'Alchemy', src: '/logos/alchemy.jpg' },
  { name: 'Cambrian', src: '/logos/cambrian.png' },
  { name: 'Chaos Chain', src: '/logos/chaoschain.png' },
  { name: 'Circle', src: '/logos/circle.png' },
  { name: 'Dynamic', src: '/logos/dynamic.png' },
  { name: 'Epoch', src: '/logos/epoch.png' },
  { name: 'Hashgraph', src: '/logos/hashgraph.png' },
  { name: 'TrueNorth', src: '/logos/truenorth.jpg' },
];

interface LogoPillProps {
  partner: typeof partners[0];
}

function LogoPill({ partner }: LogoPillProps) {
  return (
    <div className="flex-shrink-0 flex items-center justify-center px-6 md:px-8 h-16 md:h-20">
      <div className="relative w-auto h-10 md:h-12 flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity duration-200">
        <Image
          src={partner.src}
          alt={partner.name}
          width={120}
          height={48}
          className="h-full w-auto object-contain"
          style={{ maxWidth: 'none' }}
        />
      </div>
    </div>
  );
}

export default function PartnersMarquee() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Duplicate partners array multiple times for seamless infinite loop
  // Using 3 copies ensures smooth looping without visible reset
  const duplicatedPartners = [...partners, ...partners, ...partners];

  return (
    <section 
      className={`relative w-full py-12 md:py-16 bg-gradient-to-b from-tem-cream-50 via-tem-cream-100 to-tem-grey-50 border-t border-slate-200/60 ${prefersReducedMotion ? '' : 'overflow-hidden'}`}
      aria-label="Trusted partners"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h3 className="text-sm md:text-base font-semibold text-tem-dark-1 tracking-wide uppercase">
            Our Trusted Partners
          </h3>
        </div>

        {prefersReducedMotion ? (
          /* Static grid layout for reduced motion */
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-9 gap-4 md:gap-6">
            {partners.map((partner, index) => (
              <LogoPill key={index} partner={partner} />
            ))}
          </div>
        ) : (
          /* Marquee container with fade masks */
          <div className="relative">
            {/* Left fade mask */}
            <div className="absolute left-0 top-0 bottom-0 w-24 md:w-32 bg-gradient-to-r from-tem-cream-50 via-tem-cream-50/80 to-transparent z-10 pointer-events-none" />
            
            {/* Right fade mask */}
            <div className="absolute right-0 top-0 bottom-0 w-24 md:w-32 bg-gradient-to-l from-tem-cream-50 via-tem-cream-50/80 to-transparent z-10 pointer-events-none" />

            {/* Marquee track */}
            <div className="marquee overflow-hidden">
              <div className="flex animate-marquee">
                {duplicatedPartners.map((partner, index) => (
                  <LogoPill key={`${partner.name}-${index}`} partner={partner} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

