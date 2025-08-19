import React from 'react';
import { ArrowPathIcon } from '@heroicons/react/24/outline';

const Loading = ({ message = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center h-64">
      <ArrowPathIcon className="h-10 w-10 text-primary-500 animate-spin" />
      <p className="mt-4 text-gray-600">{message}</p>
    </div>
  );
};

export default Loading;