"use client";

import { useState } from 'react';
import { FileText, X, Plus } from 'lucide-react';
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

// Helper function for dates
export const getTemplateDate = () => new Date().toLocaleDateString();
