import React from "react";

const SectionTitle = ({ subtitle, title, description }) => {
  return (
    <div className="text-center mb-10 max-w-2xl mx-auto space-y-2">
      {subtitle && (
        <p className="text-sm font-semibold uppercase tracking-wider bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          {subtitle}
        </p>
      )}
      {title && (
        <h2 className="text-2xl sm:text-3xl font-bold text-dark dark:text-white">
          {title}
        </h2>
      )}
      {description && (
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;
