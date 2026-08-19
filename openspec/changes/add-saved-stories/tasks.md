## 1. Bookmark storage

- [x] 1.1 Add `SavedStoriesService` under `src/app/shared/services/` (root-provided, mirroring `SettingsService`) holding a newest-first `Story[]` plus an id `Set`, loaded once from a single `localStorage` key
- [x] 1.2 Guard the load path so absent, non-JSON, or non-array stored values reset to an empty list instead of throwing during bootstrap
- [x] 1.3 Implement `isSaved(id)` against the `Set`, and `toggle(story)` / `remove(id)` that mutate the array, rebuild the `Set`, and write the whole array back to `localStorage` inside a try/catch so a quota failure degrades to in-memory only

## 2. Star toggle on story items

- [x] 2.1 Inject `SavedStoriesService` into `ItemComponent` and expose the saved state and toggle handler to the template
- [x] 2.2 Add the star control to `item.component.html` as a `<button>` with `aria-pressed` and a state-dependent `aria-label`, calling the handler with `preventDefault()`/`stopPropagation()` so it never triggers the story link
- [x] 2.3 Style saved vs unsaved states in `item.component.scss` (filled/hollow glyph plus a distinct hover shade, since the theme engine's colors are only exposed through the global `theme` mixin, not component scope), and verify it against both light and night themes plus the palm/laptop subtext layouts

## 3. Saved stories page

- [x] 3.1 Add a `SavedStoriesComponent` (feature folder under `src/app/saved-stories/`) rendering the service's list through `<item>` and an empty-state message when the list is empty
- [x] 3.2 Declare it in `AppModule` and register the flat `saved` route in `app.routes.ts`
- [x] 3.3 Add the `saved` nav link to `header.component.html` with `routerLinkActive="active"` and the existing `scrollTop()` click handler

## 4. Verification

- [x] 4.1 Add unit specs for `SavedStoriesService` covering toggle on/off, newest-first ordering, persistence round-trip, and the corrupt-storage fallback
- [x] 4.2 Manually verify each spec scenario: toggle from feed, toggle off from the saved page, ordering, empty state, and bookmarks surviving a reload
- [x] 4.3 Run `npm run lint`, `npm test`, and `npm run build`
