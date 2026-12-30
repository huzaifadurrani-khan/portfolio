# QA 1.1.0 — 2026-12-29

## Tested (headless Chromium, before and after)
- Both pages at 320, 375, 768, 1024, 1440 and 1920 px: no sideways scrolling; position, size, colours, fonts and text of every element identical to the original
- Screenshots down both pages at the same widths: only moving parts (globe, marquees) and text smoothing differ
- Menus, search, keyboard order, skip link, form errors and email contents
- WebGL off, CDN blocked, reduced motion
- axe: only colour contrast remains
- `node --test`

## Known issues
- `CONTACT.whatsapp` is empty, so the WhatsApp buttons open the contact page
- Links without a page yet still use `href="#"`
- Small grey text is below the WCAG AA contrast ratio (4.5:1)
- No menu below 1100 px wide
- The "scroll" cue can sit on top of the hero text, and the arc text crosses the contact form
- No link preview image, canonical address or sitemap: these need the final web address

## Not tested
- Safari, Firefox, real phones, a real screen reader, a real mail app

## Hover particles — 2026-12-30

- Clicking the page draws no rings; dots part around the mouse on the dark sections of every page checked; no errors
- Every page at 320, 768, 1100 and 1920 px: nothing overflows or is cut off
- Touch screens and reduced motion keep the still dots
- Known limit: the white method section has still dots
- Particles: resting mouse leaves no hole, a fast swipe throws the dots, they settle within about 3 seconds; 60 fps while swiping (GTX 1050 Ti only)
- Five services removed; menu, search, footer and links checked for leftovers

## Grains and torn edge — 2026-12-30

- Edge and section are the same black (10,10,11); no straight cuts at 1440x800, 1536x730, 1920x1080 and 390x800
- Known limit: the edge starts at 67 to 74% depending on the window size (70% at 1440x800), because the page length changes with it
- Method shapes at 60 fps while scrolling (GTX 1050 Ti only)
