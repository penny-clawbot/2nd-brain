"use client";

import { useState } from 'react';
import { Keyboard, X, FileText, Search, Navigation, Zap, Terminal } from 'lucide-react';
import { cn } from '../lib/utils';

interface Shortcut {
  key: string;
  description: string;
  category: string;
  icon: any;
}

const shortcuts: Shortcut[] = [
  { key: 'Cmd+N', description: 'New document', category: 'Editor', icon: FileText },
  { key: 'Cmd+K', description: 'Quick search', category: 'Navigation', icon: Search },
  { key: 'Cmd+F', description: 'Advanced search', category: 'Editor', icon: Search },
  { key: 'Cmd+E', description: 'Export documents', category: 'Editor', icon: Zap },
  { key: 'Cmd+/', description: 'Keyboard shortcuts (this modal)', category: 'Navigation', icon: Keyboard },
  { key: 'Cmd+D', description: 'Delete selected document', category: 'Editor', icon: Zap },
  { key: 'Cmd+S', description: 'Save document', category: 'Editor', icon: Zap },
  { key: '1-9', description: 'Jump to tag 1-9', category: 'Navigation', icon: Navigation },
  { key: 'Escape', description: 'Close modal / Cancel action', category: 'General', icon: X },
  { key: 'Cmd+B', description: 'Bold text', category: 'Editor', icon: Zap },
  { key: 'Cmd+I', description: 'Italic text', category: 'Editor', icon: Zap },
  { key: 'Cmd+U', description: 'Underline text', category: 'Editor', icon: Zap },
  { key: 'Cmd+Shift+X', description: 'Strikethrough', category: 'Editor', icon: Zap },
];

interface ShortcutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ShortcutModal({ isOpen, onClose }: ShortcutModalProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Editor', 'Navigation', 'General'];

  const filteredShortcuts = shortcuts.filter((shortcut) => {
    const matchesCategory = selectedCategory === 'All' || shortcut.category === selectedCategory;
    const matchesSearch = !searchQuery || shortcut.description.toLowerCase().includes(searchQuery.toLowerCase()) || shortcut.key.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Backdrop click handler - CLICKING OUTSIDE MODAL SHOULD CLOSE IT
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      {/* Backdrop - CLICKING THIS SHOULD CLOSE THE MODAL */}
      <div onClick={handleBackdropClick} className="relative z-10">
        <div className="w-full max-w-2xl bg-white dark:bg-gray-900 rounded-lg shadow-xl border border-gray-200 dark:border-gray-800">
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
            <div className="flex items-center gap-2">
              <Keyboard className="h-5 w-5 text-gray-500 dark:text-gray-400" />
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Keyboard Shortcuts
              </h2>
            </div>
            {/* Close Button - CLICKING THIS SHOULD CLOSE THE MODAL */}
            <button
              onClick={onClose}
              className="p-1.5 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              title="Close (Escape)"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="p-4">
            {/* Search */}
            <div className="mb-4">
              <input
                type="text"
                placeholder="Search shortcuts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-600"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-4">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSearchQuery(category)}
                  className={cn(
                    'px-3 py-1.5 rounded-full text-sm font-medium transition-colors',
                    selectedCategory === category
                      ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  )}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Shortcuts List */}
            <div className="space-y-2 max-h-96 overflow-auto">
              {filteredShortcuts.map((shortcut) => (
                <div
                  key={shortcut.key}
                  className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 flex items-center justify-center bg-white dark:bg-gray-900 rounded-md text-gray-700 dark:text-gray-300">
                      {typeof shortcut.icon === 'string' ? (
                        <span className="text-lg">{shortcut.icon}</span>
                      ) : (
                        <shortcut.icon className="h-4 w-4" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-2">
                        <span className="text-sm font-mono font-semibold text-gray-900 dark:text-white">
                          {shortcut.key}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {shortcut.description}
                      </p>
                    </div>
                  </div>
                  <div className="text-xs text-gray-400 dark:text-gray-500">
                    {shortcut.category}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
