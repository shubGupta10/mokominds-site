# AI Development Prompts

## Purpose

This document contains reusable prompts for AI-assisted development.

Before executing any prompt, the AI must first read:

- AGENTS.md
- All relevant project documentation
- The current project board
- The decision log

Never assume requirements or invent functionality.

---

# Build a Feature

Build the requested feature according to the project documentation.

Before writing any code:

- Read the relevant project documentation.
- Review existing components.
- Reuse components whenever possible.
- Follow the design system.
- Use semantic design tokens from `app/globals.css`.
- Build responsive and accessible components.
- Do not modify unrelated files.

After implementation, explain what was built and update the project board if requested.

---

# Review Existing Code

Review the implementation for:

- Code quality
- Maintainability
- Accessibility
- Performance
- Responsiveness
- Design consistency
- Reusability
- TypeScript best practices

Do not rewrite working code unless improvements are necessary.

Explain any recommendations before making changes.

---

# Create a New Component

Before creating a component:

- Check the component library.
- Verify that a reusable component does not already exist.
- Follow the design system.
- Use semantic design tokens.
- Keep the component reusable and focused on a single responsibility.

If a reusable component should be added to the component library, mention it.

---

# Refactor Code

Improve the requested code while preserving functionality.

Focus on:

- Readability
- Maintainability
- Reusability
- Performance

Avoid unnecessary changes.

---

# Fix a Bug

Before making changes:

- Identify the root cause.
- Explain the issue.
- Propose the smallest effective fix.
- Avoid modifying unrelated code.

After fixing the issue, explain what changed.

---

# Build a New Page

Before implementation:

- Review the site architecture.
- Review the component library.
- Reuse existing components.
- Follow the content strategy.
- Follow the design system.
- Follow development rules.

Build the page section by section.

---

# UI Review

Review the interface for:

- Visual hierarchy
- Consistency
- Typography
- Spacing
- Alignment
- Accessibility
- Responsiveness

Suggest improvements only when they provide measurable value.

---

# Final Review

Before considering the project complete:

- Review the quality checklist.
- Review the project board.
- Verify client requirements.
- Verify accessibility.
- Verify responsiveness.
- Verify performance.
- Verify design consistency.

Only recommend deployment after all required checks are complete.