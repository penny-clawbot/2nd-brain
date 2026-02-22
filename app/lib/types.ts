export interface Document {
  id: string;
  title: string;
  description: string;
  date: string;
  folder: string;
  content?: string;
  tags?: Tag[];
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

export interface AppState {
  documents: Document[];
  folders: Folder[];
  tags: Tag[];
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
  | { type: 'SET_SEARCH_QUERY'; payload: string }
  | { type: 'SET_SELECTED_FOLDER'; payload: string | null }
  | { type: 'SET_TAGS'; payload: Tag[] }
  | { type: 'ADD_TAG'; payload: Tag }
  | { type: 'DELETE_TAG'; payload: string }
  | { type: 'SET_ADVANCED_SEARCH'; payload: AppState['advancedSearch'] };
