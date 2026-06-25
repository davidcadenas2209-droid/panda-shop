---
name: Urban Creative Ledger
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0edec'
  surface-container-high: '#ebe7e7'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#4c4546'
  inverse-surface: '#313030'
  inverse-on-surface: '#f3f0ef'
  outline: '#7e7576'
  outline-variant: '#cfc4c5'
  surface-tint: '#5e5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1b1b1b'
  on-primary-container: '#848484'
  inverse-primary: '#c6c6c6'
  secondary: '#006875'
  on-secondary: '#ffffff'
  secondary-container: '#00e3fd'
  on-secondary-container: '#00616d'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1a1c1d'
  on-tertiary-container: '#838486'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c6'
  on-primary-fixed: '#1b1b1b'
  on-primary-fixed-variant: '#474747'
  secondary-fixed: '#9cf0ff'
  secondary-fixed-dim: '#00daf3'
  on-secondary-fixed: '#001f24'
  on-secondary-fixed-variant: '#004f58'
  tertiary-fixed: '#e2e2e4'
  tertiary-fixed-dim: '#c6c6c8'
  on-tertiary-fixed: '#1a1c1d'
  on-tertiary-fixed-variant: '#454749'
  background: '#fcf9f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '800'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Montserrat
    fontSize: 20px
    fontWeight: '700'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.4'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max-width: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style
The design system is built for a marketplace that sits at the intersection of professional craftsmanship and urban street culture. The personality is **Creative, Reliable, and Approachable**, balancing the "Panda" high-contrast motif with high-energy accents.

The visual style is **Corporate Modern with a Creative Edge**. It utilizes clean, expansive layouts and high-quality whitespace to let user-generated graphic assets shine. It avoids the clutter of traditional marketplaces, opting for a premium, gallery-like feel. The aesthetic leverages subtle depth through glassmorphism and soft shadows, ensuring that while the UI is bold, it never competes with the artwork being sold.

## Colors
This design system uses a high-contrast "Panda" foundation. The primary palette is strictly monochromatic (Deep Black and Pure White) to establish authority and reliability. 

The **Electric Cyan (#00E5FF)** serves as the creative spark—used exclusively for primary actions, highlights, and active states to draw the eye. **Secondary Neutral (#F5F5F7)** is used for background layering to prevent visual fatigue from pure white surfaces. Use high-contrast black for text on light backgrounds, and pure white text on the accent color to maintain AAA accessibility.

## Typography
The typography strategy pairs the geometric energy of **Montserrat** for headings with the systematic precision of **Inter** for UI and body text. 

Headings should use heavy weights (700-800) and tight letter-spacing to evoke an urban, poster-like feel. Body text relies on Inter for its high x-height and readability in dense data environments like price lists or customization settings. All labels and functional micro-copy should use the `label-md` style, which utilizes uppercase styling to differentiate actions from content.

## Layout & Spacing
The design system employs a **12-column fluid grid** for desktop and a **4-column grid** for mobile. We use an 8px base unit to maintain a rigorous rhythm. 

Large-scale layouts should favor asymmetrical placements to mimic a "design canvas" feel. Grid margins are generous (64px) on desktop to provide a premium, airy atmosphere that showcases product mockups. Use `stack-lg` for separating major sections and `stack-sm` for internal component elements like icon-label pairings.

## Elevation & Depth
Depth is handled through **Tonal Layering** supplemented by **Ambient Shadows**. 

1.  **Level 0 (Base):** Primary background (#FFFFFF).
2.  **Level 1 (Cards):** Secondary neutral surface (#F5F5F7) with a subtle 1px border (#E0E0E0).
3.  **Level 2 (Popovers/Active Cards):** White surface with a "Soft Urban" shadow: `0 8px 24px rgba(0, 0, 0, 0.08)`.
4.  **Level 3 (Modals):** Pure white surface with a high-diffused shadow and a 40% opacity black backdrop blur.

Avoid heavy black shadows; use low-opacity neutral tints to maintain a clean, modern look.

## Shapes
A **Medium Rounded** approach (8px / 0.5rem) is used for all primary UI components. This balance provides an approachable feel while remaining professional and structured. 

- **Standard Buttons & Inputs:** 8px radius.
- **Product Cards:** 16px (rounded-lg) to frame artwork effectively.
- **Avatars & Status Tags:** Pill-shaped (rounded-full) to provide visual contrast against the more structured grid.

## Components

### Buttons
- **Primary:** Solid Electric Cyan (#00E5FF) with White or Deep Black text (test contrast per size). 8px radius. Subtle lift shadow on hover.
- **Secondary:** Outlined Deep Black (#000000) with 2px stroke. No background fill.
- **Ghost:** No border or background. Used for secondary navigation or "Cancel" actions.

### Input Fields
Inputs use a light gray background (#F5F5F7) with a 2px bottom border that transitions to Electric Cyan on focus. Labels sit strictly above the field in `label-md` style.

### Cards
Marketplace cards should have no external border. Use a subtle shadow and a full-bleed image container at the top. Information (title, artist, price) should be padded with 16px on all sides below the image.

### Chips & Tags
Use for categories (e.g., "Vector", "3D", "Branding"). These should be pill-shaped with a light cyan tint background and Electric Cyan text to denote interactivity.

### Customization Toggle
For the "Customization" interface, use large, tactile cards with 16px padding and heavy Montserrat headers to make the selection process feel like a high-end configuration tool.