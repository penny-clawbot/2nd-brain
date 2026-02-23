# 2nd Brain - Personal Knowledge Management System

A modern, feature-rich personal knowledge management system built with Next.js 16, React 19, and TypeScript.

## Features

### Document Management
- **Create/Edit/Delete** documents with rich text content
- **Templates** - 4 pre-built templates (Meeting Notes, Project Plan, Daily Journal, Quick Note)
- **Duplicates** - One-click document duplication
- **Favorites** - Mark important documents with heart icon
- **Archive** - Archive old documents (can view/unarchive anytime)
- **Move to Folder** - Reorganize documents easily

### Folders
- **Custom folders** - Create unlimited folders
- **Dynamic counts** - See document count per folder (excludes archived)
- **Folder protection** - Can't delete folders with documents inside
- **Quick delete** - Hover to show delete button on empty folders

### Search
- **Basic search** - Real-time filtering by title, description, content
- **Advanced search** - Multi-filter search:
  - Date range filtering
  - Multi-folder selection
  - Content query
- **Folder filtering** - Click folder to show only its documents
- **Archive toggle** - Show/hide archived documents

### Tags System
- **6 tag colors** - Automatic color cycling
- **Assign tags** - Add tags to any document
- **Create tags** - Make custom tags from document editor
- **Visual display** - Tags shown on document cards with colors

### Import/Export
- **Export formats:**
  - JSON - Full data backup
  - Markdown - Plain text documentation
  - HTML - Styled HTML document
- **Import formats:**
  - JSON - Restore full backup
  - Markdown - Import markdown files
  - HTML - Import HTML files

### Rich Text Editor
- **TipTap editor** - Modern, extensible rich text editing
- **Formatting options:**
  - Bold (⌘B)
  - Italic (⌘I)
  - Underline (⌘U)
  - Strikethrough (⌘Shift+X)
  - Headings (H1, H2)
  - Bullet lists
  - Numbered lists
  - Blockquotes
  - Code blocks
  - Links

### Quick Actions
- **Right-click menu** (or ... button):
  - Duplicate document
  - Add to favorites
  - Archive/Unarchive
  - Move to folder (5 most recent folders shown)

### Keyboard Shortcuts
- `?` - Open keyboard shortcuts help
- `Escape` - Close any modal
- `⌘B` - Bold (in editor)
- `⌘I` - Italic (in editor)
- `⌘U` - Underline (in editor)
- `⌘Shift+X` - Strikethrough (in editor)

### Data Persistence
- **LocalStorage** - All data saved automatically to browser localStorage
- **Auto-save** - Changes saved immediately
- **Data recovery** - Documents, folders, tags all persist

### UI/UX
- **Dark mode** - Automatic system theme detection
- **Responsive design** - Works on desktop, tablet, mobile
- **Mobile menu** - Hamburger menu on mobile devices
- **Pagination** - 10 documents per page
- **Modal management** - All modals close with:
  - Click outside
  - Press Escape
  - Click X button

## Tech Stack

- **Framework:** Next.js 16.1.6 (Turbopack)
- **Language:** TypeScript (strict mode)
- **UI:** React 19
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Editor:** TipTap (ProseMirror)
- **State:** React Context + useReducer
- **Storage:** LocalStorage API

## Getting Started

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd 2nd-brain

# Install dependencies
npm install

# Run development server
npm run dev
```

### Build

```bash
# Production build
npm run build

# Start production server
npm start
```

## Project Structure

```
2nd-brain/
├── app/
│   ├── components/          # React components
│   │   ├── AdvancedSearch.tsx
│   │   ├── DeleteConfirmModal.tsx
│   │   ├── DocumentCard.tsx
│   │   ├── DocumentEditor.tsx
│   │   ├── DocumentList.tsx
│   │   ├── ExportModal.tsx
│   │   ├── Header.tsx
│   │   ├── ImportModal.tsx
│   │   ├── Modal.tsx              # Base modal component
│   │   ├── MobileMenu.tsx
│   │   ├── NewDocumentButton.tsx
│   │   ├── NewDocumentModal.tsx
│   │   ├── NewFolderModal.tsx
│   │   ├── QuickActions.tsx
│   │   ├── RichTextEditor.tsx     # TipTap editor
│   │   ├── ShortcutModal.tsx
│   │   ├── Sidebar.tsx
│   │   ├── TagPicker.tsx
│   │   └── TemplateModal.tsx
│   ├── context/
│   │   └── AppContext.tsx         # Global state management
│   ├── lib/
│   │   ├── mock-data.ts
│   │   ├── storage.ts
│   │   ├── types.ts                # TypeScript interfaces
│   │   └── utils.ts
│   ├── layout.tsx
│   └── page.tsx                  # Main app component
├── public/
└── package.json
```

## Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Environment Variables

No environment variables required. The app uses LocalStorage for data persistence.

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project to Vercel
3. Deploy with default settings

### Other Platforms

Any platform supporting Next.js 16+ with static export or server-side rendering.

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Known Limitations

1. **Archive Toggle** - "Show archived" checkbox resets on page reload (runtime-only)
2. **Folder Counts** - Only count non-archived documents (intentional UX)
3. **Tag Orphans** - Tags deleted with documents remain in list (cleanup needed)
4. **LocalStorage** - Data stored in browser, limited to ~5MB
5. **No Cloud Sync** - No cross-device synchronization

## Future Enhancements

- [ ] Cloud backup/sync
- [ ] Full-text search with indexing
- [ ] Collaborative editing
- [ ] File attachments
- [ ] Advanced filtering (by tags, dates)
- [ ] Export to PDF
- [ ] Import from Notion/Obsidian
- [ ] Keyboard shortcuts for everything
- [ ] Custom themes

## License

MIT

## Author

Built with ❤️ for personal knowledge management

---

**Last Updated:** February 23, 2026
**Version:** 1.0.0
**Status:** Production-ready
