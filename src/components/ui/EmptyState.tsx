import React from 'react';
import { ChefHat } from 'lucide-react';
import { Button } from './Button';

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div className="w-16 h-16 rounded-full bg-surface-high flex items-center justify-center mb-4">
        {icon || <ChefHat className="w-8 h-8 text-outline" />}
      </div>
      <h3 className="text-lg font-semibold text-on-surface font-display mb-2">{title}</h3>
      {description && (
        <p className="text-sm text-on-surface-variant max-w-sm mb-6">{description}</p>
      )}
      {actionLabel && onAction && (
        <Button variant="primary" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
};
