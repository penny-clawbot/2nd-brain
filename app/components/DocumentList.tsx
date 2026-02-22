"use client";

import { DocumentCard } from './DocumentCard';
import { Document } from '../lib/types';

interface DocumentListProps {
  documents: Document[];
  count: number;
  onDocumentClick?: (document: Document) => void;
  onDeleteDocument?: (document: Document) => void;
  onQuickActions?: (document: Document) => void;
}

export function DocumentList({
  documents,
  count,
  onDocumentClick,
  onDeleteDocument,
  onQuickActions,
}: DocumentListProps) {
  if (documents.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-gray-500 dark:text-gray-400">
        <p className="text-lg font-medium">No documents found</p>
        <p className="text-sm mt-1">Create your first document to get started</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          All Documents
        </h2>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {count} {count === 1 ? 'document' : 'documents'}
        </span>
      </div>

      <div className="grid gap-3">
        {documents.map((document) => (
          <DocumentCard
            key={document.id}
            title={document.title}
            description={document.description}
            date={document.date}
            folder={document.folder}
            tags={document.tags}
            isFavorite={document.isFavorite}
            isArchived={document.isArchived}
            onClick={() => onDocumentClick?.(document)}
            onDelete={() => onDeleteDocument?.(document)}
            onQuickActions={() => onQuickActions?.(document)}
          />
        ))}
      </div>
    </div>
  );
}
