# Design System Guidelines

## Color Palette

### Primary Colors
- **Primary Blue:** `#1E40AF` (Professional trust, business)
  - Light: `#3B82F6`
  - Dark: `#1E3A8A`
- **Primary Red:** `#DC2626` (Stamp impression, action)
  - Light: `#EF4444`
  - Dark: `#B91C1C`

### Neutral Colors
- **White:** `#FFFFFF`
- **Gray 50:** `#F9FAFB`
- **Gray 100:** `#F3F4F6`
- **Gray 200:** `#E5E7EB`
- **Gray 300:** `#D1D5DB`
- **Gray 400:** `#9CA3AF`
- **Gray 500:** `#6B7280`
- **Gray 600:** `#4B5563`
- **Gray 700:** `#374151`
- **Gray 800:** `#1F2937`
- **Gray 900:** `#111827`
- **Black:** `#000000`

### Semantic Colors
- **Success:** `#10B981` (Green)
- **Warning:** `#F59E0B` (Amber)
- **Error:** `#EF4444` (Red)
- **Info:** `#3B82F6` (Blue)

## Typography

### Font Families
- **Primary Font:** Inter (Clean, modern, highly legible)
  - Weights: 300, 400, 500, 600, 700
- **Secondary Font:** Roboto Mono (For code and technical text)
  - Weights: 400, 500, 600

### Type Scale
- **H1:** 2.25rem (36px) / Line height: 2.5rem / Weight: 700
- **H2:** 1.875rem (30px) / Line height: 2.25rem / Weight: 700
- **H3:** 1.5rem (24px) / Line height: 2rem / Weight: 600
- **H4:** 1.25rem (20px) / Line height: 1.75rem / Weight: 600
- **H5:** 1.125rem (18px) / Line height: 1.75rem / Weight: 600
- **H6:** 1rem (16px) / Line height: 1.5rem / Weight: 600
- **Body Large:** 1.125rem (18px) / Line height: 1.75rem / Weight: 400
- **Body:** 1rem (16px) / Line height: 1.5rem / Weight: 400
- **Body Small:** 0.875rem (14px) / Line height: 1.25rem / Weight: 400
- **Caption:** 0.75rem (12px) / Line height: 1rem / Weight: 400

## Spacing Scale
- **0:** 0px
- **1:** 0.25rem (4px)
- **2:** 0.5rem (8px)
- **3:** 0.75rem (12px)
- **4:** 1rem (16px)
- **5:** 1.25rem (20px)
- **6:** 1.5rem (24px)
- **8:** 2rem (32px)
- **10:** 2.5rem (40px)
- **12:** 3rem (48px)
- **16:** 4rem (64px)
- **20:** 5rem (80px)
- **24:** 6rem (96px)

## Component Guidelines

### Buttons
- **Primary Button:** Blue background, white text, rounded corners
- **Secondary Button:** White background, blue border and text
- **Danger Button:** Red background, white text
- **Disabled State:** Gray background, reduced opacity

### Cards
- **Elevation:** Subtle shadows (0-4px)
- **Border Radius:** 8px-12px
- **Padding:** 16px-24px
- **Hover Effects:** Slight elevation increase

### Forms
- **Input Fields:** Clean borders, focus states with blue accent
- **Labels:** Above inputs, consistent typography
- **Validation:** Red borders and messages for errors
- **Success:** Green borders for valid inputs

### Navigation
- **Header:** Fixed position, white background with subtle shadow
- **Sidebar:** Collapsible, blue accent for active items
- **Breadcrumbs:** Gray text with blue links

## Layout Patterns

### Grid System
- **Container Max Width:** 1200px
- **Breakpoints:**
  - Mobile: 320px - 767px
  - Tablet: 768px - 1023px
  - Desktop: 1024px - 1439px
  - Large Desktop: 1440px+

### Page Layouts
- **Dashboard:** Sidebar navigation + main content area
- **Editor:** Toolbar + canvas + properties panel
- **Gallery:** Grid layout with cards and filters

## Animations and Transitions

### Micro-interactions
- **Hover:** 200ms ease-in-out transitions
- **Focus:** Blue outline with smooth transition
- **Loading:** Smooth spinner animations
- **Success/Error:** Fade in/out with color transitions

### Page Transitions
- **Route Changes:** Fade transitions (300ms)
- **Modal/Dialog:** Scale and fade animations
- **Toast Notifications:** Slide in from top/right

## Accessibility Guidelines

### Color Contrast
- **Text on Background:** Minimum 4.5:1 ratio
- **Large Text:** Minimum 3:1 ratio
- **Interactive Elements:** Clear focus indicators

### Keyboard Navigation
- **Tab Order:** Logical and predictable
- **Focus Management:** Visible focus rings
- **Keyboard Shortcuts:** Documented and consistent

### Screen Reader Support
- **Semantic HTML:** Proper heading hierarchy
- **ARIA Labels:** Descriptive labels for complex components
- **Alt Text:** Meaningful descriptions for images

## Iconography

### Icon Set
- **Library:** Material Design Icons
- **Size:** 16px, 20px, 24px, 32px
- **Weight:** Regular weight for consistency

### Usage Guidelines
- **Action Icons:** 20px for buttons, 16px for inline
- **Navigation Icons:** 24px in sidebar
- **Status Icons:** 16px with colored backgrounds

## Responsive Design

### Mobile First Approach
- **Touch Targets:** Minimum 44px height/width
- **Readable Text:** Minimum 16px font size
- **Spacing:** Generous padding and margins

### Breakpoint Strategies
- **Content Reflow:** Stack elements vertically on mobile
- **Navigation:** Hamburger menu on mobile
- **Tables:** Horizontal scroll or card layout on mobile