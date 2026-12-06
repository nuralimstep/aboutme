# Nuralim — personal collection

## Sole visual reference
VoltAgent awesome-design-md, Pinterest analysis, local collection snapshot fcc7028:
https://github.com/voltagent/awesome-design-md/tree/main/design-md/pinterest
No other design system, design advisor, UI kit or external design skill is used.

## Adaptation
A photograph-led personal board, rounded pins of varying heights, compact pill filters and understated navigation. Original content belongs to Nuralim. Pinterest branding and proprietary Pin Sans are not included. Use the system Arial/Helvetica sans-serif stack, which supports Latin, Cyrillic and Kazakh glyphs.

## Tokens
Canvas #e8e8e6 (light gray, replacing white); surface #dededb; primary ink #171717 (replacing red); muted text #595957. Dark cards #222222 with #dcdcd8 text. Standard radius 16px; major hero and dialog 32px; controls pill shaped. Grid gap 16px, adjusted from the reference's tight 8px to support text-heavy project cards. Section rhythm 64–80px. Body 13–16px with 1.6 line height; desktop hero up to 72px, mobile 38px; section titles 32–44px.

## Layout and motion
Sticky header with visible language controls. Supplied background.PNG is the hero background, with a readability overlay. Supplied withguitar.JPG is a monochrome photo pin via CSS; the original is unmodified. The collection title is a localized link in the sticky header. The board uses wrapping flex rows with equal-height cards: four across on desktop, three below 1100px, two below 800px and one below 480px. Music and About use three cards across at desktop. Each final row grows to fill the full width, so category filters leave no unused columns. DOM and visual order follow rows.
IntersectionObserver toggles subtle entry animation on entering/leaving the viewport, including scrolling back up. Reduced motion makes all content immediately visible. Fine pointers receive a difference-blended circular cursor: it appears dark on the light canvas and inverts pixels on dark content. Touch devices retain native interaction. No animation library.

## Interaction and accessibility
Filter buttons use aria-pressed; language buttons retain location and update content and document metadata. Project cards open native dialog elements with Escape, focus trapping and return focus. Cards themselves are not misleading clickable surfaces; the explicit project button opens details. Visible keyboard focus, skip link, semantic headings, 44px control targets except compact mobile language buttons (36px wide / 40px high). No automatic media playback. Social profiles are actual supplied URLs, not fabricated project links.

## Device feedback
Arrows are CSS shapes, so their appearance stays monochrome regardless of device emoji fonts. The Music label uses the native pointer to keep its text stable over the blended photo. Native dialogs also use the system pointer.
