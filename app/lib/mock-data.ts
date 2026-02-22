export interface Document {
  id: string;
  title: string;
  description: string;
  date: string;
  folder: string;
  content?: string;
  tags?: Tag[];
  isFavorite?: boolean;
  isArchived?: boolean;
}

export interface Folder {
  id: string;
  name: string;
  count: number;
}

export interface Tag {
  id: string;
  name: string;
  color: string;
}

export interface Template {
  id: string;
  name: string;
  icon: string;
  content: string;
  folder: string;
}

export interface AppState {
  documents: Document[];
  folders: Folder[];
  tags: Tag[];
  templates?: Template[];
  searchQuery: string;
  selectedFolder: string | null;
  advancedSearch: {
    query: string;
    dateRange: { start: string; end: string };
    selectedFolders: string[];
  };
}

export type AppAction =
  | { type: 'SET_DOCUMENTS'; payload: Document[] }
  | { type: 'ADD_DOCUMENT'; payload: Document }
  | { type: 'UPDATE_DOCUMENT'; payload: { id: string; document: Partial<Document> } }
  | { type: 'DELETE_DOCUMENT'; payload: string }
  | { type: 'SET_FOLDERS'; payload: Folder[] }
  | { type: 'ADD_FOLDER'; payload: Folder }
  | { type: 'UPDATE_FOLDER'; payload: { id: string; folder: Partial<Folder> } }
  | { type: 'DELETE_FOLDER'; payload: string }
  | { type: 'SET_TAGS'; payload: Tag[] }
  | { type: 'ADD_TAG'; payload: Tag }
  | { type: 'DELETE_TAG'; payload: string }
  | { type: 'SET_SEARCH_QUERY'; payload: string }
  | { type: 'SET_SELECTED_FOLDER'; payload: string | null }
  | { type: 'SET_ADVANCED_SEARCH'; payload: AppState['advancedSearch'] }
  | { type: 'TOGGLE_FAVORITE'; payload: string }
  | { type: 'TOGGLE_ARCHIVE'; payload: string }
  | { type: 'IMPORT_DOCUMENTS'; payload: Document[] }
  | { type: 'DUPLICATE_DOCUMENT'; payload: Document }
  | { type: 'MOVE_DOCUMENT_TO_FOLDER'; payload: { id: string; folderId: string } }
  | { type: 'SET_TEMPLATES'; payload: Template[] };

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
  { id: '4', name: "Task", color: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300' },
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
    isFavorite: true,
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

// Static templates to avoid hydration errors
export const mockTemplates: Template[] = [
  {
    id: '1',
    name: 'Meeting Notes',
    icon: '📋',
    content: `# Meeting

**Date:** ${new Date().toLocaleDateString()}
**Attendees:** 

## Agenda
- 

## Notes
- 

## Action Items
- [ ] 

## Decisions
- `,

    folder: 'Work',
  },
  {
    id: '2',
    name: 'Project Plan',
    icon: '🎯',
    content: `# Project Plan

## Project Name

## Timeline
- **Start Date:** 
- **End Date:** 
- **Milestones:**
  - 
  - 
  - 

## Goals
- Primary:
- Secondary:

## Resources
- Team:
- Budget:
- Tools:

## Risks & Mitigation
- 

## Notes
- 
`,

    folder: 'Projects',
  },
  {
    id: '3',
    name: 'Daily Journal',
    icon: '📝',
    content: `# Daily Journal

**Mood:** 

## Weather

## Key Events
- 

## Reflections
- What went well:
- What could be improved:
- What I'm grateful for:

## Tomorrow's Priorities
- 
- 
- 
`,

    folder: 'Personal',
  },
  {
    id: '4',
    name: 'Quick Note',
    icon: '⚡',
    content: `# Quick Note

**Date:** ${new Date().toLocaleDateString()}

## Notes
`,

    folder: 'Personal',
  },
];

export const getTemplateDate = () => new Date().toLocaleDateString();
