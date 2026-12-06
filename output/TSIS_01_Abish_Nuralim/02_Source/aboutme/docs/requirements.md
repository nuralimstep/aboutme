# Requirements baseline — 2026-12-03
Audience: peers, collaborators, potential employers and course assessors. Goal: discover Nuralim's engineering and music experience and contact him. Scope: original, static React portfolio in EN/RU/KK. No backend, authentication, analytics or invented credentials. Public content comes from the user's message and CV; private CV phone/email are excluded.

## Functional requirements
FR-01 Show identity, KBTU education, school history and Almaty origin.
FR-02 Present three projects from the CV with accurate descriptions.
FR-03 Present music achievements and supplied guitar photograph.
FR-04 Switch all essential content and metadata between EN/RU/KK.
FR-05 Filter the portfolio by all, development, music and personal content.
FR-06 Link to the supplied Telegram and Instagram profiles.
FR-07 Provide section navigation and keyboard-accessible controls.
FR-08 Show project details without leaving the portfolio.
FR-09 Publish a privacy statement and preserve language preference when storage is available.

FR-10 Present the owner’s future study and career plans.

## Non-functional requirements
NFR-01 Responsive from 320px to desktop; no horizontal overflow.
NFR-02 Usability: clear active filters and language, 44px controls.
NFR-03 Accessibility: semantic headings, focus rings, image alt text, reduced motion.
NFR-04 Privacy: no tracking, no public CV document, no private email or phone.
NFR-05 Security: no secrets or HTML injection; external links use safe rel attributes.
NFR-06 Performance: lazy load below-fold photograph; no UI or animation libraries.
NFR-07 Maintainability: typed localized data separate from components, hooks and CSS.
NFR-08 Static deployment using relative asset URLs for GitHub Pages and InfinityFree.

## User stories and acceptance criteria
US-01 As a visitor I want to understand the owner. AC-01 Given the home page, when I open it, then I see name, role and origin.
US-02 As a recruiter I want projects. AC-02 Given the board, when I choose development, then I see only development cards.
US-03 As a music collaborator I want music work. AC-03 Given the board, when I choose music, then I see collaborators, Keipker and BEU fest.
US-04 As a Kazakh/Russian visitor I want my language. AC-04 Given any section, when I change language, then text, title and html lang update without losing location.
US-05 As a keyboard user I want details. AC-05 Given a project, when I activate details, then a dialog opens; Escape closes it and focus returns.
US-06 As a collaborator I want contact. AC-06 Given contact, when I choose a social link, then it targets the supplied profile.
US-07 As a mobile visitor I want readable layouts. AC-07 Given a 320px viewport, when I browse, then content remains inside the viewport.
US-08 As a motion-sensitive visitor I want reduced movement. AC-08 Given reduced-motion preference, when I browse, then reveal movement and custom cursor are disabled.

## Backlog / iterations
P0 iteration 1: localized content, semantic sections, project cards, filters, contact, static build.
P1 iteration 2: repeatable scroll reveals, inversion cursor, dialogs, responsive refinement, browser checks and corrections.
Teacher checkpoints: requirements, design, prototype, quality and launch remain pending; no approvals have been received.
The owner supplied school history and plans, corrected the Kazakh name and approved publication of the supplied photographs. The site presents selected projects as the learning portfolio. The owner supplied MacBook and iPhone screenshots. Independent tester identity and InfinityFree release verification remain unconfirmed.
