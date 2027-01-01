# @webship-js/jellyfin-steps

> Source: @webship-js/jellyfin-steps 2.0.2 (npm, MIT), https://github.com/webship/jellyfin-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I create the API key "webship-player" on the media server
- Then the media server should list the API key "webship-player"
- Then the media server's API should answer with the key "webship-player"
- Then the media server's API should refuse a request without a key
- Then the media server should have sent no request outside its address
- Then the media server's library "Movies" should fetch no metadata from the internet
- Then the media server's plugin repository list should be empty
- Then the media server's activity should show "is playing Webship - Tone 220 Hz"
- Then I should see the library "Movies" on the media server's home
- When I open the item "Webship Colour Bars (2026)" on the media server
- Then the media server's album should list the track "Tone 220 Hz"
- When I press play on the media server
- Then the media server should be playing the video "Webship Colour Bars (2026)"
- Then the media server should be playing the track "Tone 220 Hz"
- When I stop playback on the media server
- When I search the media server for "Tone 440"
- Then the media server's search should show "Tone 440 Hz"
- When I add the item to the media server's favorites
- Then the media server should have "Webship Tones" among my favorites
- Given I am signed in to the media server as its admin
- Given I am signed in to the media server as "webship-viewer"
- When I sign out of the media server
- Given the media server has a user "webship-viewer"
- Then the media server should list the user "webship-viewer"

Cucumber step definitions for the Jellyfin media server, a plugin for webship-js (Playwright and Cucumber): steps that sign in as the admin or as an account a scenario makes, find libraries, open movies and albums, play a video and a track and check they really play, search, keep favorites, make API keys and read the server's answers and refusals, and check the server fetches no metadata from the internet and sends no request outside its address, every password, token and key kept out of messages, failures and reports.

- Install: `npm install --save-dev @webship-js/jellyfin-steps`
- npm: https://www.npmjs.com/package/@webship-js/jellyfin-steps
- Source: https://github.com/webship/jellyfin-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/jellyfin-step-definitions
- Load it: add `'node_modules/@webship-js/jellyfin-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (24)

### When I create the API key "webship-player" on the media server

Make an API key through the dashboard's "New API Key" dialog, by its app name; the key itself is read back through the API into memory (never shown) and deleted at the scenario's end.

```gherkin
When I create the API key "webship-player" on the media server
When we create the API key "living-room-tv" on the media server
And I create the API key "webship-player" on the media server
Given I create the API key "home-automation" on the media server
* I create the API key "webship-player" on the media server
```

Pattern: `/^(?:I|we) create the API key "([^"]+)" on the media server$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jellyfin-step-definitions/when-i-create-the-api-key-on-the-media-server

### Then the media server should list the API key "webship-player"

The dashboard's API Keys page lists a key of this app name (its value is never read here).

```gherkin
Then the media server should list the API key "webship-player"
And the media server should list the API key "living-room-tv"
Then the media server should list the API key "home-automation"
And the media server should list the API key "webship-player"
* the media server should list the API key "webship-player"
```

Pattern: `/^the media server should list the API key "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jellyfin-step-definitions/then-the-media-server-should-list-the-api-key

### Then the media server's API should answer with the key "webship-player"

The server answers its API (GET /System/Info) to a request with the key of this app name: 200.

```gherkin
Then the media server's API should answer with the key "webship-player"
And the media server's API should answer with the key "living-room-tv"
Then the media server's API should answer with the key "home-automation"
And the media server's API should answer with the key "webship-player"
* the media server's API should answer with the key "webship-player"
```

Pattern: `/^the media server's API should answer with the key "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jellyfin-step-definitions/then-the-media-server-s-api-should-answer-with-the-key

### Then the media server's API should refuse a request without a key

The server refuses its API (GET /System/Info) to a request without a key: 401.

```gherkin
Then the media server's API should refuse a request without a key
And the media server's API should refuse a request without a key
Then the media server's API should refuse a request without a key
And the media server's API should refuse a request without a key
* the media server's API should refuse a request without a key
```

Pattern: `/^the media server's API should refuse a request without a key$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jellyfin-step-definitions/then-the-media-server-s-api-should-refuse-a-request-without-a-key

### Then the media server should have sent no request outside its address

Every request the page sent in the scenario went to the media server's own address: nothing to another site while browsing, searching and playing (no artwork, no metadata, no font from elsewhere).

```gherkin
Then the media server should have sent no request outside its address
And the media server should have sent no request outside its address
Then the media server should have sent no request outside its address
And the media server should have sent no request outside its address
* the media server should have sent no request outside its address
```

Pattern: `/^the media server should have sent no request outside its address$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jellyfin-step-definitions/then-the-media-server-should-have-sent-no-request-outside-its-address

### Then the media server's library "Movies" should fetch no metadata from the internet

A library asks no site on the internet: every kind of item it holds has no metadata downloader, and only image fetchers that read the media itself.

```gherkin
Then the media server's library "Movies" should fetch no metadata from the internet
And the media server's library "Music" should fetch no metadata from the internet
Then the media server's library "Music" should fetch no metadata from the internet
And the media server's library "Movies" should fetch no metadata from the internet
* the media server's library "Movies" should fetch no metadata from the internet
```

Pattern: `/^the media server's library "([^"]+)" should fetch no metadata from the internet$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jellyfin-step-definitions/then-the-media-server-s-library-should-fetch-no-metadata-from-the-internet

### Then the media server's plugin repository list should be empty

The server lists no plugin repository: it never asks a catalogue on the internet for plugins.

```gherkin
Then the media server's plugin repository list should be empty
And the media server's plugin repository list should be empty
Then the media server's plugin repository list should be empty
And the media server's plugin repository list should be empty
* the media server's plugin repository list should be empty
```

Pattern: `/^the media server's plugin repository list should be empty$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jellyfin-step-definitions/then-the-media-server-s-plugin-repository-list-should-be-empty

### Then the media server's activity should show "is playing Webship - Tone 220 Hz"

The server's activity log holds an entry with this text in its last 100 entries.

```gherkin
Then the media server's activity should show "is playing Webship - Tone 220 Hz"
And the media server's activity should show "webship-admin successfully authenticated"
Then the media server's activity should show "is playing Webship Colour Bars (2026)"
And the media server's activity should show "User webship-viewer has been created"
* the media server's activity should show "has finished playing"
```

Pattern: `/^the media server's activity should show "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jellyfin-step-definitions/then-the-media-server-s-activity-should-show

### Then I should see the library "Movies" on the media server's home

The home page's "My Media" row shows a library of this name.

```gherkin
Then I should see the library "Movies" on the media server's home
And I should see the library "Music" on the media server's home
Then we should see the library "Movies" on the media server's home
And we should see the library "Music" on the media server's home
* I should see the library "Movies" on the media server's home
```

Pattern: `/^(?:I|we) should see the library "([^"]+)" on the media server's home$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jellyfin-step-definitions/then-i-should-see-the-library-on-the-media-server-s-home

### When I open the item "Webship Colour Bars (2026)" on the media server

Open the page of an item by its title, as the server shows it (a movie keeps its year): a movie, an album, an artist, a track.

```gherkin
When I open the item "Webship Colour Bars (2026)" on the media server
When we open the item "Webship Tones" on the media server
And I open the item "Webship Test Circles (2026)" on the media server
Given I open the item "Webship" on the media server
* I open the item "Tone 440 Hz" on the media server
```

Pattern: `/^(?:I|we) open the item "([^"]+)" on the media server$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jellyfin-step-definitions/when-i-open-the-item-on-the-media-server

### Then the media server's album should list the track "Tone 220 Hz"

The open album's page lists a track of this title.

```gherkin
Then the media server's album should list the track "Tone 220 Hz"
And the media server's album should list the track "Tone 330 Hz"
Then the media server's album should list the track "Tone 440 Hz"
And the media server's album should list the track "Tone 220 Hz"
* the media server's album should list the track "Tone 440 Hz"
```

Pattern: `/^the media server's album should list the track "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jellyfin-step-definitions/then-the-media-server-s-album-should-list-the-track

### When I press play on the media server

Press the open item's Play button: a movie opens its player; an album plays from its first track.

```gherkin
When I press play on the media server
When we press play on the media server
And I press play on the media server
Then I press play on the media server
* I press play on the media server
```

Pattern: `/^(?:I|we) press play on the media server$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jellyfin-step-definitions/when-i-press-play-on-the-media-server

### Then the media server should be playing the video "Webship Colour Bars (2026)"

The browser plays the video of this title: the player's stream is the item's own, and its time moves on.

```gherkin
Then the media server should be playing the video "Webship Colour Bars (2026)"
And the media server should be playing the video "Webship Test Circles (2026)"
Then the media server should be playing the video "Webship Test Circles (2026)"
And the media server should be playing the video "Webship Colour Bars (2026)"
* the media server should be playing the video "Webship Colour Bars (2026)"
```

Pattern: `/^the media server should be playing the video "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jellyfin-step-definitions/then-the-media-server-should-be-playing-the-video

### Then the media server should be playing the track "Tone 220 Hz"

The browser plays the track of this title: the now-playing bar names it, the stream is the track's own, and its time moves on.

```gherkin
Then the media server should be playing the track "Tone 220 Hz"
And the media server should be playing the track "Tone 330 Hz"
Then the media server should be playing the track "Tone 440 Hz"
And the media server should be playing the track "Tone 220 Hz"
* the media server should be playing the track "Tone 440 Hz"
```

Pattern: `/^the media server should be playing the track "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jellyfin-step-definitions/then-the-media-server-should-be-playing-the-track

### When I stop playback on the media server

Stop what plays: the video player is left, or the now-playing bar's Stop is pressed; then nothing plays.

```gherkin
When I stop playback on the media server
When we stop playback on the media server
And I stop playback on the media server
Then I stop playback on the media server
* I stop playback on the media server
```

Pattern: `/^(?:I|we) stop playback on the media server$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jellyfin-step-definitions/when-i-stop-playback-on-the-media-server

### When I search the media server for "Tone 440"

Search the web client for a text; waits for its results.

```gherkin
When I search the media server for "Tone 440"
When we search the media server for "Colour Bars"
And I search the media server for "Webship"
Given I search the media server for "Circles"
* I search the media server for "Tones"
```

Pattern: `/^(?:I|we) search the media server for "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jellyfin-step-definitions/when-i-search-the-media-server-for

### Then the media server's search should show "Tone 440 Hz"

The search's results show a card of this title.

```gherkin
Then the media server's search should show "Tone 440 Hz"
And the media server's search should show "Webship Colour Bars (2026)"
Then the media server's search should show "Webship"
And the media server's search should show "Webship Tones"
* the media server's search should show "Webship Test Circles (2026)"
```

Pattern: `/^the media server's search should show "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jellyfin-step-definitions/then-the-media-server-s-search-should-show

### When I add the item to the media server's favorites

Press the open item's "Add to favorites"; undone at the scenario's end.

```gherkin
When I add the item to the media server's favorites
When we add the item to the media server's favorites
And I add the item to the media server's favorites
Given I add the item to the media server's favorites
* I add the item to the media server's favorites
```

Pattern: `/^(?:I|we) add the item to the media server's favorites$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jellyfin-step-definitions/when-i-add-the-item-to-the-media-server-s-favorites

### Then the media server should have "Webship Tones" among my favorites

The signed-in account's favorites hold the item of this title (the server's own list).

```gherkin
Then the media server should have "Webship Tones" among my favorites
And the media server should have "Webship Colour Bars (2026)" among my favorites
Then the media server should have "Webship Test Circles (2026)" among our favorites
And the media server should have "Tone 440 Hz" among my favorites
* the media server should have "Webship Tones" among our favorites
```

Pattern: `/^the media server should have "([^"]+)" among (?:my|our) favorites$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jellyfin-step-definitions/then-the-media-server-should-have-among-my-favorites

### Given I am signed in to the media server as its admin

Sign in to the web client as the media server's admin (its name and password from worldParameters.jellyfin, never in the step's words). Ends on the home page.

```gherkin
Given I am signed in to the media server as its admin
Given we are signed in to the media server as its admin
And I am signed in to the media server as its admin
When I am signed in to the media server as its admin
* we are signed in to the media server as its admin
```

Pattern: `/^(?:I am|we are) signed in to the media server as its admin$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jellyfin-step-definitions/given-i-am-signed-in-to-the-media-server-as-its-admin

### Given I am signed in to the media server as "webship-viewer"

Sign in to the web client as an account the scenario made (Given the media server has a user "…"), with the password made for it. Ends on the home page.

```gherkin
Given I am signed in to the media server as "webship-viewer"
Given we are signed in to the media server as "family-tv"
And I am signed in to the media server as "webship-viewer"
When I am signed in to the media server as "guest-room"
* I am signed in to the media server as "webship-viewer"
```

Pattern: `/^(?:I am|we are) signed in to the media server as "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jellyfin-step-definitions/given-i-am-signed-in-to-the-media-server-as

### When I sign out of the media server

Sign out of the web client: its menu's "Sign Out", then the login page.

```gherkin
When I sign out of the media server
When we sign out of the media server
And I sign out of the media server
Then I sign out of the media server
* I sign out of the media server
```

Pattern: `/^(?:I|we) sign out of the media server$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jellyfin-step-definitions/when-i-sign-out-of-the-media-server

### Given the media server has a user "webship-viewer"

The media server has an account of this name, made through its API by the admin with a password made for it (random, in memory only), with access to every library; deleted at the scenario's end.

```gherkin
Given the media server has a user "webship-viewer"
And the media server has a user "family-tv"
Given the media server has a user "guest-room"
And the media server has a user "webship-viewer"
* the media server has a user "kitchen-speaker"
```

Pattern: `/^the media server has a user "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jellyfin-step-definitions/given-the-media-server-has-a-user

### Then the media server should list the user "webship-viewer"

The dashboard's Users page lists an account of this name.

```gherkin
Then the media server should list the user "webship-viewer"
And the media server should list the user "family-tv"
Then the media server should list the user "webship-admin"
And the media server should list the user "guest-room"
* the media server should list the user "webship-viewer"
```

Pattern: `/^the media server should list the user "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jellyfin-step-definitions/then-the-media-server-should-list-the-user
