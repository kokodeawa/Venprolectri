import React from 'react';
import { SortOrder } from '../../types';

interface SortIconProps {
  order: SortOrder;
}

export const SortIcon: React.FC<SortIconProps> = ({ order }) => {
  if (order === 'asc') {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-venpro-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
      </svg>
    );
  }
  if (order === 'desc') {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-venpro-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    );
  }
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-200 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
    </svg>
  );
};
