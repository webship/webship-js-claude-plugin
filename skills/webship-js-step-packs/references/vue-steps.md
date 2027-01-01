# @webship-js/vue-steps

> Source: @webship-js/vue-steps 2.0.2 (npm, MIT), https://github.com/webship/vue-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then the view should be the 404 error page
- When I send the form with the "Send" button
- Then the form should have gone through
- Then the form should have been turned down with "Your message needs at least 10 characters."
- Then the form should have been sent in place
- Given the page is wired up
- Then the page should be wired up
- Then the page should have been drawn in the browser only
- When I wait for the page to be still
- When I use the "Posts" link
- When I return to the previous view
- Then the view should have changed in place
- Then the new view should be announced as "Posts"
- Then the "Posts" link should be marked current
- Then the view's address should be "/posts"
- When I wait for the view's data to arrive

Cucumber step definitions for Vue apps, Nuxt first, a plugin for webship-js (Playwright and Cucumber): steps that wait for the app to wire the server's page up, follow its views to the end of each navigation, send its forms with JavaScript and without, and wait on its data and its error pages, never on a fixed time.

- Install: `npm install --save-dev @webship-js/vue-steps`
- npm: https://www.npmjs.com/package/@webship-js/vue-steps
- Source: https://github.com/webship/vue-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/vue-step-definitions
- Load it: add `'node_modules/@webship-js/vue-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (16)

### Then the view should be the 404 error page

The view is the app's error page for a status: its first heading carries the status (Nuxt's error page shows it, as most do), the page loaded with that status when it came by a page load, the app's own error says it when the app has one (Nuxt's payload), and the page says the message, when one is given. The step waits for it.

```gherkin
Then the view should be the 404 error page
Then the view should be the 404 error page saying "Post not found"
And the view should be the 500 error page saying "Internal Server Error"
Then the view should be the 403 error page
Then the view should be the 404 error page saying "Page not found"
```

Pattern: `/^the view should be the (\d{3}) error page(?: saying "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vue-step-definitions/then-the-view-should-be-the-404-error-page

### When I send the form with the "Send" button

Send a form with one of its buttons, by the button's name, and wait for what it brings: the answer of the request the app sends in place, and the page still after it; or the page a posted form loads (through the server's redirects, wired up by the app when it can be). A button the app handles in the page without sending anything ends when the page is still.

```gherkin
When I send the form with the "Send" button
When I send the form with the "Save" button
And I send the form with the "Subscribe" button
When we send the form with the "Log in" button
When I send the form with the "Search" button
```

Pattern: `/^(?:I |we )?send the form with the "([^"]*)" button$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vue-step-definitions/when-i-send-the-form-with-the-button

### Then the form should have gone through

The app took the last form a step of the pack sent: its answer was not a refusal (2xx, or a redirect), and the page shows no alert (role="alert") about it.

```gherkin
Then the form should have gone through
And the form should have gone through
Then the form should have gone through
But the form should have gone through
Then the form should have gone through
```

Pattern: `/^the form should have gone through$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vue-step-definitions/then-the-form-should-have-gone-through

### Then the form should have been turned down with "Your message needs at least 10 characters."

The app turned the last form a step of the pack sent down, and says why: its answer was a refusal (4xx), or the page shows an alert (role="alert"); the message given is in the alert (from its start, without regard to case), or in the refusal's answer.

```gherkin
Then the form should have been turned down with "Your message needs at least 10 characters."
Then the form should have been turned down with "Your name is required."
And the form should have been turned down with "Wrong email or password"
Then the form should have been turned down with "Your message needs"
Then the form should have been turned down with "This field is required"
```

Pattern: `/^the form should have been turned down with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vue-step-definitions/then-the-form-should-have-been-turned-down-with

### Then the form should have been sent in place

How the last form a step of the pack sent was sent: in place (a request of the app, the page staying as it is), or by the browser, which loaded the page the form was answered with.

```gherkin
Then the form should have been sent in place
Then the form should have led to a new page
And the form should have been sent in place
But the form should have led to a new page
Then the form should have been sent in place
```

Pattern: `/^the form should (have been sent in place|have led to a new page)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vue-step-definitions/then-the-form-should-have-been-sent-in-place

### Given the page is wired up

Wait for the app to wire the page up. A Nuxt page arrives as the server's HTML, and the app's scripts then make it the app's in the browser (hydration): until then its links load whole pages and its buttons do nothing yet. The sign is the app's own state: Nuxt no longer hydrating, or a Vue app mounted. A page without an app, or a browser without JavaScript, has nothing to wait for: the step goes on, and the run's log says so.

```gherkin
Given the page is wired up
When the page is wired up
And the page is wired up
Then the page is wired up
But the page is wired up
```

Pattern: `/^the page is wired up$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vue-step-definitions/given-the-page-is-wired-up

### Then the page should be wired up

The app has wired the page up: the page has a Vue app (Nuxt's, or a mounted one), and it is no longer hydrating. Unlike "the page is wired up", it fails on a page without an app and in a browser without JavaScript.

```gherkin
Then the page should be wired up
And the page should be wired up
Then the page should be wired up
But the page should be wired up
Then the page should be wired up
```

Pattern: `/^the page should be wired up$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vue-step-definitions/then-the-page-should-be-wired-up

### Then the page should have been drawn in the browser only

The page was drawn in the browser only: the server's HTML held an empty element for the app (a route Nuxt renders on the client, `ssr: false`), and the app drew the page in it. Without JavaScript such a page stays empty.

```gherkin
Then the page should have been drawn in the browser only
And the page should have been drawn in the browser only
Then the page should have been drawn in the browser only
But the page should have been drawn in the browser only
Then the page should have been drawn in the browser only
```

Pattern: `/^the page should have been drawn in the browser only$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vue-step-definitions/then-the-page-should-have-been-drawn-in-the-browser-only

### When I wait for the page to be still

Wait for the page to be still: no page load in progress, no request in flight, no navigation of the app in progress, no frame asked for, no animation or transition running, the page wired up when it can be, and nothing changed for two frames.

```gherkin
When I wait for the page to be still
And I wait for the page to be still
When we wait for the page to be still
Then I wait for the page to be still
Given I wait for the page to be still
```

Pattern: `/^(?:I |we )?wait for the page to be still$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vue-step-definitions/when-i-wait-for-the-page-to-be-still

### When I use the "Posts" link

Use a link of the app, by its name, and wait for the navigation to end: a change of view inside the app (the app's router started and ended its navigation, the route announcer holds the new title, the page is still), or a whole page load (the new page loaded, and wired up when it can be). The step first waits for the app to wire the page up, as a click before then loads a whole page.

```gherkin
When I use the "Posts" link
When I use the "About" link
And I use the "Contact" link
When we use the "Home" link
When I use the "Invoices" link
```

Pattern: `/^(?:I |we )?use the "([^"]*)" link$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vue-step-definitions/when-i-use-the-link

### When I return to the previous view

Go back with the browser, and wait for the navigation to end, a change of view inside the app or a whole page load, as using a link does.

```gherkin
When I return to the previous view
And I return to the previous view
When we return to the previous view
Then I return to the previous view
Given I return to the previous view
```

Pattern: `/^(?:I |we )?return to the previous view$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vue-step-definitions/when-i-return-to-the-previous-view

### Then the view should have changed in place

How the last navigation of the pack's steps ended: a change of view in place (the same document: the page did not load again, and what it held in the browser stays), or a new page loaded.

```gherkin
Then the view should have changed in place
Then a new page should have loaded
And the view should have changed in place
But a new page should have loaded
Then the view should have changed in place
```

Pattern: `/^(the view should have changed in place|a new page should have loaded)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vue-step-definitions/then-the-view-should-have-changed-in-place

### Then the new view should be announced as "Posts"

The route announcer, the live region the app keeps for screen readers, says the title of the view a navigation came to (matched exactly, then without regard to case, then from its start). Nuxt's announcer says the page's title each time the page's head is rendered: the step reads it once the navigation has ended, and waits for it.

```gherkin
Then the new view should be announced as "Posts"
Then the new view should be announced as "About"
And the new view should be announced as "Moving between pages"
Then the new view should be announced as "Home"
Then the new view should be announced as "Invoices"
```

Pattern: `/^the new view should be announced as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vue-step-definitions/then-the-new-view-should-be-announced-as

### Then the "Posts" link should be marked current

A link marks the view a person is on (`aria-current="page"`, on the link or on the list item of the navigation that holds it): the link of the current view in a navigation. The step waits for it.

```gherkin
Then the "Posts" link should be marked current
Then the "Home" link should be marked current
And the "About" link should be marked current
Then the "Invoices" link should be marked current
Then the "Settings" link should be marked current
```

Pattern: `/^the "([^"]*)" link should be marked current$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vue-step-definitions/then-the-link-should-be-marked-current

### Then the view's address should be "/posts"

The address of the view the app shows, as its router has it (the path and query), once no navigation is in progress: "/posts", "/posts/2", "/contact?sent=Ada". The step waits for it.

```gherkin
Then the view's address should be "/posts"
Then the view's address should be "/posts/2"
And the view's address should be "/"
Then the view's address should be "/contact?sent=Ada"
Then the view's address should be "/invoices"
```

Pattern: `/^the view's address should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vue-step-definitions/then-the-view-s-address-should-be

### When I wait for the view's data to arrive

Wait for the view's data to arrive: the requests of the page answered (the data a view fetches as it opens, or loads again), no navigation in progress, and the page still. Nothing about a fixed time.

```gherkin
When I wait for the view's data to arrive
And I wait for the view's data to arrive
When we wait for the view's data to arrive
Then I wait for the view's data to arrive
Given I wait for the view's data to arrive
```

Pattern: `/^(?:I |we )?wait for the view's data to arrive$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vue-step-definitions/when-i-wait-for-the-view-s-data-to-arrive
