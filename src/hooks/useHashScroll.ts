'use client';

import { useEffect } from 'react';

export function useHashScroll() {
  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash;
      if (hash) {
        setTimeout(() => {
          const element = document.querySelector(hash);
          if (element) {
            element.scrollIntoView({ behavior: 'auto', block: 'start' });
          }
        }, 0);
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    scrollToHash();
    window.addEventListener('popstate', scrollToHash);
    window.addEventListener('hashchange', scrollToHash);
    return () => {
      window.removeEventListener('popstate', scrollToHash);
      window.removeEventListener('hashchange', scrollToHash);
    };
  }, []);
}
