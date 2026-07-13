import React from 'react';

export const SkeletonCard: React.FC = () => {
  return (
    <div className="w-full flex flex-col bg-surface-lowest border border-outline-variant/30 rounded-2xl overflow-hidden animate-pulse">
      {/* Image Area */}
      <div className="w-full aspect-[16/9] bg-on-surface-variant/10" />
      {/* Content Area */}
      <div className="p-5 flex flex-col gap-4 flex-1">
        {/* Category & Time Tags */}
        <div className="flex gap-2">
          <div className="h-5 w-16 bg-on-surface-variant/10 rounded-full" />
          <div className="h-5 w-20 bg-on-surface-variant/10 rounded-full" />
        </div>
        {/* Title */}
        <div className="h-6 w-3/4 bg-on-surface-variant/15 rounded" />
        {/* Short Description */}
        <div className="space-y-2 flex-1">
          <div className="h-4 w-full bg-on-surface-variant/10 rounded" />
          <div className="h-4 w-5/6 bg-on-surface-variant/10 rounded" />
        </div>
        {/* Divider */}
        <div className="border-t border-outline-variant/10 my-1" />
        {/* Footer Meta */}
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-on-surface-variant/10" />
            <div className="h-4 w-16 bg-on-surface-variant/10 rounded" />
          </div>
          <div className="h-8 w-24 bg-on-surface-variant/10 rounded-lg" />
        </div>
      </div>
    </div>
  );
};
