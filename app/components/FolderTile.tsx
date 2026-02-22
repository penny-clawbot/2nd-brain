"use client";

import { Folder as FolderIcon } from 'lucide-react';
import { cn } from '../lib/utils';

interface FolderTileProps {
  name: string;
  count: number;
  isSelected: boolean;
  onClick: () => void;
}

export function FolderTile({ name, count, isSelected, onClick }: FolderTileProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full p-3 rounded-lg text-left transition-colors",
        "border border-gray-200 dark:border-gray-800",
        "hover:bg-gray-50 dark:hover:bg-gray-800",
        isSelected
          ? "bg-gray-100 dark:bg-gray-800 border-gray-300 dark:border-gray-700"
          : "bg-white dark:bg-gray-900"
      )}
    >
      <div className="flex items-center gap-2">
        <FolderIcon className="h-5 w-5 text-gray-400 dark:text-gray-500" />
        <span className="text-sm font-medium text-gray-900 dark:text-white">
          {name}
        </span>
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 ml-7">
        {count} {count === 1 ? 'document' : 'documents'}
      </p>
    </button>
  );
}
