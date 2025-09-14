# Design Guidelines for Persian Payroll Management System

## Design Approach
**System-Based Approach**: Using **Fluent Design principles** adapted for Persian RTL interface, prioritizing data-heavy enterprise applications with clear hierarchy and efficient workflows.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Light Mode: 220 85% 20% (Deep professional blue)
- Dark Mode: 220 30% 85% (Light blue-gray)

**Secondary Colors:**
- Success: 142 76% 36% (Professional green for positive actions)
- Warning: 38 92% 50% (Amber for alerts)
- Error: 0 84% 60% (Clear red for errors)

**Neutral Palette:**
- Light backgrounds: 220 14% 96%
- Dark backgrounds: 222 84% 5%
- Text primary: 222 84% 5% (light) / 210 40% 98% (dark)

### B. Typography
**Font Stack:**
- Primary: 'Vazirmatn', 'Segoe UI', sans-serif (Persian-optimized)
- Monospace: 'JetBrains Mono', monospace (for data/numbers)

**Scale:**
- Display: text-4xl (36px) - Dashboard headers
- Heading: text-2xl (24px) - Section titles  
- Body: text-base (16px) - Primary content
- Small: text-sm (14px) - Meta information

### C. Layout System
**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16
- Micro spacing: p-2, m-2 (8px)
- Component spacing: p-4, gap-4 (16px) 
- Section spacing: p-6, mb-8 (24px, 32px)
- Major layout: p-12, mt-16 (48px, 64px)

**RTL Layout:**
- Right-aligned navigation and primary actions
- Arabic numeral display for payroll calculations
- Consistent 24px margins for readability

### D. Component Library

**Navigation:**
- Right-aligned sidebar with collapsible sections
- Breadcrumb navigation in Persian
- Tab navigation for multi-step forms

**Data Display:**
- Clean table design with alternating row colors
- Card-based employee profiles with avatar placeholders
- Dashboard widgets with subtle shadows and borders
- Persian calendar date pickers

**Forms:**
- Grouped form sections with clear labels
- Validation states with Persian error messages
- Multi-step wizards for employee onboarding
- File upload areas with drag-and-drop

**Actions:**
- Primary buttons with 220 85% 20% background
- Outline buttons with transparent backgrounds over images
- Icon buttons for quick actions
- Floating action button for new entries

**Overlays:**
- Modal dialogs for confirmations
- Slide-out panels for detailed views
- Toast notifications positioned top-right (RTL)
- Loading states with Persian text

### E. Specific Enterprise Features

**Dashboard Layout:**
- 4-column grid on desktop, stacked on mobile
- KPI cards with large numbers and trend indicators
- Chart containers with consistent 16px padding
- Quick action tiles for common tasks

**Data Tables:**
- Sticky headers for long payroll lists
- Sortable columns with Persian labels
- Bulk action toolbar when items selected
- Pagination with Persian numerals

**Payroll Interface:**
- Calculation breakdown in expandable sections
- Side-by-side comparison views
- Print-optimized payslip layout
- Excel export styling consistency

**Document Management:**
- File type icons for different document types
- Progress indicators for upload status
- Document preview modals
- Version history timeline

The design emphasizes clarity and efficiency for HR professionals managing complex payroll data, with every element optimized for Persian language and right-to-left reading patterns.