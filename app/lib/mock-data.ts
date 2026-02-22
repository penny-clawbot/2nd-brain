import { Document, Folder } from './types';

export const mockFolders: Folder[] = [
  { id: '1', name: 'Personal', count: 12 },
  { id: '2', name: 'Work', count: 8 },
  { id: '3', name: 'Projects', count: 5 },
  { id: '4', name: 'References', count: 3 },
];

export const mockDocuments: Document[] = [
  {
    id: '1',
    title: 'Welcome to 2nd Brain',
    description: 'Getting started with your new knowledge management system',
    date: '2026-02-21',
    folder: 'Personal',
    content: 'Welcome to your second brain...',
  },
  {
    id: '2',
    title: 'Daily Journal',
    description: 'Morning check-in completed',
    date: '2026-02-21',
    folder: 'Personal',
    content: 'Today I started the new 2nd Brain project...',
  },
  {
    id: '3',
    title: 'Market Notes',
    description: 'Crypto trends and analysis',
    date: '2026-02-21',
    folder: 'Work',
    content: 'Analyzing market trends for Q1...',
  },
];
