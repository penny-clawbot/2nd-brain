import { Document, Folder, Tag } from './types';

export const mockFolders: Folder[] = [
  { id: '1', name: 'Personal', count: 12 },
  { id: '2', name: 'Work', count: 8 },
  { id: '3', name: 'Projects', count: 5 },
  { id: '4', name: 'References', count: 3 },
];

export const mockTags: Tag[] = [
  { id: '1', name: 'Important', color: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300' },
  { id: '2', name: 'Idea', color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300' },
  { id: '3', name: 'Research', color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300' },
  { id: '4', name: 'Task', color: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300' },
];

export const mockDocuments: Document[] = [
  {
    id: '1',
    title: 'Welcome to 2nd Brain',
    description: 'Getting started with your new knowledge management system',
    date: '2026-02-21',
    folder: 'Personal',
    content: 'Welcome to your second brain...',
    tags: [mockTags[0], mockTags[1]],
  },
  {
    id: '2',
    title: 'Daily Journal',
    description: 'Morning check-in completed',
    date: '2026-02-21',
    folder: 'Personal',
    content: 'Today I started the new 2nd Brain project...',
    tags: [mockTags[3]],
  },
  {
    id: '3',
    title: 'Market Notes',
    description: 'Crypto trends and analysis',
    date: '2026-02-21',
    folder: 'Work',
    content: 'Analyzing market trends for Q1...',
    tags: [mockTags[2]],
  },
];
