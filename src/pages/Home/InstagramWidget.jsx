import React, { useEffect } from 'react';
import "./InstagramWidget.css";

export default function InstagramFeed() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://static.elfsight.com/platform/platform.js';
    script.async = true;
    document.body.appendChild(script);

    // Observe and remove the branding toast
    const observer = new MutationObserver(() => {
      const badge = document.querySelector('a[href*="elfsight.com"][target="_blank"]');
      if (badge) {
        badge.remove(); // ✂️
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      document.body.removeChild(script);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="instagram-widget-wrapper">
      <div
        className="elfsight-app-7bf492f4-4aae-4056-97a3-519ebc14e045"
        data-elfsight-app-lazy
      />
    </div>
  );
}