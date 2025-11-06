import React, { useContext, useEffect, useRef, ReactNode } from 'react';
import { ObserverContext } from '../contexts/ObserverContext';

interface AnimatedElementProps {
  children: ReactNode;
  className?: string;
  // Fix: Use React.JSX.IntrinsicElements to explicitly reference the JSX types from the React namespace.
  tag?: keyof React.JSX.IntrinsicElements;
  delay?: string;
}

const AnimatedElement: React.FC<AnimatedElementProps> = ({ children, className = '', tag = 'div', delay = '0s' }) => {
  const { observer } = useContext(ObserverContext);
  const elementRef = useRef<HTMLElement>(null);
  
  useEffect(() => {
    const currentElement = elementRef.current;
    if (currentElement && observer) {
      observer.observe(currentElement);
    }
    return () => {
      if (currentElement && observer) {
        observer.unobserve(currentElement);
      }
    };
  }, [observer]);
  
  const CustomTag = tag as any;

  return (
    <CustomTag ref={elementRef} className={`animated-element ${className}`} style={{ transitionDelay: delay }}>
      {children}
    </CustomTag>
  );
};

export default AnimatedElement;
