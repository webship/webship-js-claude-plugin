# @webship-js/immich-steps

> Source: @webship-js/immich-steps 2.0.4 (npm, MIT), https://github.com/webship/immich-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I create the album "Webship test album" with the photo taken on "May 1, 2024"
- Then the album "Webship test album" should hold 1 item
- When I share the album "Webship test album" by a link
- When I open the shared link signed out
- Then the shared page should show the photo taken on "May 1, 2024"
- When I search the library for the file name "webship-test-blue"
- Then the search should find the photo taken on "August 15, 2023"
- When I sign in to the library as "user"
- When I sign in to the library as "user" with a wrong password
- Given I am signed in to the library as "user"
- When I get past the library's first-run wizard
- Given I am signed in to the library's API as "user"
- Given the library's API uses a key of "user"
- Given the library has a new account "newcomer"
- When I upload "webship-test-red.jpg" to the library
- When I upload "webship-test-red.jpg" to the library through the API
- Then the library should hold "webship-test-red.jpg"
- Then the library should not hold "webship-test-red.jpg"
- Then the timeline should show the photo taken on "May 1, 2024"
- Then the timeline should not show the photo taken on "May 1, 2024"
- When I open the photo taken on "May 1, 2024"
- Then the photo's details should say "webship-test-red.jpg"
- When I mark the photo as a favorite
- Then the photo should be a favorite
- When I move the photo to the trash
- Then the library should say "Trashed 1 asset"
- When I press "Undo" in the library's message
- When I confirm "Empty trash"
- Then the trash should hold the photo taken on "May 1, 2024"

Cucumber step definitions for Immich, the self-hosted photo and video library, for webship-js: signing in through the form or the API (a session, a token or an API key), uploads waited on until the library holds them, the timeline and the photo viewer by the date a photo was taken, favorites, the trash with its Undo, albums, shared links opened signed out, search by file name, and the library's messages and confirmations read by their text. The test content is removed after each scenario and the counts checked. No step phrase names the product.

- Install: `npm install --save-dev @webship-js/immich-steps`
- npm: https://www.npmjs.com/package/@webship-js/immich-steps
- Source: https://github.com/webship/immich-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/immich-step-definitions
- Load it: add `'node_modules/@webship-js/immich-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (29)

### When I create the album "Webship test album" with the photo taken on "May 1, 2024"

Make an album with a photo, as a person does: Albums, "Create album" (the library makes an untitled album at once), its title, "Select photos", the photo taken on the date, "Add assets". Name it "Webship test …" so @removes-test-content removes it after.

```gherkin
When I create the album "Webship test album" with the photo taken on "May 1, 2024"
When we create the album "Webship test holidays" with the photo taken on "August 15, 2023"
And I create the album "Webship test album" with the photo taken on "December 24, 2022"
When I create the album "Webship test family" with the photo taken on "January 9, 2021"
Given I create the album "Webship test album" with the photo taken on "May 1, 2024"
```

Pattern: `/^(?:I|we) create the album "([^"]+)" with the photo taken on "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/immich-step-definitions/when-i-create-the-album-with-the-photo-taken-on

### Then the album "Webship test album" should hold 1 item

An album holds a number of photos and videos ("1 item", "3 items"), on its own page.

```gherkin
Then the album "Webship test album" should hold 1 item
And the album "Webship test holidays" should hold 2 items
Then the album "Webship test album" should hold 0 items
Then the album "Webship test family" should hold 3 items
But the album "Webship test album" should hold 1 item
```

Pattern: `/^the album "([^"]+)" should hold (\d+) items?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/immich-step-definitions/then-the-album-should-hold-1-item

### When I share the album "Webship test album" by a link

Share an album by a link anyone can open: its Share, "Create link", the link's description "Webship test link", "Create link". The link is kept for: When I open the shared link signed out. @removes-test-content removes it after.

```gherkin
When I share the album "Webship test album" by a link
When we share the album "Webship test holidays" by a link
And I share the album "Webship test album" by a link
When I share the album "Webship test family" by a link
Given I share the album "Webship test album" by a link
```

Pattern: `/^(?:I|we) share the album "([^"]+)" by a link$/`

Docs: https://webship.co/docs/webship-js/2.0.x/immich-step-definitions/when-i-share-the-album-by-a-link

### When I open the shared link signed out

Open the shared link the scenario made as someone who is not signed in: a browser context of its own, with no session. The steps about the shared page read that page.

```gherkin
When I open the shared link signed out
When we open the shared link signed out
And I open the shared link signed out
Then I open the shared link signed out
Given we open the shared link signed out
```

Pattern: `/^(?:I|we) open the shared link signed out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/immich-step-definitions/when-i-open-the-shared-link-signed-out

### Then the shared page should show the photo taken on "May 1, 2024"

The shared page (opened signed out) shows a photo taken on a date.

```gherkin
Then the shared page should show the photo taken on "May 1, 2024"
And the shared page should show the photo taken on "August 15, 2023"
Then the shared page should show the photo taken on "December 24, 2022"
Then the shared page should show the photo taken on "January 9, 2021"
But the shared page should show the photo taken on "May 1, 2024"
```

Pattern: `/^the shared page should show the photo taken on "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/immich-step-definitions/then-the-shared-page-should-show-the-photo-taken-on

### When I search the library for the file name "webship-test-blue"

Search the library by a file name (or the start of one): its File name search, which the step chooses. The library's default search reads what a photo shows, which needs machine learning; without it, its words are not read and every photo comes back.

```gherkin
When I search the library for the file name "webship-test-blue"
When we search the library for the file name "webship-test-red.jpg"
And I search the library for the file name "webship-test"
When I search the library for the file name "holiday-2024"
Given I search the library for the file name "webship-test-green"
```

Pattern: `/^(?:I|we) search the library for the file name "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/immich-step-definitions/when-i-search-the-library-for-the-file-name

### Then the search should find the photo taken on "August 15, 2023"

The search finds a photo taken on a date, or finds nothing.

```gherkin
Then the search should find the photo taken on "August 15, 2023"
And the search should find the photo taken on "May 1, 2024"
Then the search should find the photo taken on "December 24, 2022"
Then the search should find nothing
But the search should find nothing
```

Pattern: `/^the search should (?:find the photo taken on "([^"]+)"|find nothing)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/immich-step-definitions/then-the-search-should-find-the-photo-taken-on

### When I sign in to the library as "user"

Sign an account of the users registry in through the library's login form, as a person does: the email address, the password, "Login"; then the library's first page after it (the timeline, or the first-run wizard of an account that has not met it yet).

```gherkin
When I sign in to the library as "user"
When we sign in to the library as "admin"
And I sign in to the library as "newcomer"
When I sign in to the library as "editor"
Given I sign in to the library as "user"
```

Pattern: `/^(?:I|we) sign in to the library as "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/immich-step-definitions/when-i-sign-in-to-the-library-as

### When I sign in to the library as "user" with a wrong password

Send the login form of an account with a password that is not its own, to see what the library says. The step passes when the library refuses it; read its message with: Then the library should say "Incorrect email or password".

```gherkin
When I sign in to the library as "user" with a wrong password
When we sign in to the library as "admin" with a wrong password
And I sign in to the library as "newcomer" with a wrong password
When I sign in to the library as "editor" with a wrong password
Given I sign in to the library as "user" with a wrong password
```

Pattern: `/^(?:I|we) sign in to the library as "([^"]+)" with a wrong password$/`

Docs: https://webship.co/docs/webship-js/2.0.x/immich-step-definitions/when-i-sign-in-to-the-library-as-with-a-wrong-password

### Given I am signed in to the library as "user"

Sign an account in through the API (faster than the form) and open the library in the browser with its session: its cookies go to the browser, then its timeline opens. An account that has not met the first-run wizard lands on it: When I get past the library's first-run wizard.

```gherkin
Given I am signed in to the library as "user"
Given we are signed in to the library as "admin"
And I am signed in to the library as "newcomer"
Given I am signed in to the library as "editor"
Given we are signed in to the library as "user"
```

Pattern: `/^(?:I am|we are) signed in to the library as "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/immich-step-definitions/given-i-am-signed-in-to-the-library-as

### When I get past the library's first-run wizard

Get past the first-run wizard an account meets on its first sign-in (theme, language, privacy, storage, backups, the mobile app), with what each step offers already chosen, to the timeline. The accounts the Webship Workspace makes have met it already; a library's own may not have.

```gherkin
When I get past the library's first-run wizard
And we get past the library's first-run wizard
When I get past the library's first-run wizard
Then I get past the library's first-run wizard
Given we get past the library's first-run wizard
```

Pattern: `/^(?:I|we) get past the library's first-run wizard$/`

Docs: https://webship.co/docs/webship-js/2.0.x/immich-step-definitions/when-i-get-past-the-library-s-first-run-wizard

### Given I am signed in to the library's API as "user"

Sign the requests of webship-js's API steps (and of this pack's API steps) as an account: its bearer token, from the library's sign-in. Send them to the library with: Given the API base URL is "/".

```gherkin
Given I am signed in to the library's API as "user"
Given we are signed in to the library's API as "admin"
And I am signed in to the library's API as "newcomer"
Given I am signed in to the library's API as "editor"
Given we are signed in to the library's API as "user"
```

Pattern: `/^(?:I am|we are) signed in to the library's API as "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/immich-step-definitions/given-i-am-signed-in-to-the-library-s-api-as

### Given the library's API uses a key of "user"

Sign the requests of the API steps with an API key of an account instead: a key named "Webship test key" with every permission, made for the scenario through the API and sent as `x-api-key`. @removes-test-content removes it after.

```gherkin
Given the library's API uses a key of "user"
Given the library's API uses a key of "admin"
And the library's API uses a key of "newcomer"
Given the library's API uses a key of "editor"
When the library's API uses a key of "user"
```

Pattern: `/^the library's API uses a key of "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/immich-step-definitions/given-the-library-s-api-uses-a-key-of

### Given the library has a new account "newcomer"

A new account in the library, for a scenario that needs one of its own: "Webship test <handle>", with the address webship.test.<handle>.<number>@example.com and a password of its own, made by the managing account (worldParameters.immich.manager) through the admin API. The scenario names it by its handle, like an account of the users registry; @removes-test-content removes it after.

```gherkin
Given the library has a new account "newcomer"
Given the library has a new account "guest"
And the library has a new account "reviewer"
Given the library has a new account "visitor"
Given the library has a new account "newcomer2"
```

Pattern: `/^the library has a new account "([a-z0-9][a-z0-9-]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/immich-step-definitions/given-the-library-has-a-new-account

### When I upload "webship-test-red.jpg" to the library

Upload a file through the page's Upload button and its file chooser, as a person does; the step waits until the library has taken it and finished with it (its details read, its thumbnail made). The file is from the project's fixtures folder (worldParameters.immich.fixtures), else from the pack's own: webship-test-red.jpg (taken on May 1, 2024), webship-test-blue.jpg (August 15, 2023), webship-test-green.jpg (December 24, 2022).

```gherkin
When I upload "webship-test-red.jpg" to the library
When we upload "webship-test-blue.jpg" to the library
And I upload "webship-test-green.jpg" to the library
When I upload "holiday-2024.jpg" to the library
Given I upload "webship-test-red.jpg" to the library
```

Pattern: `/^(?:I|we) upload "([^"]+)" to the library$/`

Docs: https://webship.co/docs/webship-js/2.0.x/immich-step-definitions/when-i-upload-to-the-library

### When I upload "webship-test-red.jpg" to the library through the API

Upload a file through the API, signed as the API steps are (a token or an API key): no browser, so it runs in the lane without JavaScript too. The file is found as the page's upload finds it.

```gherkin
When I upload "webship-test-red.jpg" to the library through the API
When we upload "webship-test-blue.jpg" to the library through the API
And I upload "webship-test-green.jpg" to the library through the API
When I upload "holiday-2024.jpg" to the library through the API
Given I upload "webship-test-red.jpg" to the library through the API
```

Pattern: `/^(?:I|we) upload "([^"]+)" to the library through the API$/`

Docs: https://webship.co/docs/webship-js/2.0.x/immich-step-definitions/when-i-upload-to-the-library-through-the-api

### Then the library should hold "webship-test-red.jpg"

The library holds a file (in its timeline, not in the trash), as the signed-in API sees it: by its original name, through the library's search. Waits a moment for an upload that has just been taken.

```gherkin
Then the library should hold "webship-test-red.jpg"
And the library should hold "webship-test-blue.jpg"
Then the library should hold "webship-test-green.jpg"
Then the library should hold "holiday-2024.jpg"
But the library should hold "webship-test-red.jpg"
```

Pattern: `/^the library should hold "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/immich-step-definitions/then-the-library-should-hold

### Then the library should not hold "webship-test-red.jpg"

The library does not hold a file outside its trash, as the signed-in API sees it.

```gherkin
Then the library should not hold "webship-test-red.jpg"
And the library should not hold "webship-test-blue.jpg"
Then the library should not hold "webship-test-green.jpg"
Then the library should not hold "holiday-2024.jpg"
But the library should not hold "webship-test-red.jpg"
```

Pattern: `/^the library should not hold "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/immich-step-definitions/then-the-library-should-not-hold

### Then the timeline should show the photo taken on "May 1, 2024"

The page shows a photo taken on a date, written as the library writes it in the photo's name ("May 1, 2024"): the timeline, an album, a search or the trash. Waits for it.

```gherkin
Then the timeline should show the photo taken on "May 1, 2024"
And the timeline should show the photo taken on "August 15, 2023"
Then the timeline should show the photo taken on "December 24, 2022"
Then the timeline should show the photo taken on "January 9, 2021"
But the timeline should show the photo taken on "May 1, 2024"
```

Pattern: `/^the timeline should show the photo taken on "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/immich-step-definitions/then-the-timeline-should-show-the-photo-taken-on

### Then the timeline should not show the photo taken on "May 1, 2024"

The page does not show a photo taken on that date.

```gherkin
Then the timeline should not show the photo taken on "May 1, 2024"
And the timeline should not show the photo taken on "August 15, 2023"
Then the timeline should not show the photo taken on "December 24, 2022"
Then the timeline should not show the photo taken on "January 9, 2021"
But the timeline should not show the photo taken on "May 1, 2024"
```

Pattern: `/^the timeline should not show the photo taken on "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/immich-step-definitions/then-the-timeline-should-not-show-the-photo-taken-on

### When I open the photo taken on "May 1, 2024"

Open a photo of the page in the library's photo viewer, by the date it was taken; the step waits for the viewer.

```gherkin
When I open the photo taken on "May 1, 2024"
When we open the photo taken on "August 15, 2023"
And I open the photo taken on "December 24, 2022"
When I open the photo taken on "January 9, 2021"
Given I open the photo taken on "May 1, 2024"
```

Pattern: `/^(?:I|we) open the photo taken on "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/immich-step-definitions/when-i-open-the-photo-taken-on

### Then the photo's details should say "webship-test-red.jpg"

The photo viewer's details say a text: the date, the file name, the size, the camera… The details panel is opened when it is closed.

```gherkin
Then the photo's details should say "webship-test-red.jpg"
And the photo's details should say "640 × 480"
Then the photo's details should say "Webship test camera"
Then the photo's details should say "May 1, 2024"
But the photo's details should say "12.2 KiB"
```

Pattern: `/^the photo's details should say "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/immich-step-definitions/then-the-photo-s-details-should-say

### When I mark the photo as a favorite

Mark the photo open in the viewer as a favorite, or take the mark off; the step waits until the library has it.

```gherkin
When I mark the photo as a favorite
When we mark the photo as a favorite
And I mark the photo as a favorite
When I unmark the photo as a favorite
And we unmark the photo as a favorite
```

Pattern: `/^(?:I|we) (mark|unmark) the photo as a favorite$/`

Docs: https://webship.co/docs/webship-js/2.0.x/immich-step-definitions/when-i-mark-the-photo-as-a-favorite

### Then the photo should be a favorite

The photo open in the viewer is a favorite, or is not (the viewer offers "Unfavorite", or "Favorite").

```gherkin
Then the photo should be a favorite
And the photo should be a favorite
Then the photo should not be a favorite
But the photo should not be a favorite
Then the photo should be a favorite
```

Pattern: `/^the photo should (be|not be) a favorite$/`

Docs: https://webship.co/docs/webship-js/2.0.x/immich-step-definitions/then-the-photo-should-be-a-favorite

### When I move the photo to the trash

Move the photo open in the viewer to the trash (the viewer's Delete, which asks nothing); the step waits for the library's "Trashed 1 asset". Its Undo: When I press "Undo" in the library's message.

```gherkin
When I move the photo to the trash
When we move the photo to the trash
And I move the photo to the trash
Then I move the photo to the trash
Given we move the photo to the trash
```

Pattern: `/^(?:I|we) move the photo to the trash$/`

Docs: https://webship.co/docs/webship-js/2.0.x/immich-step-definitions/when-i-move-the-photo-to-the-trash

### Then the library should say "Trashed 1 asset"

The library says a text: in its messages (toasts: they have no role, so they are read by their text), a form's error, or anywhere on the page. Waits for it.

```gherkin
Then the library should say "Trashed 1 asset"
Then the library should say "Incorrect email or password"
And the library should say "Added 1 asset to the album"
Then the library should say "Restored 1 asset"
But the library should say "Permanently deleted 1 asset"
```

Pattern: `/^the library should say "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/immich-step-definitions/then-the-library-should-say

### When I press "Undo" in the library's message

Press a button of the library's message (a toast): its Undo, its View Album.

```gherkin
When I press "Undo" in the library's message
When we press "View Album" in the library's message
And I press "Undo" in the library's message
When I press "View Album" in the library's message
Then I press "Undo" in the library's message
```

Pattern: `/^(?:I|we) press "([^"]+)" in the library's message$/`

Docs: https://webship.co/docs/webship-js/2.0.x/immich-step-definitions/when-i-press-in-the-library-s-message

### When I confirm "Empty trash"

Press a button that asks first, and confirm: the library's question is a dialog with no name of its own, found by its role and its text ("Are you sure…"), and answered with its "Confirm". The step waits until the dialog closes.

```gherkin
When I confirm "Empty trash"
When we confirm "Restore all"
And I confirm "Delete album"
When I confirm "Empty trash"
Then we confirm "Restore all"
```

Pattern: `/^(?:I|we) confirm "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/immich-step-definitions/when-i-confirm

### Then the trash should hold the photo taken on "May 1, 2024"

The trash holds a photo taken on a date, or holds nothing: its page opened again, since it does not follow a restore on its own (it keeps showing a restored photo until it is loaded again).

```gherkin
Then the trash should hold the photo taken on "May 1, 2024"
And the trash should hold the photo taken on "August 15, 2023"
Then the trash should hold the photo taken on "December 24, 2022"
Then the trash should be empty
But the trash should be empty
```

Pattern: `/^the trash should (?:hold the photo taken on "([^"]+)"|be empty)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/immich-step-definitions/then-the-trash-should-hold-the-photo-taken-on
