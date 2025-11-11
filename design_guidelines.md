# SMS Dashboard Design Guidelines

## Design Approach
**System-Based Approach**: Modern SaaS dashboard design inspired by Linear, Notion, and Stripe's admin interfaces. Focus on data clarity, efficient workflows, and professional enterprise aesthetics.

## Core Principles
- **Data First**: Information hierarchy prioritizes quick scanning and actionable insights
- **Reduced Cognitive Load**: Clean layouts with clear visual separation between functional areas
- **Professional Authority**: Polished, trustworthy interface suitable for business communications

---

## Typography System

### Font Stack
- **Primary**: Inter (Google Fonts) - UI elements, tables, buttons
- **Monospace**: JetBrains Mono (Google Fonts) - phone numbers, timestamps, technical data

### Hierarchy
- **Page Headers**: 2rem (32px), font-weight: 700
- **Section Titles**: 1.5rem (24px), font-weight: 600
- **Card Headers**: 1.25rem (20px), font-weight: 600
- **Body Text**: 0.875rem (14px), font-weight: 400
- **Table Content**: 0.8125rem (13px), font-weight: 400
- **Labels/Meta**: 0.75rem (12px), font-weight: 500, uppercase with letter-spacing: 0.05em

---

## Layout System

### Spacing Units (Tailwind)
Use **4, 8, 12, 16, 24** as core spacing primitives (p-4, m-8, gap-6, etc.)
- Micro spacing: 4px (element padding, icon gaps)
- Standard spacing: 8-12px (form fields, card padding)
- Section spacing: 16-24px (component separation)

### Container Structure
- **Max Width**: 1400px (max-w-7xl) for dashboard content
- **Sidebar**: Fixed 240px width on desktop, collapsible on mobile
- **Content Area**: flex-1 with p-8 on desktop, p-4 on mobile
- **Card Padding**: p-6 on desktop, p-4 on mobile

---

## Component Library

### Navigation Header
- Fixed top bar with h-16 (64px)
- Contains: Logo/title (left), system status indicators (center), theme toggle + language selector + logout (right)
- Status indicators: 8px circular badges with labels
- Subtle bottom border for separation

### Sidebar Navigation (if implemented)
- Fixed left sidebar for inbox categories
- Each nav item: p-3, rounded corners, hover state with subtle background
- Active state with accent indicator (3px left border)

### Data Tables
- **Header Row**: Sticky positioning, slightly elevated background, font-weight: 600
- **Rows**: py-3 px-4, hover state with subtle background shift
- **Cell Alignment**: Left for text/names, right for numbers/timestamps
- **Action Buttons**: Small size (px-3 py-1.5), grouped with gap-2
- **Empty State**: Centered message with icon, muted text

### Cards
- Border radius: 8px (rounded-lg)
- Padding: p-6
- Subtle shadow (shadow-sm), elevation on hover (shadow-md transition)
- Balance card: Gradient background with prominent typography

### Forms & Inputs
- **Text Inputs**: h-10 (40px), px-3, rounded border
- **Focus State**: Ring with offset for accessibility
- **Textarea**: min-h-32 (128px) for message composition
- **Select Dropdowns**: Match input height, custom arrow icon
- **File Upload**: Dashed border (border-2 border-dashed), p-8, centered content with upload icon

### Modals
- **Overlay**: backdrop-blur-sm with semi-transparent background
- **Content Box**: max-w-md (448px), rounded-xl (12px), p-6
- **Header**: mb-4, text-xl font-semibold
- **Actions**: Flex row with gap-3, justify-end, mt-6

### Buttons
- **Primary**: px-4 py-2, rounded-md, font-medium
- **Secondary**: Similar sizing with outline variant
- **Danger**: Use for destructive actions (delete, block, purge)
- **Icon Buttons**: Square aspect ratio (w-8 h-8), centered icon
- **Button Groups**: gap-2, flex layout

### Tabs (Inbox Navigation)
- Horizontal scroll on mobile
- Each tab: px-6 py-3, border-bottom-2 for active state
- Active tab: Accent border with font-weight: 600

### Status Badges
- Pill shape (rounded-full), px-2.5 py-0.5, text-xs font-medium
- "Sent": Neutral tone
- "Delivered": Success tone  
- "Failed": Error tone
- "Blocked": Warning tone

### Conversation View Modal
- **Thread Display**: Chronological message list with alternating alignment (sent vs received)
- **Message Bubbles**: max-w-md, rounded-2xl, p-3
- **Sent Messages**: Right-aligned, different visual treatment
- **Received Messages**: Left-aligned
- **Timestamps**: text-xs, muted, below each message
- **Quick Actions**: Reply button fixed at bottom

### Statistics Cards
- Grid layout: grid-cols-1 md:grid-cols-3 gap-4
- Each card: Icon + Label + Large number
- Numbers: text-3xl font-bold
- Labels: text-sm uppercase tracking-wide

---

## Specific Feature Implementations

### Purge Warning Modal
- Centered layout with warning icon (exclamation triangle, size: 48px)
- Bold warning text: "Purge will remove all data from this inbox"
- Two-button layout: Cancel (secondary) + Confirm Purge (danger, prominent)
- Red accent theme for destructive action clarity

### CSV Upload Area
- Large drop zone: min-h-48, dashed border
- Upload icon: 64px centered
- Instructional text below icon
- "Download Template" link positioned under instructions
- File name display once selected

### Blocked Numbers Table
- Delete button per row: Small, icon-only (trash icon), danger variant
- "Download CSV" button above table: Secondary style with download icon

### Language Toggle
- Flag emoji + text label buttons
- Currently selected language highlighted
- Placed in header alongside theme toggle

### Dummy Data Indicator
- Subtle badge/banner: "Demo Data" in top-right of content area
- Auto-hide once real data detected
- Unobtrusive, small text with icon

---

## Responsive Behavior

### Desktop (≥1024px)
- Sidebar + main content layout
- Multi-column statistics grid
- Full table visibility with all columns

### Tablet (768px - 1023px)
- Collapsible sidebar or top navigation
- 2-column statistics grid
- Reduced table columns (hide secondary info)

### Mobile (<768px)
- Stacked single column layout
- Hamburger menu for navigation
- Single column statistics
- Horizontal scroll for tables with scroll hint

---

## Accessibility Requirements
- Minimum touch target: 44px × 44px for all interactive elements
- Focus indicators on all form fields and buttons (ring-2 with offset)
- ARIA labels for icon-only buttons
- High contrast ratios for text (maintain in both light/dark modes)
- Keyboard navigation support for modals and tables

---

## Animations
**Use sparingly - only for functional feedback:**
- Modal open/close: fade + scale (duration-200)
- Dropdown menus: slide down (duration-150)
- Button hover: subtle scale (scale-105) or brightness shift
- Tab switching: crossfade content (duration-300)
- Toast notifications: slide-in from top-right

**Avoid**: Decorative animations, parallax, complex transitions

---

## Icons
Use **Heroicons** (outline style for navigation/actions, solid for status indicators)
- Via CDN: Heroicons 2.0
- Consistent sizing: 20px (w-5 h-5) for inline icons, 24px (w-6 h-6) for standalone