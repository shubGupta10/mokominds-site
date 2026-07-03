# UI System

## Purpose

This document defines the visual language of the Moko Minds website.

Every UI component, page, and layout must follow these rules.

This file is the single source of truth for all visual design decisions.

Do not invent new visual patterns unless explicitly approved.

---

# Overall Design Direction

The website should feel:

- Warm
- Modern
- Professional
- Trustworthy
- Child-Centered
- Calm
- Clean
- Approachable

The website should NOT feel:

- SaaS
- Dashboard
- Tech Startup
- AI Product
- Corporate
- Luxury
- Cartoonish
- Overly Playful

---

# Design Philosophy

The website is a service-based website that builds trust with schools.

Children are the beneficiaries.

Schools are the decision makers.

The design should therefore balance professionalism with warmth.

The overall experience should communicate:

- Trust
- Credibility
- Safety
- Growth
- Learning
- Collaboration

---

# Layout Philosophy

Follow a clean editorial layout.

Avoid clutter.

Prioritize whitespace over decoration.

Content should breathe.

Every section should have a clear beginning and end.

Avoid placing too many cards or elements inside one viewport.

---

# Container

Always use the shared Container component.

Never redefine page width.

Project standard:

max-w-[1440px]

Horizontal spacing:

px-4
sm:px-6
lg:px-8

---

# Section Spacing

Always use the shared Section component.

Project standard:

Mobile:

py-16

Desktop:

lg:py-24

Do not redefine section spacing unless explicitly approved.

---

# Typography

Use Quicksand throughout the project.

Maintain consistent hierarchy.

Typical pattern:

Eyebrow

↓

Heading

↓

Description

↓

CTA

Never create custom typography scales inside sections.

---

# Colors

Use only semantic design tokens defined in app/globals.css.

Never hardcode color values.

Backgrounds should primarily alternate between:

- Background Cream
- White
- Warm Cream
- Light Sage (for emphasis only)

Do not introduce new brand colors.

---

# Border Radius

Standard radius:

12px

Maintain consistency across:

- Cards
- Buttons
- Forms
- Images

Avoid mixing multiple radius styles.

---

# Shadows

Use soft, subtle shadows.

Shadows should support depth, not dominate the design.

Avoid heavy or dramatic elevation.

---

# Photography

Always prefer authentic photography.

Images should show:

- Children learning
- Collaboration
- Workshops
- Nature
- Classroom activities

Avoid:

- Generic stock photography
- Artificial AI-looking imagery
- Cartoon characters
- Overly posed photos

---

# Icons

Use Lucide icons.

Keep icon size and stroke weight consistent.

Avoid mixing icon libraries.

---

# Cards

Cards should feel:

- Simple
- Spacious
- Easy to scan

Avoid excessive borders.

Avoid visual clutter.

Do not overload cards with content.

---

# Buttons

Use the shared Base UI Button component.

Do not create custom button implementations.

Buttons should clearly communicate hierarchy.

Avoid introducing unnecessary button variants.

---

# Navigation

The navigation should feel calm and professional.

Avoid oversized menus.

Navigation should never compete visually with the Hero.

---

# Hero

The Hero should communicate the value proposition immediately.

Use a clean split layout.

Prioritize strong messaging and authentic photography.

Avoid:

- Floating SaaS cards
- Dashboard UI
- Statistics overload
- Decorative illustrations
- Glassmorphism

---

# Section Composition

Each section should answer one primary question.

Avoid combining multiple objectives into a single section.

Every section should naturally guide users to the next.

---

# Background Rhythm

Use subtle alternation between approved background colors.

Avoid decorative SVG dividers.

Avoid waves, blobs, or unnecessary visual separators unless intentionally designed.

Whitespace should create rhythm.

---

# Animation

Animations should be subtle.

Allowed:

- Fade
- Slight upward movement
- Gentle hover transitions

Avoid:

- Bounce
- Spin
- Flashy effects
- Long animations

---

# UI Consistency Rules

Every new component must:

- Reuse existing shared components.
- Follow the established spacing rhythm.
- Follow the typography hierarchy.
- Use semantic design tokens.
- Respect the visual language.
- Match the existing border radius.
- Match the existing shadow style.

Never introduce a new visual pattern without approval.

---

# Before Designing Any Component

Verify:

- Does it match the approved visual language?
- Does it reuse existing patterns?
- Does it introduce unnecessary complexity?
- Does it improve clarity?
- Does it help the user accomplish their goal?

If the answer is no, redesign before implementation.