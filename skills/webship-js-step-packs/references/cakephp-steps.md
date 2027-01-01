# @webship-js/cakephp-steps

> Source: @webship-js/cakephp-steps 2.0.2 (npm, MIT), https://github.com/webship/cakephp-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then I should see the success message "The article has been saved."
- Then I should not see any error message
- When I close the message "The article has been saved."
- Then the "Title" field should have the error "This field cannot be left empty"
- Then the "Title" field should have no error
- Then the "Title" field should block submission as required
- Then the "Email" field should hold the email address of "user"
- When I press "Submit" with a forged token
- Then the list should show page 1 of 2
- Then the list should count 25 records
- When I go to the next page of the list
- When I go to page 2 of the list
- When I sort the list by "Title"
- Then the "Title" column should be marked as sorted in ascending order
- Then the record should show "Title" as "Sample article 01"
- Then I should see the 404 error page
- Then the page should not show debug information
- When a page of another site sends the login form of "user" to "/users/login"
- Then I should see the welcome page
- Then the welcome page should report no problems
- Given I am a logged in user with the "administrator" user
- When I log in as "user" with the login form
- When I log in with the email "user@example.com" and the password "wrong-password"
- When I log out
- Then I should be logged in
- Then I should see the login form
- Then the login form should send me back to "/articles/add"
- Then I should see the debug toolbar
- When I open the "Sql Log" panel of the debug toolbar
- Then the "Sql Log" panel of the debug toolbar should show "Total Queries"

Cucumber step definitions for CakePHP apps, a pack for webship-js (Playwright and Cucumber): logging in and out with the Authentication plugin, the baked lists, records and forms (pagination, sort links, validation errors, delete with its confirmation), flash messages, the security-token refusal, the error pages in production, and the debug page and debug toolbar in development.

- Install: `npm install --save-dev @webship-js/cakephp-steps`
- npm: https://www.npmjs.com/package/@webship-js/cakephp-steps
- Source: https://github.com/webship/cakephp-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/cakephp-step-definitions
- Load it: add `'node_modules/@webship-js/cakephp-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (30)

### Then I should see the success message "The article has been saved."

Assert a message the page shows, by its kind: an error ("Invalid username or password"), a success ("The article has been saved."), a warning or an information. A flash message is a box of the page (`div.message`, marked by its kind: `message error`, `message success`); a box that lists several lines holds one message per line. The step waits for the message, so it holds right after the press that sent the form.

```gherkin
Then I should see the success message "The article has been saved."
Then I should see the error message "Invalid username or password"
And we should see the error message "The article could not be saved. Please, try again."
Then I should not see the error message "Invalid username or password"
Then I should see the success message "The article has been deleted."
```

Pattern: `/^(I |we )*should( not)* see the (error|success|warning|info) message "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/cakephp-step-definitions/then-i-should-see-the-success-message

### Then I should not see any error message

Assert that the page shows no message of a kind at all: no error after a form the app took, no success after one it refused.

```gherkin
Then I should not see any error message
And I should not see any success message
Then we should not see any error messages
But I should not see any warning message
And we should not see any info messages
```

Pattern: `/^(I |we )*should not see any (error|success|warning|info) messages?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/cakephp-step-definitions/then-i-should-not-see-any-error-message

### When I close the message "The article has been saved."

Close a flash message as a person does: a click on it hides it. Assert next that it is gone ("I should not see the ... message").

```gherkin
When I close the message "The article has been saved."
When we close the message "Invalid username or password"
And I close the message "The article has been deleted."
When I close the message "The article could not be saved. Please, try again."
And we close the message "The tag has been saved."
```

Pattern: `/^(I |we )*close the message "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/cakephp-step-definitions/when-i-close-the-message

### Then the "Title" field should have the error "This field cannot be left empty"

Assert the error the app wrote under a field of a form it refused: the line the field points to (`aria-describedby`, the `error-message` box under it), for instance "This field cannot be left empty" or "The provided value is invalid" (a taken value). The field is found by its label as a person reads it. "should not have" asserts that the field does not carry that error.

```gherkin
Then the "Title" field should have the error "This field cannot be left empty"
Then the "Slug" field should have the error "The provided value is invalid"
And the "Email" field should have the error "The provided value is invalid"
Then the "Title" field should not have the error "The provided value is invalid"
And the "Password" field should have the error "This field cannot be left empty"
```

Pattern: `/^the "([^"]*)" field should( not)* have the error "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/cakephp-step-definitions/then-the-field-should-have-the-error

### Then the "Title" field should have no error

Assert that a field carries no error: the app took its value, or the form was not sent yet.

```gherkin
Then the "Title" field should have no error
And the "Slug" field should have no error
Then the "Email" field should have no error
And the "Body" field should have no error
Then the "Password" field should have no error
```

Pattern: `/^the "([^"]*)" field should have no error$/`

Docs: https://webship.co/docs/webship-js/2.0.x/cakephp-step-definitions/then-the-field-should-have-no-error

### Then the "Title" field should block submission as required

Assert that the browser refused to send a form because a required field is empty, naming the field: the form stays on screen and no request is made. The field is the one a person reads by that label (or its name). The browser's message is the one the app gave the field, when it gave one.

```gherkin
Then the "Title" field should block submission as required
Then the "Slug" field should block submission as required
And the "Email" field should block submission as required
Then the "Password" field should block submission as required
And the "User" field should block submission as required
```

Pattern: `/^the "([^"]*)" field should block submission as required$/`

Docs: https://webship.co/docs/webship-js/2.0.x/cakephp-step-definitions/then-the-field-should-block-submission-as-required

### Then the "Email" field should hold the email address of "user"

Assert that the address field of a form the app refused still holds the address of an account of the users registry: the app gives back what was typed, so a person does not type it again.

```gherkin
Then the "Email" field should hold the email address of "user"
And the "Email" field should hold the email of "administrator"
Then the "email" field should hold the email address of "administrator"
And the "Email" field should hold the email address of "user"
Then the "Email" field should hold the email of "user"
```

Pattern: `/^the "([^"]*)" field should hold the (email|email address) of "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/cakephp-step-definitions/then-the-field-should-hold-the-email-address-of

### When I press "Submit" with a forged token

Press a button of a form after its security token was replaced by one the app never issued, as a forged form on another page, or a form left open while the token behind it was renewed: the hidden field that carries the token (named like "csrf" or "token") gets another value. An app that protects its forms refuses the request; assert that with the next step (the 403 error page, nothing saved).

```gherkin
When I press "Submit" with a forged token
When we press "Login" with a forged token
And I press "Submit" with a forged token
When I press "Login" with a forged token
And we press "Submit" with a forged token
```

Pattern: `/^(I |we )*press "([^"]*)" with a forged token$/`

Docs: https://webship.co/docs/webship-js/2.0.x/cakephp-step-definitions/when-i-press-with-a-forged-token

### Then the list should show page 1 of 2

Assert the page of the list on screen and how many pages it has, as its counter line says ("Page 1 of 2, showing 20 record(s) out of 25 total").

```gherkin
Then the list should show page 1 of 2
Then the list should show page 2 of 2
And the list should show page 1 of 1
Then the list should show page 2 of 3
And the list should show page 1 of 2
```

Pattern: `/^the list should show page (\d+) of (\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/cakephp-step-definitions/then-the-list-should-show-page-1-of-2

### Then the list should count 25 records

Assert how many records the list holds in all, as its counter line says ("... out of 25 total"): the records of every page, not only the rows on screen.

```gherkin
Then the list should count 25 records
Then the list should count 26 records
And the list should count 1 record
Then the list should count 2 records
And the list should count 25 records
```

Pattern: `/^the list should count (\d+) records?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/cakephp-step-definitions/then-the-list-should-count-25-records

### When I go to the next page of the list

Go to another page of the list on screen with its page links: the next or the previous page, the first or the last one. The step fails when that link is not there or is turned off (the previous page of the first page).

```gherkin
When I go to the next page of the list
When we go to the previous page of the list
And I go to the last page of the list
When I go to the first page of the list
And we go to the next page of the list
```

Pattern: `/^(I |we )*go to the (next|previous|first|last) page of the list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/cakephp-step-definitions/when-i-go-to-the-next-page-of-the-list

### When I go to page 2 of the list

Go to a page of the list on screen by its number, with its page links.

```gherkin
When I go to page 2 of the list
When we go to page 1 of the list
And I go to page 2 of the list
When I go to page 3 of the list
And we go to page 1 of the list
```

Pattern: `/^(I |we )*go to page (\d+) of the list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/cakephp-step-definitions/when-i-go-to-page-2-of-the-list

### When I sort the list by "Title"

Sort the list on screen by a column, as a person does: a click on the column's header. "in descending order" clicks again until the header marks that order (the first click sorts in ascending order).

```gherkin
When I sort the list by "Title"
When I sort the list by "Title" in descending order
And we sort the list by "Id" in descending order
When I sort the list by "Created" in ascending order
And I sort the list by "Email"
```

Pattern: `/^(I |we )*sort the list by "([^"]*)"(?: in (ascending|descending) order)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/cakephp-step-definitions/when-i-sort-the-list-by

### Then the "Title" column should be marked as sorted in ascending order

Assert that the header of a column marks the list as sorted by it, in an order: the class its link carries ("asc" or "desc"). The order of the rows themselves is webship-js's step: the table "..." should be sorted by "..." in "..." order.

```gherkin
Then the "Title" column should be marked as sorted in ascending order
Then the "Id" column should be marked as sorted in descending order
And the "Title" column should be marked as sorted in descending order
Then the "Created" column should be marked as sorted in ascending order
And the "Email" column should be marked as sorted in ascending order
```

Pattern: `/^the "([^"]*)" column should be marked as sorted in (ascending|descending) order$/`

Docs: https://webship.co/docs/webship-js/2.0.x/cakephp-step-definitions/then-the-column-should-be-marked-as-sorted-in-ascending-order

### Then the record should show "Title" as "Sample article 01"

Assert a field of the record on screen, as the page of one record shows it: a row of its table with the field's name in the header cell and its value beside it ("Published" | "Yes"). The record's own table only: the tables of related records under it are not read.

```gherkin
Then the record should show "Title" as "Sample article 01"
Then the record should show "Published" as "Yes"
And the record should show "Slug" as "sample-article-01"
Then the record should show "User" as "administrator@example.com"
And the record should show "Email" as "user@example.com"
```

Pattern: `/^the record should show "([^"]*)" as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/cakephp-step-definitions/then-the-record-should-show-as

### Then I should see the 404 error page

Assert that the browser shows the error page of a status: the page answered with that status, and it says so: the code in its title or main heading, or the words the framework's own error page uses for it ("Not Found" for 404, "An Internal Error Has Occurred." for 500, the refused token for 403). An app with error pages of its own passes as long as they print the code.

```gherkin
Then I should see the 404 error page
Then I should see the 500 error page
And I should see the 403 error page
Then we should see the 404 error page
Then I should not see the 404 error page
```

Pattern: `/^(I |we )*should( not)* see the (\d{3}) error page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/cakephp-step-definitions/then-i-should-see-the-404-error-page

### Then the page should not show debug information

Assert that the page shows no debug information: no exception class, no stack trace, no source file and line, no paths or class names of the app. A live app answers an error with a plain error page; a debug page shows how the app is built to anybody. "should show" asserts the other side: the debug page of an app that runs in development.

```gherkin
Then the page should not show debug information
And the page should not show debug information
Then the page should show debug information
But the page should not show debug information
And the page should show debug information
```

Pattern: `/^the page should( not)* show debug information$/`

Docs: https://webship.co/docs/webship-js/2.0.x/cakephp-step-definitions/then-the-page-should-not-show-debug-information

### When a page of another site sends the login form of "user" to "/users/login"

Send the login form of an account to an address of the app from a page of another site, as a forged form on somebody else's page does: the browser posts the address and the password of the account (a handle of the users registry), with a security token the app never issued, and says it comes from another site. An app that protects its forms refuses it; assert that with the next steps (the 403 error page, "I should not be logged in").

```gherkin
When a page of another site sends the login form of "user" to "/users/login"
When a page of another site sends the login form of "administrator" to "/users/login"
And a page of another site sends the login form of "user" to "/users/add"
When a page of another site sends the login form of "administrator" to "/users/add"
And a page of another site sends the login form of "user" to "/users/login"
```

Pattern: `/^a page of another site sends the login form of "([^"]*)" to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/cakephp-step-definitions/when-a-page-of-another-site-sends-the-login-form-of-to

### Then I should see the welcome page

Assert that the browser shows, or does not show, the welcome page of a new app: its main heading starts with "Welcome to", and it checks the installation under "Environment", "Filesystem" and "Database". A new app shows it at its home address while debug is on; a real app replaces it.

```gherkin
Then I should see the welcome page
Then I should not see the welcome page
And we should see the welcome page
Then we should not see the welcome page
But I should see the welcome page
```

Pattern: `/^(I |we )*should( not)* see the welcome page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/cakephp-step-definitions/then-i-should-see-the-welcome-page

### Then the welcome page should report no problems

Assert that the checks of the welcome page found nothing wrong with the installation: none of its visible checks is marked as a problem (the PHP version and extensions, the writable folders, the database connection, the address rewriting). The step names each problem it finds.

```gherkin
Then the welcome page should report no problems
And the welcome page should report no problems
Then the welcome page should report no problems
But the welcome page should report no problems
And the welcome page should report no problems
```

Pattern: `/^the welcome page should report no problems$/`

Docs: https://webship.co/docs/webship-js/2.0.x/cakephp-step-definitions/then-the-welcome-page-should-report-no-problems

### Given I am a logged in user with the "administrator" user

Log in as an account of the users registry (`worldParameters.users` in cucumber.js), by its handle. An account that logged in earlier in the run takes its session over; otherwise the step logs in through the login form. The browser ends on the page the app shows after a login (the page a visitor was sent to the login form from, or the app's own landing page).

```gherkin
Given I am a logged in user with the "administrator" user
Given we are a logged in user with the "user" user
Given I am a logged in user with "user"
And I am a logged in user with the "administrator" user
Given we are a logged in user with the "administrator" user
```

Pattern: `/^(I am |we are )*a logged in user with( the)* "([^"]*)"( user)*$/`

Docs: https://webship.co/docs/webship-js/2.0.x/cakephp-step-definitions/given-i-am-a-logged-in-user-with-the-user

### When I log in as "user" with the login form

Log in through the login form as an account of the users registry, as a person does: a new session, never one taken over. For the scenarios that test the form itself; the step fails when the app refuses the login. When the page on screen is the login form, the step logs in there (so the page a visitor was sent to it from stays in its address); else it opens the login page as a visitor.

```gherkin
When I log in as "user" with the login form
When we log in as "administrator" with the login form
And I log in as "administrator" with the login form
When I log in as "administrator" with the login form
And we log in as "user" with the login form
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the login form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/cakephp-step-definitions/when-i-log-in-as-with-the-login-form

### When I log in with the email "user@example.com" and the password "wrong-password"

Send the login form with an address and a password, as a visitor. The step does not expect the login to succeed: assert the outcome with the next step (the error message of the login page, the page the app sends a signed-in account to).

```gherkin
When I log in with the email "user@example.com" and the password "wrong-password"
When we log in with the email "nobody@example.com" and the password "Whatever-123!"
And I log in with the email "administrator@example.com" and the password "wrong-password"
When I log in with the email "no-such-account@example.org" and the password "Nothing-at-all-1!"
When we log in with the email "user@example.com" and the password "not-the-password"
```

Pattern: `/^(I |we )*log in with the email "([^"]*)" and the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/cakephp-step-definitions/when-i-log-in-with-the-email-and-the-password

### When I log out

Log out as a person does: the "Log out" (or "Logout", "Sign out") link or button of the page; on a page that offers none, the logout address of the app (`worldParameters.logoutPath`, /users/logout). The session ends on the server, so no later scenario takes it over.

```gherkin
When I log out
When we log out
And I log out
Then I log out
Given I log out
```

Pattern: `/^(I |we )*log out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/cakephp-step-definitions/when-i-log-out

### Then I should be logged in

Assert that somebody is, or nobody is, logged in. The step opens the login page (`loginPath`, /users/login): the app sends a signed-in account away from it, and shows its form to a visitor.

```gherkin
Then I should be logged in
Then I should not be logged in
Then we should be logged in
And we should not be logged in
But I should not be logged in
```

Pattern: `/^(I |we )*should( not)* be logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/cakephp-step-definitions/then-i-should-be-logged-in

### Then I should see the login form

Assert that the page shows, or does not show, the login form (an address field, a password field and a button), for instance after a page that needs a session sent a visitor to it.

```gherkin
Then I should see the login form
Then I should not see the login form
And we should see the login form
Then we should not see the login form
But I should see the login form
```

Pattern: `/^(I |we )*should( not)* see the login form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/cakephp-step-definitions/then-i-should-see-the-login-form

### Then the login form should send me back to "/articles/add"

Assert the page the login form on screen sends the browser back to once the visitor has logged in: a page that needs a session sends a visitor to the login form with its own address in the `redirect` parameter (/users/login?redirect=%2Farticles%2Fadd).

```gherkin
Then the login form should send me back to "/articles/add"
Then the login form should send us back to "/tags"
And the login form should send me back to "/users"
Then the login form should send me back to "/articles/edit/1"
And the login form should send us back to "/articles/add"
```

Pattern: `/^the login form should send (me|us) back to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/cakephp-step-definitions/then-the-login-form-should-send-me-back-to

### Then I should see the debug toolbar

Assert that the page carries, or does not carry, the debug toolbar. The toolbar loads a moment after the page, so the step waits for it.

```gherkin
Then I should see the debug toolbar
Then I should not see the debug toolbar
And we should see the debug toolbar
But I should not see the debug toolbar
And we should not see the debug toolbar
```

Pattern: `/^(I |we )*should( not)* see the debug toolbar$/`

Docs: https://webship.co/docs/webship-js/2.0.x/cakephp-step-definitions/then-i-should-see-the-debug-toolbar

### When I open the "Sql Log" panel of the debug toolbar

Open a panel of the debug toolbar by its name, as a person does: a click on the toolbar's icon shows the list of panels, a click on the name opens the panel above the page. The step waits for the panel's content.

```gherkin
When I open the "Sql Log" panel of the debug toolbar
When we open the "Request" panel of the debug toolbar
And I open the "Routes" panel of the debug toolbar
When I open the "Environment" panel of the debug toolbar
And we open the "Timer" panel of the debug toolbar
```

Pattern: `/^(I |we )*open the "([^"]*)" panel of the debug toolbar$/`

Docs: https://webship.co/docs/webship-js/2.0.x/cakephp-step-definitions/when-i-open-the-panel-of-the-debug-toolbar

### Then the "Sql Log" panel of the debug toolbar should show "Total Queries"

Assert what the open panel of the debug toolbar shows, or does not show: a text of its content ("Total Queries", the name of a route, a request header).

```gherkin
Then the "Sql Log" panel of the debug toolbar should show "Total Queries"
Then the "Request" panel of the debug toolbar should show "Route path"
And the "Sql Log" panel of the debug toolbar should not show "No active database connections"
Then the "Routes" panel of the debug toolbar should show "Articles::index"
And the "Environment" panel of the debug toolbar should show "PHP Environment"
```

Pattern: `/^the "([^"]*)" panel of the debug toolbar should( not)* show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/cakephp-step-definitions/then-the-panel-of-the-debug-toolbar-should-show
