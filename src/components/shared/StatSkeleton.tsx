import React from 'react';

interface StatSkeletonProps {
  count?: number;
}

const StatSkeleton: React.FC<StatSkeletonProps> = ({ count = 4 }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      {Array.from({ length: count }).map((_, i) => (
        <div key={`stat-skeleton-${i}`} className="p-4 rounded-xl flex justify-between bg-gray-100 animate-pulse">
          <div className="space-y-3">
            <div className="h-3 w-16 bg-gray-200 rounded"></div>
            <div className="h-6 w-10 bg-gray-300 rounded"></div>
          </div>
          <div className="h-10 w-10 bg-gray-200 rounded-lg"></div>
        </div>
      ))}
    </div>
  );
};

export default StatSkeleton;
