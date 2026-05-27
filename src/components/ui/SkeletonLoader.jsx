import React from "react";

const SkeletonLoader = ({ type = "card" }) => {
  if (type === "text") {
    return (
      <div className="space-y-3 animate-pulse">
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
      </div>
    );
  }

  if (type === "image") {
    return (
      <div className="animate-pulse">
        <div className="aspect-[3/4] bg-gray-200 dark:bg-gray-700 rounded-xl"></div>
      </div>
    );
  }

  // Default: card type
  return (
    <div className="animate-pulse bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md">
      <div className="aspect-[3/4] bg-gray-200 dark:bg-gray-700"></div>
      <div className="p-4 space-y-2">
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
        <div className="flex gap-1 mt-2">
          {Array.from({ length: 5 }, (_, i) => (
            <div
              key={i}
              className="h-3 w-3 bg-gray-200 dark:bg-gray-700 rounded-full"
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SkeletonLoader;
