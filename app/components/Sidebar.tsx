"use client";

import { Plus, Trash2 } from 'lucide-react';
import { FolderTile } from './FolderTile';
import { Folder } from '../lib/types';
import { cn } from '../lib/utils';

interface SidebarProps {
  folders: Folder[];
  selectedFolder: string | null;
  onFolderSelect: (folderId: string | null) => void;
  onAddFolder: () => void;
  onDeleteFolder?: (folder: Folder) => void;
}

export function Sidebar({
  folders,
  selectedFolder,
  onFolderSelect,
  onAddFolder,
  onDeleteFolder,
}: SidebarProps) {
  return (
    <aside className="w-64 border-r border-gray-200 dark:border-gray-800 p-6 bg-gray-50 dark:bg-gray-900">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xs font-semibold text-gray-500 dark:text-gray-400 tracking-wider">
          FOLDERS
        </h2>
        <button
          onClick={onAddFolder}
          className="p-1.5 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
          title="Add Folder"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-2">
        {folders.map((folder) => (
          <div key={folder.id} className="relative group">
            <FolderTile
              name={folder.name}
              count={folder.count}
              isSelected={selectedFolder === folder.id}
              onClick={() => onFolderSelect(folder.id)}
            />
            {onDeleteFolder && folder.count === 0 && (
              <button
                onClick={() => onDeleteFolder(folder)}
                className="absolute top-2 right-2 p-1.5 rounded-md text-red-500 hover:text-red-700 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50 dark:hover:bg-red-900/20"
                title="Delete folder"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            )}
          </div>
        ))}
      </div>

      <button
        onClick={() => onFolderSelect(null)}
        className={cn(
          "w-full mt-4 p-3 rounded-lg text-left transition-colors",
          "border border-gray-200 dark:border-gray-800",
          "hover:bg-gray-50 dark:hover:bg-gray-800",
          selectedFolder === null
            ? "bg-gray-100 dark:bg-gray-800 border-gray-300 dark:border-gray-700"
            : "bg-white dark:bg-gray-900"
        )}
      >
        <div className="flex items-center gap-2">
          <Plus className="h-5 w-5 text-gray-400 dark:text-gray-500" />
          <span className="text-sm font-medium text-gray-900 dark:text-white">
            All Documents
          </span>
        </div>
      </button>
    </aside>
  );
}
