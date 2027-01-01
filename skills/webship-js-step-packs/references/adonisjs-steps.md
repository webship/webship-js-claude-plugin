# @webship-js/adonisjs-steps

> Source: @webship-js/adonisjs-steps 2.0.1 (npm, MIT), https://github.com/webship/adonisjs-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then I should be on a 404 page
- Then I should be on an error page with the status 500
- Then the page should not show the details of the error
- Then the debug page should name the error "The test app failed on purpose"
- When I send the form with "Sign in"
- When I send the form with "Log out" and an expired security token
- Then the form should have been sent back to me
- Then the field "Email" should show the error "The email field must be defined"
- Then the field "Email" should show no error
- Then the fields should show these errors:
- Then I should see the message "Invalid user credentials"
- Then the message "Invalid user credentials" should be shown only once
- Then the field "Email" should still hold "administrator@example.com"
- Then the form should have been sent without a full page reload
- When I open "/login"
- When I wait for the page to be ready
- Then the page should be rendered on the server
- Then the page should show the "dashboard" component
- Then the app should be served as a production build
- Then the link "Dashboard" should be marked as the current page
- When I follow the link "Create an account" without a full page reload
- Then every form of the page should carry a security token
- Given I am a logged in user with the "administrator" user
- When I log in as "administrator" with the login form
- When I log in with the email "editor@example.com" and the password "wrong-password"
- When I fill in the login form as "administrator"
- When I log out
- Then I should be logged in
- Then I should see the login form
- Then the page "/dashboard" should ask for a login
- Then the page "/login" should send me to "/"
- Given the session cookie of the app is called "app-session"
- Then the session cookie should be kept from scripts and sent over HTTPS only

Cucumber step definitions for apps built with AdonisJS, a pack for webship-js (Playwright and Cucumber): pages rendered on the server and pages drawn in the browser from the server's page object, each waited on until it is ready (drawn, its components started, no visit in flight), forms and the errors of the server's checks beside each field, the fields kept after a refusal, one-time messages, a form sent with an expired security token, the login, the logout and the pages that need a login or are only for visitors, the session cookie, the 404 and 500 pages, and the debug page of the development server, absent in production. Proven on the official starter kits (server-rendered, React and Vue), never waiting on a clock.

- Install: `npm install --save-dev @webship-js/adonisjs-steps`
- npm: https://www.npmjs.com/package/@webship-js/adonisjs-steps
- Source: https://github.com/webship/adonisjs-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions
- Load it: add `'node_modules/@webship-js/adonisjs-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (33)

### Then I should be on a 404 page

The page is a 404 page: the server answered the address with the status 404 (no route for it).

```gherkin
Then I should be on a 404 page
And I should be on a 404 page
Then we should be on a 404 page
But I should be on a 404 page
Then I should be on a "404" page
```

Pattern: `/^(I |we )*should be on a "?404"? page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/then-i-should-be-on-a-404-page

### Then I should be on an error page with the status 500

The page is an error page with a status: the status the server answered the page's address with.

```gherkin
Then I should be on an error page with the status 500
And I should be on an error page with the status 404
Then we should be on an error page with the status 500
But I should be on an error page with the status 403
Then I should be on an error page with the status code 500
```

Pattern: `/^(I |we )*should be on an error page with the status( code)* (\d{3})$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/then-i-should-be-on-an-error-page-with-the-status-500

### Then the page should not show the details of the error

The error page shows the details of the error (the development server's debug page, with the exception and its stack trace), or does not: a production build shows the app's own error page and never the details.

```gherkin
Then the page should not show the details of the error
Then the page should show the details of the error
And the page should not show the details of the error
But the page should not show the details of the error
And the page should show the details of the error
```

Pattern: `/^the page should( not)* show the details of the error$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/then-the-page-should-not-show-the-details-of-the-error

### Then the debug page should name the error "The test app failed on purpose"

The debug page of the development server names the error's message.

```gherkin
Then the debug page should name the error "The test app failed on purpose"
And the debug page should name the error "failed on purpose"
Then the debug page should name the error "Cannot read properties"
And the debug page should name the error "E_ROUTE_NOT_FOUND"
Then the debug page should name the error "The test app failed"
```

Pattern: `/^the debug page should name the error "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/then-the-debug-page-should-name-the-error

### When I send the form with "Sign in"

Press the button of a form and wait for the answer: the page the server sends next (a redirect after the form was taken, or the same page with the errors of its checks), loaded or drawn by a visit, and ready.

```gherkin
When I send the form with "Sign in"
And I send the form with "Create account"
When we send the form with "Sign in"
When I send the form with "Log out"
And we send the form with "Create account"
```

Pattern: `/^(I |we )*send the form with "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/when-i-send-the-form-with

### When I send the form with "Log out" and an expired security token

Send a form with a security token the server no longer accepts, as after a session that ran out in another tab: the hidden `_csrf` field of the form is changed, or, on a page drawn in the browser, the XSRF-TOKEN cookie its requests send back; then its button is pressed.

```gherkin
When I send the form with "Log out" and an expired security token
And I send the form with "Sign in" and an expired security token
When we send the form with "Log out" and an expired security token
When I send the form with "Create account" and an expired security token
And we send the form with "Sign in" and an expired security token
```

Pattern: `/^(I |we )*send the form with "([^"]+)" and an expired security token$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/when-i-send-the-form-with-and-an-expired-security-token

### Then the form should have been sent back to me

The page the form was sent from is shown again: the server refused it and sent the browser back (the errors of its checks, or a message).

```gherkin
Then the form should have been sent back to me
And the form should have been sent back to me
Then the form should have been sent back to us
But the form should have been sent back to me
And the form should have been sent back to us
```

Pattern: `/^the form should have been sent back to (?:me|us)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/then-the-form-should-have-been-sent-back-to-me

### Then the field "Email" should show the error "The email field must be defined"

A field shows an error of the server's checks: the text its `aria-describedby` names, or the error beside it in its own wrapper. The field must also be marked as invalid (`aria-invalid="true"`).

```gherkin
Then the field "Email" should show the error "The email field must be defined"
And the field "Password" should show the error "The password field must be defined"
Then the field "Email" should show the error "The email has already been taken"
And the field "Password" should show the error "at least 8 characters"
Then the field "Confirm password" should show the error "must be the same"
```

Pattern: `/^the field "([^"]+)" should show the error "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/then-the-field-should-show-the-error

### Then the field "Email" should show no error

A field shows no error of the server's checks, and is not marked as invalid.

```gherkin
Then the field "Email" should show no error
And the field "Password" should show no error
Then the field "Full name" should show no error
But the field "Email" should show no error
And the field "Full name" should show no error
```

Pattern: `/^the field "([^"]+)" should show no error$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/then-the-field-should-show-no-error

### Then the fields should show these errors:

The fields of the page that show an error are exactly the ones listed, each with its error (a table with the columns field and error).

```gherkin
Then the fields should show these errors:
And the fields should show these errors:
Then the fields should show these errors only:
But the fields should show these errors:
Then the fields should show these errors only:
```

Pattern: `/^the fields should show these errors( only)*:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/then-the-fields-should-show-these-errors

### Then I should see the message "Invalid user credentials"

A message of the page: an alert, a status message or a live region (a one-time message the server flashed to the next page, or a toast). A message that went away by itself after it was shown still counts.

```gherkin
Then I should see the message "Invalid user credentials"
And I should see the message "Invalid or expired CSRF token"
Then we should see the message "Invalid user credentials"
Then I should not see the message "Invalid user credentials"
But we should not see the message "Invalid or expired CSRF token"
```

Pattern: `/^(I |we )*should( not)* see the message "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/then-i-should-see-the-message

### Then the message "Invalid user credentials" should be shown only once

A one-time message is shown once: it is on the page now, and gone when the same address is opened again.

```gherkin
Then the message "Invalid user credentials" should be shown only once
And the message "Invalid or expired CSRF token" should be shown only once
Then the message "Invalid user credentials" should be shown just once
But the message "Invalid or expired CSRF token" should be shown just once
And the message "Invalid user credentials" should be shown only once
```

Pattern: `/^the message "([^"]+)" should be shown (?:only|just) once$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/then-the-message-should-be-shown-only-once

### Then the field "Email" should still hold "administrator@example.com"

A field kept what was typed in it when the server sent the form back (the old input), or is empty: a password field is never filled in again.

```gherkin
Then the field "Email" should still hold "administrator@example.com"
And the field "Full name" should still hold "Example Person"
Then the field "Password" should be empty again
And the field "Confirm password" should be empty again
But the field "Email" should still hold "editor@example.com"
```

Pattern: `/^the field "([^"]+)" should (?:still hold "([^"]*)"|(be empty again))$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/then-the-field-should-still-hold

### Then the form should have been sent without a full page reload

The form was sent the way the page sends it: in the background by a visit of the app's router (the document stays), or by the browser itself (a new document).

```gherkin
Then the form should have been sent without a full page reload
Then the form should have been sent with a full page reload
And the last form should have been sent without a full page reload
And the last form should have been sent with a full page reload
But the form should have been sent with a full page reload
```

Pattern: `/^the( last)* form should have been sent (without|with) a full page reload$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/then-the-form-should-have-been-sent-without-a-full-page-reload

### When I open "/login"

Open an address of the app (a path, or a full address) and wait until the page is ready: loaded, drawn, its components started and no visit in flight.

```gherkin
When I open "/login"
Given I open "/"
When we open "/signup"
And I open "/dashboard"
Given we open "/nowhere"
```

Pattern: `/^(I |we )*open "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/when-i-open

### When I wait for the page to be ready

Wait until the page is ready: loaded, drawn (a page drawn in the browser), its components started (a page rendered on the server) and no visit waiting for the server. Fails with what the page was still doing.

```gherkin
When I wait for the page to be ready
And I wait for the page to be ready
When we wait for the page to be ready
Then I wait for the page to be ready
Given we wait for the page to be ready
```

Pattern: `/^(I |we )*wait for the page to be ready$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/when-i-wait-for-the-page-to-be-ready

### Then the page should be rendered on the server

Where the page was made: rendered on the server (the server's answer holds the page's words), or drawn in the browser from the page object the server sent (the server's answer holds an empty element and the page object).

```gherkin
Then the page should be rendered on the server
Then the page should be drawn in the browser
And the page should be rendered on the server
But the page should be drawn in the browser
Then the page should be rendered only in the browser
```

Pattern: `/^the page should be (rendered on the server|drawn in the browser|rendered only in the browser)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/then-the-page-should-be-rendered-on-the-server

### Then the page should show the "dashboard" component

The page object of a page drawn in the browser names this component (the page of the app's front end the server chose), as in "auth/login".

```gherkin
Then the page should show the "dashboard" component
And the page should show the "auth/login" component
Then the page should show the "errors/not_found" component
But the page should not show the "auth/login" component
Then the page should show the "home" component
```

Pattern: `/^the page should( not)* show the "([^"]+)" component$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/then-the-page-should-show-the-component

### Then the app should be served as a production build

How the app is served: as a production build (no development server's client on the page, no debug page), or by the development server (its client is on the page, or the page is its debug page).

```gherkin
Then the app should be served as a production build
Then the app should be served by the development server
And the app should be served as a production build
But the app should be served as a production build
And the app should be served by the development server
```

Pattern: `/^the app should be served (as a production build|by the development server)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/then-the-app-should-be-served-as-a-production-build

### Then the link "Dashboard" should be marked as the current page

A link is marked as the link of the page the browser shows (`aria-current="page"`), as a person sees it in the navigation.

```gherkin
Then the link "Dashboard" should be marked as the current page
And the link "Dashboard" should be marked as the current page
Then the link "Sign in" should not be marked as the current page
But the link "Create an account" should not be marked as the current page
Then the link "Dashboard" should not be marked as the current page
```

Pattern: `/^the link "([^"]+)" should( not)* be marked as the current page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/then-the-link-should-be-marked-as-the-current-page

### When I follow the link "Create an account" without a full page reload

Follow a link and wait for the next page, then check how it came: drawn in the browser by a visit (the document stays) or loaded as a new document.

```gherkin
When I follow the link "Create an account" without a full page reload
When I follow the link "Sign in" with a full page reload
And we follow the link "Dashboard" without a full page reload
When I follow the link "Get started" with a full page reload
And I follow the link "Create an account" with a full page reload
```

Pattern: `/^(I |we )*follow the link "([^"]+)" (without|with) a full page reload$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/when-i-follow-the-link-without-a-full-page-reload

### Then every form of the page should carry a security token

Every form of the page that changes data (its method is not GET) carries the security token the server checks: a hidden `_csrf` field, or, for a page drawn in the browser, the XSRF-TOKEN cookie its requests send back.

```gherkin
Then every form of the page should carry a security token
And every form of the page should carry a security token
Then each form of the page should carry a security token
But every form of the page should carry a security token
And each form of the page should carry a security token
```

Pattern: `/^(?:every|each) form of the page should carry a security token$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/then-every-form-of-the-page-should-carry-a-security-token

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

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/given-i-am-a-logged-in-user-with-the-user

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

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/when-i-log-in-as-with-the-login-form

### When I log in with the email "editor@example.com" and the password "wrong-password"

Log in with an email (or a user name) and a password as written: for the refusals of the login form (a wrong password, an unknown account). The browser ends where the app sends it: the login page with its message, or the page after a login.

```gherkin
When I log in with the email "editor@example.com" and the password "wrong-password"
And I log in with the email "nobody@example.com" and the password "wrong-password"
When we log in with the email "editor@example.com" and the password "not-the-password"
When I log in with the user name "editor@example.com" and the password "wrong-password"
And we log in with the username "nobody@example.com" and the password "nothing"
```

Pattern: `/^(I |we )*log in with the (?:email|user ?name) "([^"]*)" and the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/when-i-log-in-with-the-email-and-the-password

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

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/when-i-fill-in-the-login-form-as

### When I log out

Log out with the logout button of the page (the form that posts to `worldParameters.session.logoutPath`, /logout); on a page without one, the page only a signed-in account may open is opened first. Then the session must be over.

```gherkin
When I log out
And I log out
When we log out
Then I log out
Given I log out
```

Pattern: `/^(I |we )*log out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/when-i-log-out

### Then I should be logged in

Whether a session is open, as the app answers it: a page only a signed-in account may open (`worldParameters.session.homePath`, /dashboard) opens with a logout button, read in a page of its own with the same cookies. With an account, the page (its page object's user, or its words) names it.

```gherkin
Then I should be logged in
Then I should not be logged in
Then I should be logged in as "administrator"
And we should be logged in as "editor"
But I should not be logged in
```

Pattern: `/^(I |we )*should( not)* be logged in(?: as "([^"]+)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/then-i-should-be-logged-in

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

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/then-i-should-see-the-login-form

### Then the page "/dashboard" should ask for a login

A page that needs a login sends a visitor to the login page.

```gherkin
Then the page "/dashboard" should ask for a login
And the page "/dashboard" should ask for a login
Then the page "/dashboard" should not ask for a login
But the page "/" should not ask for a login
Then the page "/signup" should not ask for a login
```

Pattern: `/^the page "([^"]+)" should( not)* ask for a login$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/then-the-page-should-ask-for-a-login

### Then the page "/login" should send me to "/"

A page opened sends the browser to another address (a redirect of the app), as a page only for visitors does to a signed-in account.

```gherkin
Then the page "/login" should send me to "/"
And the page "/signup" should send me to "/"
Then the page "/dashboard" should send me to "/login"
Then the page "/login" should send us to "/"
But the page "/signup" should send us to "/"
```

Pattern: `/^the page "([^"]+)" should send (?:me|us) to "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/then-the-page-should-send-me-to

### Given the session cookie of the app is called "app-session"

Name the session cookie of the app for the rest of the scenario, when it is not the one cucumber.js names (`worldParameters.session.cookieName`).

```gherkin
Given the session cookie of the app is called "app-session"
And the session cookie of the app is called "session"
Given the session cookie of the app is called "shop-session"
And the session cookie of the app is called "app-session"
Given the session cookie of the app is called "my-app-session"
```

Pattern: `/^the session cookie of the app is called "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/given-the-session-cookie-of-the-app-is-called

### Then the session cookie should be kept from scripts and sent over HTTPS only

The session cookie (`worldParameters.session.cookieName`, adonis-session) is kept from the page's scripts (HttpOnly), sent over HTTPS only (Secure) and not sent with requests from other sites (SameSite Lax or Strict).

```gherkin
Then the session cookie should be kept from scripts and sent over HTTPS only
And the session cookie should be kept from scripts and sent over HTTPS only
Then the session cookie should be kept from scripts
And the session cookie should be sent over HTTPS only
But the session cookie should be kept from scripts
```

Pattern: `/^the session cookie should be (kept from scripts and sent over HTTPS only|kept from scripts|sent over HTTPS only)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adonisjs-step-definitions/then-the-session-cookie-should-be-kept-from-scripts-and-sent-over-https-only
