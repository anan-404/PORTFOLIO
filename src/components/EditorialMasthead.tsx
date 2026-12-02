import React from 'react';

interface EditorialMastheadProps {
  eyebrow: string;
  title: React.ReactNode;
  intro: string;
  metadata?: React.ReactNode;
  media?: React.ReactNode;
  children?: React.ReactNode;
}

// The same asymmetric opening, with the portfolio's existing typefaces.
export const EditorialMasthead: React.FC<EditorialMastheadProps> = ({
  eyebrow, title, intro, metadata, media, children,
}) => (
  <header className="editorial-opening">
    <div className="editorial-opening-context">
      <div className="editorial-eyebrow">{eyebrow}</div>
      <p className="editorial-intro">{intro}</p>
      {media && <div className="editorial-opening-media">{media}</div>}
    </div>
    <div className="editorial-opening-title">
      <h1 className="font-display">{title}</h1>
      {metadata && <div className="editorial-metadata">{metadata}</div>}
      {children && <div className="editorial-opening-details">{children}</div>}
    </div>
  </header>
);
