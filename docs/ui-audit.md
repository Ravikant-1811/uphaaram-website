# Uphaaram UI audit and fixes

Verified locally on 16 October 2026. The five PDF collections and 15 products are retained. The festive hero and navigation labels retain their existing design.

## Verified issues fixed

1. A malformed URL such as `#collection/%` threw `URIError` and blanked the app. Decoding is guarded; invalid collection input falls back to the full catalog. Unknown routes show a recovery page, and inherited object keys cannot select editorial content.
2. Budget search returned no results and multiword search required an exact phrase. Search now trims whitespace, matches words independently, and understands `Under ₹1,000` (8 brochure products). Suggestions match the real catalog and the submit button scrolls to results.
3. Saved gifts were populated with three products the visitor had not saved; there were no working save controls. Wishlist starts empty, supports save/remove/clear, persists valid IDs in local storage, and safely handles corrupt data. Verified save, reload and removal in the browser.
4. Hamper builder displayed five non-working step buttons and lost selections on Continue. Replaced the fake steps with a preference picker, selection summary and a WhatsApp enquiry that includes the chosen options. Verified Salt & Pepper and Tomato survive into the enquiry URL without sending a message.
5. `#enquiry` did not identify its owning page on reload/back navigation. Links now retain their page, e.g. `#corporate?section=enquiry`. Verified direct load and reload position the corporate form below the sticky header. Legacy `#enquiry` opens Contact.
6. Mobile drawer did not trap focus, lock background scrolling or support Escape; logo navigation could leave it open. Dialog now manages initial focus, Tab wrapping, return focus, Escape, route changes, resizing and background scroll. Verified focus enters Close menu and Shift+Tab wraps within the drawer.
7. Mobile filter sheet lacked dialog semantics, focus handling and a backdrop. Added those behaviors and kept focus stable when changing filters. Verified Under ₹1,000 applies 8 results and the sheet closes.
8. Alternate product photos were hidden on mobile. Thumbnail buttons are now available below the main image, with labels and pressed state. Verified Mandir Toran photo 2 changes the main image.
9. Newsletter signup silently discarded submissions. Replaced the inactive form with an Instagram call to action rather than claiming an email subscription exists.
10. Responsive CSS hid footer contact details and About links. Restored them on tablet/mobile; corrected search field sizing, narrow-screen hamper actions, long headings and announcement overlap. Checked pages at 320px, 768px and 1280px with no horizontal page overflow in the audited routes.
11. Added the missing Home main landmark, a skip-to-content link, meaningful pressed states and reduced-motion support. Delivery date inputs prevent selecting a past date.

## Validation

- `pnpm test`: six regression tests for routing, decoding, catalog search, budgets, wishlist validation and PDF catalog invariants.
- `pnpm exec tsc --noEmit` and `pnpm build`.
- Browser checks: 27 route/viewport combinations across phone, tablet and desktop; completed images had no broken sources in these checks. Offscreen lazy-loaded images were not forced to download by this scan.
- Manual interaction checks: save/reload/remove, budget search, mobile menus, keyboard focus wrapping, Escape, filters, alternate product images, selection enquiry URLs and form deep-link reload.

## Remaining integration limits

Contact forms prepare email drafts using the visitor’s email app. WhatsApp enquiries prepare a message that the visitor sends. No backend email delivery or newsletter subscription service is configured. No external message was sent during verification. Live deployment and inbox delivery were not tested by this local UI audit.
