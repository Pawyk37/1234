# Design Guidelines: Data Management System with Authentication

## Design Approach

**Selected Approach**: Design System - Drawing from Linear's modern productivity aesthetics combined with Ant Design's data management patterns

**Justification**: This is a utility-focused, information-dense application where efficiency, learnability, and data clarity are paramount. The combination provides modern visual refinement while maintaining proven patterns for complex data operations.

**Key Principles**:
- Clarity over decoration - every element serves a functional purpose
- Consistent spatial relationships for quick scanning
- Progressive disclosure - show complexity only when needed
- Data-first hierarchy - content takes precedence over chrome

## Typography

**Font Stack**: 
- Primary: Inter (Google Fonts) - for UI elements, labels, data tables
- Monospace: JetBrains Mono - for IDs, codes, technical data

**Hierarchy**:
- Page titles: text-2xl font-semibold
- Section headers: text-lg font-medium
- Data table headers: text-sm font-medium uppercase tracking-wide
- Body text/data cells: text-sm font-normal
- Helper text/metadata: text-xs
- Buttons/actions: text-sm font-medium

## Layout System

**Spacing Primitives**: Use Tailwind units of 1, 2, 4, 6, 8, 12, 16
- Micro spacing (within components): 1, 2
- Component internal padding: 4, 6
- Component spacing: 8, 12
- Section spacing: 16

**Grid Structure**:
- Sidebar navigation: Fixed 64 (collapsed) or 256px (expanded)
- Main content: Fluid with max-w-7xl container
- Forms: max-w-2xl for optimal reading/interaction
- Data tables: Full-width within container

## Component Library

### Authentication
**Login/Register Pages**:
- Centered card (max-w-md) on neutral background
- Logo/brand at top
- Form fields with clear labels above inputs
- Primary action button (full-width)
- Secondary actions (text links) below
- Social auth buttons (if using Replit Auth) with icons

### Navigation
**Sidebar**:
- Fixed left position, full height
- App logo/name at top (p-4)
- Navigation items with icons (Heroicons) and labels
- Active state with subtle background treatment
- User profile section at bottom with avatar and name
- Collapse/expand toggle

**Top Bar**:
- Page title on left
- Search bar (if applicable) in center
- User actions (notifications, profile menu) on right
- Height: h-16 with px-6

### Dashboard
**Stats Cards** (if showing overview):
- Grid of 2-4 cards (grid-cols-1 md:grid-cols-2 lg:grid-cols-4)
- Each card: Icon, label, value, change indicator
- Padding: p-6

**Data Table**:
- Sticky header row with sorting indicators
- Alternating row treatment for scannability
- Row hover state for interactivity
- Actions column (right-aligned) with icon buttons
- Checkbox column (left) for bulk operations
- Pagination controls at bottom
- Empty state with illustration and CTA

### Forms
**CRUD Operations**:
- Modal overlay (max-w-2xl) for create/edit
- Form fields: Label above, input below, help text beneath
- Field groups with visual separation (space-y-6)
- Required field indicators
- Validation messages inline below fields
- Action buttons at bottom: Primary (Save) + Secondary (Cancel)

**Input Fields**:
- Text inputs: h-10, px-4, rounded borders
- Textareas: min-h-32 for description fields
- Select dropdowns: Native or custom with search for long lists
- Date pickers: Calendar popup
- File uploads: Drag-and-drop zone with file list

### Data Management
**Search & Filter Bar**:
- Search input with icon (left side)
- Filter dropdowns (Category, Status, Date range)
- "Add New" button (right side, primary style)
- Results count display

**Bulk Actions Toolbar** (appears when items selected):
- Fixed position below top bar
- Selected count on left
- Action buttons (Export, Delete, etc.) on right
- Dismiss button

**Category/Tag Management**:
- Chips/badges for display (rounded-full, px-3, py-1)
- Inline editing or modal for management
- Color-coded (assigned systematically, not by user)

### Data Display
**Cards View** (alternative to table):
- Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Each card: Title, metadata, preview, actions
- Padding: p-6, space-y-3

**Detail View**:
- Two-column layout: Main content (2/3) + sidebar metadata (1/3)
- Breadcrumb navigation at top
- Action buttons in top-right corner
- Metadata in definition list format

### Overlays
**Modals**:
- Semi-transparent backdrop
- Centered content card
- Close button (top-right)
- Max widths: sm (448px) for confirmations, 2xl (672px) for forms

**Toasts/Notifications**:
- Fixed top-right position
- Auto-dismiss after 5s
- Success/error/info variants
- Action buttons if needed

**Confirmation Dialogs**:
- Small modal (max-w-md)
- Icon indicating severity
- Clear question
- Destructive action (Delete) + Cancel

### Empty States
- Centered content (max-w-md)
- Illustration or icon (h-32)
- Headline explaining state
- Descriptive text
- Primary CTA to resolve state

### Loading States
- Skeleton screens matching content structure
- Spinner for button actions (replaces text)
- Progress bars for file operations

## Icons
**Library**: Heroicons (via CDN)
**Usage**:
- Navigation: outline style, 24px
- Buttons: solid style, 20px
- Table actions: outline style, 20px
- Status indicators: solid style, 16px

## Accessibility
- All interactive elements keyboard accessible (tab order)
- Focus states visible with outline offset
- ARIA labels for icon-only buttons
- Form fields with associated labels
- Error messages programmatically linked to inputs
- Minimum touch target: 44x44px

## Responsive Behavior
- Mobile (< 768px): Sidebar collapses to overlay, table scrolls horizontally or switches to card view
- Tablet (768-1024px): Sidebar persistent but collapsed, table full-width
- Desktop (> 1024px): Full layout with expanded sidebar