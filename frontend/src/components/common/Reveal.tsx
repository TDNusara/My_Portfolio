import React, { useEffect, useRef, useState } from 'react';

type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'scale' | 'none';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  direction?: RevealDirection;
  className?: string;
}

const directionInitialClasses: Record<RevealDirection, string> = {
  up: 'opacity-0 translate-y-10 scale-[0.97] blur-[2px]',
  down: 'opacity-0 -translate-y-10 scale-[0.97] blur-[2px]',
  left: 'opacity-0 translate-x-10 scale-[0.97] blur-[2px]',
  right: 'opacity-0 -translate-x-10 scale-[0.97] blur-[2px]',
  scale: 'opacity-0 scale-90 blur-[2px]',
  none: 'opacity-0',
};

export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  duration = 700,
  direction = 'up',
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05, rootMargin: '0px 0px -10px 0px' }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: isVisible ? `${duration}ms` : '350ms',
        transitionDelay: isVisible ? `${delay}ms` : '0ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`transition-all will-change-transform ${
        isVisible
          ? 'opacity-100 translate-x-0 translate-y-0 scale-100 blur-0'
          : directionInitialClasses[direction]
      } ${className}`}
    >
      {children}
    </div>
  );
};
