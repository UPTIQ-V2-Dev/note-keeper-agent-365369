# Notes Keeper Agent - Technical Implementation Plan

## Overview

A React 19 application with Vite, Shadcn/ui, and Tailwind v4 for intelligent note-taking with AI-powered data extraction capabilities.

## Tech Stack

- **Frontend**: React 19, TypeScript
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS v4, Shadcn/ui components
- **State Management**: React Query, React Hook Form
- **Routing**: React Router DOM v7
- **AI Integration**: Agent SDK (existing)

## Page-by-Page Implementation Plan

### 1. Dashboard/Home Page (`src/pages/Dashboard.tsx`)

**Features**: Note overview, quick actions, recent notes
**Components**:

- `DashboardStats` - Note count, recent activity
- `QuickActions` - Create note, upload document buttons
- `RecentNotes` - Grid of recent notes with previews
- `SearchBar` - Global search functionality

**Utils/Services**:

- `src/hooks/useDashboard.ts` - Dashboard data fetching
- `src/services/notes.ts` - Notes CRUD operations
- `src/types/note.ts` - Note interface definitions

**API Endpoints**:

- `GET /api/notes/recent`
- `GET /api/stats/dashboard`

### 2. Notes List Page (`src/pages/NotesList.tsx`)

**Features**: All notes with filtering, sorting, search
**Components**:

- `NotesGrid` - Grid/list view toggle
- `NoteCard` - Individual note preview
- `FilterSidebar` - Tags, date, type filters
- `SortDropdown` - Sort by date, title, tags

**Utils/Services**:

- `src/hooks/useNotes.ts` - Notes fetching with filters
- `src/utils/noteFilters.ts` - Filter and search logic
- `src/components/common/Pagination.tsx`

**API Endpoints**:

- `GET /api/notes?filter=...&sort=...&page=...`

### 3. Note Editor Page (`src/pages/NoteEditor.tsx`)

**Features**: Rich text editor with AI assistance
**Components**:

- `RichTextEditor` - Main editing interface
- `ToolbarActions` - Format, AI extract, save buttons
- `TagInput` - Multi-select tag management
- `AIAssistant` - Floating AI helper panel

**Utils/Services**:

- `src/hooks/useNoteEditor.ts` - Editor state management
- `src/services/ai.ts` - AI extraction service
- `src/utils/textProcessing.ts` - Text formatting utilities
- `src/types/editor.ts` - Editor state types

**API Endpoints**:

- `POST /api/notes` - Create note
- `PUT /api/notes/:id` - Update note
- `POST /api/ai/extract` - AI data extraction

### 4. Document Upload Page (`src/pages/DocumentUpload.tsx`)

**Features**: File upload with AI extraction preview
**Components**:

- `FileUploader` - Drag & drop upload zone
- `ExtractionPreview` - Show extracted data structure
- `DocumentViewer` - PDF/image preview
- `ExtractionControls` - Configure extraction settings

**Utils/Services**:

- `src/hooks/useFileUpload.ts` - Upload progress management
- `src/services/documentProcessing.ts` - File processing
- `src/utils/fileValidation.ts` - File type validation
- `src/types/document.ts` - Document interfaces

**API Endpoints**:

- `POST /api/documents/upload`
- `POST /api/documents/extract`

### 5. Note Details Page (`src/pages/NoteDetails.tsx`)

**Features**: Full note view with extracted data
**Components**:

- `NoteHeader` - Title, tags, metadata
- `ExtractedDataCard` - Structured data display
- `NoteContent` - Rich content display
- `RelatedNotes` - Similar notes suggestions
- `ActionButtons` - Edit, delete, share, export

**Utils/Services**:

- `src/hooks/useNoteDetails.ts` - Note fetching by ID
- `src/utils/dataFormatting.ts` - Format extracted data
- `src/components/common/ConfirmDialog.tsx`

**API Endpoints**:

- `GET /api/notes/:id`
- `DELETE /api/notes/:id`
- `GET /api/notes/:id/related`

### 6. Search Results Page (`src/pages/SearchResults.tsx`)

**Features**: Global search with filters and AI insights
**Components**:

- `SearchInput` - Enhanced search with suggestions
- `SearchFilters` - Content type, date range filters
- `SearchResults` - Paginated results grid
- `AIInsights` - Search pattern analysis

**Utils/Services**:

- `src/hooks/useSearch.ts` - Search functionality
- `src/utils/searchHighlight.ts` - Text highlighting
- `src/services/search.ts` - Search API integration

**API Endpoints**:

- `GET /api/search?q=...&filters=...`
- `GET /api/search/suggestions?q=...`

### 7. Settings Page (`src/pages/Settings.tsx`)

**Features**: App configuration and preferences
**Components**:

- `AISettings` - Model preferences, API keys
- `ExportSettings` - Format preferences
- `ThemeSelector` - Theme customization
- `AccountSettings` - Profile management

**Utils/Services**:

- `src/hooks/useSettings.ts` - Settings management
- `src/utils/exportFormats.ts` - Export utilities
- `src/types/settings.ts` - Settings interfaces

**API Endpoints**:

- `GET /api/settings`
- `PUT /api/settings`

## Common Components & Features

### Layout Components

- `src/components/layout/MainLayout.tsx` - App shell with sidebar
- `src/components/layout/Sidebar.tsx` - Navigation sidebar
- `src/components/layout/Header.tsx` - Top navigation bar
- `src/components/layout/MobileNav.tsx` - Mobile navigation

### Common Components

- `src/components/common/LoadingSpinner.tsx`
- `src/components/common/ErrorBoundary.tsx`
- `src/components/common/Toast.tsx` - Using Sonner
- `src/components/common/ConfirmDialog.tsx`

### Utility Services

- `src/services/api.ts` - Axios instance with interceptors
- `src/services/auth.ts` - Authentication (existing)
- `src/utils/constants.ts` - App constants (existing)
- `src/utils/formatters.ts` - Data formatting utilities
- `src/hooks/useLocalStorage.ts` - Local storage hook

### Types & Interfaces

- `src/types/note.ts` - Note-related types
- `src/types/document.ts` - Document upload types
- `src/types/ai.ts` - AI service types
- `src/types/search.ts` - Search-related types

## Implementation Phases

**Phase 1**: Core Infrastructure

- Setup routing, layout components
- Basic CRUD for notes
- Dashboard and notes list pages

**Phase 2**: AI Integration

- Document upload functionality
- AI extraction service integration
- Note editor with AI assistance

**Phase 3**: Advanced Features

- Search functionality
- Settings and customization
- Export capabilities

**Phase 4**: Polish & Optimization

- Performance optimization
- Error handling
- Mobile responsiveness
- Testing

## Key Dependencies Already Available

- React Router DOM v7 for routing
- TanStack Query for data fetching
- Axios for API calls
- Shadcn/ui components for consistent UI
- React Hook Form for form handling
- Existing Agent SDK for AI integration
