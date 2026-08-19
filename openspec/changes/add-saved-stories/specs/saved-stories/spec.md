## Purpose

Lets a reader bookmark stories from any feed and revisit them later on a dedicated saved page, with bookmarks persisted locally on the device so they survive reloads.

## ADDED Requirements

### Requirement: Bookmark toggle on story items
Every story item rendered in a feed SHALL expose a star toggle that bookmarks the story when it is not saved and removes the bookmark when it is. The toggle SHALL visually indicate the story's current saved state, SHALL be reachable by keyboard, and SHALL carry an accessible label describing the action.

#### Scenario: Bookmarking a story from the feed
- **WHEN** the user activates the star toggle on a story that is not saved
- **THEN** the story becomes saved and the toggle switches to its saved appearance without a page reload

#### Scenario: Un-bookmarking from the feed
- **WHEN** the user activates the star toggle on a story that is already saved
- **THEN** the story is no longer saved and the toggle returns to its unsaved appearance

#### Scenario: Toggle reflects state on feed load
- **WHEN** a feed page renders and some of its stories are already saved
- **THEN** exactly those stories show the saved appearance

#### Scenario: Activating the toggle does not navigate
- **WHEN** the user activates the star toggle on a story item
- **THEN** the current route stays unchanged and the story link is not opened

### Requirement: Bookmarks persist across reloads
Bookmarks SHALL be stored on the user's device and restored on application start, with no account or network request required. Saved stories SHALL remain viewable while offline.

#### Scenario: Reload preserves bookmarks
- **WHEN** the user bookmarks a story and then reloads the application
- **THEN** the story is still saved and appears on the saved page

#### Scenario: Corrupt or unreadable stored bookmarks
- **WHEN** the stored bookmark data is missing or cannot be parsed on start
- **THEN** the application treats the saved list as empty and continues to function without error

### Requirement: Saved stories page
The application SHALL provide a `saved` page that lists every saved story using the same story item presentation as the feeds. Stories SHALL be listed most-recently-saved first.

#### Scenario: Viewing saved stories
- **WHEN** the user opens the saved page with saved stories present
- **THEN** each saved story is listed with the same title, domain, points, author, age, and comment-count presentation used in the feeds

#### Scenario: Ordering
- **WHEN** the user bookmarks story A and then story B and opens the saved page
- **THEN** story B is listed above story A

#### Scenario: Removing from the saved page
- **WHEN** the user activates the star toggle on a story listed on the saved page
- **THEN** that story is removed from the list immediately and stays absent after a reload

#### Scenario: Empty state
- **WHEN** the user opens the saved page with no saved stories
- **THEN** the page shows a message explaining that no stories are saved yet, instead of an empty list

### Requirement: Saved page reachable from header navigation
The header navigation SHALL include a link to the saved page alongside the existing feed links, and that link SHALL indicate when the saved page is the active route.

#### Scenario: Navigating to saved stories
- **WHEN** the user activates the saved link in the header from any page
- **THEN** the saved page is shown and the saved link is marked active
