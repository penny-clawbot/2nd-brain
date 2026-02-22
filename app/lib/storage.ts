import { Document, Folder } from './types';

const DOCUMENTS_KEY = '2nd-brain-documents';
const FOLDERS_KEY = '2nd-brain-folders';

export const storage = {
  documents: {
    get: (): Document[] => {
      if (typeof window === 'undefined') return [];
      const data = localStorage.getItem(DOCUMENTS_KEY);
      return data ? JSON.parse(data) : [];
    },
    set: (documents: Document[]): void => {
      if (typeof window === 'undefined') return;
      localStorage.setItem(DOCUMENTS_KEY, JSON.stringify(documents));
    },
  },
  folders: {
    get: (): Folder[] => {
      if (typeof window === 'undefined') return [];
      const data = localStorage.getItem(FOLDERS_KEY);
      return data ? JSON.parse(data) : [];
    },
    set: (folders: Folder[]): void => {
      if (typeof window === 'undefined') return;
      localStorage.setItem(FOLDERS_KEY, JSON.stringify(folders));
    },
  },
};
