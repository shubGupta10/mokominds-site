# Decision Log

## Purpose

This document records important project decisions made throughout the development process.

Its purpose is to maintain consistency, avoid revisiting resolved discussions, and provide historical context for future development.

Only record decisions that affect the project's architecture, design, development workflow, or user experience.

---

# Decision Format

Each decision should include:

- Date
- Category
- Decision
- Reason
- Status

---

# Decisions

## Decision 001

Date:
YYYY-MM-DD

Category:
Project Structure

Decision:
The project uses a dedicated `.ai` directory to store all AI documentation and project context.

Reason:
Provides a centralized source of truth for AI-assisted development and keeps documentation version-controlled alongside the codebase.

Status:
Accepted

---

## Decision 002

Date:
YYYY-MM-DD

Category:
Design System

Decision:
`app/globals.css` is the single source of truth for all design tokens.

Reason:
Ensures colors, typography, spacing, radius, and other design tokens remain consistent across the project.

Status:
Accepted

---

## Decision 003

Date:
YYYY-MM-DD

Category:
Styling

Decision:
Components must use semantic design tokens instead of hardcoded values.

Reason:
Improves maintainability and allows brand changes without modifying component code.

Status:
Accepted

---

## Decision 004

Date:
YYYY-MM-DD

Category:
Architecture

Decision:
The website will use a multi-page architecture.

Reason:
Improves content organization, scalability, and SEO while keeping the navigation clear.

Status:
Accepted

---

## Decision 005

Date:
YYYY-MM-DD

Category:
Technology

Decision:
The project is built using Next.js App Router, TypeScript, and Tailwind CSS v4.

Reason:
Aligns with the project's technical requirements and modern development practices.

Status:
Accepted

---

# Status Values

- Proposed
- Accepted
- Replaced
- Deprecated

---

# Rules

- Record decisions immediately after they are finalized.
- Do not delete historical decisions.
- If a decision changes, create a new entry instead of editing the old one.
- Keep decision descriptions concise and factual.