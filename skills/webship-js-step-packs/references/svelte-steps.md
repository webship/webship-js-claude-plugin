# @webship-js/svelte-steps

> Source: @webship-js/svelte-steps 2.0.2 (npm, MIT), https://github.com/webship/svelte-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given the app has taken over the page
- Then the app should have taken over the page
- Then the page should have no client-side code
- When I wait for the app to come to rest
- Then the page should show the 404 error
- When I submit the form with the "enter" button
- Then the app should have accepted the form
- Then the form should have been sent without loading the page
- When I follow the "Sverdle" link in the app
- When I go back in the app
- When I point at the "Sverdle" link
- Then the last navigation should have stayed in the app
- Then the navigation should be announced as "Sverdle"
- Then the "Sverdle" link should mark the current page
- Then I should be at the top of the page for the keyboard

Cucumber step definitions for Svelte apps, SvelteKit first, a plugin for webship-js (Playwright and Cucumber): steps that wait for the app to take the server's page over, follow its own navigation to the end, submit its form actions with JavaScript and without, and wait on its data, its error pages, its frames and its transitions, never on a fixed time.

- Install: `npm install --save-dev @webship-js/svelte-steps`
- npm: https://www.npmjs.com/package/@webship-js/svelte-steps
- Source: https://github.com/webship/svelte-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/svelte-step-definitions
- Load it: add `'node_modules/@webship-js/svelte-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (15)

### Given the app has taken over the page

Wait for the app to take the page over. A page arrives as the server's HTML, and the app's start script then makes it the app's in the browser: until then its links load whole pages and its buttons do nothing yet. The sign is the route announcer the app renders for screen readers once it has taken the page over. A page without client-side code, or a browser without JavaScript, has nothing to wait for: the step goes on, and the run's log says so.

```gherkin
Given the app has taken over the page
When the app has taken over the page
And the app has taken over the page
Then the app has taken over the page
But the app has taken over the page
```

Pattern: `/^the app has taken over the page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/svelte-step-definitions/given-the-app-has-taken-over-the-page

### Then the app should have taken over the page

The app has taken the page over: the page loads the app's start script and the route announcer is there. Unlike "the app has taken over the page", it fails on a page without client-side code and in a browser without JavaScript.

```gherkin
Then the app should have taken over the page
And the app should have taken over the page
Then the app should have taken over the page
But the app should have taken over the page
Then the app should have taken over the page
```

Pattern: `/^the app should have taken over the page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/svelte-step-definitions/then-the-app-should-have-taken-over-the-page

### Then the page should have no client-side code

The page has no client-side code: it does not load the app's start script, so the app never takes it over when it is loaded directly (a page prerendered without it). Its links load whole pages.

```gherkin
Then the page should have no client-side code
And the page should have no client-side code
Then the page should have no client-side code
But the page should have no client-side code
Then the page should have no client-side code
```

Pattern: `/^the page should have no client-side code$/`

Docs: https://webship.co/docs/webship-js/2.0.x/svelte-step-definitions/then-the-page-should-have-no-client-side-code

### When I wait for the app to come to rest

Wait for the page to come to rest: no page load in progress, no request in flight, no frame asked for (the springs and tweens of a motion move by frames), no animation or transition running, the app has taken the page over when it can, and nothing has changed for two frames.

```gherkin
When I wait for the app to come to rest
And I wait for the app to come to rest
When we wait for the app to come to rest
Then I wait for the app to come to rest
Given I wait for the app to come to rest
```

Pattern: `/^(?:I |we )?wait for the app to come to rest$/`

Docs: https://webship.co/docs/webship-js/2.0.x/svelte-step-definitions/when-i-wait-for-the-app-to-come-to-rest

### Then the page should show the 404 error

The page shows an error: its first heading carries the status (the app's error page shows it, as the default one does), the page loaded with that status when it came by a page load, and the page says the message, when one is given. The step waits for it.

```gherkin
Then the page should show the 404 error
Then the page should show the 404 error "Not Found"
And the page should show the 500 error "Internal Error"
Then the page should show the 403 error
Then the page should show the 404 error "Page not found"
```

Pattern: `/^the page should show the (\d{3}) error(?: "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/svelte-step-definitions/then-the-page-should-show-the-404-error

### When I submit the form with the "enter" button

Submit a form with one of its buttons, by the button's name, and wait for what it brings: the action's answer inside the page and, when it succeeded, the page's data asked for again; or the page a posted form loads (taken over by the app when it can be). A button the app handles in the page without sending anything (a key of a game) ends when the page has come to rest.

```gherkin
When I submit the form with the "enter" button
When I submit the form with the "restart" button
And I submit the form with the "Save" button
When we submit the form with the "Log in" button
When I submit the form with the "a" button
```

Pattern: `/^(?:I |we )?submit the form with the "([^"]*)" button$/`

Docs: https://webship.co/docs/webship-js/2.0.x/svelte-step-definitions/when-i-submit-the-form-with-the-button

### Then the app should have accepted the form

How the app answered the last form the pack's steps submitted: accepted it (an answer of 2xx or 3xx), or refused it (4xx: the action failed what was sent).

```gherkin
Then the app should have accepted the form
Then the app should have refused the form
And the app should have accepted the form
But the app should have refused the form
Then the app should have accepted the form
```

Pattern: `/^the app should have (accepted|refused) the form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/svelte-step-definitions/then-the-app-should-have-accepted-the-form

### Then the form should have been sent without loading the page

How the last form the pack's steps submitted was sent: inside the page (an enhanced form, with JavaScript), or with a page load (without JavaScript, or a form the app does not enhance).

```gherkin
Then the form should have been sent without loading the page
Then the form should have been sent with a page load
And the form should have been sent without loading the page
But the form should have been sent with a page load
Then the form should have been sent without loading the page
```

Pattern: `/^the form should have been sent (without loading the page|with a page load)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/svelte-step-definitions/then-the-form-should-have-been-sent-without-loading-the-page

### When I follow the "Sverdle" link in the app

Follow a link of the app, by its name, and wait for the navigation to end: inside the app (a new address, the route announcer holding the new page's title, the page at rest), or with a whole page load (the new page loaded, and taken over by the app when it can be). The step first waits for the app to take the page over, as a click before then loads a whole page.

```gherkin
When I follow the "Sverdle" link in the app
When I follow the "About" link in the app
And I follow the "How to play" link in the app
When we follow the "Home" link in the app
When I follow the "Invoices" link in the app
```

Pattern: `/^(?:I |we )?follow the "([^"]*)" link in the app$/`

Docs: https://webship.co/docs/webship-js/2.0.x/svelte-step-definitions/when-i-follow-the-link-in-the-app

### When I go back in the app

Go back with the browser, and wait for the navigation to end, inside the app or with a whole page load, as following a link does.

```gherkin
When I go back in the app
And I go back in the app
When we go back in the app
Then I go back in the app
Given I go back in the app
```

Pattern: `/^(?:I |we )?go back in the app$/`

Docs: https://webship.co/docs/webship-js/2.0.x/svelte-step-definitions/when-i-go-back-in-the-app

### When I point at the "Sverdle" link

Rest the pointer on a link of the app, as a person does before clicking it, and wait for what it starts to end: an app can fetch the page the link goes to ahead of the click.

```gherkin
When I point at the "Sverdle" link
When I point at the "About" link
And I point at the "Home" link
When we point at the "How to play" link
When I point at the "Invoices" link
```

Pattern: `/^(?:I |we )?point at the "([^"]*)" link$/`

Docs: https://webship.co/docs/webship-js/2.0.x/svelte-step-definitions/when-i-point-at-the-link

### Then the last navigation should have stayed in the app

How the last navigation of the pack's steps ended: inside the app (the same document: the page did not load again, and what the page held in the browser stays), or with a whole page load.

```gherkin
Then the last navigation should have stayed in the app
Then the last navigation should have loaded a whole page
And the last navigation should have stayed in the app
But the last navigation should have loaded a whole page
Then the last navigation should have stayed in the app
```

Pattern: `/^the last navigation should have (stayed in the app|loaded a whole page)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/svelte-step-definitions/then-the-last-navigation-should-have-stayed-in-the-app

### Then the navigation should be announced as "Sverdle"

The route announcer, the live region the app keeps for screen readers, says the title of the page a navigation inside the app came to (matched exactly, then without regard to case, then from its start). The step waits for it.

```gherkin
Then the navigation should be announced as "Sverdle"
Then the navigation should be announced as "About"
And the navigation should be announced as "How to play Sverdle"
Then the navigation should be announced as "Home"
Then the navigation should be announced as "Invoices"
```

Pattern: `/^the navigation should be announced as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/svelte-step-definitions/then-the-navigation-should-be-announced-as

### Then the "Sverdle" link should mark the current page

A link marks the page a person is on (`aria-current="page"`, on the link or on the list item of the navigation that holds it): the link of the current page in a navigation. The step waits for it.

```gherkin
Then the "Sverdle" link should mark the current page
Then the "Home" link should mark the current page
And the "About" link should mark the current page
Then the "Invoices" link should mark the current page
Then the "Settings" link should mark the current page
```

Pattern: `/^the "([^"]*)" link should mark the current page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/svelte-step-definitions/then-the-link-should-mark-the-current-page

### Then I should be at the top of the page for the keyboard

Where the keyboard starts after a navigation inside the app: on the page itself, so the next Tab goes to the first thing of the new page, as after a page load. The route announcer's contract, with the title it says.

```gherkin
Then I should be at the top of the page for the keyboard
And I should be at the top of the page for the keyboard
Then we should be at the top of the page for the keyboard
But I should be at the top of the page for the keyboard
Then I should be at the top of the page for the keyboard
```

Pattern: `/^(?:I|we) should be at the top of the page for the keyboard$/`

Docs: https://webship.co/docs/webship-js/2.0.x/svelte-step-definitions/then-i-should-be-at-the-top-of-the-page-for-the-keyboard
