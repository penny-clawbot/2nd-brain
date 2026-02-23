"use client";

import { useState } from 'react';
import { Upload, FileText, Download, X, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';
import { Document } from '../lib/types';

interface ImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImport: (documents: Document[]) => void;
}

export function ImportModal({ isOpen, onClose, onImport }: ImportModalProps) {
  const [importFormat, setImportFormat] = useState<'json' | 'markdown' | 'html'>('json');
  const [fileContent, setFileContent] = useState<string>('');
  const [parsedDocuments, setParsedDocuments] = useState<Document[]>([]);
  const [error, setError] = useState<string>('');

  // Backdrop click handler
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      setFileContent(content);
      parseImportContent(content, importFormat);
    };
    reader.onerror = () => {
      setError('Failed to read file');
    };

    if (importFormat === 'json') {
      reader.readAsText(file);
    } else if (importFormat === 'markdown') {
      reader.readAsText(file);
    } else {
      reader.readAsText(file);
    }
  };

  const parseImportContent = (content: string, format: string) => {
    try {
      if (format === 'json') {
        const docs = JSON.parse(content) as Document[];
        setParsedDocuments(docs);
        setError('');
      } else if (format === 'markdown') {
        // Parse markdown: Each document starts with # Title
        const docs: Document[] = [];
        const lines = content.split('\n');
        let currentDoc: Partial<Document> = {};
        let contentLines: string[] = [];

        for (const line of lines) {
          if (line.startsWith('# ')) {
            // Save previous document
            if (currentDoc.title && contentLines.length > 0) {
              docs.push({
                ...currentDoc,
                content: contentLines.join('\n'),
                date: new Date().toISOString().split('T')[0],
              } as Document);
            }
            // Start new document
            currentDoc = {
              title: line.replace('# ', ''),
              description: '',
              folder: 'Personal',
              tags: [],
            };
            contentLines = [];
          } else if (line.trim() && contentLines.length > 0) {
            contentLines.push(line);
          }
        }

        // Add last document
        if (currentDoc.title && contentLines.length > 0) {
          docs.push({
            ...currentDoc,
            content: contentLines.join('\n'),
            date: new Date().toISOString().split('T')[0],
          } as Document);
        }

        setParsedDocuments(docs);
        setError('');
      } else if (format === 'html') {
        // Parse HTML: Extract documents from document structure
        const parser = new DOMParser();
        const doc = parser.parseFromString(content, 'text/html');
        const docs: Document[] = [];
        
        doc.querySelectorAll('article, .document-card').forEach((article, index) => {
          const title = article.querySelector('h1')?.textContent || `Imported Document ${index + 1}`;
          const description = article.querySelector('p, .description')?.textContent || 'Imported from HTML';
          const contentEl = article.querySelector('.content, .document-content');
          const content = contentEl?.innerHTML || '';
          
          docs.push({
            id: Date.now().toString() + index,
            title,
            description,
            content,
            date: new Date().toISOString().split('T')[0],
            folder: 'Personal',
            tags: [],
          });
        });

        setParsedDocuments(docs);
        setError('');
      }
    } catch (err) {
      setError(`Failed to parse ${format} file`);
      setParsedDocuments([]);
    }
  };

  const handleImport = () => {
    if (parsedDocuments.length === 0) {
      setError('No valid documents to import');
      return;
    }

    onImport(parsedDocuments);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div onClick={handleBackdropClick} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-2xl bg-white dark:bg-gray-900 rounded-lg shadow-xl border border-gray-200 dark:border-gray-800">
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-2">
            <Upload className="h-5 w-5 text-gray-500 dark:text-gray-400" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Import Documents
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-4">
          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/20 rounded-md mb-4">
              <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 flex-shrink-0" />
              <p className="text-sm text-red-800 dark:text-red-200">{error}</p>
            </div>
          )}

          {/* Format Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              Import Format
            </label>
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => setImportFormat('json')}
                className={cn(
                  'p-4 rounded-lg border-2 transition-all',
                  'hover:border-gray-300 dark:hover:border-gray-700',
                  importFormat === 'json'
                    ? 'border-blue-500 dark:border-blue-400 bg-blue-50 dark:bg-blue-900/20'
                    : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900'
                )}
              >
                <FileText className="h-6 w-6 mx-auto mb-2 text-gray-600 dark:text-gray-400" />
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">JSON</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Structured data, full document info
                </p>
              </button>

              <button
                onClick={() => setImportFormat('markdown')}
                className={cn(
                  'p-4 rounded-lg border-2 transition-all',
                  'hover:border-gray-300 dark:hover:border-gray-700',
                  importFormat === 'markdown'
                    ? 'border-blue-500 dark:border-blue-400 bg-blue-50 dark:bg-blue-900/20'
                    : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900'
                )}
              >
                <FileText className="h-6 w-6 mx-auto mb-2 text-gray-600 dark:text-gray-400" />
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Markdown</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Plain text with formatting
                </p>
              </button>

              <button
                onClick={() => setImportFormat('html')}
                className={cn(
                  'p-4 rounded-lg border-2 transition-all',
                  'hover:border-gray-300 dark:hover:border-gray-700',
                  importFormat === 'html'
                    ? 'border-blue-500 dark:border-blue-400 bg-blue-50 dark:bg-blue-900/20'
                    : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900'
                )}
              >
                <FileText className="h-6 w-6 mx-auto mb-2 text-gray-600 dark:text-gray-400" />
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">HTML</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Styled, ready to view
                </p>
              </button>
            </div>
          </div>

          {/* File Upload */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Select File to Import
            </label>
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-8 text-center hover:border-blue-400 dark:hover:border-blue-600 transition-colors">
              <input
                type="file"
                accept={importFormat === 'json' ? '.json' : importFormat === 'markdown' ? '.md,.markdown' : '.html,.htm'}
                onChange={handleFileUpload}
                className="w-full text-sm text-gray-900 dark:text-white file:mr-2"
              />
              <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                {fileContent ? `${parsedDocuments.length} document(s) parsed successfully` : 'Click to select a file'}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleImport}
              disabled={parsedDocuments.length === 0 || !!error}
              className={cn(
                'flex items-center gap-2 px-6 py-2.5 text-sm font-medium transition-colors',
                'text-white bg-gray-900 dark:bg-white dark:text-gray-900 rounded-md',
                (parsedDocuments.length === 0 || !!error) && 'opacity-50 cursor-not-allowed'
              )}
            >
              <Upload className="h-4 w-4" />
              Import {parsedDocuments.length} Document{parsedDocuments.length !== 1 ? 's' : ''}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
