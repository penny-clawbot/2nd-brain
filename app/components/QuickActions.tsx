"use client";

import { useState } from 'react';
import { Copy, MoreVertical, Archive, Heart, FolderOpen } from 'lucide-react';
import { cn } from '../lib/utils';
import { Document } from '../lib/types';

interface QuickActionsProps {
  document: Document;
  onDuplicate: (doc: Document) => void;
  onFavorite: (doc: Document) => void;
  onArchive: (doc: Document) => void;
  onMoveToFolder: (docId: string, folderId: string) => void;
  folders: { id: string; name: string }[];
  showLabel?: boolean;
}

export function QuickActions({
  document,
  onDuplicate,
  onFavorite,
  onArchive,
  onMoveToFolder,
  folders,
  showLabel = false,
}: QuickActionsProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleDuplicate = () => {
    const newDoc: Document = {
      ...document,
      id: Date.now().toString(),
      title: `${document.title} (Copy)`,
    };
    onDuplicate(newDoc);
    setIsOpen(false);
  };

  const handleFavorite = () => {
    onFavorite(document);
    setIsOpen(false);
  };

  const handleArchive = () => {
    onArchive(document);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'p-1.5 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors',
          showLabel && 'bg-gray-100 dark:bg-gray-800'
        )}
        title="Quick actions"
      >
        <MoreVertical className="h-4 w-4" />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-8 z-50 w-48 bg-white dark:bg-gray-900 rounded-lg shadow-xl border border-gray-200 dark:border-gray-800 py-1">
          <button
            onClick={handleDuplicate}
            className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            <Copy className="h-4 w-4" />
            Duplicate
          </button>

          <button
            onClick={handleFavorite}
            className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            <Heart className={cn(
              'h-4 w-4',
              document.isFavorite && 'fill-red-500 dark:fill-red-400'
            )} />
            {document.isFavorite ? 'Favorited' : 'Add to Favorites'}
          </button>

          <button
            onClick={handleArchive}
            className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            <Archive className="h-4 w-4" />
            {document.isArchived ? 'Unarchive' : 'Archive'}
          </button>

          <div className="border-t border-gray-200 dark:border-gray-700 my-1"></div>

          <div className="px-3 py-2">
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Move to Folder</p>
            <div className="space-y-1">
              {folders.slice(0, 5).map((folder) => (
                <button
                  key={folder.id}
                  onClick={() => {
                    onMoveToFolder(document.id, folder.id);
                    setIsOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-2 py-1 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded transition-colors"
                >
                  <FolderOpen className="h-3 w-3 flex-shrink-0" />
                  {folder.name}
                </button>
              ))}
              {folders.length > 5 && (
                <div className="pt-1 text-xs text-gray-400 dark:text-gray-500">
                  +{folders.length - 5} more folders...
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
