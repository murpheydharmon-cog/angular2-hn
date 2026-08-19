## Why

The app is read-only: a story scrolls off the feed and is gone unless the user keeps a browser tab open or bookmarks the URL externally. Readers who skim the feed and want to come back to something later have no in-app way to hold onto it.

## What Changes

- Add a star toggle to every story item in the feed so a story can be bookmarked or un-bookmarked in place, with the control reflecting current saved state.
- Add a `saved` page listing all bookmarked stories, rendered with the existing story item presentation.
- Add a `saved` link to the header nav alongside `new` / `show` / `ask` / `jobs`.
- Persist bookmarks locally so they survive reloads and browser restarts; no account or backend is involved.
- Un-bookmarking from either the feed or the saved page removes the story from the saved list immediately.
- Show an empty state on the saved page when nothing is bookmarked.
- Not breaking: the star is additive to the item layout and all existing feeds/routes keep their behavior.

## Capabilities

### New Capabilities
- `saved-stories`: bookmarking a story from the feed, persistence of bookmarks across sessions, and the saved-stories page (listing, empty state, removal).

### Modified Capabilities
<!-- None. The feed and story item have no existing spec files under openspec/specs/, so their
     bookmark-related behavior is covered by the new saved-stories capability. -->

## Impact

- `src/app/feeds/item/item.component.*`: star toggle UI and bookmark state binding.
- `src/app/core/header/header.component.html`: new nav link.
- `src/app/app.routes.ts` and `src/app/app.module.ts`: new `saved` route and the component/service wiring for it.
- New saved-stories component + service under `src/app/`, following the existing feature-folder and service conventions (`SettingsService` is the precedent for `localStorage`-backed state).
- New dependency on browser `localStorage` for bookmark storage; no API, no new third-party packages. Stories are persisted as stored snapshots because `node-hnapi` feed responses are page-scoped and cannot be re-queried by arbitrary id list in one call.
