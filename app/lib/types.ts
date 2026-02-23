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
  createdAt?: string;
  updatedAt?: string;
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
  templates: Template[];
  searchQuery: string;
  selectedFolder: string | null;
  showArchived: boolean;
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
  | { type: 'SET_SHOW_ARCHIVED'; payload: boolean }
  | { type: 'SET_ADVANCED_SEARCH'; payload: AppState['advancedSearch'] }
  | { type: 'TOGGLE_FAVORITE'; payload: string }
  | { type: 'TOGGLE_ARCHIVE'; payload: string }
  | { type: 'IMPORT_DOCUMENTS'; payload: Document[] }
  | { type: 'DUPLICATE_DOCUMENT'; payload: Document }
  | { type: 'MOVE_DOCUMENT_TO_FOLDER'; payload: { id: string; folderId: string } };
