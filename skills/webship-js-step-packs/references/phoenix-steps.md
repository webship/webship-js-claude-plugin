# @webship-js/phoenix-steps

> Source: @webship-js/phoenix-steps 2.0.2 (npm, MIT), https://github.com/webship/phoenix-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then I should be on a 404 page
- Then I should be on an error page with the status 500
- Then the page should not show the details of the error
- Then the debug page should name the error "The test app failed on purpose"
- When I send the form with "Save Product"
- When I use the link "Log out" with an expired security token
- When I change the field "Name" to ""
- Then the form should have been sent back to me
- Then the field "Name" should show the error "can't be blank"
- Then the field "Name" should show no error
- Then the fields should show these errors:
- Then I should see the message "Product created successfully"
- Then the message "Product created successfully" should be shown only once
- When I close the message "Product created successfully"
- Then the field "Email" should still hold "administrator@example.com"
- Then the form should have been sent without a full page reload
- When I open "/users/log-in"
- When I wait for the page to be ready
- Then the page should be a live page
- Then the page should be connected to the server
- When the page loses its connection to the server
- Then the app should be served as a production build
- Then the development tools should not be served
- When I follow the link "New Product" without a full page reload
- Then every form of the page should carry a security token
- Then the page should say that it lost its connection
- Then the list should show the record "Webship test product"
- When I open the record "Webship test product"
- When I press "Edit" in the record "Webship test product"
- Given I open "/products" in a second page
- When I switch to the second page
- Then the page should not have been loaded again
- Given I note the page as it is now
- Given I am a logged in user with the "administrator" user
- When I log in as "administrator" with the login form
- When I log in with the email "editor@example.com" and the password "wrong-password"
- When I fill in the login form as "administrator"
- When I log out
- Then I should be logged in
- Then I should see the login form
- Then the page "/products" should ask for a login
- Then the page "/users/register" should send me to "/"
- Given the session cookie of the app is called "app-session"
- Then the session cookie should be kept from scripts and sent over HTTPS only
- When I ask for a login link for "editor"
- Then an email with the subject "Log in instructions" should be sent to "editor"
- Then no email should be sent to "nobody@example.com"
- When I follow the link of the latest email to "editor"
- Then the login should be remembered on this device

Cucumber step definitions for apps built with Phoenix, a pack for webship-js (Playwright and Cucumber): live pages waited on until their socket is connected and no event is waiting for the server, forms checked as they are typed in and sent, the errors beside each field, the flash messages, the login with a password and with a link sent by email, the logout, the pages that need a login or a recent login, the security token of every form, the session cookie, the records of a generated list (new, edit, show, delete), the 404 and 500 pages, and the debug page and dashboard of the development server, absent in production. Proven on the official generators (the authentication and a live list), never waiting on a clock.

- Install: `npm install --save-dev @webship-js/phoenix-steps`
- npm: https://www.npmjs.com/package/@webship-js/phoenix-steps
- Source: https://github.com/webship/phoenix-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions
- Load it: add `'node_modules/@webship-js/phoenix-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (49)

### Then I should be on a 404 page

The page is a 404 page: the server answered the address with the status 404 (no route for it).

```gherkin
Then I should be on a 404 page
And I should be on a 404 page
Then we should be on a 404 page
But I should be on a 404 page
Then I should be on a "404" page
```

Pattern: `/^(?:I |we )*should be on a "?404"? page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/then-i-should-be-on-a-404-page

### Then I should be on an error page with the status 500

The page is an error page with a status: the status the server answered the page's address with.

```gherkin
Then I should be on an error page with the status 500
And I should be on an error page with the status 404
Then we should be on an error page with the status 500
But I should be on an error page with the status 403
Then I should be on an error page with the status code 500
```

Pattern: `/^(?:I |we )*should be on an error page with the status(?: code)* (\d{3})$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/then-i-should-be-on-an-error-page-with-the-status-500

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

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/then-the-page-should-not-show-the-details-of-the-error

### Then the debug page should name the error "The test app failed on purpose"

The debug page of the development server names the error: its exception and its message.

```gherkin
Then the debug page should name the error "The test app failed on purpose"
And the debug page should name the error "failed on purpose"
Then the debug page should name the error "RuntimeError"
And the debug page should name the error "ArgumentError"
Then the debug page should name the error "The test app failed"
```

Pattern: `/^the debug page should name the error "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/then-the-debug-page-should-name-the-error

### When I send the form with "Save Product"

Press the button of a form and wait for the answer: the page the server sends next (after the form was taken, or the same page with the errors of its checks), or the answer of the live page, and the page ready.

```gherkin
When I send the form with "Save Product"
And I send the form with "Log in and stay logged in"
When we send the form with "Create an account"
When I send the form with "Log in with email"
And we send the form with "Log me in only this time"
```

Pattern: `/^(?:I |we )*send the form with "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/when-i-send-the-form-with

### When I use the link "Log out" with an expired security token

Send a form, or use a link that sends a DELETE or a POST, with a security token the server no longer accepts, as after a session that ran out in another tab. The page is left as it is: the token is changed in the request the browser sends (its `_csrf_token` parameter), once, then the control is pressed and the answer waited for.

```gherkin
When I use the link "Log out" with an expired security token
When I send the form with "Save Product" and an expired security token
And we use the link "Log out" with an expired security token
When I send the form with "Log in and stay logged in" and an expired security token
And I send the form with "Create an account" and an expired security token
```

Pattern: `/^(?:I |we )*(?:send the form with "([^"]+)" and|use the link "([^"]+)" with) an expired security token$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/when-i-use-the-link-with-an-expired-security-token

### When I change the field "Name" to ""

Change a field the way a person types in it (key by key, webship-js's typeLocator), and wait for the live page to check it: the page sends the form's fields to the server on every change, and the server answers with the errors of its checks. On a page that is not live the field is only typed in.

```gherkin
When I change the field "Name" to ""
And I change the field "Price" to "-1"
When we change the field "Email" to "not an email"
When I change the field "Name" to "Webship test product"
And we change the field "Password" to "short"
```

Pattern: `/^(?:I |we )*change the field "([^"]+)" to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/when-i-change-the-field-to

### Then the form should have been sent back to me

The page the form was sent from is shown again: the server refused the form (the errors of its checks, or a message) and the browser is still where it was.

```gherkin
Then the form should have been sent back to me
And the form should have been sent back to me
Then the form should have been sent back to us
But the form should have been sent back to me
And the form should have been sent back to us
```

Pattern: `/^the form should have been sent back to (?:me|us)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/then-the-form-should-have-been-sent-back-to-me

### Then the field "Name" should show the error "can't be blank"

A field shows an error of the server's checks: the text its `aria-describedby` names, or the error beside it in its own wrapper. The field must also be marked as invalid (`aria-invalid`, or the class the app gives a field with an error).

```gherkin
Then the field "Name" should show the error "can't be blank"
And the field "Email" should show the error "must have the @ sign and no spaces"
Then the field "Email" should show the error "has already been taken"
And the field "Password" should show the error "should be at least 12 character(s)"
Then the field "Confirm new password" should show the error "does not match password"
```

Pattern: `/^the field "([^"]+)" should show the error "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/then-the-field-should-show-the-error

### Then the field "Name" should show no error

A field shows no error of the server's checks, and is not marked as invalid.

```gherkin
Then the field "Name" should show no error
And the field "Email" should show no error
Then the field "Price" should show no error
But the field "Description" should show no error
And the field "Password" should show no error
```

Pattern: `/^the field "([^"]+)" should show no error$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/then-the-field-should-show-no-error

### Then the fields should show these errors:

The fields of the page show these errors, each with its error (a table with the columns field and error); with "only", no other field shows one.

```gherkin
Then the fields should show these errors:
And the fields should show these errors:
Then the fields should show these errors only:
But the fields should show these errors:
Then the fields should show these errors only:
```

Pattern: `/^the fields should show these errors( only)*:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/then-the-fields-should-show-these-errors

### Then I should see the message "Product created successfully"

A message of the page: a flash message, an alert, a status message or a live region. A message that was shown and then closed still counts.

```gherkin
Then I should see the message "Product created successfully"
And I should see the message "Invalid email or password"
Then we should see the message "You must log in to access this page."
Then I should not see the message "Invalid email or password"
But we should not see the message "Product updated successfully"
```

Pattern: `/^(?:I |we )*should( not)* see the message "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/then-i-should-see-the-message

### Then the message "Product created successfully" should be shown only once

A flash message is shown once: it is on the page now, and gone when the same address is opened again.

```gherkin
Then the message "Product created successfully" should be shown only once
And the message "Invalid email or password" should be shown only once
Then the message "Welcome back!" should be shown just once
But the message "You must log in to access this page." should be shown just once
And the message "Logged out successfully." should be shown only once
```

Pattern: `/^the message "([^"]+)" should be shown (?:only|just) once$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/then-the-message-should-be-shown-only-once

### When I close the message "Product created successfully"

Close a flash message the way a person does (its close button, or the message itself when it closes on a click), and wait until it is gone.

```gherkin
When I close the message "Product created successfully"
And I close the message "Welcome back!"
When we close the message "Product updated successfully"
And we close the message "Invalid email or password"
Then I close the message "Logged out successfully."
```

Pattern: `/^(?:I |we )*close the message "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/when-i-close-the-message

### Then the field "Email" should still hold "administrator@example.com"

A field kept what was typed in it when the server sent the form back, or is empty: a password field is never filled in again by the server.

```gherkin
Then the field "Email" should still hold "administrator@example.com"
And the field "Name" should still hold "Webship test product"
Then the field "Password" should be empty again
And the field "Confirm new password" should be empty again
But the field "Email" should still hold "editor@example.com"
```

Pattern: `/^the field "([^"]+)" should (?:still hold "([^"]*)"|(be empty again))$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/then-the-field-should-still-hold

### Then the form should have been sent without a full page reload

The form was sent the way the page sends it: over the socket of the live page (the document stays), or by the browser itself (a new document).

```gherkin
Then the form should have been sent without a full page reload
Then the form should have been sent with a full page reload
And the last form should have been sent without a full page reload
And the last form should have been sent with a full page reload
But the form should have been sent with a full page reload
```

Pattern: `/^the(?: last)* form should have been sent (without|with) a full page reload$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/then-the-form-should-have-been-sent-without-a-full-page-reload

### When I open "/users/log-in"

Open an address of the app (a path, or a full address) and wait until the page is ready: loaded, its live view joined the server, and no event and no navigation waiting for the server.

```gherkin
When I open "/users/log-in"
Given I open "/"
When we open "/users/register"
And I open "/products"
Given we open "/nowhere"
```

Pattern: `/^(?:I |we )*open "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/when-i-open

### When I wait for the page to be ready

Wait until the page is ready: loaded, its live view joined the server (a live page), and no event and no navigation waiting for the server. Fails with what the page was still doing.

```gherkin
When I wait for the page to be ready
And I wait for the page to be ready
When we wait for the page to be ready
Then I wait for the page to be ready
Given we wait for the page to be ready
```

Pattern: `/^(?:I |we )*wait for the page to be ready$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/when-i-wait-for-the-page-to-be-ready

### Then the page should be a live page

Whether the page is a live page (rendered on the server, then joined to the server over a socket, its events sent over it), or a page rendered on each request.

```gherkin
Then the page should be a live page
Then the page should not be a live page
And the page should be a live page
But the page should not be a live page
Then the page should be rendered on each request
```

Pattern: `/^the page should (be a live page|not be a live page|be rendered on each request)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/then-the-page-should-be-a-live-page

### Then the page should be connected to the server

The live page is connected to the server (its view joined over the socket) or not (the connection was lost, and the page says so). A page that is not live has no connection to check.

```gherkin
Then the page should be connected to the server
Then the page should not be connected to the server
And the page should be connected to the server
But the page should not be connected to the server
Then the page should be connected to the server again
```

Pattern: `/^the page should( not)* be connected to the server(?: again)*$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/then-the-page-should-be-connected-to-the-server

### When the page loses its connection to the server

Cut the connection of the live page to the server, as a network that drops would, or connect it again; the page's own client does both.

```gherkin
When the page loses its connection to the server
When the page connects to the server again
And the page loses its connection to the server
And the page connects to the server again
Given the page loses its connection to the server
```

Pattern: `/^the page (loses its connection to|connects to) the server(?: again)*$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/when-the-page-loses-its-connection-to-the-server

### Then the app should be served as a production build

How the app is served: as a production build (no code reloader, no debug annotations, no debug page), or by the development server (its code reloader or its debug annotations are on the page, or the page is its debug page).

```gherkin
Then the app should be served as a production build
Then the app should be served by the development server
And the app should be served as a production build
But the app should be served as a production build
And the app should be served by the development server
```

Pattern: `/^the app should be served (as a production build|by the development server)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/then-the-app-should-be-served-as-a-production-build

### Then the development tools should not be served

The tools of the development server (its dashboard and its mailbox) answer, or do not: in production they are not routed.

```gherkin
Then the development tools should not be served
Then the development tools should be served
And the development tools should not be served
But the development tools should not be served
And the development tools should be served
```

Pattern: `/^the development tools should( not)* be served$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/then-the-development-tools-should-not-be-served

### When I follow the link "New Product" without a full page reload

Follow a link and wait for the next page, then check how it came: a live navigation (the document stays, the live view is swapped or patched) or a new document.

```gherkin
When I follow the link "New Product" without a full page reload
When I follow the link "Settings" with a full page reload
And we follow the link "Back to products" without a full page reload
When I follow the link "Register" with a full page reload
And I follow the link "Log in" with a full page reload
```

Pattern: `/^(?:I |we )*follow the link "([^"]+)" (without|with) a full page reload$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/when-i-follow-the-link-without-a-full-page-reload

### Then every form of the page should carry a security token

Every form of the page that changes data carries the security token the server checks: a form sent by the browser (with an action) carries a hidden `_csrf_token` field, a link that sends a DELETE or a POST carries `data-csrf`, and a form sent over the socket of a live page relies on the token the page's socket joined with (the `csrf-token` meta tag).

```gherkin
Then every form of the page should carry a security token
And every form of the page should carry a security token
Then each form of the page should carry a security token
But every form of the page should carry a security token
And each form of the page should carry a security token
```

Pattern: `/^(?:every|each) form of the page should carry a security token$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/then-every-form-of-the-page-should-carry-a-security-token

### Then the page should say that it lost its connection

The message the page shows when its live view lost its connection to the server, shown or gone again.

```gherkin
Then the page should say that it lost its connection
Then the page should not say that it lost its connection
And the page should say that it lost its connection
But the page should not say that it lost its connection
Then the page should no longer say that it lost its connection
```

Pattern: `/^the page should (say|not say|no longer say) that it lost its connection$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/then-the-page-should-say-that-it-lost-its-connection

### Then the list should show the record "Webship test product"

The list of the page shows a record (a row of its table with a cell of these words), or does not. A live list that drops a record drops its row without a reload: "not" waits until it is gone.

```gherkin
Then the list should show the record "Webship test product"
Then the list should not show the record "Webship test product"
And the list should show the record "Webship renamed product"
But the list should not show the record "Webship renamed product"
Then the list should show the record "19.99"
```

Pattern: `/^the list should( not)* show the record "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/then-the-list-should-show-the-record

### When I open the record "Webship test product"

Open a record from the list: a click on its row, as a person does (the row leads to the page of the record), and wait for that page.

```gherkin
When I open the record "Webship test product"
And I open the record "Webship renamed product"
When we open the record "Webship test product"
Given I open the record "Webship test product"
And we open the record "Webship renamed product"
```

Pattern: `/^(?:I |we )*open the record "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/when-i-open-the-record

### When I press "Edit" in the record "Webship test product"

Press a link or a button in the row of a record (Edit, Show, Delete …) and wait for the answer. With "and confirm" (or "and cancel") the browser asks to confirm first, and the step accepts (or refuses) it; a control that asks and a step that does not say what to answer fails, and so does the other way round.

```gherkin
When I press "Edit" in the record "Webship test product"
When I press "Delete" in the record "Webship test product" and confirm
And I press "Delete" in the record "Webship test product" and cancel
When we press "Show" in the record "Webship renamed product"
And we press "Delete" in the record "Webship renamed product" and confirm
```

Pattern: `/^(?:I |we )*press "([^"]+)" in the record "([^"]+)"(?: and (confirm|cancel))?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/when-i-press-in-the-record

### Given I open "/products" in a second page

Open the same address in a second page of the same browser (the same account), and go on in the first; then a step in the second page changes a record, and the first page shows it without a reload.

```gherkin
Given I open "/products" in a second page
And I open "/products/new" in a second page
Given we open "/products" in a second page
When I open "/products/new" in a second page
And we open "/products" in a second page
```

Pattern: `/^(?:I |we )*open "([^"]+)" in a second page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/given-i-open-in-a-second-page

### When I switch to the second page

Run the steps that follow in the second page (opened with "I open ... in a second page"), or back in the first one. The second page is closed when the scenario goes back to the first one.

```gherkin
When I switch to the second page
When I switch back to the first page
And we switch to the second page
And we switch back to the first page
Then I switch back to the first page
```

Pattern: `/^(?:I |we )*switch (to the second|back to the first) page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/when-i-switch-to-the-second-page

### Then the page should not have been loaded again

The page is still the same document: what changed on it came without a reload (a live page changed by the server, an event, a live navigation).

```gherkin
Then the page should not have been loaded again
And the page should not have been loaded again
Then the page should not have been reloaded
But the page should not have been loaded again
And the page should not have been reloaded
```

Pattern: `/^the page should not have been (?:loaded again|reloaded)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/then-the-page-should-not-have-been-loaded-again

### Given I note the page as it is now

Remember the document of the page as it is now, to check later that the page was not loaded again.

```gherkin
Given I note the page as it is now
And I note the page as it is now
Given we note the page as it is now
When I note the page as it is now
And we note the page as it is now
```

Pattern: `/^(?:I |we )*note the page as it is now$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/given-i-note-the-page-as-it-is-now

### Given I am a logged in user with the "administrator" user

Log in as an account of the users registry (`worldParameters.users` in cucumber.js), by its handle. An account that logged in earlier in the run takes its session over; otherwise the step logs in through the login form.

```gherkin
Given I am a logged in user with the "administrator" user
Given we are a logged in user with the "editor" user
Given I am a logged in user with "administrator"
And I am a logged in user with the "editor" user
Given we are a logged in user with the "administrator" user
```

Pattern: `/^(?:I am |we are )*a logged in user with(?: the)* "([^"]*)"(?: user)*$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/given-i-am-a-logged-in-user-with-the-user

### When I log in as "administrator" with the login form

Log in through the login form as an account of the users registry, always through the form (no session taken over), and check the app let it in.

```gherkin
When I log in as "administrator" with the login form
And I log in as "editor" with the login form
When we log in as "administrator" with the login form
Then I log in as "editor" with the login form
And we log in as "administrator" with the login form
```

Pattern: `/^(?:I |we )*log in as "([^"]+)" with the login form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/when-i-log-in-as-with-the-login-form

### When I log in with the email "editor@example.com" and the password "wrong-password"

Log in with an email (or a user name) and a password as written: for the refusals of the login form (a wrong password, an unknown account). The browser ends where the app sends it: the login page with its message, or the page after a login.

```gherkin
When I log in with the email "editor@example.com" and the password "wrong-password"
And I log in with the email "nobody@example.com" and the password "wrong-password"
When we log in with the email "editor@example.com" and the password "not-the-password"
When I log in with the user name "editor@example.com" and the password "wrong-password"
And we log in with the username "nobody@example.com" and the password "nothing"
```

Pattern: `/^(?:I |we )*log in with the (?:email|user ?name) "([^"]*)" and the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/when-i-log-in-with-the-email-and-the-password

### When I fill in the login form as "administrator"

Fill in the login form as an account of the users registry and do not send it: a scenario then presses the button itself, or looks at the form.

```gherkin
When I fill in the login form as "administrator"
And I fill in the login form as "editor"
When we fill in the login form as "administrator"
Given I fill in the login form as "editor"
And we fill in the login form as "editor"
```

Pattern: `/^(?:I |we )*fill in the login form as "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/when-i-fill-in-the-login-form-as

### When I log out

Log out with the logout control of the page (the link or the form that sends to `worldParameters.session.logoutPath`, /users/log-out); on a page without one, the page only a signed-in account may open is opened first. Then the session must be over.

```gherkin
When I log out
And I log out
When we log out
Then I log out
Given I log out
```

Pattern: `/^(?:I |we )*log out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/when-i-log-out

### Then I should be logged in

Whether a session is open, as the app answers it: a page only a signed-in account may open (`worldParameters.session.homePath`, /products) opens with a logout control, read in a page of its own with the same cookies. With an account, the page names it (its email, in the navigation of the app).

```gherkin
Then I should be logged in
Then I should not be logged in
Then I should be logged in as "administrator"
And we should be logged in as "editor"
But I should not be logged in
```

Pattern: `/^(?:I |we )*should( not)* be logged in(?: as "([^"]+)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/then-i-should-be-logged-in

### Then I should see the login form

The login form is on the page (a visible form with a password field), or is not; waited for as a person waits for it.

```gherkin
Then I should see the login form
And I should see the login form
Then we should see the login form
But I should see the login form
Then I should not see the login form
```

Pattern: `/^(?:I |we )*should( not)* see the login form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/then-i-should-see-the-login-form

### Then the page "/products" should ask for a login

A page that needs a login sends a visitor to the login page.

```gherkin
Then the page "/products" should ask for a login
And the page "/users/settings" should ask for a login
Then the page "/products" should not ask for a login
But the page "/" should not ask for a login
Then the page "/users/register" should not ask for a login
```

Pattern: `/^the page "([^"]+)" should( not)* ask for a login$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/then-the-page-should-ask-for-a-login

### Then the page "/users/register" should send me to "/"

A page opened sends the browser to another address (a redirect of the app), as a page only for visitors does to a signed-in account.

```gherkin
Then the page "/users/register" should send me to "/"
And the page "/users/register" should send me to "/"
Then the page "/products" should send me to "/users/log-in"
Then the page "/users/settings" should send us to "/users/log-in"
But the page "/users/register" should send us to "/"
```

Pattern: `/^the page "([^"]+)" should send (?:me|us) to "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/then-the-page-should-send-me-to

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

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/given-the-session-cookie-of-the-app-is-called

### Then the session cookie should be kept from scripts and sent over HTTPS only

The session cookie (`worldParameters.session.cookieName`, _site_key) is kept from the page's scripts (HttpOnly), sent over HTTPS only (Secure) and not sent with requests from other sites (SameSite Lax or Strict).

```gherkin
Then the session cookie should be kept from scripts and sent over HTTPS only
And the session cookie should be kept from scripts and sent over HTTPS only
Then the session cookie should be kept from scripts
And the session cookie should be sent over HTTPS only
But the session cookie should be kept from scripts
```

Pattern: `/^the session cookie should be (kept from scripts and sent over HTTPS only|kept from scripts|sent over HTTPS only)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/then-the-session-cookie-should-be-kept-from-scripts-and-sent-over-https-only

### When I ask for a login link for "editor"

Ask for a login link by email, as a person who forgot the password does: the login page's form with an email field and no password field, filled in with the account's email (by its handle, or an address as written) and sent.

```gherkin
When I ask for a login link for "editor"
And I ask for a login link for "administrator"
When we ask for a login link for "editor"
When I ask for a login link for "nobody@example.com"
Given I ask for a login link for "editor"
```

Pattern: `/^(?:I |we )*ask for a login link for "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/when-i-ask-for-a-login-link-for

### Then an email with the subject "Log in instructions" should be sent to "editor"

An e-mail to an account (by its handle, or an address as written) arrived in the mailbox of the app since the scenario began, with a subject (a part of it is enough).

```gherkin
Then an email with the subject "Log in instructions" should be sent to "editor"
And an email with the subject "Log in instructions" should be sent to "administrator"
Then an e-mail with the subject "Log in instructions" should be sent to "editor@example.com"
Then an email with the subject "Confirmation instructions" should be sent to "editor"
And an email with the subject "instructions" should be sent to "editor"
```

Pattern: `/^an e-?mail with the subject "([^"]+)" should be sent to "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/then-an-email-with-the-subject-should-be-sent-to

### Then no email should be sent to "nobody@example.com"

No e-mail to an address arrived in the mailbox of the app since the scenario began: an address with no account gets no mail, though the page says the same words to everyone. The app sends its mail before it answers the form, so the mailbox is read once the page shows its answer.

```gherkin
Then no email should be sent to "nobody@example.com"
And no email should be sent to "nobody@example.com"
Then no e-mail should be sent to "nobody@example.org"
But no email should be sent to "nobody@example.com"
Then no e-mail should be sent to "nobody@example.com"
```

Pattern: `/^no e-?mail should be sent to "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/then-no-email-should-be-sent-to

### When I follow the link of the latest email to "editor"

Follow the link to the app in the newest e-mail to an account since the scenario began (a login link, a confirmation link), in this browser.

```gherkin
When I follow the link of the latest email to "editor"
And I follow the link of the latest email to "administrator"
When we follow the link of the latest e-mail to "editor"
When I follow the link of the latest email to "editor@example.com"
And we follow the link of the latest email to "editor"
```

Pattern: `/^(?:I |we )*follow the link of the latest e-?mail to "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/when-i-follow-the-link-of-the-latest-email-to

### Then the login should be remembered on this device

The login is remembered on this device: the browser keeps a cookie of the app that outlives the browser session (the "remember me" cookie), or not.

```gherkin
Then the login should be remembered on this device
Then the login should not be remembered on this device
And the login should be remembered on this device
But the login should not be remembered on this device
And the login should not be remembered on this device
```

Pattern: `/^the login should( not)* be remembered on this device$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phoenix-step-definitions/then-the-login-should-be-remembered-on-this-device
