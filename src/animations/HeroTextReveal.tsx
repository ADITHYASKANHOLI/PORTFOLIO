import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from './gsapSetup';
import TechText from '@/components/TechText';

interface HeroTextRevealProps {
  line1: string;
  line2: string;
  subheading: string;
  className?: string;
}

export const HeroTextReveal: React.FC<HeroTextRevealProps> = ({
  line1,
  line2,
  subheading,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLHeadingElement>(null);
  const line2Ref = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        line1Ref.current,
        { y: '100%', opacity: 0 },
        { y: '0%', opacity: 1, duration: 1.1, delay: 0.2 }
      )
      .fromTo(
        line2Ref.current,
        { y: '100%', opacity: 0 },
        { y: '0%', opacity: 1, duration: 1.1 },
        '-=0.8'
      )
      .fromTo(
        subRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9 },
        '-=0.6'
      );
    }, containerRef);

    return () => ctx.revert();
  }, [line1, line2]);

  return (
    <div ref={containerRef} className={`space-y-3 sm:space-y-4 ${className}`}>
      {/* Line 1 with mobile-readable wrapping typography and sm+ TechText */}
      <div className="overflow-hidden">
        <h1
          ref={line1Ref}
          className="relative w-full max-w-4xl"
        >
          <span className="block sm:hidden font-display text-[2.25rem] leading-[1.06] font-bold tracking-tight text-white">
            {line1}
          </span>
          <span className="hidden sm:inline sm:sr-only">{line1}</span>
          <div className="hidden sm:block w-full h-20 md:h-24 lg:h-28" aria-hidden="true">
            <TechText
              text={line1}
              fontSize={86}
              fontWeight={700}
              fontFamily='"Space Grotesk", sans-serif'
              color="#FFFFFF"
              accentColor="#D7DCE2"
              align="left"
              reach={150}
              softness={0.75}
              labels={true}
              clickKick={true}
              selection={true}
              className="w-full h-full"
            />
          </div>
        </h1>
      </div>

      {/* Line 2 with mobile-readable wrapping typography and sm+ TechText */}
      <div className="overflow-hidden">
        <h1
          ref={line2Ref}
          className="relative w-full max-w-4xl"
        >
          <span className="block sm:hidden font-display text-[2.25rem] leading-[1.06] font-bold tracking-tight text-[#D7DCE2]">
            {line2}
          </span>
          <span className="hidden sm:inline sm:sr-only">{line2}</span>
          <div className="hidden sm:block w-full h-20 md:h-24 lg:h-28" aria-hidden="true">
            <TechText
              text={line2}
              fontSize={86}
              fontWeight={700}
              fontFamily='"Space Grotesk", sans-serif'
              color="#D7DCE2"
              accentColor="#FFFFFF"
              align="left"
              reach={150}
              softness={0.75}
              labels={true}
              clickKick={true}
              selection={true}
              className="w-full h-full"
            />
          </div>
        </h1>
      </div>

      <p
        ref={subRef}
        className="font-sans text-base sm:text-xl md:text-2xl text-[#D7DCE2]/90 max-w-2xl font-light leading-editorial pt-2"
      >
        {subheading}
      </p>
    </div>
  );
};

