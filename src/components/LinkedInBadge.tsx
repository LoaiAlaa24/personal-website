import React, { useEffect } from 'react';

const LinkedInBadge: React.FC = () => {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://platform.linkedin.com/badges/js/profile.js';
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div
      className="badge-base LI-profile-badge"
      data-locale="en_US"
      data-size="medium"
      data-theme="light"
      data-type="VERTICAL"
      data-vanity="loaynaser"
      data-version="v1"
    >
      <a
        className="badge-base__link LI-simple-link"
        href="https://de.linkedin.com/in/loaynaser?trk=profile-badge"
      >
        Loay Nasser, M.Sc.
      </a>
    </div>
  );
};

export default LinkedInBadge;
