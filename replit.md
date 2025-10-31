# ImGui to Post-Render Code Converter

## Overview
An interactive web-based code editor that converts ImGui C++ code to post-render compatible format with live preview. Built for AIDE compatibility, ensuring error-free builds.

## Purpose
This tool helps developers convert legacy ImGui draw calls (using `draw->AddLine`, etc.) to modern post-render compatible code (using `DrawList->AddLine`, etc.) that works with AIDE and modern game development environments.

## Current State
**Status:** Frontend prototype complete and functional
- Split-pane code editor with live conversion
- Real-time syntax validation
- Error and warning display
- Copy-to-clipboard and download functionality
- Dark/light theme support

## Recent Changes (October 31, 2025)
- Created interactive code editor with live preview
- Implemented ImGui to post-render conversion logic
- Built reusable UI components (CodeEditor, StatusBar, ErrorPanel, EditorToolbar, ThemeToggle)
- Set up split-pane layout for side-by-side code comparison
- Added real-time conversion with debouncing (500ms)
- Implemented error/warning detection and display

## Project Architecture

### Frontend (`client/src/`)
- **Pages:**
  - `Home.tsx` - Main editor interface with split-pane layout
  
- **Components:**
  - `CodeEditor.tsx` - Textarea-based code editor with line numbers
  - `StatusBar.tsx` - Shows conversion status, line/char counts, errors/warnings
  - `ErrorPanel.tsx` - Collapsible panel displaying errors and warnings
  - `EditorToolbar.tsx` - Toolbar with copy, download, clear actions
  - `ThemeToggle.tsx` - Light/dark theme switcher
  
- **Libraries:**
  - `codeConverter.ts` - Core conversion logic from ImGui to post-render

### Backend (`server/`)
- Express.js server (minimal, ready for API endpoints)
- In-memory storage for conversion history (if needed later)

### Styling
- Tailwind CSS with custom design system
- Developer-focused dark theme (primary)
- Monospace fonts: Fira Code, JetBrains Mono
- UI fonts: Inter

## Conversion Logic
The tool performs the following transformations:
1. `draw->AddLine` → `DrawList->AddLine`
2. `draw->AddRect` → `DrawList->AddRect`
3. `draw->AddCircle` → `DrawList->AddCircle`
4. `draw->AddText` → `DrawList->AddText`
5. `ImGui::GetBackgroundDrawList()` → `ImGui::GetForegroundDrawList()`
6. `ImGui::GetWindowDrawList()` → `ImGui::GetForegroundDrawList()`
7. Fixes ImVec2 initialization syntax
8. Validates W2S (World to Screen) function calls

## Key Features
- ✅ Live preview with 500ms debounce
- ✅ Line-by-line code editor with syntax support
- ✅ Copy converted code to clipboard
- ✅ Download converted code as .cpp file
- ✅ Error and warning detection
- ✅ Character and line count tracking
- ✅ Dark/light theme toggle
- ✅ Responsive layout (desktop/tablet/mobile)

## Next Phase (Not Yet Implemented)
- Backend API for saving conversion history
- AI-powered code optimization suggestions
- Snippet library with common patterns
- File upload/download for batch conversion
- Side-by-side diff view
- Advanced syntax highlighting (Monaco Editor)

## User Preferences
- Prefers Hindi/English mixed communication
- Wants error-free code generation for AIDE
- Needs post-render compatible ImGui code
