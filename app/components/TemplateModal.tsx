"use client";

import { useState } from 'react';
import { FileText, X } from 'lucide-react';
import { cn } from '../lib/utils';

interface Template {
  id: string;
  name: string;
  icon: string;
  content: string;
  folder: string;
}

interface TemplateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTemplate: (template: Template) => void;
}

// Static templates to avoid hydration errors
export const templates: Template[] = [
  {
    id: '1',
    name: 'Meeting Notes',
    icon: '📋',
    content: `# Meeting

**Date:** ${new Date().toLocaleDateString()}
**Attendees:** 

## Agenda
- 

## Notes
- 

## Action Items
- [ ] 

## Decisions
- `,

    folder: 'Work',
  },
  {
    id: '2',
    name: 'Project Plan',
    icon: '🎯',
    content: `# Project Plan

## Project Name

## Timeline
- **Start Date:** 
- **End Date:** 
- **Milestones:**
  - 
  - 
  - 

## Goals
- Primary:
- Secondary:

## Resources
- Team:
- Budget:
- Tools:

## Risks & Mitigation
- 

## Notes
- 
`,

    folder: 'Projects',
  },
  {
    id: '3',
    name: 'Daily Journal',
    icon: '📝',
    content: `# Daily Journal

**Mood:** 

## Weather

## Key Events
- 

## Reflections
- What went well:
- What could be improved:
- What I'm grateful for:

## Tomorrow's Priorities
- 
- 
- 
- 
`,

    folder: 'Personal',
  },
  {
    id: '4',
    name: 'Quick Note',
    icon: '⚡',
    content: `# Quick Note

**Date:** ${new Date().toLocaleDateString()}

## Notes
`,

    folder: 'Personal',
  },
];

export const getTemplateDate = () => new Date().toLocaleDateString();

export function TemplateModal({ isOpen, onClose, onSelectTemplate }: TemplateModalProps) {
  // Don't render if modal is not open
  if (!isOpen) {
    return null;
  }

  // Backdrop click handler - CLICKING OUTSIDE SHOULD CLOSE IT
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div onClick={handleBackdropClick} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      {/* Backdrop - CLICKING THIS SHOULD CLOSE THE MODAL */}
      <div className="relative z-10">
        <div className="w-full max-w-2xl bg-white dark:bg-gray-900 rounded-lg shadow-xl border border-gray-200 dark:border-gray-800">
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-gray-500 dark:text-gray-400" />
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                New from Template
              </h2>
            </div>
            {/* Close Button - CLICKING THIS SHOULD CLOSE THE MODAL */}
            <button
              onClick={onClose}
              className="p-1.5 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              title="Close (Escape)"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="p-4">
            {/* Template Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-96 overflow-auto">
              {templates.map((template) => (
                <button
                  key={template.id}
                  onClick={() => onSelectTemplate(template)}
                  className="flex flex-col p-4 rounded-lg border-2 hover:border-blue-400 dark:hover:border-blue-600 transition-all bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 group"
                >
                  <div className="text-3xl mb-2">{template.icon}</div>
                  <div className="text-left">
                    <h3 className="font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                      {template.name}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {template.folder}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
