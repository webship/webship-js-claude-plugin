# @webship-js/angular-steps

> Source: @webship-js/angular-steps 2.0.3 (npm, MIT), https://github.com/webship/angular-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then the app should show its 404 page
- When I send the form by its "Send" button
- Then the form should have been accepted
- Then the form should have been refused with "Your message needs at least 10 characters."
- Then the form should have been answered in place
- Given the page is hydrated
- Then the page should be hydrated
- Then the page should have been rendered in the browser alone
- When I wait for the app to be idle
- When I navigate with the "Posts" link
- When I go back one view
- Then the router should have changed the view
- Then the view's title should be "Posts"
- Then the "Posts" link should be the active one
- Then the app's address should be "/posts"
- When I wait for the app's requests to finish

Cucumber step definitions for Angular apps, a plugin for webship-js (Playwright and Cucumber): steps that wait for the app to take the server's page over, follow its router to the end of each navigation, send its forms with JavaScript and without, and wait on its requests and its error pages, never on a fixed time.

- Install: `npm install --save-dev @webship-js/angular-steps`
- npm: https://www.npmjs.com/package/@webship-js/angular-steps
- Source: https://github.com/webship/angular-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/angular-step-definitions
- Load it: add `'node_modules/@webship-js/angular-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (16)

### Then the app should show its 404 page

The app shows its page for a status: the page loaded with that status when it came by a page load; reached inside the app (no status), the view's first heading or the page's title says the code; and the page says the message, when one is given. The step waits for it.

```gherkin
Then the app should show its 404 page
Then the app should show its 404 page saying "Post not found"
And the app should show its 500 page saying "Something went wrong"
Then the app should show its 403 page
Then the app should show its 404 page saying "Page not found"
```

Pattern: `/^the app should show its (\d{3}) page(?: saying "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/angular-step-definitions/then-the-app-should-show-its-404-page

### When I send the form by its "Send" button

Send a form by one of its buttons, by the button's name, and wait for what it brings: the answer of the request the app sends in place, and the app idle after it; or the page a posted form loads (through the server's redirects, taken over by the app when it can be). A button the app handles in the page without sending anything ends when the app is idle. The step first waits for the app to take the page over: before then, the browser posts the form.

```gherkin
When I send the form by its "Send" button
When I send the form by its "Save" button
And I send the form by its "Subscribe" button
When we send the form by its "Log in" button
When I send the form by its "Search" button
```

Pattern: `/^(?:I |we )?send the form by its "([^"]*)" button$/`

Docs: https://webship.co/docs/webship-js/2.0.x/angular-step-definitions/when-i-send-the-form-by-its-button

### Then the form should have been accepted

The app accepted the last form a step of the pack sent: its answer was not a refusal (2xx, or a redirect), and the page shows no alert (role="alert") about it.

```gherkin
Then the form should have been accepted
And the form should have been accepted
Then the form should have been accepted
But the form should have been accepted
Then the form should have been accepted
```

Pattern: `/^the form should have been accepted$/`

Docs: https://webship.co/docs/webship-js/2.0.x/angular-step-definitions/then-the-form-should-have-been-accepted

### Then the form should have been refused with "Your message needs at least 10 characters."

The app refused the last form a step of the pack sent, and says why: its answer was a refusal (4xx), or the page shows an alert (role="alert"); the message given is in the alert (from its start, without regard to case), or in the refusal's answer.

```gherkin
Then the form should have been refused with "Your message needs at least 10 characters."
Then the form should have been refused with "Your name is required."
And the form should have been refused with "Wrong email or password"
Then the form should have been refused with "Your message needs"
Then the form should have been refused with "This field is required"
```

Pattern: `/^the form should have been refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/angular-step-definitions/then-the-form-should-have-been-refused-with

### Then the form should have been answered in place

How the last form a step of the pack sent was answered: in place (a request of the app, the page staying as it is), or with a whole page (the browser posted the form and loaded the page it was answered with).

```gherkin
Then the form should have been answered in place
Then the form should have been answered with a whole page
And the form should have been answered in place
But the form should have been answered with a whole page
Then the form should have been answered in place
```

Pattern: `/^the form should have been answered (in place|with a whole page)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/angular-step-definitions/then-the-form-should-have-been-answered-in-place

### Given the page is hydrated

Wait for the app to take the page over (hydration). An Angular page drawn on the server arrives as HTML, and the app's scripts then make it the app's in the browser: until then a link loads a whole page and a form posts to the server. The signs are the ones a production page shows: the early event contract cleared (Angular does it once the app is stable), or no hydration data left on the page; for a page drawn in the browser, the root bootstrapped. A page without Angular, or a browser without JavaScript, has nothing to wait for: the step goes on, and the run's log says so.

```gherkin
Given the page is hydrated
When the page is hydrated
And the page is hydrated
Then the page is hydrated
But the page is hydrated
```

Pattern: `/^the page is hydrated$/`

Docs: https://webship.co/docs/webship-js/2.0.x/angular-step-definitions/given-the-page-is-hydrated

### Then the page should be hydrated

The app has taken the page over: the page has Angular, and the app has hydrated it (or bootstrapped it, for a page drawn in the browser). Unlike "the page is hydrated", it fails on a page without Angular and in a browser without JavaScript.

```gherkin
Then the page should be hydrated
And the page should be hydrated
Then the page should be hydrated
But the page should be hydrated
Then the page should be hydrated
```

Pattern: `/^the page should be hydrated$/`

Docs: https://webship.co/docs/webship-js/2.0.x/angular-step-definitions/then-the-page-should-be-hydrated

### Then the page should have been rendered in the browser alone

The page was rendered in the browser alone: the server's HTML held only the app's empty element (a route of `RenderMode.Client`, which marks the body `ngcm`, or an app without server rendering), and the app drew the page in it. Without JavaScript such a page stays empty.

```gherkin
Then the page should have been rendered in the browser alone
And the page should have been rendered in the browser alone
Then the page should have been rendered in the browser alone
But the page should have been rendered in the browser alone
Then the page should have been rendered in the browser alone
```

Pattern: `/^the page should have been rendered in the browser alone$/`

Docs: https://webship.co/docs/webship-js/2.0.x/angular-step-definitions/then-the-page-should-have-been-rendered-in-the-browser-alone

### When I wait for the app to be idle

Wait for the app to be idle: no page load in progress, the page taken over when it can be, no request in flight, no frame asked for, no animation running, and nothing changed for a moment.

```gherkin
When I wait for the app to be idle
And I wait for the app to be idle
When we wait for the app to be idle
Then I wait for the app to be idle
Given I wait for the app to be idle
```

Pattern: `/^(?:I |we )?wait for the app to be idle$/`

Docs: https://webship.co/docs/webship-js/2.0.x/angular-step-definitions/when-i-wait-for-the-app-to-be-idle

### When I navigate with the "Posts" link

Navigate with a link of the app, by its name, and wait for the navigation to end: a change of view by the router (it commits the new address, and the page is idle), or a whole page load (the new page loaded, and taken over when it can be). The step first waits for the app to take the page over, as a click before then loads a whole page. A navigation the router commits nothing for (a guard said no) ends with the page idle at its address; the next Then step says so.

```gherkin
When I navigate with the "Posts" link
When I navigate with the "About" link
And I navigate with the "Contact" link
When we navigate with the "Home" link
When I navigate with the "Invoices" link
```

Pattern: `/^(?:I |we )?navigate with the "([^"]*)" link$/`

Docs: https://webship.co/docs/webship-js/2.0.x/angular-step-definitions/when-i-navigate-with-the-link

### When I go back one view

Go back one view with the browser, and wait for the navigation to end, a change of view by the router or a whole page load, as navigating with a link does.

```gherkin
When I go back one view
And I go back one view
When we go back one view
Then I go back one view
Given I go back one view
```

Pattern: `/^(?:I |we )?go back one view$/`

Docs: https://webship.co/docs/webship-js/2.0.x/angular-step-definitions/when-i-go-back-one-view

### Then the router should have changed the view

How the last navigation of the pack's steps ended: the router changed the view (the same document: the page did not load again, and what it held in the browser stays), or a whole page loaded.

```gherkin
Then the router should have changed the view
Then a whole page should have loaded
And the router should have changed the view
But a whole page should have loaded
Then the router should have changed the view
```

Pattern: `/^(the router should have changed the view|a whole page should have loaded)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/angular-step-definitions/then-the-router-should-have-changed-the-view

### Then the view's title should be "Posts"

The title of the view the app shows (the page's title, which the router's title strategy sets at the end of a navigation), matched exactly, then without regard to case, then from its start. Angular has no route announcer: a screen reader hears of a new view only when the app says so, and the title is what the steps can check. The step waits for it.

```gherkin
Then the view's title should be "Posts"
Then the view's title should be "About"
And the view's title should be "Moving between pages"
Then the view's title should be "Home"
Then the view's title should be "Invoices"
```

Pattern: `/^the view's title should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/angular-step-definitions/then-the-view-s-title-should-be

### Then the "Posts" link should be the active one

A link marks the view a person is on (`aria-current="page"`, on the link or on the list item that holds it): the link of the current view in a navigation. Angular's `routerLinkActive` sets it with `ariaCurrentWhenActive="page"`. The step waits for it.

```gherkin
Then the "Posts" link should be the active one
Then the "Home" link should be the active one
And the "About" link should be the active one
Then the "Invoices" link should be the active one
Then the "Settings" link should be the active one
```

Pattern: `/^the "([^"]*)" link should be the active one$/`

Docs: https://webship.co/docs/webship-js/2.0.x/angular-step-definitions/then-the-link-should-be-the-active-one

### Then the app's address should be "/posts"

The address of the view the app shows (the path and query), once the app is idle: "/posts", "/posts/2", "/contact?sent=Ada". The step waits for it.

```gherkin
Then the app's address should be "/posts"
Then the app's address should be "/posts/2"
And the app's address should be "/"
Then the app's address should be "/contact?sent=Ada"
Then the app's address should be "/invoices"
```

Pattern: `/^the app's address should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/angular-step-definitions/then-the-app-s-address-should-be

### When I wait for the app's requests to finish

Wait for the app's requests to finish: every request the page started answered (the data a view fetches, or loads again), and the app idle. Nothing about a fixed time.

```gherkin
When I wait for the app's requests to finish
And I wait for the app's requests to finish
When we wait for the app's requests to finish
Then I wait for the app's requests to finish
Given I wait for the app's requests to finish
```

Pattern: `/^(?:I |we )?wait for the app's requests to finish$/`

Docs: https://webship.co/docs/webship-js/2.0.x/angular-step-definitions/when-i-wait-for-the-app-s-requests-to-finish
