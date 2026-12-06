import { useEffect } from 'react';

declare global {
  interface Window {
    hj: any;
    _hjSettings: any;
  }
}

const Hotjar: React.FC = () => {
  useEffect(() => {
    // Hotjar itself is loaded once by the snippet in public/index.html.
    // Optional: Track page views
    const trackPageView = () => {
      if (window.hj) {
        window.hj('stateChange', window.location.pathname);
      }
    };

    // Track initial page view
    trackPageView();

    // Track page changes (for SPA)
    // eslint-disable-next-line no-restricted-globals
    const originalPushState = window.history.pushState;
    // eslint-disable-next-line no-restricted-globals
    const originalReplaceState = window.history.replaceState;

    // eslint-disable-next-line no-restricted-globals
    window.history.pushState = function(...args) {
      originalPushState.apply(window.history, args);
      setTimeout(trackPageView, 100);
    };

    // eslint-disable-next-line no-restricted-globals
    window.history.replaceState = function(...args) {
      originalReplaceState.apply(window.history, args);
      setTimeout(trackPageView, 100);
    };

    // Cleanup function
    return () => {
      // eslint-disable-next-line no-restricted-globals
      window.history.pushState = originalPushState;
      // eslint-disable-next-line no-restricted-globals
      window.history.replaceState = originalReplaceState;
    };
  }, []);

  return null; // This component doesn't render anything
};

export default Hotjar;
