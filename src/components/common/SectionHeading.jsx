// components/common/SectionHeading.jsx
import React from 'react';

const SectionHeading = ({ topText, title, description, centered = true }) => {
  const headingClass = centered ? 'heading-center' : 'heading-left';
  const wrapClass = centered ? 'wrap-heading-top-text-center' : 'wrap-heading-top-text-left';

  return (
    <div className={headingClass}>
      <div className={wrapClass}>
        <div className="top-text">{topText}</div>
        <h2 className="no-margins">{title}</h2>
      </div>
      {description && <div className="limit-440"><div className="body-big">{description}</div></div>}
    </div>
  );
};

export default SectionHeading;