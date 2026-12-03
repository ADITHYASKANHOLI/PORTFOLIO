import React from 'react';
import TechText from '@/components/TechText';

interface ResponsiveHeadingProps {
  text: string;
  fontSize?: number;
  maxWidthClass?: string;
  className?: string;
}

/**
 * Renders crisp wrapping HTML display typography on small phones (< 640px)
 * so multi-word headings remain legible without shrinking onto one canvas line,
 * while preserving the interactive TechText canvas on sm+ screens.
 */
export const ResponsiveHeading: React.FC<ResponsiveHeadingProps> = ({
  text,
  fontSize = 52,
  maxWidthClass = 'max-w-2xl',
  className = '',
}) => {
  return (
    <h2 className={`relative w-full ${maxWidthClass} ${className}`.trim()}>
      <span className="block sm:hidden font-display text-3xl leading-[1.1] font-bold tracking-tight text-white">
        {text}
      </span>
      <span className="hidden sm:inline sm:sr-only">{text}</span>
      <div className="hidden sm:block w-full h-20" aria-hidden="true">
        <TechText
          text={text}
          fontSize={fontSize}
          fontWeight={700}
          fontFamily='"Space Grotesk", sans-serif'
          color="#FFFFFF"
          accentColor="#D7DCE2"
          align="left"
          reach={130}
          labels={false}
          clickKick={true}
          className="w-full h-full"
        />
      </div>
    </h2>
  );
};
