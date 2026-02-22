"use client";

import { useState, useMemo, useEffect } from 'react';
import { Menu, Filter, Download } from 'lucide-react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { DocumentList } from './components/DocumentList';
import { NewFolderModal } from './components/NewFolderModal';
import { DocumentEditor } from './components/DocumentEditor';
import { DeleteConfirmModal } from './components/DeleteConfirmModal';
import { MobileMenu } from './components/MobileMenu';
import { RichTextEditor } from './components/RichTextEditor';
import { TagPicker } from './components/TagPicker';
import { AdvancedSearch } from './components/AdvancedSearch';
import { ExportModal } from './components/ExportModal';
import { NewDocumentButton } from './components/NewDocumentButton';
import { useApp } from './context/AppContext';
import { Document, Folder, Tag } from './lib/types';

const ITEMS_PER_PAGE = 10;

export default function Home() {
  const { state, dispatch } = useApp();

  // State for modals
  const [isNewFolderModalOpen, setIsNewFolderModalOpen] = useState(false);
  const [isDocumentEditorOpen, setIsDocumentEditorOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [isTagPickerOpen, setIsTagPickerOpen] = useState(false);
  const [selectedTags, setSelectedTags] = useState<Tag[]>([]);
  const [isAdvancedSearchOpen, setIsAdvancedSearchOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobile, setIsMobile] = useState(false);

  // Delete confirmation state
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteTargetType, setDeleteTargetType] = useState<'document' | 'folder' | null>(null);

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

  // Advanced search filter
  const filteredDocuments = useMemo(() => {
    return state.documents.filter((doc) => {
      const matchesAdvancedQuery =
        !state.advancedSearch.query ||
        doc.title.toLowerCase().includes(state.advancedSearch.query.toLowerCase()) ||
        doc.description.toLowerCase().includes(state.advancedSearch.query.toLowerCase()) ||
        doc.content?.toLowerCase().includes(state.advancedSearch.query.toLowerCase());

      const matchesDateRange =
        !state.advancedSearch.dateRange.start ||
        !state.advancedSearch.dateRange.end ||
        (new Date(doc.date) >= new Date(state.advancedSearch.dateRange.start) &&
          new Date(doc.date) <= new Date(state.advancedSearch.dateRange.end));

      const matchesFolder =
        state.advancedSearch.selectedFolders.length === 0 ||
        state.advancedSearch.selectedFolders.some(
          (folderId) =>
            foldersWithCounts.find((f) => f.id === folderId)?.name === doc.folder
        );

      return matchesAdvancedQuery && matchesDateRange && matchesFolder;
    });
  }, [
    state.documents,
    state.advancedSearch.query,
    state.advancedSearch.dateRange,
    state.advancedSearch.selectedFolders,
    foldersWithCounts,
  ]);

  // Basic search filter (legacy, for quick search bar)
  const basicFilteredDocuments = useMemo(() => {
    return state.documents.filter((doc) => {
      const matchesSearch =
        !state.searchQuery ||
        doc.title.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        doc.description.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        doc.content?.toLowerCase().includes(state.searchQuery.toLowerCase());

      const matchesFolder =
        state.selectedFolder === null ||
        foldersWithCounts.find((f) => f.id === state.selectedFolder)?.name === doc.folder;

      return matchesSearch && matchesFolder;
    });
  }, [state.documents, state.searchQuery, state.selectedFolder, foldersWithCounts]);

  // Use advanced search if open, otherwise use basic
  const displayDocuments = isAdvancedSearchOpen ? filteredDocuments : basicFilteredDocuments;

  // Pagination
  const totalPages = Math.ceil(displayDocuments.length / ITEMS_PER_PAGE);
  const paginatedDocuments = displayDocuments.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [state.searchQuery, state.selectedFolder, state.advancedSearch]);

  // Handlers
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
      dispatch({
        type: 'UPDATE_DOCUMENT',
        payload: { id: document.id, document },
      });
    } else {
      dispatch({ type: 'ADD_DOCUMENT', payload: document });
    }
  };

  const handleDeleteDocument = (document: Document) => {
    setDeleteTargetType('document');
    setIsDeleteModalOpen(true);
  };

  const handleDeleteFolder = (folder: Folder) => {
    const docsInFolder = state.documents.filter((doc) => doc.folder === folder.name);
    if (docsInFolder.length > 0) {
      alert(`Cannot delete "${folder.name}" folder. It contains ${docsInFolder.length} document(s). Please move or delete documents first.`);
      return;
    }
    setDeleteTargetType('folder');
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (deleteTargetType === null) return;

    // Find the target to delete
    let targetId: string | null = null;

    if (deleteTargetType === 'document') {
      const doc = state.documents.find((d) => d.title === selectedDocument?.title);
      if (doc) targetId = doc.id;
    } else if (deleteTargetType === 'folder') {
      targetId = state.selectedFolder || null;
    }

    if (targetId) {
      if (deleteTargetType === 'document') {
        dispatch({ type: 'DELETE_DOCUMENT', payload: targetId });
      } else if (deleteTargetType === 'folder') {
        dispatch({ type: 'DELETE_FOLDER', payload: targetId });
      }
    }

    setIsDeleteModalOpen(false);
    setDeleteTargetType(null);
  };

  const handleTagToggle = (tag: Tag) => {
    const isSelected = selectedTags.some((t) => t.id === tag.id);
    setSelectedTags(
      isSelected ? selectedTags.filter((t) => t.id !== tag.id) : [...selectedTags, tag]
    );
  };

  const handleCreateTag = (name: string) => {
    const TAG_COLORS = [
      'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',
      'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300',
      'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300',
      'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300',
      'bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300',
      'bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300',
    ];
    const color = TAG_COLORS[state.tags.length % TAG_COLORS.length];
    const tag: Tag = {
      id: Date.now().toString(),
      name: name.trim(),
      color,
    };
    dispatch({ type: 'ADD_TAG', payload: tag });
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
        {sidebarContent}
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
          onAdvancedSearch={() => setIsAdvancedSearchOpen(true)}
          onExport={() => setIsExportModalOpen(true)}
        />

        {/* Document List */}
        <main className="flex-1 p-6 overflow-auto">
          <DocumentList
            documents={paginatedDocuments}
            count={displayDocuments.length}
            onDocumentClick={handleDocumentClick}
            onDeleteDocument={handleDeleteDocument}
          />

          {/* Pagination */}
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              totalItems={displayDocuments.length}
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
        title={deleteTargetType === 'folder' ? 'Delete Folder?' : 'Delete Document?'}
        message={
          deleteTargetType === 'folder'
            ? 'This will permanently delete the folder. Make sure there are no documents in it.'
            : 'This will permanently delete this document. This action cannot be undone.'
        }
        type={deleteTargetType || 'document'}
      />

      <TagPicker
        isOpen={isTagPickerOpen}
        onClose={() => setIsTagPickerOpen(false)}
        selectedTags={selectedTags}
        onTagToggle={handleTagToggle}
        onCreateTag={handleCreateTag}
        availableTags={state.tags}
      />

      <AdvancedSearch
        isOpen={isAdvancedSearchOpen}
        onClose={() => setIsAdvancedSearchOpen(false)}
        onSearch={(query) => {
          dispatch({ type: 'SET_ADVANCED_SEARCH', payload: { ...state.advancedSearch, query } });
        }}
        onDateRangeChange={(start, end) => {
          dispatch({ type: 'SET_ADVANCED_SEARCH', payload: { ...state.advancedSearch, dateRange: { start, end } } });
        }}
        onFolderChange={(folderIds) => {
          dispatch({ type: 'SET_ADVANCED_SEARCH', payload: { ...state.advancedSearch, selectedFolders: folderIds } });
        }}
        searchQuery={state.advancedSearch.query}
        dateRange={state.advancedSearch.dateRange}
        selectedFolders={state.advancedSearch.selectedFolders}
        availableFolders={foldersWithCounts}
      />

      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        documents={displayDocuments}
      />
    </div>
  );
}

function Pagination({ currentPage, totalPages, onPageChange, totalItems, itemsPerPage }: any) {
  if (totalPages <= 1) return null;

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
      <p className="text-sm text-gray-600 dark:text-gray-400">
        Showing {startItem} to {endItem} of {totalItems} results
      </p>

      <div className="flex items-center gap-2">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="p-2 rounded-md transition-colors hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 disabled:text-gray-300 dark:disabled:text-gray-600 disabled:cursor-not-allowed"
        >
          Previous
        </button>

        <div className="flex items-center gap-1">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
            const showPage =
              page === 1 ||
              page === totalPages ||
              (page >= currentPage - 1 && page <= currentPage + 1);

            if (!showPage) {
              if (page === currentPage - 2 || page === currentPage + 2) {
                return (
                  <span key={page} className="px-2 text-sm text-gray-400">
                    ...
                  </span>
                );
              }
              return null;
            }

            return (
              <button
                key={page}
                onClick={() => onPageChange(page)}
                className={`w-8 h-8 rounded-md text-sm font-medium transition-colors ${
                  currentPage === page
                    ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                {page}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="p-2 rounded-md transition-colors hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 disabled:text-gray-300 dark:disabled:text-gray-600 disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>
    </div>
  );
}
