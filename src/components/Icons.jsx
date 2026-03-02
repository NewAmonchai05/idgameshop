import React from "react";

export const CheckIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0, marginTop: "2px" }}>
    <circle cx="12" cy="12" r="11" stroke="#2e8b57" strokeWidth="1.5" fill="none"/>
    <circle cx="12" cy="12" r="8" fill="#2e8b57"/>
    <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const FacebookIcon = () => (
  <svg width="70" height="70" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" rx="20" fill="#6699ff"/>
    <path d="M65.4 34.6H58.6C53.2 34.6 52 37.2 52 41V48.5H65L63.3 61.5H52V95H38.5V61.5H29V48.5H38.5V38.9C38.5 29.5 44.2 24.3 52.6 24.3C56.6 24.3 60 24.6 61.1 24.8V34.6H65.4Z" fill="white"/>
  </svg>
);

export const LineIcon = () => (
  <svg width="70" height="70" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" rx="20" fill="#88d877" stroke="#333" strokeWidth="2"/>
    <path d="M50 25C31.8 25 17 36.6 17 51C17 63.8 28.5 74.5 44.2 76.5C45.9 76.8 48 77.8 47.4 80.2C47 81.9 45.4 86.8 45 88C44.6 89.2 45.3 89.8 46.4 89.2C47.5 88.6 60.5 80.8 69.5 72.8C78.4 64.8 83 56.5 83 51C83 36.6 68.2 25 50 25Z" fill="#88d877" stroke="#333" strokeWidth="2"/>
    <text x="50" y="55" fontFamily="Arial, sans-serif" fontSize="18" fontWeight="bold" fill="#333" textAnchor="middle">LINE</text>
  </svg>
);

export const EmailIcon = () => (
  <svg width="70" height="70" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="25" width="80" height="55" rx="5" fill="#facc48"/>
    <path d="M10 30L50 55L90 30V25H10V30Z" fill="#e0b741"/>
    <rect x="25" y="15" width="50" height="35" rx="5" fill="#e5e5e5"/>
    <text x="50" y="38" fontFamily="Arial, sans-serif" fontSize="20" fill="#666" textAnchor="middle">@</text>
  </svg>
);

export const TagIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "8px" }}>
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
    <line x1="7" y1="7" x2="7.01" y2="7"></line>
  </svg>
);

export const WarningIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="#dc3545" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
    <circle cx="12" cy="12" r="10" fill="#dc3545"/>
    <path d="M12 8v4" stroke="white" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="12" cy="16" r="1.5" fill="white"/>
  </svg>
);