# 2nd Brain - End-to-End Testing Plan

**Date:** February 23, 2026
**Purpose:** Test all 30+ features systematically

---

## Testing Checklist

### 1. Basic Document Operations
- [ ] **Create New Document** (New Document button)
  - Opens modal
  - Can enter title, description
  - Can select folder
  - Saves correctly
  - Appears in document list

- [ ] **Create Document from Template** (Templates button)
  - Opens modal with 4 templates
  - Selecting template creates document with content
  - Template content is pre-filled
  - Document appears in correct folder

- [ ] **Edit Document**
  - Click on document card
  - Document editor opens
  - Can edit title, description
  - Rich text editor works (bold, italic, lists, etc.)
  - Tags can be added/removed
  - Save updates the document
  - Changes persist after page reload

- [ ] **Delete Document** (via Quick Actions)
  - Click ... menu on document card
  - Click Delete
  - Confirm modal opens
  - Confirming removes document
  - Folder count updates

### 2. Folder Management
- [ ] **Create New Folder** (+ button in sidebar)
  - Opens modal
  - Can enter folder name
  - Folder appears in sidebar
  - Folder starts with 0 count

- [ ] **Delete Folder** (trash icon on hover)
  - Hover over folder shows delete button
  - Click delete button
  - Confirm modal opens
  - Folder is removed

- [ ] **Folder Counts**
  - Creating document in folder updates count
  - Deleting document updates count
  - Counts are accurate

- [ ] **Filter by Folder**
  - Click on folder in sidebar
  - Only documents from that folder shown
  - "All Documents" shows all

### 3. Search Functionality
- [ ] **Basic Search**
  - Type in search box
  - Real-time filtering
  - Searches title, description, content
  - Clearing search shows all documents

- [ ] **Advanced Search**
  - Click Advanced button
  - Modal opens with filters
  - Date range filter works
  - Multi-folder selection works
  - Query filter works
  - Combining filters works
  - Reset/Apply buttons work

### 4. Tags System
- [ ] **Create Tags**
  - In document editor, click Tags button
  - Tag picker modal opens
  - Can create new tag
  - Tag appears with color
  - Tag is saved

- [ ] **Assign Tags to Document**
  - In document editor, click Tags
  - Select existing tags
  - Tags appear on document
  - Multiple tags can be assigned

- [ ] **Tag Colors**
  - Tags have different colors
  - Colors display correctly in light/dark mode

### 5. Quick Actions (Document Card Menu)
- [ ] **Duplicate Document**
  - Click ... on document
  - Click Duplicate
  - Copy appears with "(Copy)" suffix
  - Copy has same content

- [ ] **Toggle Favorite**
  - Click heart icon
  - Heart becomes filled
  - Click again to unfavorite
  - Favorite status persists

- [ ] **Toggle Archive**
  - Click archive icon
  - Document dims/changes appearance
  - Archived documents can be hidden/shown

- [ ] **Move to Folder**
  - Click ... on document
  - Click Move to Folder
  - Can select new folder
  - Document moves to new folder
  - Original folder count decreases
  - New folder count increases

### 6. Import/Export
- [ ] **Export Documents**
  - Click Export button
  - Export modal opens
  - Select JSON format
  - Download works
  - Select Markdown format
  - Download works
  - Select HTML format
  - Download works

- [ ] **Import Documents**
  - Click Import button
  - Import modal opens
  - Select JSON file
  - File parses correctly
  - Documents are imported
  - Documents appear in list

### 7. Pagination
- [ ] **Navigate Pages**
  - When > 10 documents, pagination appears
  - Next/Prev buttons work
  - Page numbers clickable
  - Clicking page number goes to that page

### 8. Mobile Responsiveness
- [ ] **Mobile Menu**
  - On mobile, hamburger menu appears
  - Clicking opens sidebar
  - Can navigate folders
  - Clicking outside closes menu

- [ ] **Mobile Layout**
  - Content fits on small screens
  - Buttons are tappable
  - No horizontal scrolling

### 9. Keyboard Shortcuts
- [ ] **Open Shortcuts Modal**
  - Press "?" key
  - Shortcuts modal opens
  - Shows all shortcuts

- [ ] **Use Shortcuts**
  - Test each listed shortcut
  - All work as documented

- [ ] **Close Shortcuts Modal**
  - Press Escape closes it
  - Click X closes it
  - Click outside closes it

### 10. Modal Management
- [ ] **All Modals Close Properly**
  - Template modal: X button works, outside click works, Escape works
  - New Document modal: X button works, outside click works, Escape works
  - New Folder modal: X button works, outside click works, Escape works
  - Delete Confirm modal: Confirm/Delete works
  - Advanced Search modal: X button works, outside click works, Escape works
  - Export modal: X button works, outside click works, Escape works
  - Import modal: X button works, outside click works, Escape works
  - Document Editor modal: X button works, outside click works, Escape works
  - Tag Picker modal: X button works, outside click works, Escape works
  - Shortcut modal: X button works, outside click works, Escape works

### 11. Data Persistence (LocalStorage)
- [ ] **Data Survives Reload**
  - Create document
  - Refresh page
  - Document still exists
  - Same with folders, tags

- [ ] **Data Survives Browser Restart**
  - Close browser
  - Reopen
  - All data persists

### 12. Dark Theme
- [ ] **System Theme Detection**
  - Dark mode if system is dark
  - Light mode if system is light

- [ ] **Colors Look Good**
  - All elements readable in dark mode
  - No broken styling

### 13. Rich Text Editor (TipTap)
- [ ] **Formatting Options**
  - Bold (⌘B) works
  - Italic (⌘I) works
  - Underline (⌘U) works
  - Strikethrough (⌘Shift+S) works
  - Lists (bullet/numbered) work
  - Headings work
  - Links work
  - Code blocks work

- [ ] **Editor Behavior**
  - Content persists in editor
  - Can type freely
  - Undo/redo work

---

## Known Issues to Watch For

1. **Template Modal** - Should NOT auto-open on page load ✅ FIXED
2. **Escape Key** - Should close ALL modals ✅
3. **Click Outside** - Should close ALL modals ✅
4. **Folder Counts** - Should update dynamically ⚠️ NEED TO VERIFY
5. **Mobile Menu** - Should close when clicking outside ⚠️ NEED TO VERIFY
6. **Tag Colors** - Should persist across sessions ⚠️ NEED TO VERIFY

---

## Test Results

| Feature | Status | Notes |
|----------|--------|-------|
| Document CRUD | ⏳ Pending | |
| Rich Text Editor | ⏳ Pending | |
| Folder Management | ⏳ Pending | |
| Search (Basic + Advanced) | ⏳ Pending | |
| Tags System | ⏳ Pending | |
| Import/Export | ⏳ Pending | |
| Pagination | ⏳ Pending | |
| Quick Actions | ⏳ Pending | |
| Favorites System | ⏳ Pending | |
| Archive System | ⏳ Pending | |
| Mobile Responsive | ⏳ Pending | |
| Keyboard Shortcuts | ⏳ Pending | |
| Modal Management | ⏳ Pending | |
| LocalStorage Persistence | ⏳ Pending | |
| Dark Theme | ⏳ Pending | |

---

*Testing plan generated by Penny*
