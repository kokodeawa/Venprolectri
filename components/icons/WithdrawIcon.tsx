import React from 'react';

// FIX: Resolved redeclaration error by removing the duplicate and incorrect icon definition.
// This is the simplified and corrected SVG for WithdrawIcon.
export const WithdrawIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20H6a2 2 0 01-2-2V6a2 2 0 012-2h4" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 16l4-4m0 0l-4-4m4 4H7" />
    </svg>
);
