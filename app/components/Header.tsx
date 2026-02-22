"use client";

import { Search, Menu, Plus, Filter, Download, Upload, FileDown, Keyboard, FolderPlus } from 'lucide-react';
import { cn } from '../lib/utils';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onMenuClick?: () => void;
  showMenuButton?: boolean;
  onNewDocument?: () => void;
  onAdvancedSearch?: () => void;
  onExport?: () => void;
  onImport?: () => void;
  onTemplates?: () => void;
  onShortcuts?: () => void;
}

export function Header({
  searchQuery,
  onSearchChange,
  onMenuClick,
  showMenuButton = false,
  onNewDocument,
  onAdvancedSearch,
  onExport,
  onImport,
  onTemplates,
  onShortcuts,
}: HeaderProps) {
  return (
    <header className="flex items-center justify-between border-b border-gray-200 dark:border-gray-800 px-6 py-4">
      <div className="flex items-center gap-3">
        {showMenuButton && (
          <button
            onClick={onMenuClick}
            className="p-1.5 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <Menu className="h-5 w-5" />
          </button>
        )}
        <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
          2nd Brain
        </h1>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9 pr-4 py-2 w-56 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-300 dark:focus:ring-gray-600"
          />
        </div>

        {onAdvancedSearch && (
          <button
            onClick={onAdvancedSearch}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            title="Advanced Search"
          >
            <Filter className="h-4 w-4" />
            <span className="hidden sm:inline">Advanced</span>
          </button>
        )}

        {onImport && (
          <button
            onClick={onImport}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            title="Import Documents"
          >
            <Upload className="h-4 w-4" />
            <span className="hidden sm:inline">Import</span>
          </button>
        )}

        {onExport && (
          <button
            onClick={onExport}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            title="Export Documents"
          >
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">Export</span>
          </button>
        )}

        {onTemplates && (
          <button
            onClick={onTemplates}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            title="New from Template"
          >
            <FileDown className="h-4 w-4" />
            <span className="hidden sm:inline">Templates</span>
          </button>
        )}

        {onShortcuts && (
          <button
            onClick={onShortcuts}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            title="Keyboard Shortcuts"
          >
            <Keyboard className="h-4 w-4" />
            <span className="hidden sm:inline">Shortcuts</span>
          </button>
        )}

        {onNewDocument && (
          <button
            onClick={onNewDocument}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gray-900 dark:bg-white dark:text-gray-900 rounded-md hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">New Document</span>
          </button>
        )}
      </div>
    </header>
  );
}
