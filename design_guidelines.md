# SK Clinic Website Design Guidelines

## Design Approach
**System-Based Approach**: Medical websites prioritize trust, accessibility, and clear information hierarchy. Using modern web standards with healthcare industry best practices to create a professional, calming user experience.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Sky Blue: 200 85% 70% (primary brand color)
- Soft Green: 150 40% 75% (secondary/accent)
- Clean White: 0 0% 100% (backgrounds)
- Charcoal: 220 15% 25% (text)

**Supporting Colors:**
- Light Gray: 220 10% 95% (subtle backgrounds)
- Medium Gray: 220 8% 60% (secondary text)

### B. Typography
**Primary Font**: Montserrat (Google Fonts)
- Headings: 600-700 weight
- Body text: 400-500 weight
- Medical credentials: 300 weight

**Secondary Font**: Open Sans (Google Fonts)
- Supporting text and captions

**Hierarchy:**
- H1: 2.5rem (40px) - Hero title
- H2: 2rem (32px) - Section headers
- H3: 1.5rem (24px) - Doctor names, service titles
- Body: 1rem (16px) - Standard text
- Small: 0.875rem (14px) - Captions, credentials

### C. Layout System
**Spacing Units**: Use Tailwind units of 4, 6, 8, 12, 16
- Section padding: p-16 (64px desktop), p-8 (32px mobile)
- Card spacing: gap-8
- Element margins: m-4, m-6, m-8
- Content containers: max-width-6xl with mx-auto

### D. Component Library

**Cards:**
- Rounded corners (rounded-xl)
- Soft shadows (shadow-lg)
- White backgrounds with subtle hover elevation
- 16px padding minimum

**Buttons:**
- Primary: Sky blue background, white text, rounded-lg
- Secondary: White background, sky blue border and text
- CTA buttons: Slightly larger padding (px-8 py-4)

**Navigation:**
- Clean horizontal layout
- Subtle hover states with sky blue accent
- Mobile hamburger menu

**Forms:**
- Rounded input fields (rounded-lg)
- Soft focus states with sky blue outline
- Proper spacing between fields

### E. Visual Treatments

**Sections:**
1. **Hero**: Full-width with background image overlay, centered content
2. **About Us**: Two-column layout with text and clinic image
3. **Services**: Grid of 5 service cards with icons
4. **Doctors**: Card layout with professional photos
5. **Testimonials**: Carousel/slider with patient quotes
6. **Contact**: Split layout with form and map
7. **Footer**: Multi-column with links and social icons

**Hover Effects:**
- Cards: Subtle lift (transform translate-y-1)
- Buttons: Slight color deepening
- Images: Gentle zoom on doctor profiles

## Images Section

**Hero Background**: Modern clinic interior or doctor-patient consultation scene (large hero image)
**About Us**: Professional clinic facility photo or team photo
**Doctor Profiles**: Professional headshots in circular frames
**Service Icons**: Medical icons from Heroicons or Font Awesome
**Background Elements**: Subtle geometric shapes or medical cross patterns

## Accessibility & Responsiveness
- High contrast ratios for all text
- Touch-friendly button sizes (minimum 44px)
- Responsive breakpoints: mobile-first approach
- Screen reader friendly alt texts
- Keyboard navigation support

## Key Design Principles
1. **Trust**: Professional imagery and clean layouts build credibility
2. **Calm**: Soft color palette reduces medical anxiety
3. **Clarity**: Clear typography hierarchy guides users to important information
4. **Accessibility**: Meets healthcare website standards for all users