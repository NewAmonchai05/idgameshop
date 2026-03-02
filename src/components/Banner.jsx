import React from "react";

export default function Banner({ title, subtitle, ctaText, onCTAClick }) {
  return (
    <div className="site-banner mb-6 neon-border flex items-center justify-between gap-4">
      <div>
        <h3 className="text-xl font-display">{title}</h3>
        {subtitle && <div className="text-sm text-gray-300 mt-1">{subtitle}</div>}
      </div>
      {ctaText && (
        <button onClick={onCTAClick} className="btn-cyber px-4 py-2 float-animate">{ctaText}</button>
      )}
    </div>
  );
}
