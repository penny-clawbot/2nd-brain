"use client";

import { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { AppState, AppAction, Document, Folder, Tag, Template } from '../lib/types';
import { mockDocuments, mockFolders, mockTags, mockTemplates } from '../lib/mock-data';
import { storage } from '../lib/storage';

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

const initialState: AppState = {
  documents: mockDocuments,
  folders: mockFolders,
  tags: mockTags,
  templates: mockTemplates,
  searchQuery: '',
  selectedFolder: null,
  advancedSearch: {
    query: '',
    dateRange: { start: '', end: '' },
    selectedFolders: [],
  },
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_DOCUMENTS':
      return { ...state, documents: action.payload };

    case 'ADD_DOCUMENT':
      return { ...state, documents: [action.payload, ...state.documents] };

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
      return { ...state, folders: [action.payload, ...state.folders] };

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
      return { ...state, tags: [action.payload, ...state.tags] };

    case 'DELETE_TAG':
      return {
        ...state,
        tags: state.tags.filter((tag) => tag.id !== action.payload),
      };

    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload };

    case 'SET_SELECTED_FOLDER':
      return { ...state, selectedFolder: action.payload };

    case 'SET_ADVANCED_SEARCH':
      return { ...state, advancedSearch: action.payload };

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
      return { ...state, documents: [...action.payload, ...state.documents] };

    case 'DUPLICATE_DOCUMENT':
      return { ...state, documents: [action.payload, ...state.documents] };

    case 'MOVE_DOCUMENT_TO_FOLDER':
      return {
        ...state,
        documents: state.documents.map((doc) =>
          doc.id === action.payload.id ? { ...doc, folder: state.folders.find((f) => f.id === action.payload.folderId)?.name || doc.folder } : doc
        ),
      };

    case 'SET_TEMPLATES':
      return { ...state, templates: action.payload };

    default:
      return state;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // SAFEGUARD: Clear any cached modal states on mount
  useEffect(() => {
    // Clear any localStorage entries that might be causing auto-opening modals
    try {
      localStorage.removeItem('shortcutModalOpen');
      localStorage.removeItem('templateModalOpen');
      localStorage.removeItem('advancedSearchOpen');
      localStorage.removeItem('importModalOpen');
      localStorage.removeItem('exportModalOpen');
    } catch (error) {
      console.error('Failed to clear cached modal states:', error);
    }
  }, []);

  // Load from localStorage on mount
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

  // Save to localStorage on state change
  useEffect(() => {
    storage.documents.set(state.documents);
    storage.folders.set(state.folders);
  }, [state.documents, state.folders]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
