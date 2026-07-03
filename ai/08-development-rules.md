# Development Rules

## Purpose

This document defines the development principles and implementation rules for the Moko Minds website.

All code should be maintainable, scalable, accessible, and production-ready.

---

# Core Principles

- Build simple solutions first.
- Prefer readability over cleverness.
- Prioritize maintainability.
- Keep components focused on a single responsibility.
- Avoid unnecessary abstractions.

---

# Next.js

- Use the App Router.
- Prefer React Server Components by default.
- Use Client Components only when interactivity requires them.
- Use Server Actions when appropriate.
- Use the built-in Next.js features before adding third-party libraries.

---

# Component Architecture

- Build reusable components.
- Avoid duplicate UI.
- Prefer composition over inheritance.
- Keep components small and focused.
- Split large components into smaller reusable pieces.

---

# Styling

- Use Tailwind CSS v4.
- Use semantic design tokens from `app/globals.css`.
- Never hardcode colors, fonts, border radius, or shadows.
- Maintain consistent spacing throughout the project.
- Avoid inline styles.

---

# Accessibility

Every feature must:

- Use semantic HTML.
- Support keyboard navigation.
- Maintain visible focus states.
- Use accessible labels.
- Follow proper heading hierarchy.

Accessibility is required for every component.

---

# Performance

Optimize for:

- Fast page loads.
- Optimized images.
- Minimal JavaScript.
- Lazy loading where appropriate.
- Efficient rendering.

Do not sacrifice performance for unnecessary visual effects.

---

# Error Handling

- Handle expected errors gracefully.
- Display user-friendly error messages.
- Never expose implementation details to users.

---

# Forms

All forms should:

- Validate user input.
- Display clear validation messages.
- Prevent duplicate submissions.
- Provide loading feedback.
- Provide success or failure feedback.

---

# Code Reuse

Before creating new code:

- Check if an existing component can be reused.
- Check if an existing utility already solves the problem.
- Avoid duplicate logic.

---

# File Organization

- Keep related files together.
- Use descriptive file names.
- Avoid deeply nested folders unless necessary.
- Maintain a predictable project structure.

---

# Dependencies

Before installing a new package:

- Verify it is necessary.
- Prefer built-in browser or Next.js functionality.
- Avoid overlapping libraries.

---

# Development Workflow

For every feature:

1. Understand the requirement.
2. Review the relevant project documentation.
3. Plan the implementation.
4. Build the feature.
5. Review the implementation.
6. Test responsiveness.
7. Verify accessibility.
8. Update the project board if completed.

---

# Quality Standard

Every implementation should be:

- Production-ready
- Responsive
- Accessible
- Maintainable
- Consistent
- Easy to extend
- Easy to review


## UI Components

Use the project's selected Shadcn registry for generic UI primitives.

**Registry Standard**

- Always use the **Base UI** registry when adding Shadcn components.
- Do not mix multiple Shadcn registries within the same project unless explicitly instructed.
- Follow the APIs and patterns provided by the Base UI registry.

Generic UI primitives include:

- Button
- Input
- Textarea
- Label
- Badge
- Dialog
- Sheet
- Drawer
- Tabs
- Accordion
- Tooltip
- Popover
- Form
- Separator
- Skeleton

Do not rebuild these components unless customization beyond the registry's capabilities is required.

Build custom components only for business-specific UI and layouts.

Examples include:

- Navbar
- Hero
- Footer
- Cards
- CTA Sections
- Feature Sections
- Program Cards
- Team Cards
- Testimonials
- Gallery
- Custom Marketing Sections

All Base UI components must inherit the project's design tokens from `app/globals.css` and must never redefine the project's visual identity.