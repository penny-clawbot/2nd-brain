export interface Document {
  id: string;
  title: string;
  description: string;
  date: string;
  folder: string;
  content?: string;
}

export interface Folder {
  id: string;
  name: string;
  count: number;
}

export interface AppState {
  documents: Document[];
  folders: Folder[];
  searchQuery: string;
  selectedFolder: string | null;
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
  | { type: 'SET_SELECTED_FOLDER'; payload: string | null };
