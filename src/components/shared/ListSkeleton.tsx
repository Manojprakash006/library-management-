import React from 'react';

interface ListSkeletonProps {
  count?: number;
}

const ListSkeleton: React.FC<ListSkeletonProps> = ({ count = 5 }) => {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={`list-skeleton-${i}`} className="p-5 rounded-xl border border-gray-100 bg-white flex gap-4 animate-pulse">
          <div className="pt-1">
            <div className="w-3 h-3 rounded-full bg-gray-200"></div>
          </div>
          <div className="flex-1 space-y-3">
            <div className="flex justify-between items-center">
              <div className="h-4 w-1/3 bg-gray-200 rounded"></div>
              <div className="h-3 w-20 bg-gray-100 rounded"></div>
            </div>
            <div className="h-3 w-full bg-gray-100 rounded"></div>
            <div className="h-3 w-2/3 bg-gray-100 rounded"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ListSkeleton;
