import React, { useEffect, useState } from 'react';
import { HeroContent } from '@/types';
import CRTWarp from '@/components/CRTWarp';
import { HeroTextReveal } from '@/animations/HeroTextReveal';
import { LiquidActionButton, LiquidGlassPanel } from '@/components/ui';
import { scrollToSection } from '@/lib/utils';
import { ArrowDown, Terminal, Sparkles, Layers } from 'lucide-react';

interface HeroSectionProps {
  content: HeroContent;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ content }) => {
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [crtError, setCrtError] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const showStaticBackground = reducedMotion || crtError;

  const scrollTo = (id: string) => {
    scrollToSection(id, reducedMotion ? 'auto' : 'smooth');
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-[100svh] flex flex-col justify-between pt-24 sm:pt-32 pb-12 sm:pb-16 px-4 sm:px-6 md:px-12 lg:px-16 bg-[#120f17] text-white overflow-x-clip"
    >
      {/* Absolute Background Layer: CRTWarp or static #120f17 fallback */}
      <div
        aria-hidden="true"
        data-hero-background={showStaticBackground ? 'static' : 'crt-warp'}
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-[#120f17]"
      >
        {!showStaticBackground && (
          <>
            <CRTWarp
              color="#c755f7"
              backgroundColor="#120f17"
              mask="aperture"
              curvature={0.25}
              persistence={0.4}
              className="w-full h-full"
              onInitError={() => setCrtError(true)}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#120f17]/60 via-[#120f17]/40 to-[#120f17]/80" />
          </>
        )}
      </div>

      {/* Content Layer (position: relative, z-index: 1) */}
      <div className="relative z-[1] w-full max-w-7xl mx-auto flex flex-col justify-between flex-1 gap-6">
        {/* Top Metadata Pill */}
        <div className="max-w-full">
          <LiquidGlassPanel
            variant="clear"
            intensity={4}
            thickness={1}
            radius="20px"
            padding="6px 14px"
            className="inline-flex items-center gap-2.5 text-xs font-mono text-[#E6E9EE] max-w-full"
          >
            <span className="w-2 h-2 shrink-0 rounded-full bg-white animate-pulse" />
            <span className="text-[#E6E9EE] font-medium tracking-wide leading-snug break-words">
              {content.status_badge || 'Adithya S. Kanholi • CEV'}
            </span>
          </LiquidGlassPanel>
        </div>

        {/* Main Headline & Supporting Reveal */}
        <div className="my-auto py-4 sm:py-8">
          <HeroTextReveal
            line1={content.title_line_1 || "Engineering Ideas."}
            line2={content.title_line_2 || "Building Experiences."}
            subheading={content.subheading || "An engineering student exploring software, hardware, and the things we can learn by building."}
          />

          {/* Action CTAs with Optical Liquid Glass */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-6 sm:pt-8">
            <LiquidActionButton
              variant="glass"
              size="lg"
              intensity={5}
              thickness={2}
              shimmer
              onClick={() => scrollTo('projects')}
              className="w-full sm:w-auto min-h-[48px] justify-center font-mono text-xs font-semibold tracking-technical uppercase text-white shadow-2xl"
              aria-label="Explore My Work"
            >
              <span className="flex items-center justify-center gap-2">
                <span>{content.cta_work || "Explore My Work"}</span>
                <ArrowDown className="w-4 h-4 shrink-0" />
              </span>
            </LiquidActionButton>

            <LiquidActionButton
              variant="clear"
              size="lg"
              intensity={4}
              thickness={1}
              onClick={() => scrollTo('contact')}
              className="w-full sm:w-auto min-h-[48px] justify-center font-mono text-xs tracking-technical uppercase text-[#E6E9EE] hover:text-white"
              aria-label="Get in Touch"
            >
              <span className="flex items-center justify-center gap-2">
                <Terminal className="w-4 h-4 shrink-0 text-[#E6E9EE]" />
                <span>{content.cta_contact || "Get in Touch"}</span>
              </span>
            </LiquidActionButton>
          </div>
        </div>

        {/* Bottom Technical Identity Strip */}
        <div className="pt-6 sm:pt-8 border-t border-white/15 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 text-xs font-mono text-[#D7DCE2]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <span className="flex items-center gap-1.5 text-white">
              <Layers className="w-3.5 h-3.5 shrink-0" />
              <span>DISCIPLINES:</span>
            </span>
            <span className="text-white/95">Embedded Systems</span>
            <span className="text-white/30" aria-hidden="true">•</span>
            <span className="text-white/95">Python & Backend</span>
            <span className="text-white/30" aria-hidden="true">•</span>
            <span className="text-white/95">Peer Education</span>
          </div>

          <div className="flex items-center gap-2 text-[#D7DCE2]">
            <Sparkles className="w-3 h-3 shrink-0 text-white" />
            <span>CEV Vadakara // Kerala, India</span>
          </div>
        </div>
      </div>
    </section>
  );
};
