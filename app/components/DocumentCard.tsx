"use client";

import { cn } from '../lib/utils';

interface DocumentCardProps {
  title: string;
  description: string;
  date: string;
  folder: string;
  onClick?: () => void;
}

export function DocumentCard({ title, description, date, folder, onClick }: DocumentCardProps) {
  return (
    <button
      onClick={onClick}
      className="w-full p-4 rounded-lg text-left transition-all duration-200 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:shadow-md hover:border-gray-300 dark:hover:border-gray-700 group"
    >
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-gray-900 dark:text-white truncate group-hover:text-gray-700 dark:group-hover:text-gray-200 transition-colors">
            {title}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 truncate">
            {description}
          </p>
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
  );
}
