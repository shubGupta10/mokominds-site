# Coding Standards

## Purpose

This document defines the coding standards for the Moko Minds project.

All generated code must follow these standards to maintain consistency, readability, and long-term maintainability.

---

# Language

- Use TypeScript.
- Enable strict typing.
- Avoid the `any` type unless absolutely necessary.
- Prefer explicit types when they improve readability.

---

# React

- Use functional components.
- Prefer Server Components by default.
- Use Client Components only when interactivity requires them.
- Keep components focused on a single responsibility.
- Avoid unnecessary state.

---

# Naming Conventions

## Components

- Use PascalCase.

Examples:

- Navbar.tsx
- Hero.tsx
- ProgramCard.tsx

---

## Hooks

Use camelCase and always start with `use`.

Examples:

- useScroll.ts
- useMediaQuery.ts

---

## Utility Functions

Use camelCase.

Examples:

- formatDate.ts
- cn.ts

---

## Constants

Use UPPER_SNAKE_CASE.

Examples:

- NAV_LINKS
- PROGRAMS
- SOCIAL_LINKS

---

## Types

Use PascalCase.

Examples:

- Program
- TeamMember
- Testimonial

---

# File Organization

Each file should contain one primary responsibility.

Avoid mixing:

- Components
- Hooks
- Utilities
- Types

inside the same file.

---

# Imports

Order imports consistently.

1. React / Next.js
2. External packages
3. Internal components
4. Hooks
5. Utilities
6. Types
7. Styles

Remove unused imports.

---

# Components

Components should:

- Accept typed props.
- Be reusable.
- Avoid unnecessary logic.
- Avoid deeply nested JSX.
- Return early when appropriate.

---

# Props

- Keep props minimal.
- Avoid passing unnecessary data.
- Prefer composition over prop drilling.

---

# Styling

- Use Tailwind CSS utilities.
- Use semantic design tokens.
- Do not hardcode colors.
- Do not use inline styles.

---

# Comments

Write comments only when they explain intent.

Do not comment obvious code.

---

# Functions

Functions should:

- Have one responsibility.
- Be easy to read.
- Have descriptive names.
- Stay reasonably small.

---

# Accessibility

Interactive elements must include:

- Accessible labels
- Keyboard support
- Visible focus states

---

# Error Handling

- Handle expected errors gracefully.
- Never ignore errors silently.
- Display meaningful user feedback where appropriate.

---

# Performance

Avoid:

- Unnecessary re-renders
- Duplicate computations
- Large client-side bundles
- Unused dependencies

---

# Code Review Checklist

Before considering code complete, verify:

- TypeScript passes
- ESLint passes
- No unused code
- No duplicated logic
- Responsive layout
- Accessibility verified
- Uses design tokens from `app/globals.css`
- Follows project documentation


## Tailwind Standards

Use Tailwind's standard design scale whenever possible.

Avoid arbitrary values such as:

- text-[...]
- rounded-[...]
- w-[...]
- h-[...]
- p-[...]
- m-[...]
- gap-[...]
- tracking-[...]
- leading-[...]
- shadow-[...]

Only use arbitrary values when:

- There is no suitable Tailwind utility.
- There is no suitable design token.
- The value has been explicitly approved.

Prefer consistency over pixel-perfect adjustments.

The project should rely on:

- Tailwind's default spacing scale.
- Tailwind's typography scale.
- Tailwind's radius scale.
- Semantic design tokens defined in `app/globals.css`.

Do not introduce magic values simply to match a reference design.