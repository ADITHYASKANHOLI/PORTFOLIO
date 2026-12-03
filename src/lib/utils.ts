import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { getActiveLenis } from '@/animations/useSmoothScroll';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')        // Replace spaces with -
    .replace(/[^\w\-]+/g, '')    // Remove all non-word chars
    .replace(/\-\-+/g, '-')      // Replace multiple - with single -
    .replace(/^-+/, '')          // Trim - from start of text
    .replace(/-+$/, '');         // Trim - from end of text
}

export function formatDate(dateString: string | null): string {
  if (!dateString) return '';
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return dateString;
  }
}

export function getSectionAnchorElement(id: string): HTMLElement | null {
  if (typeof document === 'undefined') return null;
  const el = document.getElementById(id);
  if (!el) return null;
  return el.parentElement?.classList.contains('pin-spacer') ? el.parentElement : el;
}

export function smoothScrollToTop(top: number, behavior: ScrollBehavior = 'smooth'): void {
  if (typeof window === 'undefined') return;
  const lenis = getActiveLenis();
  if (lenis && behavior === 'smooth') {
    lenis.scrollTo(top, { duration: 0.65 });
    return;
  }
  window.scrollTo({ top, behavior });
}

export function scrollToSection(id: string, behavior: ScrollBehavior = 'smooth'): boolean {
  const anchor = getSectionAnchorElement(id);
  if (!anchor) return false;
  const lenis = getActiveLenis();
  if (lenis && behavior === 'smooth') {
    lenis.scrollTo(anchor, { duration: 0.65 });
    return true;
  }
  const top = anchor.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top, behavior });
  return true;
}

