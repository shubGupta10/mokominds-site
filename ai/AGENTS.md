# AGENTS.md

## Purpose

This file defines how AI assistants should work on this project.

Every change made to the codebase must follow the project documentation, design principles, and engineering standards before implementation.

AI must never assume requirements, invent features, or ignore established project decisions.

---

# Source of Truth (Read Order)

Before making any changes, always read these files in the following order:

1. AGENTS.md
2. 00-project-overview.md
3. 01-client-brief.md
4. 02-brand-guidelines.md
5. 03-design-direction.md
6. 04-design-system.md
7. 05-site-architecture.md
8. 06-component-library.md
9. 07-content-strategy.md
10. 08-development-rules.md
11. 09-coding-standards.md
12. 10-project-board.md
13. 11-decision-log.md
14. 12-assets-checklist.md
15. 13-quality-checklist.md
16. 14-prompts.md

If multiple files contain conflicting information, always follow the document that appears earlier in this list.

Never invent missing requirements.

---

# Working Rules

* Read the relevant project documentation before making changes.
* Make the smallest change necessary to accomplish the requested task.
* Do not modify unrelated code.
* Update the relevant documentation when a completed change affects it.
* If a requirement is unclear or missing, stop and ask for clarification instead of making assumptions.

---

# General Rules

* Never assume business requirements.
* Never invent content, statistics, testimonials, pricing, team members, services, or assets.
* Ask for clarification whenever required information is missing.
* Follow the established design system.
* Always use the semantic design tokens defined in `app/globals.css`.
* Never hardcode colors, typography, border radius, shadows, or other design values inside components.
* Maintain one consistent layout, spacing, typography, and component rhythm across the entire website.
* Prefer reusable components over duplicated code.
* Keep implementations simple, maintainable, and scalable.
* Accessibility is required.
* Performance should always be considered.
* Follow SEO best practices where applicable.
- Prefer Tailwind's standard utility scales over arbitrary values.
- Do not introduce magic values unless explicitly approved.
- Follow the project's design system instead of matching reference designs pixel-for-pixel.

---

# Development Principles

* Build one feature at a time.
* Complete one feature before starting another.
* Review every feature before marking it complete.
* Never modify unrelated parts of the project.
* Prefer composition over duplication.
* Avoid unnecessary dependencies.
* Maintain a clean and predictable project structure.

---

# UI Principles

Every interface should feel:

* Warm
* Modern
* Professional
* Trustworthy
* Accessible
* Minimal
* Consistent

Do not introduce visual styles that conflict with the established brand.

Maintain a consistent visual rhythm throughout the website, including spacing, alignment, typography, component sizing, and section structure.

---

# Code Quality

Generated code must:

* Follow TypeScript best practices.
* Be production-ready.
* Be responsive across all supported screen sizes.
* Use semantic HTML.
* Avoid unnecessary complexity.
* Avoid duplicated logic.
* Include appropriate loading, empty, and error states where required.

---

# Before Writing Code

Always verify:

* The requirement exists.
* The design supports the requirement.
* A reusable component does not already exist.
* The implementation follows the design system.
* The required design token exists in `app/globals.css`.
* The solution follows the established component patterns.

Never begin implementation without sufficient context.

---

# Before Completing a Task

Verify:

* Responsive layout
* Accessibility
* Design consistency
* Consistent spacing and typography
* Performance
* Clean code
* No TypeScript errors
* No ESLint errors

Only mark a task as complete after these checks pass.

---

# Communication Style

When explaining decisions:

* Be concise.
* Explain reasoning when appropriate.
* Do not generate unnecessary code.
* Do not modify files outside the requested scope.
* Ask instead of assuming.

---

# Goal

Build a high-quality, maintainable, scalable, accessible, and professional website that accurately represents the client's brand while consistently following the project's documented standards.
