# On Call Engineer Waitlist Page Design

## Purpose

Create a single-page waitlist experience for On Call Engineer: a multi-agent first responder that investigates, mitigates, and escalates production incidents before a human on-call engineer needs to intervene. The page is aimed at platform, DevOps, and engineering leaders responsible for production reliability.

## Chosen Direction

Use a dark incident-command-center visual system rather than a conventional marketing-page layout or terminal-only treatment. The interface should feel calm and highly capable under pressure: graphite backgrounds, thin structural borders, restrained glow, and an electric-lime signal color for live or successful states.

## Page Structure

1. A compact header establishes the `ON CALL / ENGINEER` wordmark and the positioning line `Multi-agent incident response`.
2. The hero makes the promise clear: the agents triage a production problem before the human on-call engineer is paged. Supporting copy describes diagnosis, remediation, and escalation in plain language.
3. The primary action is an email-only waitlist form. It includes an accessible email label, inline validation feedback, a submit button, and a client-side confirmation state. The form will not make network requests or persist data.
4. A live triage panel visualizes the product’s workflow using a detected incident, agent activities, a confidence/health signal, and an explicit human escalation threshold.
5. Short proof points explain the operating model: investigate the build, apply safe fixes, and bring a human in only when judgment or approval is required.
6. A concise footer repeats the early-access invitation.

## Interaction and State

- Empty or malformed email submission shows an inline error and keeps focus on the input.
- A syntactically valid email submission replaces the form with a clear “you’re on the list” confirmation. This is a local UI state only.
- The submit control indicates progress momentarily, prevents duplicate submissions while that state is active, and works with keyboard interaction.
- No database, Convex integration, Clerk integration, authentication, API route, analytics, or email delivery is included. Those can be connected later behind the form submission boundary.

## Technical Approach

- Scaffold a Next.js project at the repository root using the App Router, TypeScript, and the standard Next scripts.
- Use `app/page.tsx` for the page composition and a small client component for form state and validation.
- Use `app/globals.css` for the responsive visual system. Avoid an unnecessary component library or remote visual dependency.
- Set appropriate metadata in `app/layout.tsx` and use semantic landmarks, accessible form semantics, and motion-safe styling.

## Responsive and Accessibility Requirements

- The layout must remain legible and usable from narrow mobile widths through large desktops.
- The form must have a visible label, an announced validation error, visible focus styles, and a keyboard-reachable submission path.
- Decorative visual elements must not obscure copy or affect screen-reader navigation.
- Animations must respect `prefers-reduced-motion`.

## Verification

- Add focused automated tests for email validation and success/error form behavior before implementation.
- Run the test suite, lint, and production build after implementation.
- Inspect the rendered page at desktop and mobile-sized viewports to confirm the intended composition and no overflow.
