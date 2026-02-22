"use client";

import { cn } from '../lib/utils';

interface NewDocumentButtonProps {
  onClick: () => void;
}

export function NewDocumentButton({ onClick }: NewDocumentButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "fixed bottom-6 left-6 w-14 h-14 rounded-full",
        "bg-gray-900 dark:bg-white",
        "text-white dark:text-gray-900",
        "font-semibold text-lg",
        "shadow-lg hover:shadow-xl",
        "transition-all duration-200",
        "hover:scale-105 active:scale-95",
        "focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 dark:focus:ring-white"
      )}
      title="New Document"
    >
      N
    </button>
  );
}
