"use client";

import { useState, useMemo, useEffect } from 'react';
import { Menu, Filter, Download, Upload, FileDown, FolderPlus, Star, Archive, Zap } from 'lucide-react';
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
import { ImportModal } from './components/ImportModal';
import { QuickActions } from './components/QuickActions';
import { TemplateModal } from './components/TemplateModal';
import { ShortcutModal } from './components/ShortcutModal';
import { NewDocumentButton } from './components/NewDocumentButton';
import { useApp } from './context/AppContext';
import { Document, Folder } from './lib/types';
import { templates, getTemplateDate } from './lib/mock-data';

const ITEMS_PER_PAGE = 10;

export default function Home() {
  const { state, dispatch, setShowArchived } = useApp();

  // Modal states - ALL START AT FALSE
  const [isNewFolderModalOpen, setIsNewFolderModalOpen] = useState(false);
  const [isDocumentEditorOpen, setIsDocumentEditorOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [isTagPickerOpen, setIsTagPickerOpen] = useState(false);
  const [selectedTags, setSelectedTags] = useState<Document['tags'] | undefined>(undefined);
  const [isAdvancedSearchOpen, setIsAdvancedSearchOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);  // Template modal starts CLOSED
  const [isShortcutModalOpen, setIsShortcutModalOpen] = useState(false);
  const [isQuickActionsOpen, setIsQuickActionsOpen] = useState<Document | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteTargetType, setDeleteTargetType] = useState<'document' | 'folder' | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobile, setIsMobile] = useState(false);

  // Close all modals function - CLOSES ALL AT ONCE
  const closeAllModals = () => {
    setIsNewFolderModalOpen(false);
    setIsDocumentEditorOpen(false);
    setIsMobileMenuOpen(false);
    setIsTagPickerOpen(false);
    setIsAdvancedSearchOpen(false);
    setIsExportModalOpen(false);
    setIsImportModalOpen(false);
    setIsTemplateModalOpen(false);  // TEMPLATE MODAL STARTS CLOSED
    setIsShortcutModalOpen(false);
    setIsQuickActionsOpen(null);
    setIsDeleteModalOpen(false);
    setDeleteTargetType(null);
    setSelectedDocument(null);
    setSelectedTags(undefined);
  };

  // Detect mobile viewport
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    const resizeHandler = () => {
      requestAnimationFrame(checkMobile);
    };
    window.addEventListener('resize', resizeHandler, { passive: true });
    return () => window.removeEventListener('resize', resizeHandler);
  }, []);

  // Escape key handler to close modals
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        closeAllModals();  // Close ALL modals
      }
    };

    // Keyboard shortcuts handler
    const handleKeyboardShortcuts = (e: KeyboardEvent) => {
      // Open shortcuts modal with ?
      if (e.key === '?' && !e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        closeAllModals();
        setIsShortcutModalOpen(true);
      }
    };

    window.addEventListener('keydown', handleEscape);
    window.addEventListener('keydown', handleKeyboardShortcuts);
    return () => {
      window.removeEventListener('keydown', handleEscape);
      window.removeEventListener('keydown', handleKeyboardShortcuts);
    };
  }, []);

  // Recalculate folder counts dynamically
  const foldersWithCounts = useMemo(() => {
    return state.folders.map((folder) => ({
      ...folder,
      count: state.documents.filter((doc) => doc.folder === folder.name && !doc.isArchived).length,
    }));
  }, [state.documents, state.folders]);

  // Advanced search filter
  const filteredDocuments = useMemo(() => {
    return state.documents.filter((doc) => {
      const matchesAdvancedQuery =
        !state.advancedSearch.query ||
        doc.title.toLowerCase().includes(state.advancedSearch.query.toLowerCase()) ||
        doc.description.toLowerCase().includes(state.advancedSearch.query.toLowerCase()) ||
        (doc.content || '').toLowerCase().includes(state.advancedSearch.query.toLowerCase());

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

      const matchesArchived = state.showArchived ? true : !doc.isArchived;

      return matchesAdvancedQuery && matchesDateRange && matchesFolder && matchesArchived;
    });
  }, [
    state.documents,
    state.advancedSearch.query,
    state.advancedSearch.dateRange,
    state.advancedSearch.selectedFolders,
    foldersWithCounts,
    state.showArchived,
  ]);

  // Basic search filter (legacy, for quick search bar)
  const basicFilteredDocuments = useMemo(() => {
    return state.documents.filter((doc) => {
      const matchesSearch =
        !state.searchQuery ||
        doc.title.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        doc.description.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        (doc.content || '').toLowerCase().includes(state.searchQuery.toLowerCase());

      const matchesFolder =
        state.selectedFolder === null ||
        foldersWithCounts.find((f) => f.id === state.selectedFolder)?.name === doc.folder;

      const matchesArchived = state.showArchived ? true : !doc.isArchived;

      return matchesSearch && matchesFolder && matchesArchived;
    });
  }, [state.documents, state.searchQuery, state.selectedFolder, foldersWithCounts, state.showArchived]);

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
    setSelectedTags(document.tags);
    setIsDocumentEditorOpen(true);
  };

  const handleNewDocument = () => {
    setSelectedDocument(null);
    setSelectedTags(undefined);
    setIsDocumentEditorOpen(true);
  };

  const handleNewDocumentFromTemplate = (template: any) => {
    const newDoc = {
      id: Date.now().toString(),
      title: template.name,
      description: 'Created from template',
      content: template.content,
      folder: template.folder,
      date: new Date().toISOString().split('T')[0],
      tags: [],
      isFavorite: false,
      isArchived: false,
    };
    dispatch({ type: 'ADD_DOCUMENT', payload: newDoc });
    closeAllModals();  // Close ALL modals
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
    closeAllModals();  // Close ALL modals
    setSelectedDocument(null);
  };

  const handleDeleteDocument = (document: Document) => {
    setDeleteTargetType('document');
    setIsDeleteModalOpen(true);
  };

  const handleDeleteFolder = (folder: Folder) => {
    const docsInFolder = state.documents.filter((doc) => doc.folder === folder.name && !doc.isArchived);
    if (docsInFolder.length > 0) {
      alert(`Cannot delete "${folder.name}" folder. It contains ${docsInFolder.length} document(s). Please move or delete documents first.`);
      return;
    }
    setDeleteTargetType('folder');
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (!deleteTargetType) return;

    // Find to target to delete
    let targetId: string | null = null;

    if (deleteTargetType === 'document' && selectedDocument) {
      targetId = selectedDocument.id;
    } else if (deleteTargetType === 'folder') {
      targetId = state.selectedFolder;
    }

    if (targetId) {
      if (deleteTargetType === 'document') {
        dispatch({ type: 'DELETE_DOCUMENT', payload: targetId });
      } else if (deleteTargetType === 'folder') {
        dispatch({ type: 'DELETE_FOLDER', payload: targetId });
      }
    }

    closeAllModals();  // Close ALL modals
    setDeleteTargetType(null);
    setSelectedDocument(null);
  };

  const handleDuplicateDocument = (document: Document) => {
    const newDoc = {
      ...document,
      id: Date.now().toString(),
      title: `${document.title} (Copy)`,
    };
    dispatch({ type: 'DUPLICATE_DOCUMENT', payload: newDoc });
    setIsQuickActionsOpen(null);
  };

  const handleToggleFavorite = (document: Document) => {
    dispatch({ type: 'TOGGLE_FAVORITE', payload: document.id });
    setIsQuickActionsOpen(null);
  };

  const handleToggleArchive = (document: Document) => {
    dispatch({ type: 'TOGGLE_ARCHIVE', payload: document.id });
    setIsQuickActionsOpen(null);
  };

  const handleMoveToFolder = (docId: string, folderId: string) => {
    dispatch({ type: 'MOVE_DOCUMENT_TO_FOLDER', payload: { id: docId, folderId } });
    setIsQuickActionsOpen(null);
  };

  const handleImportDocuments = (documents: Document[]) => {
    dispatch({ type: 'IMPORT_DOCUMENTS', payload: documents });
    closeAllModals();  // Close ALL modals
  };

  const handleTagToggle = (tag: any) => {
    const currentTags = selectedTags || [];
    const isSelected = currentTags.some((t: any) => t.id === tag.id);
    const newTags = isSelected
      ? currentTags.filter((t: any) => t.id !== tag.id)
      : [...currentTags, tag];

    setSelectedTags(newTags);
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
      <MobileMenu isOpen={isMobileMenuOpen} onClose={closeAllModals}>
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
          onAdvancedSearch={() => {
            closeAllModals();
            setIsAdvancedSearchOpen(true);
          }}
          onExport={() => {
            closeAllModals();
            setIsExportModalOpen(true);
          }}
          onImport={() => {
            closeAllModals();
            setIsImportModalOpen(true);
          }}
          onTemplates={() => {
            closeAllModals();
            setIsTemplateModalOpen(true);  // TEMPLATE MODAL OPENS HERE
          }}
          onShortcuts={() => {
            closeAllModals();
            setIsShortcutModalOpen(true);
          }}
        />

        {/* Show Archived Toggle */}
        <div className="px-6 py-3 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
          <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
            <input
              type="checkbox"
              checked={state.showArchived}
              onChange={(e) => setShowArchived(e.target.checked)}
              className="rounded border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:ring-gray-500 dark:focus:ring-gray-600"
            />
            Show archived documents
          </label>
        </div>

        {/* Document List */}
        <main className="flex-1 p-6 overflow-auto">
          <DocumentList
            documents={paginatedDocuments}
            count={displayDocuments.length}
            onDocumentClick={handleDocumentClick}
            onDeleteDocument={handleDeleteDocument}
            onQuickActions={(doc: Document) => {
              setIsQuickActionsOpen(doc);
              setSelectedDocument(doc);
            }}
          />

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1} to {Math.min(currentPage * ITEMS_PER_PAGE, displayDocuments.length)} of {displayDocuments.length} results
              </p>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage(currentPage - 1)}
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
                        onClick={() => setCurrentPage(page)}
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
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-md transition-colors hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 disabled:text-gray-300 dark:disabled:text-gray-600 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </main>

        {/* New Document Button (only on mobile) */}
        {isMobile && (
          <NewDocumentButton onClick={handleNewDocument} />
        )}
      </div>

      {/* Modals - ALL CLOSES PROPERLY */}
      <NewFolderModal
        isOpen={isNewFolderModalOpen}
        onClose={closeAllModals}
      />

      <DocumentEditor
        document={selectedDocument}
        isOpen={isDocumentEditorOpen}
        onClose={closeAllModals}
        onSave={handleSaveDocument}
      />

      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={closeAllModals}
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
        onClose={closeAllModals}
        selectedTags={selectedTags || []}
        onTagToggle={handleTagToggle}
        onCreateTag={(name: string) => {
          const TAG_COLORS = [
            'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',
            'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300',
            'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300',
            'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300',
            'bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300',
            'bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300',
          ];
          const color = TAG_COLORS[state.tags.length % TAG_COLORS.length];
          const tag = {
            id: Date.now().toString(),
            name: name.trim(),
            color,
          };
          dispatch({ type: 'ADD_TAG', payload: tag });
        }}
        availableTags={state.tags}
      />

      <AdvancedSearch
        isOpen={isAdvancedSearchOpen}
        onClose={closeAllModals}
        onSearch={(query: string) => {
          dispatch({ type: 'SET_ADVANCED_SEARCH', payload: { ...state.advancedSearch, query } });
        }}
        onDateRangeChange={(start: string, end: string) => {
          dispatch({ type: 'SET_ADVANCED_SEARCH', payload: { ...state.advancedSearch, dateRange: { start, end } } });
        }}
        onFolderChange={(folderIds: string[]) => {
          dispatch({ type: 'SET_ADVANCED_SEARCH', payload: { ...state.advancedSearch, selectedFolders: folderIds } });
        }}
        searchQuery={state.advancedSearch.query}
        dateRange={state.advancedSearch.dateRange}
        selectedFolders={state.advancedSearch.selectedFolders}
        availableFolders={foldersWithCounts}
      />

      <ExportModal
        isOpen={isExportModalOpen}
        onClose={closeAllModals}
        documents={displayDocuments}
      />

      <ImportModal
        isOpen={isImportModalOpen}
        onClose={closeAllModals}
        onImport={handleImportDocuments}
      />

      <TemplateModal
        isOpen={isTemplateModalOpen}  // TEMPLATE MODAL STATE (starts false, only opens on button click)
        onClose={closeAllModals}
        onSelectTemplate={handleNewDocumentFromTemplate}
      />

      <ShortcutModal
        isOpen={isShortcutModalOpen}
        onClose={closeAllModals}
      />

      {isQuickActionsOpen && selectedDocument && (
        <QuickActions
          document={selectedDocument}
          onDuplicate={handleDuplicateDocument}
          onFavorite={handleToggleFavorite}
          onArchive={handleToggleArchive}
          onMoveToFolder={handleMoveToFolder}
          folders={state.folders}
          showLabel={false}
        />
      )}
    </div>
  );
}
