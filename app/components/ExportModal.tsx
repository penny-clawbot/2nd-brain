"use client";

import { useState } from 'react';
import { Download, Upload, FileText, FileDown } from 'lucide-react';
import { Document } from '../lib/types';
import { cn } from '../lib/utils';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  documents: Document[];
}

export function ExportModal({ isOpen, onClose, documents }: ExportModalProps) {
  const [exportFormat, setExportFormat] = useState<'json' | 'markdown' | 'html'>('json');

  // Backdrop click handler
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleExport = () => {
    let content = '';
    let filename = '';
    let mimeType = '';

    switch (exportFormat) {
      case 'json':
        content = JSON.stringify(documents, null, 2);
        filename = '2nd-brain-export.json';
        mimeType = 'application/json';
        break;

      case 'markdown':
        content = documents
          .map(
            (doc) => `# ${doc.title}\n\n**Folder:** ${doc.folder}\n**Date:** ${doc.date}\n\n${doc.description}\n\n${doc.content || ''}\n\n---\n\n`
          )
          .join('');
        filename = '2nd-brain-export.md';
        mimeType = 'text/markdown';
        break;

      case 'html':
        content = `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>2nd Brain Export</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 800px; margin: 0 auto; padding: 40px 20px; line-height: 1.6; }
        h1 { color: #1a1a1a; border-bottom: 2px solid #e5e5e5; padding-bottom: 10px; }
        .folder { background: #f5f5f5; padding: 4px 8px; border-radius: 4px; font-size: 0.9em; }
        .date { color: #666; font-size: 0.9em; }
        .description { color: #666; font-style: italic; margin: 10px 0; }
        .content { color: #333; white-space: pre-wrap; margin-top: 20px; }
        hr { border: none; border-top: 1px solid #e5e5e5; margin: 30px 0; }
    </style>
</head>
<body>
${documents
  .map(
    (doc) => `
    <h1>${doc.title}</h1>
    <div>
        <span class="folder">${doc.folder}</span>
        <span class="date">${doc.date}</span>
    </div>
    <p class="description">${doc.description}</p>
    <div class="content">${doc.content || 'No content'}</div>
    <hr>
`
  )
  .join('')}
</body>
</html>`;
        filename = '2nd-brain-export.html';
        mimeType = 'text/html';
        break;
    }

    // Create download link
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    onClose();
  };

  if (!isOpen) return null;

  return (
    <div onClick={handleBackdropClick} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white dark:bg-gray-900 rounded-lg shadow-xl border border-gray-200 dark:border-gray-800">
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-2">
            <Download className="h-5 w-5 text-gray-500 dark:text-gray-400" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Export Documents
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-4">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Choose export format for {documents.length} document{documents.length !== 1 ? 's' : ''}:
          </p>

          <div className="space-y-3">
            <button
              onClick={() => setExportFormat('json')}
              className={cn(
                'w-full flex items-center gap-3 p-4 rounded-lg border transition-all duration-200',
                'hover:bg-gray-50 dark:hover:bg-gray-800',
                exportFormat === 'json'
                  ? 'border-gray-900 dark:border-white bg-gray-50 dark:bg-gray-800'
                  : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900'
              )}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                <FileText className="h-5 w-5" />
              </div>
              <div className="text-left">
                <h3 className="font-medium text-gray-900 dark:text-white">
                  JSON Format
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Structured data, easy to import
                </p>
              </div>
              {exportFormat === 'json' && (
                <div className="ml-auto h-5 w-5 rounded-full bg-green-500 flex items-center justify-center">
                  <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </button>

            <button
              onClick={() => setExportFormat('markdown')}
              className={cn(
                'w-full flex items-center gap-3 p-4 rounded-lg border transition-all duration-200',
                'hover:bg-gray-50 dark:hover:bg-gray-800',
                exportFormat === 'markdown'
                  ? 'border-gray-900 dark:border-white bg-gray-50 dark:bg-gray-800'
                  : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900'
              )}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
                <FileDown className="h-5 w-5" />
              </div>
              <div className="text-left">
                <h3 className="font-medium text-gray-900 dark:text-white">
                  Markdown Format
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Plain text with formatting
                </p>
              </div>
              {exportFormat === 'markdown' && (
                <div className="ml-auto h-5 w-5 rounded-full bg-green-500 flex items-center justify-center">
                  <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </button>

            <button
              onClick={() => setExportFormat('html')}
              className={cn(
                'w-full flex items-center gap-3 p-4 rounded-lg border transition-all duration-200',
                'hover:bg-gray-50 dark:hover:bg-gray-800',
                exportFormat === 'html'
                  ? 'border-gray-900 dark:border-white bg-gray-50 dark:bg-gray-800'
                  : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900'
              )}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400">
                <FileText className="h-5 w-5" />
              </div>
              <div className="text-left">
                <h3 className="font-medium text-gray-900 dark:text-white">
                  HTML Format
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  View in browser, styled
                </p>
              </div>
              {exportFormat === 'html' && (
                <div className="ml-auto h-5 w-5 rounded-full bg-green-500 flex items-center justify-center">
                  <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </button>
          </div>

          <div className="flex justify-end mt-6">
            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-white bg-gray-900 dark:bg-white dark:text-gray-900 rounded-md hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors"
            >
              <Download className="h-4 w-4" />
              Export {documents.length} Document{documents.length !== 1 ? 's' : ''}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
