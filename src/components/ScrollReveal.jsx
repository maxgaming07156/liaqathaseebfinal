"use client";

import { useEffect } from 'react';

/**
 * ScrollReveal — re-implements the IntersectionObserver logic that was
 * previously in main.jsx (now deleted after the Vite → Next.js migration).
 * Mount this once at the root level and it will watch for all
 * `.reveal` and `.reveal-stagger` elements globally.
 */
export default function ScrollReveal() {
  useEffect(() => {
    const revealAll = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    };

    const observer = new IntersectionObserver(revealAll, {
      threshold: 0.12,
    });

    const elements = document.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return null; // purely behavioural — renders nothing
}
