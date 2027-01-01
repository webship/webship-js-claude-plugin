# @webship-js/react-router-steps

> Source: @webship-js/react-router-steps 2.0.1 (npm, MIT), https://github.com/webship/react-router-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then I should be on a 404 page
- Then I should be on an error page with the status 500
- Then the error page should show "Oops!"
- Then the page should not show the details of the error
- Then the error should have been caught by the "root" route
- When I send the form with "Save"
- When I press "Add to favorites" without leaving the page
- When I start to press "Add to favorites"
- Then the form should have been sent without a full page reload
- Then the form should not have been sent
- Then the server should have refused the form with the status 400
- Then the field "Twitter" should show the error "A Twitter handle starts with @."
- Then I should see the message "Contact saved."
- Then the message "Contact saved." should be shown only once
- When I type "exam" into the field "Search contacts"
- When I click the link "About" without a full page reload
- When I go back without a full page reload
- Then the link "Ivy Example" should be marked as the current page
- Given the server's answers are held back
- When the server's answers come through
- When I start to follow the link "Ivy Example"
- Then the link "Ivy Example" should be pending
- Then the page should be waiting for the server
- When I wait for the page to finish loading
- Then a part of the page should show its loading state
- Then the last change of the address should add a history entry
- When I wait for the page to be ready
- Then I should see a hydrated page
- Then there should be no hydration errors
- Then the site should be served as a production build
- Then the page should run on the release "8"
- Then the page should be rendered on the server
- Then the page should be prerendered
- Given I am a logged in user with the "administrator" user
- When I log in as "administrator" with the login form
- When I log in with the username "editor" and the password "wrong-password"
- When I fill in the login form as "administrator"
- When I log out
- Then I should be logged in as "administrator"
- Then I should see the login form
- Then the login form should send me back to "/contacts/ivy-example/edit"

Cucumber step definitions for apps built with React Router in framework mode (the successor of Remix), a pack for webship-js (Playwright and Cucumber): hydration and client-side navigation, active and pending links, loaders and their pending states, forms and actions with their validation errors and redirects, fetchers and optimistic changes, search forms that keep the address in step, one-time messages, the error pages (404 and 500, development details absent in production), pre-rendered pages and a login with a cookie session, each step waiting on the router's own state, never on a clock.

- Install: `npm install --save-dev @webship-js/react-router-steps`
- npm: https://www.npmjs.com/package/@webship-js/react-router-steps
- Source: https://github.com/webship/react-router-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions
- Load it: add `'node_modules/@webship-js/react-router-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (41)

### Then I should be on a 404 page

The page is the app's 404 page: the router has an error with the status 404 (no route for the address, or a loader that threw a 404 for a record that is not there), or the server answered the document with 404.

```gherkin
Then I should be on a 404 page
And I should be on a 404 page
Then we should be on a 404 page
But I should be on a 404 page
Then I should be on a "404" page
```

Pattern: `/^(I |we )*should be on a "?404"? page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/then-i-should-be-on-a-404-page

### Then I should be on an error page with the status 500

The page is an error page with a status: the router's error, or the status of the document (500 for an error a loader threw).

```gherkin
Then I should be on an error page with the status 500
And I should be on an error page with the status 404
Then we should be on an error page with the status 500
But I should be on an error page with the status 403
Then I should be on an error page with the status code 500
```

Pattern: `/^(I |we )*should be on an error page with the status( code)* (\d{3})$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/then-i-should-be-on-an-error-page-with-the-status-500

### Then the error page should show "Oops!"

Words the error page shows (its heading or its text).

```gherkin
Then the error page should show "Oops!"
And the error page should show "An unexpected error occurred."
Then the error page should show "The requested page could not be found."
But the error page should show "404"
And the error page should show "Oops!"
```

Pattern: `/^the error page should show "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/then-the-error-page-should-show

### Then the page should not show the details of the error

The details of an error (its message and its stack trace) on the error page: shown by the development server, never in production, where the page says only that an error happened.

```gherkin
Then the page should not show the details of the error
Then the page should show the details of the error
And the page should not show the details of the error
But the page should not show the details of the error
And the page should show the details of the error
```

Pattern: `/^the page should( not)* show the details of the error$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/then-the-page-should-not-show-the-details-of-the-error

### Then the error should have been caught by the "root" route

The route whose error boundary caught the error: its id in the app's routes ("root", "routes/contact", …).

```gherkin
Then the error should have been caught by the "root" route
And the error should have been caught by the "root" route
Then the error should have been caught by the "routes/contact" route
But the error should have been caught by the "layouts/sidebar" route
Then the error should be caught by the "root" route
```

Pattern: `/^the error should (?:have been|be) caught by the "([^"]+)" route$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/then-the-error-should-have-been-caught-by-the-route

### When I send the form with "Save"

Press a button of a form and wait for the form's answer: the action's answer, a redirect and the new page, or the page's data loaded again. A confirmation the app asks for is answered as the scenario said before ("I will accept the next dialog"); a form the app did not send is no failure here ("the form should not have been sent" says so).

```gherkin
When I send the form with "Save"
And I send the form with "Log in"
When we send the form with "Save"
When I send the form with "Delete"
And we send the form with "New"
```

Pattern: `/^(I |we )*send the form with "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/when-i-send-the-form-with

### When I press "Add to favorites" without leaving the page

Press a button of a form sent in the background (the router's fetcher): the page stays where it is, and the step waits until the form's answer has come and the page's data was loaded again.

```gherkin
When I press "Add to favorites" without leaving the page
And I press "Remove from favorites" without leaving the page
When we press "Add to favorites" without leaving the page
Then I press "Remove from favorites" without leaving the page
And we press "Remove from favorites" without leaving the page
```

Pattern: `/^(I |we )*press "([^"]+)" without leaving the page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/when-i-press-without-leaving-the-page

### When I start to press "Add to favorites"

Press a button and do not wait for the answer: the scenario looks at the page while the form is on its way (an optimistic change, a busy button), with the server's answers held back.

```gherkin
When I start to press "Add to favorites"
And I start to press "Remove from favorites"
When we start to press "Save"
When I start to press "Log in"
And we start to press "Add to favorites"
```

Pattern: `/^(I |we )*start to press "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/when-i-start-to-press

### Then the form should have been sent without a full page reload

The last form went to the server on the client: no new document was loaded for it (the router sent it with fetch and drew the answer itself).

```gherkin
Then the form should have been sent without a full page reload
And the form should have been sent without a full page reload
But the form should have been sent without a full page reload
Then the last form should have been sent without a full page reload
And the last form should have been sent without a full page reload
```

Pattern: `/^the( last)* form should have been sent without a full page reload$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/then-the-form-should-have-been-sent-without-a-full-page-reload

### Then the form should not have been sent

The last form was not sent: no request went to the server for it (a confirmation dismissed, a check of the page that stopped it).

```gherkin
Then the form should not have been sent
And the form should not have been sent
But the form should not have been sent
Then the last form should not have been sent
And the last form should not have been sent
```

Pattern: `/^the( last)* form should not have been sent$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/then-the-form-should-not-have-been-sent

### Then the server should have refused the form with the status 400

The server refused the last form with a status (a 400 for the errors of a form's checks): the status of the last answer of an action.

```gherkin
Then the server should have refused the form with the status 400
And the server should have refused the form with the status 400
Then the server should have refused the form with the status 422
But the server should have refused the form with the status 400
And the server should have refused the last form with the status 400
```

Pattern: `/^the server should have refused the( last)* form with the status (\d{3})$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/then-the-server-should-have-refused-the-form-with-the-status-400

### Then the field "Twitter" should show the error "A Twitter handle starts with @."

The error the form's checks wrote beside a field (found by its label): the element the field names with aria-describedby or aria-errormessage, else the first error the form shows after the field and before the next field.

```gherkin
Then the field "Twitter" should show the error "A Twitter handle starts with @."
And the field "Avatar URL" should show the error "An avatar URL starts with https://."
Then the field "Username:" should show the error "Enter your username."
And the field "Password:" should show the error "Enter your password."
Then the field "First name" should show the error "Enter a first or a last name."
```

Pattern: `/^the field "([^"]+)" should show the error "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/then-the-field-should-show-the-error

### Then I should see the message "Contact saved."

A message of the page: an alert, a status message or a live region, as an app announces what happened (the one-time message after a form, the error of a login).

```gherkin
Then I should see the message "Contact saved."
Then I should see the message "Invalid username/password"
And I should see the message "Contact deleted."
Then we should see the message "Contact saved."
But I should not see the message "Contact saved."
```

Pattern: `/^(I |we )*should( not)* see the message "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/then-i-should-see-the-message

### Then the message "Contact saved." should be shown only once

A one-time message: the page shows it, and once the page is loaded again it is gone (the server keeps it in the session for one page only).

```gherkin
Then the message "Contact saved." should be shown only once
And the message "Contact deleted." should be shown only once
Then the message "Contact deleted." should be shown only once
But the message "Contact saved." should be shown only once
And the message "Contact saved." should be shown just once
```

Pattern: `/^the message "([^"]+)" should be shown (?:only|just) once$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/then-the-message-should-be-shown-only-once

### When I type "exam" into the field "Search contacts"

Type into a field key by key, as a person does, after what it holds, and wait until the page is ready: a field that sends its form on each change (a search box) has its last answer drawn.

```gherkin
When I type "exam" into the field "Search contacts"
And I type "ple" into the field "Search contacts"
When we type "Ivy" into the field "Search contacts"
When I type "Oak" into the field "Search contacts"
And we type "x" into the field "Search contacts"
```

Pattern: `/^(I |we )*type "([^"]*)" into the field "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/when-i-type-into-the-field

### When I click the link "About" without a full page reload

Follow a link the way a person does, and check that the app moved to its page on the client: the document stays the same, only the page's data is loaded. Waits until the new page is ready.

```gherkin
When I click the link "About" without a full page reload
When I follow the link "Ivy Example" without a full page reload
And I click the link "Ivy Example" without a full page reload
When we click the link "About" without a full page reload
And we follow the link "Oak Example" without a full page reload
```

Pattern: `/^(I |we )*(?:click|follow) the link "([^"]+)" without a full page reload$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/when-i-click-the-link-without-a-full-page-reload

### When I go back without a full page reload

Go back one page in the history, and check that the app showed the earlier page on the client, with no new document.

```gherkin
When I go back without a full page reload
And I go back without a full page reload
When we go back without a full page reload
Then I go back without a full page reload
And we go back without a full page reload
```

Pattern: `/^(I |we )*go back without a full page reload$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/when-i-go-back-without-a-full-page-reload

### Then the link "Ivy Example" should be marked as the current page

The link to the page the browser shows is marked as the current page (aria-current="page", which the router's navigation links set). With "not", it is not.

```gherkin
Then the link "Ivy Example" should be marked as the current page
Then the link "Oak Example" should not be marked as the current page
And the link "Ivy Example" should be marked as the current page
But the link "Ivy Example" should not be marked as the current page
And the link "Elm Example" should be marked as the current page
```

Pattern: `/^the link "([^"]+)" should( not)* be marked as the current page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/then-the-link-should-be-marked-as-the-current-page

### Given the server's answers are held back

Hold back the server's answers for a page's data and for forms, so a scenario can look at the page while it waits (a pending link, a loading state, an optimistic change). "When the server's answers come through" lets them go.

```gherkin
Given the server's answers are held back
And the server's answers are held back
When the server's answers are held back
Given the answers of the server are held back
And the answers of the server are held back
```

Pattern: `/^the (?:server's answers|answers of the server) are held back$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/given-the-server-s-answers-are-held-back

### When the server's answers come through

Let the server's answers held back come through, and wait until the page is ready again.

```gherkin
When the server's answers come through
And the server's answers come through
Then the server's answers come through
When the answers of the server come through
And the answers of the server come through
```

Pattern: `/^the (?:server's answers|answers of the server) come through$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/when-the-server-s-answers-come-through

### When I start to follow the link "Ivy Example"

Start to follow a link and do not wait for its page: the scenario looks at the page while the new page loads (with the server's answers held back).

```gherkin
When I start to follow the link "Ivy Example"
And I start to follow the link "Oak Example"
When we start to follow the link "Ivy Example"
When I start to click the link "About"
And we start to click the link "Elm Example"
```

Pattern: `/^(I |we )*start to (?:follow|click) the link "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/when-i-start-to-follow-the-link

### Then the link "Ivy Example" should be pending

A link whose page is loading: the router is on its way to the link's address. With "not", it is not (the router is idle, or on its way elsewhere).

```gherkin
Then the link "Ivy Example" should be pending
Then the link "Oak Example" should not be pending
And the link "Ivy Example" should be pending
But the link "Elm Example" should not be pending
And the link "Oak Example" should be pending
```

Pattern: `/^the link "([^"]+)" should( not)* be pending$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/then-the-link-should-be-pending

### Then the page should be waiting for the server

The page waits for the server: a navigation or a form of the page has not had its answer yet.

```gherkin
Then the page should be waiting for the server
And the page should be waiting for the server
Then the page should not be waiting for the server
But the page should not be waiting for the server
Then the page should still be waiting for the server
```

Pattern: `/^the page should( not)*( still)* be waiting for the server$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/then-the-page-should-be-waiting-for-the-server

### When I wait for the page to finish loading

Wait until the page has finished loading: the router idle, no form waiting.

```gherkin
When I wait for the page to finish loading
And I wait for the page to finish loading
When we wait for the page to finish loading
Then I wait for the page to finish loading
And we wait for the page to finish loading
```

Pattern: `/^(I |we )*wait for the page to finish loading$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/when-i-wait-for-the-page-to-finish-loading

### Then a part of the page should show its loading state

A part of the page shows its loading state: an element marked busy (aria-busy="true") or carrying the class "loading". With "no part", none does.

```gherkin
Then a part of the page should show its loading state
Then no part of the page should show its loading state
And a part of the page should show its loading state
But no part of the page should show its loading state
Then the "#detail" part of the page should show its loading state
```

Pattern: `/^(a|no|the) (?:"([^"]+)" )?part of the page should show its loading state$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/then-a-part-of-the-page-should-show-its-loading-state

### Then the last change of the address should add a history entry

How the address bar changed last: a new entry of the history (a push), or the last entry replaced (a search box that keeps the address in step with what a person types, without filling the history).

```gherkin
Then the last change of the address should add a history entry
Then the last change of the address should replace the history entry
And the last change of the address should add a history entry
And the last change of the address should replace the history entry
But the last change of the address should replace the history entry
```

Pattern: `/^the last change of the address should (add|replace) (?:a|the) history entry$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/then-the-last-change-of-the-address-should-add-a-history-entry

### When I wait for the page to be ready

Wait until the page is ready: loaded and hydrated, its router idle (no navigation, no reload of its data) and no form of the page waiting for the server. Fails with what the page was still doing when the time ran out.

```gherkin
When I wait for the page to be ready
And I wait for the page to be ready
When we wait for the page to be ready
Then I wait for the page to be ready
Given we wait for the page to be ready
```

Pattern: `/^(I |we )*wait for the page to be ready$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/when-i-wait-for-the-page-to-be-ready

### Then I should see a hydrated page

The app has taken the server's HTML over: the framework's router is on the page and React's fiber is on the <body>. With "not", the page still shows only the server's HTML.

```gherkin
Then I should see a hydrated page
Then we should see a hydrated page
And I should see a hydrated page
Then I should not see a hydrated page
But we should not see a hydrated page
```

Pattern: `/^(I |we )*should( not)* see a hydrated page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/then-i-should-see-a-hydrated-page

### Then there should be no hydration errors

No hydration error in the browser console: the HTML of the server and the first render in the browser are the same.

```gherkin
Then there should be no hydration errors
And there should be no hydration errors
Then there should be no hydration error
But there should be no hydration errors
Then there should be no hydration errors on the page
```

Pattern: `/^there should be no hydration errors?( on the page)*$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/then-there-should-be-no-hydration-errors

### Then the site should be served as a production build

How the app is served: as a production build, or by the development server (its live-reload client is on the page).

```gherkin
Then the site should be served as a production build
Then the site should be served by the development server
And the site should be served as a production build
And the site should be served by the development server
But the site should be served as a production build
```

Pattern: `/^the site should be served (as a production build|by the development server)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/then-the-site-should-be-served-as-a-production-build

### Then the page should run on the release "8"

The page runs on a release line of the framework: its major version, as the page says it (window.__reactRouterVersion).

```gherkin
Then the page should run on the release "8"
Then the page should run on the release "7"
And the page should run on the release "8"
But the page should run on the release "7"
Then the page should run on the release line "8"
```

Pattern: `/^the page should run on the release( line)* "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/then-the-page-should-run-on-the-release

### Then the page should be rendered on the server

The page was rendered on the server: the document the server sent already held the page's content, and the app runs with server rendering on. With "only in the browser", the app is a single-page app.

```gherkin
Then the page should be rendered on the server
Then the page should be rendered only in the browser
And the page should be rendered on the server
But the page should be rendered on the server
And the page should be rendered only in the browser
```

Pattern: `/^the page should be rendered (on the server|only in the browser)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/then-the-page-should-be-rendered-on-the-server

### Then the page should be prerendered

The page was pre-rendered at build time: the server sent it as a file of the build (an answer with the Last-Modified header of a file), not a page rendered for this request.

```gherkin
Then the page should be prerendered
Then the page should not be prerendered
And the page should be prerendered
But the page should not be prerendered
Then the page should be pre-rendered
```

Pattern: `/^the page should( not)* be pre-?rendered$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/then-the-page-should-be-prerendered

### Given I am a logged in user with the "administrator" user

Log in as an account of the users registry (`worldParameters.users` in cucumber.js), by its handle. An account that logged in earlier in the run takes its session over; otherwise the step logs in through the login form.

```gherkin
Given I am a logged in user with the "administrator" user
Given we are a logged in user with the "editor" user
Given I am a logged in user with "administrator"
And I am a logged in user with the "editor" user
Given we are a logged in user with the "administrator" user
```

Pattern: `/^(I am |we are )*a logged in user with( the)* "([^"]*)"( user)*$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/given-i-am-a-logged-in-user-with-the-user

### When I log in as "administrator" with the login form

Log in through the login form as an account of the users registry, always through the form (no session taken over), and check the app let it in.

```gherkin
When I log in as "administrator" with the login form
And I log in as "editor" with the login form
When we log in as "administrator" with the login form
Then I log in as "editor" with the login form
And we log in as "administrator" with the login form
```

Pattern: `/^(I |we )*log in as "([^"]+)" with the login form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/when-i-log-in-as-with-the-login-form

### When I log in with the username "editor" and the password "wrong-password"

Log in with a user name and a password as written: for the refusals of the login form (a wrong password, an unknown user). The browser ends where the app sends it: the login page with its message, or the page after a login.

```gherkin
When I log in with the username "editor" and the password "wrong-password"
And I log in with the username "nobody" and the password "wrong-password"
When we log in with the username "editor" and the password "not-the-password"
When I log in with the user name "editor" and the password "wrong-password"
And we log in with the user name "nobody" and the password "nothing"
```

Pattern: `/^(I |we )*log in with the user ?name "([^"]*)" and the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/when-i-log-in-with-the-username-and-the-password

### When I fill in the login form as "administrator"

Fill in the login form as an account of the users registry and do not send it: a scenario then presses the button itself, or looks at the form.

```gherkin
When I fill in the login form as "administrator"
And I fill in the login form as "editor"
When we fill in the login form as "administrator"
Given I fill in the login form as "editor"
And we fill in the login form as "editor"
```

Pattern: `/^(I |we )*fill in the login form as "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/when-i-fill-in-the-login-form-as

### When I log out

Log out: open the logout page and confirm there (the form of its button), then wait for the page the app sends the browser to.

```gherkin
When I log out
And I log out
When we log out
Then I log out
Given I log out
```

Pattern: `/^(I |we )*log out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/when-i-log-out

### Then I should be logged in as "administrator"

Who is signed in, as the page says it (the part of the page at `worldParameters.session.selector`, #session): an account of the users registry by its handle (its name is on the page), anyone, or no one.

```gherkin
Then I should be logged in as "administrator"
Then I should be logged in
Then I should not be logged in
And we should be logged in as "editor"
But I should not be logged in
```

Pattern: `/^(I |we )*should( not)* be logged in(?: as "([^"]+)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/then-i-should-be-logged-in-as

### Then I should see the login form

The login form is on the page: a visible form with a password field.

```gherkin
Then I should see the login form
And I should see the login form
Then we should see the login form
But I should see the login form
Then I should not see the login form
```

Pattern: `/^(I |we )*should( not)* see the login form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/then-i-should-see-the-login-form

### Then the login form should send me back to "/contacts/ivy-example/edit"

The login form sends a person back to an address after the login: the address it was opened for (its redirectTo field or parameter).

```gherkin
Then the login form should send me back to "/contacts/ivy-example/edit"
And the login form should send me back to "/"
Then the login form should send us back to "/contacts/ivy-example/edit"
But the login form should send me back to "/"
And the login form should send us back to "/about"
```

Pattern: `/^the login form should send (?:me|us) back to "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/react-router-step-definitions/then-the-login-form-should-send-me-back-to
