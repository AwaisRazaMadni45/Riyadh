import React, { useEffect, useRef, useState } from 'react';

function getDelayClass(delayMs) {
  if (delayMs >= 300) return 'delay-300';
  if (delayMs >= 200) return 'delay-200';
  if (delayMs >= 150) return 'delay-150';
  if (delayMs >= 100) return 'delay-100';
  if (delayMs >= 60) return 'delay-75';
  return 'delay-0';
}

export function ScrollReveal({
  children,
  className = '',
  delayMs = 0,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -20px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const delayClass = visible && delayMs > 0 ? getDelayClass(delayMs) : 'delay-0';

  return (
    <div
      ref={ref}
      className={`reveal-item ${visible ? 'reveal-visible' : ''} ${delayClass} ${className}`}
    >
      {children}
    </div>
  );
}
