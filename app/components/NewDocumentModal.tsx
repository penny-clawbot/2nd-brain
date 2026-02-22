"use client";

import { useState } from 'react';
import { Modal } from './Modal';
import { useApp } from '../context/AppContext';
import { generateId } from '../lib/utils';

interface NewDocumentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NewDocumentModal({ isOpen, onClose }: NewDocumentModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [content, setContent] = useState('');
  const [selectedFolder, setSelectedFolder] = useState('');
  const { state, dispatch } = useApp();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !selectedFolder) return;

    const newDocument = {
      id: generateId(),
      title: title.trim(),
      description: description.trim() || 'No description',
      content: content.trim() || '',
      folder: selectedFolder,
      date: new Date().toISOString().split('T')[0],
    };

    dispatch({ type: 'ADD_DOCUMENT', payload: newDocument });

    // Update folder count
    const folder = state.folders.find((f) => f.name === selectedFolder);
    if (folder) {
      dispatch({
        type: 'UPDATE_FOLDER',
        payload: { id: folder.id, folder: { count: folder.count + 1 } },
      });
    }

    setTitle('');
    setDescription('');
    setContent('');
    setSelectedFolder('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create New Document">
      <form onSubmit={handleSubmit} className="space-y-4">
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
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-600"
            required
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
            value={selectedFolder}
            onChange={(e) => setSelectedFolder(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-600"
            required
          >
            <option value="">Select a folder...</option>
            {state.folders.map((folder) => (
              <option key={folder.id} value={folder.name}>
                {folder.name}
              </option>
            ))}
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
          <textarea
            id="docContent"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your document content here..."
            rows={6}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-600"
          />
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 text-sm font-medium text-white bg-gray-900 dark:bg-white dark:text-gray-900 rounded-md hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors"
          >
            Create Document
          </button>
        </div>
      </form>
    </Modal>
  );
}
