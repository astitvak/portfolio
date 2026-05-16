---
name: Premium Professional Portfolio
colors:
  surface: '#141218'
  surface-dim: '#141218'
  surface-bright: '#3b383e'
  surface-container-lowest: '#0f0d13'
  surface-container-low: '#1d1b20'
  surface-container: '#211f24'
  surface-container-high: '#2b292f'
  surface-container-highest: '#36343a'
  on-surface: '#e6e0e9'
  on-surface-variant: '#cbc4d2'
  inverse-surface: '#e6e0e9'
  inverse-on-surface: '#322f35'
  outline: '#948e9c'
  outline-variant: '#494551'
  surface-tint: '#cfbcff'
  primary: '#cfbcff'
  on-primary: '#381e72'
  primary-container: '#6750a4'
  on-primary-container: '#e0d2ff'
  inverse-primary: '#6750a4'
  secondary: '#cdc0e9'
  on-secondary: '#342b4b'
  secondary-container: '#4d4465'
  on-secondary-container: '#bfb2da'
  tertiary: '#e7c365'
  on-tertiary: '#3e2e00'
  tertiary-container: '#c9a74d'
  on-tertiary-container: '#503d00'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e9ddff'
  primary-fixed-dim: '#cfbcff'
  on-primary-fixed: '#22005d'
  on-primary-fixed-variant: '#4f378a'
  secondary-fixed: '#e9ddff'
  secondary-fixed-dim: '#cdc0e9'
  on-secondary-fixed: '#1f1635'
  on-secondary-fixed-variant: '#4b4263'
  tertiary-fixed: '#ffdf93'
  tertiary-fixed-dim: '#e7c365'
  on-tertiary-fixed: '#241a00'
  on-tertiary-fixed-variant: '#594400'
  background: '#141218'
  on-background: '#e6e0e9'
  surface-variant: '#36343a'
typography:
  display-xl:
    fontFamily: Montserrat
    fontSize: 72px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-xl-mobile:
    fontFamily: Montserrat
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '600'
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
  label-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1200px
  gutter: 24px
  section-padding-desktop: 120px
  section-padding-mobile: 64px
---

## Brand & Style

The design system is engineered to project authority, technical sophistication, and meticulous attention to detail. It targets high-end recruiters and stakeholders by utilizing a "Premium Minimalist" aesthetic. This style prioritizes content hierarchy through generous whitespace and high-contrast typography, avoiding unnecessary ornamentation in favor of purposeful motion and subtle depth.

The emotional response should be one of calm confidence. By utilizing a dark-themed, low-light environment punctuated by "precious metal" accents, the UI creates a cinematic experience that feels both exclusive and modern. Parallax-ready containers and smooth state transitions provide a tactile, high-performance feel that demonstrates technical proficiency without sacrificing legibility.

## Colors

The palette is built on a foundation of "Deep Space" tones to provide maximum contrast for the gold highlights. 

- **Base Background (#0A192F):** Used for the primary canvas and full-screen sections.
- **Surface Layer (#112240):** Used for cards, navigation bars, and secondary sections to create subtle structural depth.
- **Gold Accent (#C5A059):** Reserved strictly for primary Calls to Action (CTAs), active states, and critical highlights to maintain a sense of luxury.
- **Aquamarine Accent (#64FFDA):** Used sparingly for technical highlights, code snippets, or inline links to provide a modern, high-tech counterpoint to the traditional gold.
- **Typography Tones:** Use off-whites and silver-greys to reduce eye strain while maintaining a high-contrast ratio against the navy background.

## Typography

This design system utilizes a dual-font strategy to balance impact with readability. 

**Montserrat** is used for all headlines and display text. Its geometric construction provides a bold, urban energy that commands attention. For large display headings, use tight letter-spacing to create a "locked-in" professional look.

**Inter** is utilized for all body copy and UI labels. It was chosen for its exceptional legibility on digital screens, particularly in dark mode. Maintain generous line heights (1.6x) for long-form text like "About" sections or case studies to ensure the recruiter can scan the content effortlessly.

## Layout & Spacing

The layout philosophy follows a **Fixed Grid** approach for desktop to maintain a "centered and controlled" editorial feel. 

- **Grid:** Use a 12-column grid with a 1200px max-width.
- **Whitespace:** Emphasize vertical rhythm. Use large section padding (120px) to allow each project or section to "breathe," ensuring the user’s focus is never split between two competing pieces of information.
- **Mobile:** Transition to a 4-column fluid grid with 16px margins.
- **Parallax:** For background elements or image containers, implement a slow-scroll ratio (0.15) to create a sense of depth as the user navigates through the portfolio.

## Elevation & Depth

Depth is achieved through **Ambient Shadows** and **Tonal Layering** rather than heavy borders.

1.  **Lowest Layer:** The base navy background (#0A192F).
2.  **Mid Layer:** Surface cards (#112240) with a very soft, diffused shadow (0px 10px 30px rgba(2, 12, 27, 0.7)).
3.  **High Layer:** Floating elements, tooltips, or active CTA buttons. These should use a subtle glow effect in the accent color (#C5A059) when hovered.

Transitions should favor `cubic-bezier(0.645, 0.045, 0.355, 1)` for a "slick" and expensive feel, particularly for entrance animations and hover states.

## Shapes

The design system uses **Soft (Level 1)** roundedness. A 0.25rem (4px) base radius ensures that components feel modern and approachable while maintaining the sharp, precise edges associated with high-level professional architecture. 

Avoid fully pill-shaped buttons unless used for secondary "tags" or "chips." Main action items and project cards should retain the structural integrity of the Soft corner radius to reflect stability and discipline.

## Components

### Buttons
- **Primary:** Solid Gold (#C5A059) background with dark text (#0A192F). Use for the main contact or resume download.
- **Secondary:** Ghost style with a Gold border (1px) and Gold text. On hover, apply a 10% opacity Gold fill.

### Cards
- **Project Cards:** Background in Surface color (#112240). Use a subtle transition that shifts the card upward by 8px on hover and increases the shadow diffusion. Images should have a slight grayscale filter that moves to full color on hover.

### Inputs
- Underline-only or subtle-border inputs. Focus state should animate the bottom border from charcoal to Gold.

### Navigation
- A fixed, blurred header (backdrop-filter: blur(10px)) using a semi-transparent version of the Base Background. Navigation links should use the `label-sm` typography with a thin Gold underline that expands from the center on hover.

### Progress Indicators
- Use the Aquamarine accent (#64FFDA) for scroll-progress bars or skill-level indicators to provide a tech-focused contrast to the gold-driven UI.