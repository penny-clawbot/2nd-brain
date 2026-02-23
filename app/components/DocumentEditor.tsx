"use client";

import { useState, useEffect } from 'react';
import { Save, X, Edit, FileText } from 'lucide-react';
import { cn } from '../lib/utils';
import { RichTextEditor } from './RichTextEditor';
import { Document } from '../lib/types';

interface DocumentEditorProps {
  document: Document | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (document: Document) => void;
}

export function DocumentEditor({ document, isOpen, onClose, onSave }: DocumentEditorProps) {
  const [isEditing, setIsEditing] = useState(!document);
  const [title, setTitle] = useState(document?.title || '');
  const [description, setDescription] = useState(document?.description || '');
  const [content, setContent] = useState(document?.content || '');
  const [folder, setFolder] = useState(document?.folder || '');
  const [selectedTags, setSelectedTags] = useState(document?.tags || []);

  const handleSave = () => {
    if (!title.trim() || !folder) return;

    const updatedDoc: Document = {
      id: document?.id || Date.now().toString(),
      title: title.trim(),
      description: description.trim() || 'No description',
      content: content.trim() || '',
      folder,
      tags: selectedTags,
      date: document?.date || new Date().toISOString().split('T')[0],
    };

    onSave(updatedDoc);
    onClose();
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  // Backdrop click handler
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div onClick={handleBackdropClick} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-4xl bg-white dark:bg-gray-900 rounded-lg shadow-xl border border-gray-200 dark:border-gray-800 max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-gray-500 dark:text-gray-400" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              {isEditing ? (document ? 'Edit Document' : 'New Document') : document?.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-auto p-6">
          {isEditing ? (
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="docTitle"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Title
                </label>
                <input
                  id="docTitle"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Document title..."
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-600 text-lg font-medium"
                  autoFocus
                />
              </div>

              <div>
                <label
                  htmlFor="docFolder"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Folder
                </label>
                <select
                  id="docFolder"
                  value={folder}
                  onChange={(e) => setFolder(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-600"
                  required
                >
                  <option value="">Select a folder...</option>
                  <option value="Personal">Personal</option>
                  <option value="Work">Work</option>
                  <option value="Projects">Projects</option>
                  <option value="References">References</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="docDescription"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Description
                </label>
                <textarea
                  id="docDescription"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Brief description..."
                  rows={2}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-600"
                />
              </div>

              <div>
                <label
                  htmlFor="docContent"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Content
                </label>
                <RichTextEditor
                  content={content}
                  onChange={setContent}
                  placeholder="Start writing your document..."
                  className="min-h-[300px]"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {document?.title}
                  </h1>
                  <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                      {document?.folder}
                    </span>
                    <span>•</span>
                    <span>{document?.date}</span>
                    {document?.tags && document.tags.length > 0 && (
                      <>
                        <span>•</span>
                        <div className="flex gap-1">
                          {document.tags.map((tag) => (
                            <span
                              key={tag.id}
                              className={cn('px-2 py-0.5 rounded text-xs', tag.color)}
                            >
                              {tag.name}
                            </span>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </div>
                <button
                  onClick={handleEdit}
                  className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                >
                  <Edit className="h-4 w-4" />
                  Edit
                </button>
              </div>

              <div className="prose prose-gray dark:prose-invert max-w-none">
                <p className="text-gray-600 dark:text-gray-400 text-sm italic mb-4">
                  {document?.description}
                </p>
                <div
                  className="tiptap-content [&>*:first-child]:mt-0"
                  dangerouslySetInnerHTML={{ __html: content || '<p>No content yet...</p>' }}
                />
              </div>
            </div>
          )}
        </div>

        {isEditing && (
          <div className="flex justify-end gap-3 p-4 border-t border-gray-200 dark:border-gray-800">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gray-900 dark:bg-white dark:text-gray-900 rounded-md hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors"
            >
              <Save className="h-4 w-4" />
              Save Document
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
