import React from 'react';

interface IconProps {
  className?: string;
}

export const MailIcon: React.FC<IconProps> = ({ className = 'contact-icon' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" aria-hidden="true">
    <rect x="2.5" y="4.5" width="19" height="15" />
    <path d="M2.5 5.5L12 13L21.5 5.5" />
  </svg>
);

export const PhoneIcon: React.FC<IconProps> = ({ className = 'contact-icon' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" aria-hidden="true">
    <path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.22 2.21z" />
  </svg>
);

export const LinkedInIcon: React.FC<IconProps> = ({ className = 'contact-icon' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" />
    <path d="M8 10.5V16.5" />
    <circle cx="8" cy="7.5" r="0.8" fill="currentColor" />
    <path d="M12 16.5V10.5M12 12.8C12 11.2 13.2 10.5 14.5 10.5C15.8 10.5 16.5 11.4 16.5 13V16.5" />
  </svg>
);

export const InstagramIcon: React.FC<IconProps> = ({ className = 'contact-icon' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="4" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" />
  </svg>
);

export const DownloadIcon: React.FC<IconProps> = ({ className = 'contact-icon' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" aria-hidden="true">
    <path d="M12 3.5V15.5M12 15.5L7 10.5M12 15.5L17 10.5" />
    <path d="M4 19.5H20" />
  </svg>
);
