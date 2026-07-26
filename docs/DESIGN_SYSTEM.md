# Design System

## Core Principles

The Horizon design system focuses on accessibility, consistency, and a premium look-and-feel.

## Technologies

- **Tailwind CSS**: Utility-first CSS framework for rapid styling.
- **shadcn/ui**: Reusable components built using Radix UI and Tailwind CSS.
- **Lucide Icons**: Consistent and beautiful iconography.

## Theming

We support both Light and Dark modes. Theming is controlled via CSS variables defined in `globals.css` and applied using Tailwind classes (`bg-background`, `text-foreground`).

### Colors

- **Primary**: Brand color used for main actions and highlights.
- **Secondary**: Used for secondary actions and muted elements.
- **Destructive**: Used for dangerous actions (e.g., delete).
- **Muted**: For disabled or less important content.

## Component Guidelines

1. **Accessibility**: All components must be keyboard navigable and screen-reader friendly (handled mostly by Radix primitives).
2. **Responsiveness**: Use Tailwind's responsive prefixes (`sm:`, `md:`, `lg:`) to ensure components look good on all devices.
3. **Consistency**: Do not invent new utility classes if a theme variable exists. Use the predefined semantic colors.
