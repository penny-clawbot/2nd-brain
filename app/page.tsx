"use client";

import { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { DocumentList } from './components/DocumentList';
import { NewDocumentButton } from './components/NewDocumentButton';
import { NewFolderModal } from './components/NewFolderModal';
import { NewDocumentModal } from './components/NewDocumentModal';
import { useApp } from './context/AppContext';
import { Document } from './lib/types';

export default function Home() {
  const { state, dispatch } = useApp();
  const [isNewFolderModalOpen, setIsNewFolderModalOpen] = useState(false);
  const [isNewDocumentModalOpen, setIsNewDocumentModalOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);

  // Filter documents by search query and selected folder
  const filteredDocuments = state.documents.filter((doc) => {
    const matchesSearch =
      doc.title.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
      doc.description.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
      doc.content?.toLowerCase().includes(state.searchQuery.toLowerCase());

    const matchesFolder =
      state.selectedFolder === null || doc.folder === state.selectedFolder;

    return matchesSearch && matchesFolder;
  });

  const handleFolderSelect = (folderId: string | null) => {
    dispatch({ type: 'SET_SELECTED_FOLDER', payload: folderId });
  };

  const handleSearchChange = (query: string) => {
    dispatch({ type: 'SET_SEARCH_QUERY', payload: query });
  };

  const handleDocumentClick = (document: Document) => {
    setSelectedDocument(document);
    // TODO: Open document editor/viewer
    console.log('Document clicked:', document);
  };

  const handleAddFolder = () => {
    setIsNewFolderModalOpen(true);
  };

  const handleAddDocument = () => {
    setIsNewDocumentModalOpen(true);
  };

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-black">
      <Sidebar
        folders={state.folders}
        selectedFolder={state.selectedFolder}
        onFolderSelect={handleFolderSelect}
        onAddFolder={handleAddFolder}
      />

      <div className="flex-1 flex flex-col">
        <Header searchQuery={state.searchQuery} onSearchChange={handleSearchChange} />

        <main className="flex-1 p-6 overflow-auto">
          <DocumentList
            documents={filteredDocuments}
            count={filteredDocuments.length}
            onDocumentClick={handleDocumentClick}
          />
        </main>

        <NewDocumentButton onClick={handleAddDocument} />
      </div>

      <NewFolderModal
        isOpen={isNewFolderModalOpen}
        onClose={() => setIsNewFolderModalOpen(false)}
      />

      <NewDocumentModal
        isOpen={isNewDocumentModalOpen}
        onClose={() => setIsNewDocumentModalOpen(false)}
      />
    </div>
  );
}
