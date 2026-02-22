"use client";

import { Trash2, Tag } from 'lucide-react';
import { cn } from '../lib/utils';

interface DocumentCardProps {
  title: string;
  description: string;
  date: string;
  folder: string;
  tags?: Array<{ id: string; name: string; color: string }>;
  onClick?: () => void;
  onDelete?: () => void;
}

export function DocumentCard({ title, description, date, folder, tags = [], onClick, onDelete }: DocumentCardProps) {
  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete?.();
  };

  return (
    <div className="relative group">
      <button
        onClick={onClick}
        className="w-full p-4 rounded-lg text-left transition-all duration-200 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:shadow-md hover:border-gray-300 dark:hover:border-gray-700 group-hover:bg-gray-50 dark:group-hover:bg-gray-800"
      >
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-gray-900 dark:text-white truncate group-hover:text-gray-700 dark:group-hover:text-gray-200 transition-colors">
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
          <span className="text-xs text-gray-400 dark:text-gray-500 whitespace-nowrap">
            {date}
          </span>
        </div>
        <div className="mt-3">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
            {folder}
          </span>
        </div>
      </button>

      {onDelete && (
        <button
          onClick={handleDelete}
          className="absolute top-2 right-2 p-2 rounded-md text-red-500 hover:text-red-700 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50 dark:hover:bg-red-900/20"
          title="Delete document"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
