import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

interface ScrollToTopButtonProps {
  activeTab?: string;
}

export const ScrollToTopButton: React.FC<ScrollToTopButtonProps> = ({ activeTab }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 0;
      const scrollHeight = document.documentElement.scrollHeight || document.body.scrollHeight || 0;

      // Condition 1: Scrolled >= 100% of vertical viewport
      const scrolledFullViewport = scrollY >= viewportHeight && viewportHeight > 0;

      // Condition 2: Scrolled to the bottom of the page (with 20px margin of error)
      const scrolledToBottom = scrollHeight > viewportHeight && (scrollY + viewportHeight >= scrollHeight - 20);

      setIsVisible(scrolledFullViewport || scrolledToBottom);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run an initial check whenever window scrolls or tab changes
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [activeTab]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth',
    });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll back to top"
      title="Scroll to top"
      className={`fixed bottom-6 right-6 z-50 p-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-xl hover:shadow-2xl border border-blue-400/40 transition-all duration-300 transform cursor-pointer flex items-center justify-center group ${
        isVisible
          ? 'opacity-100 translate-y-0 pointer-events-auto scale-100'
          : 'opacity-0 translate-y-4 pointer-events-none scale-90'
      }`}
    >
      <ArrowUp className="w-5 h-5 transition-transform duration-200 group-hover:-translate-y-0.5" />
    </button>
  );
};
