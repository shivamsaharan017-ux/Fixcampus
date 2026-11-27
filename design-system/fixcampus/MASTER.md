# FixCampus visual system

This system was created for FixCampus after running the upstream UI/UX Pro Max search workflow. Two project-specific searches returned unrelated product categories, so this file records a clearly labeled fallback based on its applicable operations-dashboard, accessibility, and motion guidance rather than presenting either category as a verified match.

## Direction

- **Product:** campus complaint reporting and operations portal.
- **Visual style:** dark operations dashboard with restrained glass surfaces, bright green action color, cyan in-progress state, amber pending state, and red urgency.
- **Typography:** Fira Sans for interface text; Fira Code for compact labels, IDs, and metrics.
- **Motion:** short staggered entrances and small hover feedback. Respect `prefers-reduced-motion`; avoid animating layout dimensions or making urgent states pulse.
- **Data:** sample records are labeled as demo data. Use “live” only for current values from the app’s own SQLite database.

## Interaction rules

- Keep a visible focus ring and a logical keyboard order for every action.
- Pair status color with its text label; never rely on color alone.
- Put validation beside the relevant field and announce errors with an alert/live region.
- Show loading and success/error feedback after forms, comments, and status changes.
- Keep navigation and the assistant from covering focused controls at small screen sizes.
- Aim for 4.5:1 contrast for normal text and provide comfortable tap targets.

## Responsive behavior

- Desktop: persistent role-specific sidebar and multi-column dashboard.
- Tablet and mobile: collapse navigation to a bottom bar, stack dashboard cards, and allow the admin table to scroll horizontally.
- Support 320px to 1440px widths without hiding primary actions.
