"use client";

import { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { AppState, AppAction, Document, Folder, Tag, Template } from '../lib/types';
import { templates, getTemplateDate } from '../lib/mock-data';
import { storage } from '../lib/storage';

// Initial state
const initialState: AppState = {
  documents: [],
  folders: [
    { id: '1', name: 'Personal', count: 0 },
    { id: '2', name: 'Work', count: 0 },
    { id: '3', name: 'Projects', count: 0 },
    { id: '4', name: 'References', count: 0 },
  ],
  tags: [
    { id: '1', name: 'Important', color: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300' },
    { id: '2', name: 'Idea', color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300' },
    { id: '3', name: 'Research', color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300' },
    { id: '4', name: "Task", color: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300' },
  ],
  templates: templates,
  searchQuery: '',
  selectedFolder: null,
  showArchived: false,
  advancedSearch: {
    query: '',
    dateRange: { start: '', end: '' },
    selectedFolders: [],
  },
};

// Reducer
function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_DOCUMENTS':
      return { ...state, documents: action.payload };

    case 'ADD_DOCUMENT':
      return { ...state, documents: [...state.documents, action.payload] };

    case 'UPDATE_DOCUMENT':
      return {
        ...state,
        documents: state.documents.map((doc) =>
          doc.id === action.payload.id ? { ...doc, ...action.payload.document } : doc
        ),
      };

    case 'DELETE_DOCUMENT':
      return {
        ...state,
        documents: state.documents.filter((doc) => doc.id !== action.payload),
      };

    case 'SET_FOLDERS':
      return { ...state, folders: action.payload };

    case 'ADD_FOLDER':
      return { ...state, folders: [...state.folders, action.payload] };

    case 'UPDATE_FOLDER':
      return {
        ...state,
        folders: state.folders.map((folder) =>
          folder.id === action.payload.id ? { ...folder, ...action.payload.folder } : folder
        ),
      };

    case 'DELETE_FOLDER':
      return {
        ...state,
        folders: state.folders.filter((folder) => folder.id !== action.payload),
      };

    case 'SET_TAGS':
      return { ...state, tags: action.payload };

    case 'ADD_TAG':
      return { ...state, tags: [...state.tags, action.payload] };

    case 'DELETE_TAG':
      return { ...state, tags: state.tags.filter((tag) => tag.id !== action.payload) };

    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload };

    case 'SET_SELECTED_FOLDER':
      return { ...state, selectedFolder: action.payload };

    case 'SET_SHOW_ARCHIVED':
      return { ...state, showArchived: action.payload };

    case 'SET_ADVANCED_SEARCH':
      return {
        ...state,
        advancedSearch: { ...state.advancedSearch, ...action.payload },
      };

    case 'TOGGLE_FAVORITE':
      return {
        ...state,
        documents: state.documents.map((doc) =>
          doc.id === action.payload ? { ...doc, isFavorite: !doc.isFavorite } : doc
        ),
      };

    case 'TOGGLE_ARCHIVE':
      return {
        ...state,
        documents: state.documents.map((doc) =>
          doc.id === action.payload ? { ...doc, isArchived: !doc.isArchived } : doc
        ),
      };

    case 'IMPORT_DOCUMENTS':
      return { ...state, documents: [...state.documents, ...action.payload] };

    case 'DUPLICATE_DOCUMENT':
      return { ...state, documents: [...state.documents, action.payload] };

    case 'MOVE_DOCUMENT_TO_FOLDER':
      return {
        ...state,
        documents: state.documents.map((doc) =>
          doc.id === action.payload.id ? { ...doc, folder: action.payload.folderId } : doc
        ),
      };

    default:
      return state;
  }
}

// Create context with proper type
const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  addDocument: (doc: Omit<Document, 'tags'>) => void;
  updateDocument: (doc: Omit<Document, 'tags'>) => void;
  deleteDocument: (doc: Document) => void;
  addFolder: (folder: Folder) => void;
  updateFolder: (folder: Omit<Folder, 'count'>) => void;
  deleteFolder: (folder: Folder) => void;
  addTag: (tag: Tag) => void;
  deleteTag: (tag: string) => void;
  setSearchQuery: (query: string) => void;
  setSelectedFolder: (folderId: string | null) => void;
  setShowArchived: (show: boolean) => void;
  setAdvancedSearch: (search: AppState['advancedSearch']) => void;
  importDocuments: (documents: Document[]) => void;
  exportDocuments: (documents: Document[]) => void;
  duplicateDocument: (doc: Document) => void;
  toggleFavorite: (doc: Document) => void;
  toggleArchive: (doc: Document) => void;
  moveToFolder: (docId: string, folderId: string) => void;
} | undefined>(undefined);

// Provider component
export const AppProvider = ({ children }: { children?: ReactNode }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedDocuments = storage.documents.get();
    const savedFolders = storage.folders.get();
    if (savedDocuments.length > 0) {
      dispatch({ type: 'SET_DOCUMENTS', payload: savedDocuments });
    }
    if (savedFolders.length > 0) {
      dispatch({ type: 'SET_FOLDERS', payload: savedFolders });
    }
  }, []);

  // Save data to localStorage whenever state changes
  useEffect(() => {
    storage.documents.set(state.documents);
    storage.folders.set(state.folders);
  }, [state.documents, state.folders]);

  const addDocument = (doc: Omit<Document, 'tags'>) => {
    const newDoc: Document = {
      ...doc,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      tags: [],
    };
    dispatch({ type: 'ADD_DOCUMENT', payload: newDoc });
  };

  const updateDocument = (doc: Omit<Document, 'tags'>) => {
    dispatch({
      type: 'UPDATE_DOCUMENT',
      payload: { id: doc.id, document: { ...doc, updatedAt: new Date().toISOString() } },
    });
  };

  const deleteDocument = (doc: Document) => {
    dispatch({ type: 'DELETE_DOCUMENT', payload: doc.id });
  };

  const addFolder = (folder: Folder) => {
    const newFolder = { ...folder, id: Date.now().toString(), count: 0 };
    dispatch({ type: 'ADD_FOLDER', payload: newFolder });
  };

  const updateFolder = (folder: Omit<Folder, 'count'>) => {
    dispatch({ type: 'UPDATE_FOLDER', payload: { id: folder.id, folder } });
  };

  const deleteFolder = (folder: Folder) => {
    dispatch({ type: 'DELETE_FOLDER', payload: folder.id });
  };

  const addTag = (tag: Tag) => {
    const newTag = { ...tag, id: Date.now().toString() };
    dispatch({ type: 'ADD_TAG', payload: newTag });
  };

  const deleteTag = (tag: string) => {
    dispatch({ type: 'DELETE_TAG', payload: tag });
  };

  const setSearchQuery = (query: string) => {
    dispatch({ type: 'SET_SEARCH_QUERY', payload: query });
  };

  const setSelectedFolder = (folderId: string | null) => {
    dispatch({ type: 'SET_SELECTED_FOLDER', payload: folderId });
  };

  const setShowArchived = (show: boolean) => {
    dispatch({ type: 'SET_SHOW_ARCHIVED', payload: show });
  };

  const setAdvancedSearch = (search: AppState['advancedSearch']) => {
    dispatch({ type: 'SET_ADVANCED_SEARCH', payload: search });
  };

  const importDocuments = (documents: Document[]) => {
    dispatch({ type: 'IMPORT_DOCUMENTS', payload: documents });
  };

  const exportDocuments = (documents: Document[]) => {
    // Export logic handled in components
    console.log('Exporting documents:', documents);
  };

  const duplicateDocument = (doc: Document) => {
    const duplicate: Document = {
      ...doc,
      id: Date.now().toString(),
      title: `${doc.title} (Copy)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    dispatch({ type: 'DUPLICATE_DOCUMENT', payload: duplicate });
  };

  const toggleFavorite = (doc: Document) => {
    dispatch({ type: 'TOGGLE_FAVORITE', payload: doc.id });
  };

  const toggleArchive = (doc: Document) => {
    dispatch({ type: 'TOGGLE_ARCHIVE', payload: doc.id });
  };

  const moveToFolder = (docId: string, folderId: string) => {
    dispatch({ type: 'MOVE_DOCUMENT_TO_FOLDER', payload: { id: docId, folderId } });
  };

  const value = {
    state,
    dispatch,
    addDocument,
    updateDocument,
    deleteDocument,
    addFolder,
    updateFolder,
    deleteFolder,
    addTag,
    deleteTag,
    setSearchQuery,
    setSelectedFolder,
    setShowArchived,
    setAdvancedSearch,
    importDocuments,
    exportDocuments,
    duplicateDocument,
    toggleFavorite,
    toggleArchive,
    moveToFolder,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

// Hook to use context
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
