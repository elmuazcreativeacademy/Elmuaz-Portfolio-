import { useCallback } from 'react';

export function useSmoothScroll(offset = 80) {
  const scrollTo = useCallback((e: React.MouseEvent<HTMLElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    
    if (!targetId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    
    const element = document.getElementById(targetId);
    
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      window.history.pushState(null, '', `#${targetId}`);
    }
  }, [offset]);

  return scrollTo;
}
