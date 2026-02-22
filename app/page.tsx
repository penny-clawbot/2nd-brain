"use client";

import { useState, useMemo, useEffect } from 'react';
import { Menu } from 'lucide-react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { DocumentList } from './components/DocumentList';
import { NewDocumentButton } from './components/NewDocumentButton';
import { NewFolderModal } from './components/NewFolderModal';
import { DocumentEditor } from './components/DocumentEditor';
import { DeleteConfirmModal } from './components/DeleteConfirmModal';
import { MobileMenu } from './components/MobileMenu';
import { Pagination } from './components/Pagination';
import { useApp } from './context/AppContext';
import { Document, Folder } from './lib/types';

const ITEMS_PER_PAGE = 10;

export default function Home() {
  const { state, dispatch } = useApp();
  const [isNewFolderModalOpen, setIsNewFolderModalOpen] = useState(false);
  const [isDocumentEditorOpen, setIsDocumentEditorOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{
    type: 'document' | 'folder';
    id: string;
  } | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile viewport
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Recalculate folder counts dynamically
  const foldersWithCounts = useMemo(() => {
    return state.folders.map((folder) => ({
      ...folder,
      count: state.documents.filter((doc) => doc.folder === folder.name).length,
    }));
  }, [state.documents, state.folders]);

  // Filter documents by search query and selected folder
  const filteredDocuments = useMemo(() => {
    return state.documents.filter((doc) => {
      const matchesSearch =
        doc.title.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        doc.description.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        doc.content?.toLowerCase().includes(state.searchQuery.toLowerCase());

      const matchesFolder =
        state.selectedFolder === null ||
        foldersWithCounts.find((f) => f.id === state.selectedFolder)?.name === doc.folder;

      return matchesSearch && matchesFolder;
    });
  }, [state.documents, state.searchQuery, state.selectedFolder, foldersWithCounts]);

  // Pagination
  const totalPages = Math.ceil(filteredDocuments.length / ITEMS_PER_PAGE);
  const paginatedDocuments = filteredDocuments.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [state.searchQuery, state.selectedFolder]);

  const handleFolderSelect = (folderId: string | null) => {
    dispatch({ type: 'SET_SELECTED_FOLDER', payload: folderId });
    setIsMobileMenuOpen(false);
  };

  const handleSearchChange = (query: string) => {
    dispatch({ type: 'SET_SEARCH_QUERY', payload: query });
  };

  const handleDocumentClick = (document: Document) => {
    setSelectedDocument(document);
    setIsDocumentEditorOpen(true);
  };

  const handleNewDocument = () => {
    setSelectedDocument(null);
    setIsDocumentEditorOpen(true);
  };

  const handleAddFolder = () => {
    setIsNewFolderModalOpen(true);
  };

  const handleSaveDocument = (document: Document) => {
    const existingDoc = state.documents.find((d) => d.id === document.id);

    if (existingDoc) {
      // Update existing document
      dispatch({
        type: 'UPDATE_DOCUMENT',
        payload: { id: document.id, document },
      });
    } else {
      // Create new document
      dispatch({ type: 'ADD_DOCUMENT', payload: document });
    }
  };

  const handleDeleteDocument = (document: Document) => {
    setDeleteTarget({ type: 'document', id: document.id });
    setIsDeleteModalOpen(true);
  };

  const handleDeleteFolder = (folder: Folder) => {
    const docsInFolder = state.documents.filter((doc) => doc.folder === folder.name);
    if (docsInFolder.length > 0) {
      alert(`Cannot delete "${folder.name}" folder. It contains ${docsInFolder.length} document(s). Please move or delete the documents first.`);
      return;
    }
    setDeleteTarget({ type: 'folder', id: folder.id });
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;

    if (deleteTarget.type === 'document') {
      dispatch({ type: 'DELETE_DOCUMENT', payload: deleteTarget.id });
    } else if (deleteTarget.type === 'folder') {
      dispatch({ type: 'DELETE_FOLDER', payload: deleteTarget.id });
    }

    setDeleteTarget(null);
  };

  const sidebarContent = (
    <Sidebar
      folders={foldersWithCounts}
      selectedFolder={state.selectedFolder}
      onFolderSelect={handleFolderSelect}
      onAddFolder={handleAddFolder}
      onDeleteFolder={handleDeleteFolder}
    />
  );

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-black">
      {/* Desktop Sidebar */}
      {!isMobile && sidebarContent}

      {/* Mobile Menu */}
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)}>
        <Sidebar
          folders={foldersWithCounts}
          selectedFolder={state.selectedFolder}
          onFolderSelect={handleFolderSelect}
          onAddFolder={handleAddFolder}
          onDeleteFolder={handleDeleteFolder}
        />
      </MobileMenu>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <Header
          searchQuery={state.searchQuery}
          onSearchChange={handleSearchChange}
          onMenuClick={() => setIsMobileMenuOpen(true)}
          showMenuButton={isMobile}
          onNewDocument={handleNewDocument}
        />

        {/* Document List */}
        <main className="flex-1 p-6 overflow-auto">
          <DocumentList
            documents={paginatedDocuments}
            count={filteredDocuments.length}
            onDocumentClick={handleDocumentClick}
            onDeleteDocument={handleDeleteDocument}
          />

          {/* Pagination */}
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              totalItems={filteredDocuments.length}
              itemsPerPage={ITEMS_PER_PAGE}
            />
          )}
        </main>

        {/* New Document Button (only on mobile) */}
        {isMobile && (
          <NewDocumentButton onClick={handleNewDocument} />
        )}
      </div>

      {/* Modals */}
      <NewFolderModal
        isOpen={isNewFolderModalOpen}
        onClose={() => setIsNewFolderModalOpen(false)}
      />

      <DocumentEditor
        document={selectedDocument}
        isOpen={isDocumentEditorOpen}
        onClose={() => setIsDocumentEditorOpen(false)}
        onSave={handleSaveDocument}
      />

      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        title={deleteTarget?.type === 'folder' ? 'Delete Folder?' : 'Delete Document?'}
        message={
          deleteTarget?.type === 'folder'
            ? 'This will permanently delete the folder. Make sure there are no documents in it.'
            : 'This will permanently delete this document. This action cannot be undone.'
        }
        type={deleteTarget?.type || 'document'}
      />
    </div>
  );
}
