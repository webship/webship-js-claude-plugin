# @webship-js/umami-steps

> Source: @webship-js/umami-steps 2.0.3 (npm, MIT), https://github.com/webship/umami-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given I am signed in to the web analytics as its admin
- Given I am signed in to the web analytics as "plot-keeper"
- When I sign out of the web analytics
- Then I should be signed out of the web analytics
- Then the web analytics should refuse "admin" with a wrong password
- Then the web analytics' sign-in should be kept safe for its scheme
- Given the web analytics has a user "plot-keeper" with the role "View only"
- Then the web analytics should list the user "plot-keeper" as "View only"
- Then the web analytics should make no outside requests
- Then the web analytics should offer "Add website"
- When I add the website "Garden Club" for the domain "garden.example"
- Then the web analytics should list the website "Allotment Society"
- Then the website "Allotment Society" should show its icon
- When I change the name of the website "Garden Club" to "Garden Club News"
- Then the tracking code of the website "Allotment Society" should load the tracker
- When I delete the website "Garden Club"
- When I send page views of "/plots" and "/contact" to the website "Allotment Society"
- Then the website "Allotment Society" should count 9 views
- Then the pages of the website "Allotment Society" should list "/plots" with 2 visitors
- Then the referrers of the website "Allotment Society" should list "search.example"
- When I filter the stats of the website "Allotment Society" by the path "/plots"

Cucumber step definitions for Umami, a plugin for webship-js (Playwright and Cucumber): steps for privacy-friendly web analytics — signing in as the admin or a user the scenario made, a sign-in refused, the sign-in token kept safe for the scheme, users and their roles, websites added, renamed, their tracking code and deleted, page views sent the way its tracker sends them (to the app itself only), the views, visitors, pages and referrers its overview counts, and no request outside the app — every website and user a scenario makes removed at its end, and every password and token kept out of messages, failures and reports.

- Install: `npm install --save-dev @webship-js/umami-steps`
- npm: https://www.npmjs.com/package/@webship-js/umami-steps
- Source: https://github.com/webship/umami-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/umami-step-definitions
- Load it: add `'node_modules/@webship-js/umami-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (21)

### Given I am signed in to the web analytics as its admin

Sign in as the web analytics' admin (worldParameters.webAnalytics.username, "admin" by default), the password read from its file (UMAMI_PASSWORD_FILE, or worldParameters.webAnalytics.passwordFile), set on its field from inside the page. The step waits until the app has left its sign-in page.

```gherkin
Given I am signed in to the web analytics as its admin
And I am signed in to the web analytics as its admin
Given we are signed in to the web analytics as its admin
And we are signed in to the web analytics as its admin
* I am signed in to the web analytics as its admin
```

Pattern: `/^(?:I am|we are) signed in to the web analytics as its admin$/`

Docs: https://webship.co/docs/webship-js/2.0.x/umami-step-definitions/given-i-am-signed-in-to-the-web-analytics-as-its-admin

### Given I am signed in to the web analytics as "plot-keeper"

Sign in as a user the scenario made ("the web analytics has a user …"), its random password from the scenario's memory.

```gherkin
Given I am signed in to the web analytics as "plot-keeper"
And I am signed in to the web analytics as "treasurer"
Given we are signed in to the web analytics as "secretary"
And we are signed in to the web analytics as "plot-keeper"
* I am signed in to the web analytics as "visitor-counter"
```

Pattern: `/^(?:I am|we are) signed in to the web analytics as "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/umami-step-definitions/given-i-am-signed-in-to-the-web-analytics-as

### When I sign out of the web analytics

Sign out of the web analytics: the profile menu's "Logout"; the step waits until the sign-in page answers.

```gherkin
When I sign out of the web analytics
And I sign out of the web analytics
When we sign out of the web analytics
Then I sign out of the web analytics
* we sign out of the web analytics
```

Pattern: `/^(?:I|we) sign out of the web analytics$/`

Docs: https://webship.co/docs/webship-js/2.0.x/umami-step-definitions/when-i-sign-out-of-the-web-analytics

### Then I should be signed out of the web analytics

The browser is signed out: it holds no sign-in token (the app's "umami.auth" in localStorage is gone), and the app's website list sends it to the sign-in page.

```gherkin
Then I should be signed out of the web analytics
And I should be signed out of the web analytics
Then we should be signed out of the web analytics
And we should be signed out of the web analytics
* I should be signed out of the web analytics
```

Pattern: `/^(?:I|we) should be signed out of the web analytics$/`

Docs: https://webship.co/docs/webship-js/2.0.x/umami-step-definitions/then-i-should-be-signed-out-of-the-web-analytics

### Then the web analytics should refuse "admin" with a wrong password

The web analytics refuses to sign in a user with a wrong password: its sign-in page stays, says "Incorrect username and/or password.", and the browser holds no token. The wrong password is made by the step (never a real one).

```gherkin
Then the web analytics should refuse "admin" with a wrong password
And the web analytics should refuse "admin" with a wrong password
Then the web analytics should refuse "plot-keeper" with a wrong password
And the web analytics should refuse "treasurer" with a wrong password
* the web analytics should refuse "secretary" with a wrong password
```

Pattern: `/^the web analytics should refuse "([^"]+)" with a wrong password$/`

Docs: https://webship.co/docs/webship-js/2.0.x/umami-step-definitions/then-the-web-analytics-should-refuse-with-a-wrong-password

### Then the web analytics' sign-in should be kept safe for its scheme

The web analytics keeps its sign-in safe for the page's scheme, as it really keeps it: its token in the browser's localStorage ("umami.auth"), where the page's own script reads it, not in a cookie. So: a token is kept after a sign-in, never in the address bar, no cookie carries it, and on https any cookie the app sets is Secure (on plain http none needs to be). The token itself is never shown.

```gherkin
Then the web analytics' sign-in should be kept safe for its scheme
And the web analytics' sign-in should be kept safe for its scheme
Then the web analytics' sign-in should be kept safe for its scheme
And the web analytics' sign-in should be kept safe for its scheme
* the web analytics' sign-in should be kept safe for its scheme
```

Pattern: `/^the web analytics' sign-in should be kept safe for its scheme$/`

Docs: https://webship.co/docs/webship-js/2.0.x/umami-step-definitions/then-the-web-analytics-sign-in-should-be-kept-safe-for-its-scheme

### Given the web analytics has a user "plot-keeper" with the role "View only"

The web analytics has a user of this name and role ("Admin", "User" or "View only"): made through the admin's own "Create user" dialog with a random password kept in memory for the scenario, and removed at its end (by its exact name; the admin is never touched). A user of this name already there is refused: a scenario never takes one over.

```gherkin
Given the web analytics has a user "plot-keeper" with the role "View only"
And the web analytics has a user "treasurer" with the role "User"
Given the web analytics has a user "secretary" with the role "View only"
And the web analytics has a user "visitor-counter" with the role "User"
* the web analytics has a user "deputy" with the role "Admin"
```

Pattern: `/^the web analytics has a user "([a-z0-9][a-z0-9_.-]{2,40})" with the role "(Admin|User|View only)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/umami-step-definitions/given-the-web-analytics-has-a-user-with-the-role

### Then the web analytics should list the user "plot-keeper" as "View only"

The web analytics' users list shows this user with this role (the admin's Users page).

```gherkin
Then the web analytics should list the user "plot-keeper" as "View only"
And the web analytics should list the user "treasurer" as "User"
Then the web analytics should list the user "admin" as "Admin"
And the web analytics should list the user "secretary" as "View only"
* the web analytics should list the user "deputy" as "Admin"
```

Pattern: `/^the web analytics should list the user "([^"]+)" as "(Admin|User|View only)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/umami-step-definitions/then-the-web-analytics-should-list-the-user-as

### Then the web analytics should make no outside requests

No request of the browser went anywhere but the web analytics' own address during the scenario (no favicon service, no telemetry, no font or script elsewhere).

```gherkin
Then the web analytics should make no outside requests
And the web analytics should make no outside requests
Then the web analytics should make no outside requests
And the web analytics should make no outside requests
* the web analytics should make no outside requests
```

Pattern: `/^the web analytics should make no outside requests$/`

Docs: https://webship.co/docs/webship-js/2.0.x/umami-step-definitions/then-the-web-analytics-should-make-no-outside-requests

### Then the web analytics should offer "Add website"

The web analytics offers (or does not offer) a button of this name on its website list to the signed-in user: what a user's role lets it do ("Add website" for a user who may add websites, not for a view-only one).

```gherkin
Then the web analytics should offer "Add website"
And the web analytics should not offer "Add website"
Then the web analytics should not offer "Add website"
And the web analytics should offer "Add website"
* the web analytics should not offer "Add website"
```

Pattern: `/^the web analytics should (not )?offer "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/umami-step-definitions/then-the-web-analytics-should-offer

### When I add the website "Garden Club" for the domain "garden.example"

Add a website through the app's own "Add website" dialog (its name and its domain); the step waits until the list shows it. The scenario removes it at its end (by its exact name).

```gherkin
When I add the website "Garden Club" for the domain "garden.example"
And I add the website "Plot Exchange" for the domain "plots.example"
When we add the website "Seed Swap" for the domain "seeds.example"
And I add the website "Harvest Fair" for the domain "harvest.example"
* I add the website "Tool Library" for the domain "tools.example"
```

Pattern: `/^(?:I|we) add the website "([^"]+)" for the domain "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/umami-step-definitions/when-i-add-the-website-for-the-domain

### Then the web analytics should list the website "Allotment Society"

The website list shows (or does not show) the website of this exact name.

```gherkin
Then the web analytics should list the website "Allotment Society"
And the web analytics should not list the website "Garden Club"
Then the web analytics should list the website "Garden Club"
And the web analytics should not list the website "Seed Swap"
* the web analytics should list the website "Plot Exchange"
```

Pattern: `/^the web analytics should (not )?list the website "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/umami-step-definitions/then-the-web-analytics-should-list-the-website

### Then the website "Allotment Society" should show its icon

The website list shows the website's icon beside its name: an image from the app's own address that the browser has drawn (it loaded, and it has a size), not a broken one and not one from elsewhere.

```gherkin
Then the website "Allotment Society" should show its icon
And the website "Garden Club" should show its icon
Then the website "Seed Swap" should show its icon
And the website "Plot Exchange" should show its icon
* the website "Harvest Fair" should show its icon
```

Pattern: `/^the website "([^"]+)" should show its icon$/`

Docs: https://webship.co/docs/webship-js/2.0.x/umami-step-definitions/then-the-website-should-show-its-icon

### When I change the name of the website "Garden Club" to "Garden Club News"

Change a website's name or its domain in its settings (typed, then "Save"); the step waits until the app says it saved. A website renamed keeps being removed at the scenario's end when the scenario added it.

```gherkin
When I change the name of the website "Garden Club" to "Garden Club News"
And I change the domain of the website "Garden Club" to "news.garden.example"
When we change the name of the website "Seed Swap" to "Seed Swap 2026"
And I change the domain of the website "Plot Exchange" to "exchange.example"
* I change the name of the website "Harvest Fair" to "Autumn Fair"
```

Pattern: `/^(?:I|we) change the (name|domain) of the website "([^"]+)" to "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/umami-step-definitions/when-i-change-the-name-of-the-website-to

### Then the tracking code of the website "Allotment Society" should load the tracker

A website's tracking code (its settings) loads the app's tracker script from the app's own address and names the website's id.

```gherkin
Then the tracking code of the website "Allotment Society" should load the tracker
And the tracking code of the website "Garden Club" should load the tracker
Then the tracking code of the website "Seed Swap" should load the tracker
And the tracking code of the website "Plot Exchange" should load the tracker
* the tracking code of the website "Harvest Fair" should load the tracker
```

Pattern: `/^the tracking code of the website "([^"]+)" should load the tracker$/`

Docs: https://webship.co/docs/webship-js/2.0.x/umami-step-definitions/then-the-tracking-code-of-the-website-should-load-the-tracker

### When I delete the website "Garden Club"

Delete a website from its settings: "Delete", the word DELETE typed as the app asks, and confirmed; the step waits until the website list answers without it. Only the website of this exact name, and only when one has it.

```gherkin
When I delete the website "Garden Club"
And I delete the website "Seed Swap"
When we delete the website "Plot Exchange"
And I delete the website "Harvest Fair"
* I delete the website "Tool Library"
```

Pattern: `/^(?:I|we) delete the website "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/umami-step-definitions/when-i-delete-the-website

### When I send page views of "/plots" and "/contact" to the website "Allotment Society"

Send page views of a website the way its tracker does (the app's /api/send, one made-up visitor each, a browser's user agent): only to the app's own address, so a project can never point it at a real site. The step waits until the app has taken each one.

```gherkin
When I send page views of "/plots" and "/contact" to the website "Allotment Society"
And I send page views of "/events" to the website "Garden Club"
When we send page views of "/", "/plots" and "/events" to the website "Allotment Society"
And I send page views of "/seeds" to the website "Seed Swap"
* I send page views of "/about" and "/join" to the website "Plot Exchange"
```

Pattern: `/^(?:I|we) send page views of ((?:"[^"]+"(?:, | and )?)+) to the website "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/umami-step-definitions/when-i-send-page-views-of-and-to-the-website

### Then the website "Allotment Society" should count 9 views

The overview of a website counts this many views, visitors or visits (its cards, over the app's default range, the last 24 hours); checked again within the wait budget while the stats load.

```gherkin
Then the website "Allotment Society" should count 9 views
And the website "Allotment Society" should count 5 visitors
Then the website "Garden Club" should count 2 views
And the website "Garden Club" should count 2 visits
* the website "Allotment Society" should count at least 9 views
```

Pattern: `/^the website "([^"]+)" should count (at least )?(\d+) (views|visitors|visits)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/umami-step-definitions/then-the-website-should-count-9-views

### Then the pages of the website "Allotment Society" should list "/plots" with 2 visitors

The overview's Pages table lists this path with this many visitors.

```gherkin
Then the pages of the website "Allotment Society" should list "/plots" with 2 visitors
And the pages of the website "Allotment Society" should list "/contact" with 1 visitor
Then the pages of the website "Garden Club" should list "/events" with 1 visitor
And the pages of the website "Allotment Society" should list "/" with 2 visitors
* the pages of the website "Allotment Society" should list "/events/spring-meeting" with 1 visitor
```

Pattern: `/^the pages of the website "([^"]+)" should list "([^"]+)" with (\d+) visitors?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/umami-step-definitions/then-the-pages-of-the-website-should-list-with-2-visitors

### Then the referrers of the website "Allotment Society" should list "search.example"

The overview's referrers list this referring domain.

```gherkin
Then the referrers of the website "Allotment Society" should list "search.example"
And the referrers of the website "Allotment Society" should list "news.example"
Then the referrers of the website "Garden Club" should list "search.example"
And the referrers of the website "Allotment Society" should list "search.example"
* the referrers of the website "Allotment Society" should list "news.example"
```

Pattern: `/^the referrers of the website "([^"]+)" should list "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/umami-step-definitions/then-the-referrers-of-the-website-should-list

### When I filter the stats of the website "Allotment Society" by the path "/plots"

Filter a website's overview by a path (the Pages table's link); the step waits until the overview shows the filter.

```gherkin
When I filter the stats of the website "Allotment Society" by the path "/plots"
And I filter the stats of the website "Allotment Society" by the path "/events"
When we filter the stats of the website "Garden Club" by the path "/events"
And I filter the stats of the website "Allotment Society" by the path "/"
* I filter the stats of the website "Allotment Society" by the path "/contact"
```

Pattern: `/^(?:I|we) filter the stats of the website "([^"]+)" by the path "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/umami-step-definitions/when-i-filter-the-stats-of-the-website-by-the-path
