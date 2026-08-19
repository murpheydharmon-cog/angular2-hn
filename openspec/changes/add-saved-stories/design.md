## Context

See proposal.md - Why. Constraints that shape the approach:

- The app is a client-only Angular app with no backend of its own; the only data source is `HackerNewsAPIService` wrapping `https://node-hnapi.herokuapp.com`, which offers page-scoped feed endpoints and a single-item endpoint (`/item/:id`). There is no batch-by-id endpoint.
- Feeds are eagerly declared in `AppModule` (`FeedComponent`, `ItemComponent`) and routed from `app.routes.ts`; `item` and `user` are lazy-loaded feature modules. `ItemComponent` is the shared story-row presentation and takes a `Story` via `@Input()`.
- `SettingsService` is the established precedent for device-local state: a root-provided service holding a plain state object and reading/writing `localStorage` synchronously, with templates binding straight to that object. There is no NgRx/state library and no `HttpClient` (the API service uses `unfetch`).
- The repo is Angular with `tslint`; tests exist as Karma specs but the components in the repo ship without spec files.

## Goals / Non-Goals

**Goals:**
- Bookmark state readable synchronously by `ItemComponent` so the star renders correctly on first paint with no flicker.
- Single source of truth for bookmarks, shared by the feed and the saved page, so a toggle in one place is reflected in the other without a reload.
- Saved page renders through the existing `ItemComponent` so presentation stays in one place.

**Non-Goals:**
- Cross-device sync, accounts, or export/import of bookmarks.
- Refreshing stored story data (points/comment counts) from the API.
- Bookmarking from the item-details page or from comments.

## Decisions

**Store full story snapshots, not just ids.** The saved page needs title, domain, points, author, age, and comment count. With only ids it would have to issue one `/item/:id` request per saved story, making the page slow, network-dependent, and unusable offline. Storing the `Story` object the feed already fetched makes the page a pure local read. Trade-off: stored points/comment counts go stale; accepted, since the saved list is a reading queue, not a live feed. Alternative considered - ids plus lazy per-item fetch - rejected for the request fan-out and the offline gap.

**One `localStorage` key holding a JSON array, wrapped in a root-provided `SavedStoriesService`.** Mirrors `SettingsService`: the service owns an in-memory array that is the render source, and every mutation writes the whole array back to `localStorage`. Reads happen once at construction, so `isSaved(id)` is synchronous and cheap. The array is kept newest-first so the page ordering requirement needs no sort at render time. Parsing is guarded: any malformed or absent value resets to an empty array rather than throwing during bootstrap. Alternative considered - a `BehaviorSubject` of the list - deferred: templates in this codebase bind to plain service state, and an observable adds ceremony without solving anything here. An id-keyed map was also considered; the array preserves order for free and the list is small enough that `findIndex` is irrelevant to performance.

**Membership lookup via an id `Set` alongside the array.** `ItemComponent` asks `isSaved(item.id)` on every change-detection pass for every visible row, so lookup must not be a linear scan of the array on each call. The `Set` is rebuilt only on mutation.

**Star toggle lives in `ItemComponent`, wired to the service directly.** `ItemComponent` already injects `SettingsService`, so injecting one more device-state service keeps it consistent and avoids threading `@Output()` events through both `FeedComponent` and the new saved page. The handler calls `preventDefault()`/`stopPropagation()` so activating the star never triggers the surrounding story link. The control is a `<button>` (not a styled `<span>`) so keyboard focus and activation come for free, with `aria-pressed` and an `aria-label` conveying state.

**Saved page as an eagerly declared component in `AppModule`, route `saved`.** It needs `ItemComponent`, which `AppModule` declares; lazy-loading it would require exporting `ItemComponent` from a shared module - a wider refactor than this change warrants. The route is a flat `saved` with no `:page` segment, since the list is local and unpaginated.

## Risks / Trade-offs

- Stored story data goes stale (points, comment count, `time_ago`) → accepted; the saved page is explicitly a snapshot of when the story was saved, and titles/links - the parts users navigate by - do not change.
- `localStorage` quota or write failure in private-browsing modes → mutations guard writes so a failure degrades to in-memory-only bookmarks for the session instead of breaking the toggle.
- Unbounded growth of the stored array → acceptable at realistic bookmark counts; a cap or pruning can be added later without a spec change.
- Storage schema has no version field, so a future shape change must tolerate old data → the guarded-parse path already discards anything that is not a well-formed array, which is the same fallback a version bump would use.
