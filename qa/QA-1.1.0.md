# QA 1.1.0 — 2026-12-29

## Tested (headless Chromium, before and after)
- Both pages at 320, 375, 768, 1024, 1440 and 1920 px: no sideways scrolling; position, size, colours, fonts and text of every element identical to the original
- Screenshots down both pages at the same widths: only moving parts (globe, marquees) and text smoothing differ
- Menus, search, keyboard order, skip link, form errors and email contents
- WebGL off, CDN blocked, reduced motion
- axe: only colour contrast remains
- `node --test`

## Known issues
- `CONTACT.email` in `main.js` is still the placeholder address, so the form and "email me" do not reach anyone
- `CONTACT.whatsapp` is empty, so the WhatsApp buttons open the contact page
- Links without a page yet still use `href="#"`
- Small grey text is below the WCAG AA contrast ratio (4.5:1)
- No menu below 1100 px wide
- The "scroll" cue can sit on top of the hero text, and the arc text crosses the contact form
- No link preview image, canonical address or sitemap: these need the final web address

## Not tested
- Safari, Firefox, real phones, a real screen reader, a real mail app
