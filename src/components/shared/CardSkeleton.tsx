import React from 'react';

interface CardSkeletonProps {
  count?: number;
}

const CardSkeleton: React.FC<CardSkeletonProps> = ({ count = 4 }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div key={`card-skeleton-${i}`} className="bg-white rounded-xl shadow-sm p-5 animate-pulse">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-5 h-5 bg-gray-200 rounded"></div>
            <div className="h-4 w-1/2 bg-gray-200 rounded"></div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-4 mb-4">
            <div className="h-4 w-3/4 bg-gray-200 rounded mb-4"></div>
            <div className="flex justify-between">
              <div className="space-y-2">
                <div className="h-3 w-16 bg-gray-100 rounded"></div>
                <div className="h-6 w-12 bg-gray-200 rounded"></div>
              </div>
              <div className="space-y-2">
                <div className="h-3 w-16 bg-gray-100 rounded"></div>
                <div className="h-6 w-12 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="h-3 w-1/3 bg-gray-200 rounded"></div>
            <div className="h-4 w-full bg-gray-100 rounded"></div>
            <div className="h-4 w-full bg-gray-100 rounded"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CardSkeleton;
