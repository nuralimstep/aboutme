# Architecture and content review

## Sitemap / wireframes
One page: Home → Collection (Everything / Development / Music / About) → Contact. Project details are modal dialogs.
Desktop: [identity | navigation | languages], [hero copy | background portrait], [section heading], [filter pills], [four masonry columns], [contact text | social links], [privacy footer].
Mobile: [identity | contact | languages], [portrait background with text], [filters wrap], [one card column], [contact], [privacy].

## Editable UML — sequence
```mermaid
sequenceDiagram
  actor Visitor
  participant Header
  participant LanguageHook
  participant Content
  participant Page
  Visitor->>Header: Choose RU / EN / KK
  Header->>LanguageHook: setLanguage(code)
  LanguageHook->>Content: Select typed translation
  Content-->>Page: Localized strings and projects
  LanguageHook->>Page: Update lang, title, description
  LanguageHook->>LanguageHook: Persist preference if storage allowed
```

## Editable UML — components
```mermaid
flowchart TD
  Main[main.tsx] --> App
  App --> Language[useLanguage]
  Language --> Data[content.ts]
  App --> Reveal[useReveal]
  App --> Card[ProjectCard]
  App --> Dialog[ProjectDialog]
  App --> Cursor
  Main --> CSS[styles.css]
```

## Decisions and trade-offs
1. Static React + Vite: compatible with both requested GitHub Pages and required InfinityFree; no server/contact form or account management. Social links meet contact needs with fewer private data risks.
2. Typed translation dictionaries: consistent structure enforced by TypeScript without a localization dependency; future larger sites may benefit from message pluralization tooling.
3. Wrapping flex rows: equal-height cards and full-width final rows avoid empty columns when filtering; cards stretch within each row and retain DOM reading order.
4. Native dialog: browser-managed focus trap and Escape handling rather than custom overlay keyboard logic.

## Content inventory and privacy
Identity, KBTU, school history, study and career plans, origin, music and social links: provided directly by owner in this conversation. Public.
Project descriptions, technologies, Verigram internship, degree dates: owner's CV_AbishNuralim.pdf. Public excerpts only.
Phone and personal email from CV: omitted. Entire original CV: omitted from public assets.
background.PNG and withguitar.JPG: supplied by owner for this use; the owner confirmed that he is the guitarist and authorized public use. Photographer and any other recognizable person’s permission were not separately documented.
Design reference: VoltAgent awesome-design-md Pinterest analysis, MIT collection snapshot fcc7028. Original reference license retained in docs/REFERENCE-LICENSE.
No third-party photos, font downloads or icon libraries. Decorative project visuals are CSS shapes, not screenshots of actual apps.

## Ethical risks
Oversharing: publish only owner-approved biography and profiles; exclude CV private contacts. Copyright: confirm photo rights and consent for the other visible person before release. False claims: only supplied experience; no invented employer relationships, URLs or metrics. Generated translations need owner review, especially Kazakh name spelling. HR project copy frames automated analysis as assistance to human judgement, avoiding unsubstantiated fairness guarantees. Account security: hosting credentials remain with owner; no credentials in source. No analytics, backend or submitted personal forms.
