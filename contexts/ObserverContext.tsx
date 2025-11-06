import React, { createContext, useState, useEffect, ReactNode } from 'react';

type ObserverContextType = {
  observer: IntersectionObserver | null;
};

export const ObserverContext = createContext<ObserverContextType>({
  observer: null,
});

export const ObserverProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [observer, setObserver] = useState<IntersectionObserver | null>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      {
        rootMargin: '0px',
        threshold: 0.15
      }
    );
    setObserver(obs);

    return () => {
      obs.disconnect();
    };
  }, []);

  return (
    <ObserverContext.Provider value={{ observer }}>
      {children}
    </ObserverContext.Provider>
  );
};