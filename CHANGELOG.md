# Changelog

## Unreleased — grains

- Method shapes crumble into loose grains, and the same grains build the next shape
- The torn edge back to dark is the same black as the section below it, and starts at about 70% of the page instead of 74%

## Unreleased — service pages

- Removed the empty colour card at the top of each service page

## Unreleased — services

- Removed five services: AI Agent Development, Digital Transformation, ERP Implementation, GEO / AEO and Paid Media

## Unreleased — hover particles

- Clicking no longer sends rings across the page
- Particles have weight: a slow pointer lights them up, a fast one throws them, and they drift back (now shared by every version)

## Unreleased — more pages

- 29 new pages: 7 services, 6 case studies, method, about, pricing, blog with 4 notes, two self-checks, privacy, terms, sitemap and 404
- Every menu, footer and search link now opens a page; the Behance and Instagram links are gone because there are no profiles to point to
- Menu button on screens below 1100 px
- Link preview picture, canonical addresses, `sitemap.xml`, `llms.txt`
## Unreleased — 3D pixels

- Globe: the dots fly in on load, part around the pointer and drift back; dragging to spin works on desktop again (an invisible box was covering it)
- The background dot grid parts around the pointer
- Method: a 3D point cloud changes shape with each phase (dust, wave, cube, ring, knot); wide screens only
- A helix beside "every business deserves to evolve", a wave behind the contact heading
- All of it is off when motion is reduced, and stops drawing when out of view
## Unreleased — component motion

- Headline letters move aside for the pointer
- Cards tilt in 3D, with a light that follows the pointer; forms get the light only
- Method panels turn in depth as they pass
- Page-to-page transitions with the navigation bar staying in place (browsers without support simply load the page)
- Buttons respond to being pressed; the marquees lean with scroll speed and settle
- The scroll cue moved to the corner, off the intro text
- Mouse effects are off on touch screens, and everything is off when motion is reduced
- The accent word in headings keeps its colour when motion is reduced

## 1.1.0 — 2026-12-29

No change to the design, layout or content.

### Fixed
- The contact form and "email me" now use the real address instead of a placeholder
- The intro no longer covers the page for good when WebGL is unavailable or the CDN is blocked
- The contact page's "company" field is now included in the email
- "click to read more" opens a review that is cut short on phones
- Links that had an obvious target now work: Method, LinkedIn and GitHub in the "more" menu, Reviews in the footer, "The 5D method" and "Contact" in search
- Links with no page yet no longer jump the visitor to the top
- The WhatsApp button on the contact page follows the number in `CONTACT`
- Ctrl + wheel zooms the page again, and long text in the form can be scrolled with the wheel
- Text typed in search is no longer treated as HTML

### Accessibility
- Closed menus and search are out of the keyboard tab order; Escape returns focus
- Skip link, screen-reader names for icon links, whole-word headings, form errors marked and focused
- Reduced motion now also stops the marquees, the review carousel, the counters and the text effects

### Performance and safety
- The globe and the ripple canvas stop drawing when there is nothing to see
- CDN scripts carry integrity hashes
- Link preview text (Open Graph)
- `node --test` checks links, ids, hashes and figures
