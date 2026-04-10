import React from "react";

export const Card = ({ children, className = "" }) => {
  return (
    <div
      className={`bg-white dark:bg-gray-800 rounded-xl shadow p-6 border border-gray-300 dark:border-gray-700 ${className}`}
    >
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className = "" }) => (
  <div
    className={`border-b border-gray-300 dark:border-gray-700 pb-2 mb-2 flex items-center justify-between ${className}`}
  >
    {children}
  </div>
);

export const CardContent = ({ children, className = "" }) => (
  <div className={`${className}`}>
    {children}
  </div>
);

export const CardTitle = ({ children, className = "" }) => (
  <h3
    className={`text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide ${className}`}
  >
    {children}
  </h3>
);