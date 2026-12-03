import React, { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import PillNav, { PillNavItem } from '@/components/PillNav';
import GradualBlur from '@/components/GradualBlur';
import { getSectionAnchorElement, scrollToSection, smoothScrollToTop } from '@/lib/utils';

const SECTION_IDS = ['about', 'skills', 'fole', 'projects', 'hardware', 'teaching', 'contact'] as const;

const NAV_ITEMS: PillNavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'Skills', href: '/#skills' },
  { label: 'FOLE', href: '/#fole' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Hardware', href: '/#hardware' },
  { label: 'Teaching', href: '/#teaching' },
  { label: 'Contact', href: '/#contact' },
];

const RouterPillLink = React.forwardRef<
  HTMLAnchorElement,
  React.AnchorHTMLAttributes<HTMLAnchorElement> & { href?: string }
>(({ href = '/', children, ...rest }, ref) => (
  <a ref={ref} href={href} {...rest}>
    {children}
  </a>
));

RouterPillLink.displayName = 'RouterPillLink';

export const Navbar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeHref, setActiveHref] = useState<string>(() =>
    location.pathname.startsWith('/project') ? '/#projects' : '/'
  );

  const computeActiveHref = useCallback(() => {
    if (location.pathname !== '/') {
      return location.pathname.startsWith('/project') ? '/#projects' : '';
    }

    const docHeight = document.documentElement.scrollHeight;
    if (window.scrollY > 120 && window.innerHeight + window.scrollY >= docHeight - 24) {
      return '/#contact';
    }

    const anchorY = Math.min(200, window.innerHeight * 0.35);
    let current = '/';

    for (const id of SECTION_IDS) {
      const anchor = getSectionAnchorElement(id);
      if (!anchor) continue;
      const rect = anchor.getBoundingClientRect();
      if (rect.top <= anchorY && rect.bottom > 48) {
        current = `/#${id}`;
      }
    }

    return current;
  }, [location.pathname]);

  useEffect(() => {
    let rafId = 0;

    const sync = () => {
      rafId = 0;
      const next = computeActiveHref();
      setActiveHref((prev) => (prev === next ? prev : next));
    };

    const scheduleSync = () => {
      if (!rafId) rafId = requestAnimationFrame(sync);
    };

    sync();
    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync);

    // Re-sync once layout and ScrollTrigger pin-spacers settle
    const settleTimer = window.setTimeout(sync, 250);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer);
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
    };
  }, [computeActiveHref, location.hash]);

  const navigateToTarget = useCallback(
    (href: string, event: React.MouseEvent) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
        return;
      }

      event.preventDefault();
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
      const behavior: ScrollBehavior = reduced ? 'auto' : 'smooth';

      if (href === '/') {
        if (location.pathname !== '/') {
          navigate('/');
          return;
        }
        if (location.hash) {
          navigate('/', { replace: true });
        }
        smoothScrollToTop(0, behavior);
        setActiveHref('/');
        return;
      }

      if (href.startsWith('/#')) {
        const sectionId = href.slice(2);
        if (location.pathname !== '/') {
          navigate(href);
          return;
        }
        if (location.hash !== `#${sectionId}`) {
          window.history.replaceState(null, '', href);
        }
        scrollToSection(sectionId, behavior);
        setActiveHref(href);
        return;
      }

      navigate(href);
    },
    [location.hash, location.pathname, navigate]
  );

  const handleItemClick = useCallback(
    (item: PillNavItem, _index: number, event: React.MouseEvent) => {
      if (!item.href) return;
      navigateToTarget(item.href, event);
    },
    [navigateToTarget]
  );

  const handleLogoClick = useCallback(
    (event: React.MouseEvent) => {
      navigateToTarget('/', event);
    },
    [navigateToTarget]
  );

  const portfolioMark = (
    <span className="inline-flex items-center justify-center font-display font-bold text-xs tracking-tight text-current leading-none select-none">
      AK
    </span>
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none p-3 sm:p-5 flex justify-center">
      <div className="w-full max-w-7xl flex justify-center pointer-events-auto">
        <PillNav
          logo={portfolioMark}
          logoAlt="Adithya S. Kanholi"
          logoHref="/"
          items={NAV_ITEMS}
          activeHref={activeHref}
          onItemClick={handleItemClick}
          onLogoClick={handleLogoClick}
          linkComponent={RouterPillLink}
          theme="dark"
          layout="split"
          size="md"
          surface="glass"
          itemStyle="pill"
          hoverEffect="fill"
          indicator="dot"
          collapse="auto"
          barColor="rgba(18, 15, 23, 0.72)"
          ariaLabel="Main Navigation"
          menuOverlay={
            <GradualBlur
              position="bottom"
              height="6rem"
              strength={2}
              layers={8}
              curve="linear"
              exponential
              tint="rgba(18, 15, 23, 0.6)"
              autoHide
            />
          }
        />
      </div>
    </header>
  );
};

export default Navbar;
