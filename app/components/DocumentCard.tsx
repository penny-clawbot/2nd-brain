"use client";

import { Trash2, Tag, Heart, Archive } from 'lucide-react';
import { cn } from '../lib/utils';
import { Document } from '../lib/types';

interface DocumentCardProps {
  title: string;
  description: string;
  date: string;
  folder: string;
  tags?: Array<{ id: string; name: string; color: string }>;
  isFavorite?: boolean;
  isArchived?: boolean;
  onClick?: () => void;
  onDelete?: () => void;
  onQuickActions?: () => void;
}

export function DocumentCard({
  title,
  description,
  date,
  folder,
  tags = [],
  isFavorite = false,
  isArchived = false,
  onClick,
  onDelete,
  onQuickActions,
}: DocumentCardProps) {
  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete?.();
  };

  return (
    <div className="relative group">
      <button
        onClick={onClick}
        className={cn(
          "w-full p-4 rounded-lg text-left transition-all duration-200 border",
          "hover:shadow-md",
          "group-hover:bg-gray-50 dark:group-hover:bg-gray-800",
          isArchived
            ? "bg-gray-50 dark:bg-gray-900 border-gray-300 dark:border-gray-700 opacity-60"
            : "bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800"
        )}
      >
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1 min-w-0">
            <h3 className={cn(
              "font-medium truncate group-hover:text-gray-700 dark:group-hover:text-gray-200 transition-colors",
              isArchived && "text-gray-500 dark:text-gray-500"
            )}>
              {title}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 truncate">
              {description}
            </p>
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2">
                {tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag.id}
                    className={cn('inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium', tag.color)}
                  >
                    <Tag className="h-3 w-3" />
                    {tag.name}
                  </span>
                ))}
                {tags.length > 3 && (
                  <span className="text-xs text-gray-400 dark:text-gray-500">
                    +{tags.length - 3} more
                  </span>
                )}
              </div>
            )}
          </div>
          <div className="flex items-center gap-2">
            {isFavorite && (
              <Heart className="h-4 w-4 text-red-500 fill-red-500 dark:fill-red-400" />
            )}
            {isArchived && (
              <Archive className="h-4 w-4 text-gray-400" />
            )}
            <span className="text-xs text-gray-400 dark:text-gray-500 whitespace-nowrap">
              {date}
            </span>
          </div>
        </div>
        <div className="mt-3">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
            {folder}
          </span>
        </div>
      </button>

      {/* Quick Actions Trigger */}
      {onQuickActions && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onQuickActions();
          }}
          className="absolute top-2 right-2 p-1.5 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors opacity-0 group-hover:opacity-100"
          title="More actions"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M21 12c0 1.66-.99 3-2.01 3s-1.01 3-3-3H3c-1.66 0-3 1.01-3 3 .99.01 3 3 0 1.01 3 3-3zM3 13h2" />
          </svg>
        </button>
      )}

      {/* Delete Button */}
      {onDelete && !isArchived && (
        <button
          onClick={handleDelete}
          className="absolute top-2 right-12 p-2 rounded-md text-red-500 hover:text-red-700 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50 dark:hover:bg-red-900/20"
          title="Delete document"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
