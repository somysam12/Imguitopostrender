# Design Guidelines: ImGui to Post-Render Code Converter

## Design Approach

**Selected Approach:** Design System + Reference-Based Hybrid
- **Primary Reference:** VS Code, Monaco Editor, CodePen split-pane layouts
- **Design System Foundation:** Material Design principles for developer tools
- **Justification:** Developer productivity tools require familiar patterns, clarity, and minimal visual distraction. Users expect consistency with their existing code editor workflows.

## Typography System

**Font Families:**
- **Code/Monospace:** 'Fira Code', 'JetBrains Mono', 'Consolas', monospace (via Google Fonts)
- **UI Text:** 'Inter', 'SF Pro', system-ui, sans-serif
- **Sizing Hierarchy:**
  - Code editor: 14px (base), 16px (comfortable)
  - UI labels: 12px (small), 14px (base), 16px (headings)
  - Section titles: 18px (medium weight)
  - Main heading: 24px (semibold)

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, and 8
- Tight spacing: p-2, gap-2 (component internal padding)
- Standard spacing: p-4, gap-4 (between related elements)
- Section spacing: p-6, gap-6 (panel padding)
- Major spacing: p-8, gap-8 (between major sections)

**Grid Structure:**
- Header: Fixed height (h-16), full-width with p-4
- Main workspace: Split-pane layout (grid-cols-2 on desktop, stacked on mobile)
- Each editor pane: 50% width on desktop, 100% on mobile
- Status bar: Fixed bottom, h-8 with px-4

## Component Library

### Header Component
- Logo/title on left
- Action buttons (Copy, Format, Clear) on right
- Visual separator line at bottom (border-b with 1px)
- Height: h-16, padding: px-6

### Split-Pane Editor Layout
**Left Pane (ImGui Input):**
- Header with label "ImGui Code" + language indicator badge
- Monaco-style code editor with line numbers
- Scrollable content area
- Syntax highlighting for C++/Python
- Error indicators in gutter (red dots)

**Right Pane (Post-Render Output):**
- Header with label "Post-Render Code" + copy button
- Read-only code editor with syntax highlighting
- Auto-formatted output
- Success indicators (green checkmarks for valid conversions)

**Divider:**
- Vertical separator between panes (w-1)
- Draggable resize handle for adjusting pane widths
- Visual hover state on divider

### Toolbar Component
Above each editor pane:
- Font size controls (+/- buttons)
- Word wrap toggle
- Format code button
- Line numbers toggle
- Compact spacing (h-10, gap-2)

### Status Bar
- Left section: Line count, character count
- Center section: Conversion status ("Ready", "Converting...", "Success", "Error: X issues")
- Right section: Last updated timestamp
- Height: h-8, subtle text (text-sm)

### Error Panel (Conditional)
When errors detected:
- Collapsible panel below input editor
- Error list with line numbers and descriptions
- Click to jump to error location
- Red accent indicators
- Max height with scroll: max-h-48 overflow-y-auto

### Copy Button (Hero Action)
- Positioned in output pane header
- Primary action styling
- Tooltip on hover: "Copy converted code"
- Success feedback animation on click

## Interaction Patterns

**Real-time Conversion:**
- Debounced conversion (300ms after typing stops)
- Loading indicator during conversion
- Smooth transition between states

**Code Highlighting:**
- Syntax highlighting for both input and output
- Different schemes for different code types
- Current line highlighting
- Matching bracket highlighting

**Keyboard Shortcuts:**
- Ctrl/Cmd + S: Format code
- Ctrl/Cmd + C: Copy output (when in output pane)
- Ctrl/Cmd + /: Toggle comments
- F11: Toggle fullscreen editor

## Responsive Behavior

**Desktop (≥1024px):**
- Side-by-side split panes (grid-cols-2)
- Both editors visible simultaneously
- Draggable divider active

**Tablet (768px - 1023px):**
- Maintain split view but reduce padding
- Smaller toolbar buttons
- Condensed status bar

**Mobile (<768px):**
- Stack panes vertically (grid-cols-1)
- Tab switching between input/output
- Sticky header with tab controls
- Simplified toolbar (essential buttons only)

## Visual Hierarchy

**Primary Focus:** The code editors themselves - maximum viewport space
**Secondary Elements:** Toolbars, status indicators - minimal height, clear separation
**Tertiary Elements:** Error panels, help text - collapsible, non-intrusive

**Z-index Layering:**
- Base: 0 (editor content)
- Elevated: 10 (toolbars, dividers)
- Floating: 20 (tooltips, dropdowns)
- Modal: 50 (help overlays, if needed)

## Accessibility Considerations

- Consistent focus indicators across all interactive elements
- Keyboard navigation for all editor functions
- ARIA labels for icon-only buttons
- Screen reader announcements for conversion status changes
- High contrast mode support
- Minimum touch target sizes: 44x44px for mobile

## Images

**No hero images required.** This is a utility tool where functionality is paramount. All visual interest comes from the code editor interface itself, syntax highlighting, and clean layout structure.