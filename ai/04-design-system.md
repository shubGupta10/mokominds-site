# Design System

## Source of Truth

The project's design tokens are defined in `app/globals.css`.

`app/globals.css` is the single source of truth for:

- Brand colors
- Typography
- Background colors
- Surface colors
- Text colors
- Border colors
- Status colors
- Border radius
- Shadows
- Design tokens

---

## Design Rules

- Never hardcode color values inside components.
- Never hardcode font families.
- Always use semantic design tokens.
- Use Tailwind utility classes that reference the design tokens.
- If a required design token does not exist, add it to `app/globals.css` before using it.
- Maintain consistent spacing, typography, and component styling throughout the project.

---

## Layout System

All pages should follow a consistent layout rhythm.

### Container

- Use one shared container component.
- Maintain a consistent maximum content width.
- Maintain consistent horizontal padding across all pages.

### Section Spacing

- Use a consistent vertical spacing scale for every major section.
- Avoid arbitrary spacing values.
- Similar sections should use the same spacing.

### Component Spacing

Maintain consistent:

- Card padding
- Grid gaps
- Stack spacing
- Button spacing
- Form spacing

Spacing decisions should come from a shared spacing scale rather than individual component preferences.

### Typography Rhythm

Maintain consistent:

- Heading hierarchy
- Paragraph spacing
- List spacing
- Section heading spacing

Typography should create a predictable reading experience throughout the website.

## Component Consistency

All components must:

- Use the global design tokens.
- Follow the established visual hierarchy.
- Maintain consistent spacing.
- Use consistent border radius.
- Use consistent shadows.
- Match the overall brand identity.

No component should introduce new colors, typography, or styling outside the approved design system.

The design tokens defined in app/globals.css are considered part of the project's design system and must remain synchronized with the approved client brand palette.