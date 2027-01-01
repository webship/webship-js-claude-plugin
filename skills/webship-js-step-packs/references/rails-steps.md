# @webship-js/rails-steps

> Source: @webship-js/rails-steps 2.0.2 (npm, MIT), https://github.com/webship/rails-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then the web application's session cookies should be safe for its scheme
- Then the web application should refuse a "POST /notes" without its CSRF token
- Then the web application's health check should answer 200
- When I ask the web application to reset the password of "reader@example.com"
- Then the web application should have mailed "reader@example.com" a password reset link
- When I follow the password reset link and choose a new password
- Then the password reset link should be refused by the web application
- Then the web application should show its error page for a missing "note"
- Then the web application should have sent no request outside its address
- When I create a "note" in the web application with:
- When I try to create a "note" in the web application with:
- When I edit the "note" "The harbour walk" in the web application with:
- When I destroy the "note" "The harbour walk" in the web application and confirm
- Then the web application should list the "note" "The harbour walk"
- Then the web application should not list the "note" "The harbour walk"
- Then the web application should say "Note was successfully created."
- Then the web application should show the error "Title can't be blank"
- Given the web application has a user "reader@example.com"
- Given I am signed in to the web application as "reader@example.com"
- When I try to sign in to the web application as "reader@example.com" with a wrong password
- When I sign out of the web application
- Then I should be signed out of the web application

Cucumber step definitions for Ruby on Rails apps, a plugin for webship-js (Playwright and Cucumber): steps for the conventions of a Rails app — users made and removed through the app's own console, signing in and out with its authentication generator, a scaffold's resources made, edited, destroyed with Turbo's confirm and refused with their validation errors, its notices, its session cookies' flags by the page's scheme, its CSRF refusal and health check, a password reset read from a mail catcher and followed, its development error page, and no request outside its address — every password, cookie, secret and reset token kept out of messages, failures and reports.

- Install: `npm install --save-dev @webship-js/rails-steps`
- npm: https://www.npmjs.com/package/@webship-js/rails-steps
- Source: https://github.com/webship/rails-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/rails-step-definitions
- Load it: add `'node_modules/@webship-js/rails-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (22)

### Then the web application's session cookies should be safe for its scheme

The app's cookies are HttpOnly, SameSite=Lax, and Secure exactly when the page is https (plain on http: a Secure cookie would never come back over http).

```gherkin
Then the web application's session cookies should be safe for its scheme
And the web application's session cookies should be safe for its scheme
Then the web application's session cookies should be safe for its scheme
And the web application's session cookies should be safe for its scheme
* the web application's session cookies should be safe for its scheme
```

Pattern: `/^the web application's session cookies should be safe for its scheme$/`

Docs: https://webship.co/docs/webship-js/2.0.x/rails-step-definitions/then-the-web-application-s-session-cookies-should-be-safe-for-its-scheme

### Then the web application should refuse a "POST /notes" without its CSRF token

A form posted without the app's CSRF token (outside the page, with the page's cookies) is refused: 422.

```gherkin
Then the web application should refuse a "POST /notes" without its CSRF token
And the web application should refuse a "POST /session" without its CSRF token
Then the web application should refuse a "POST /passwords" without its CSRF token
And the web application should refuse a "DELETE /session" without its CSRF token
* the web application should refuse a "PATCH /notes/1" without its CSRF token
```

Pattern: `/^the web application should refuse a "(POST|PATCH|PUT|DELETE) (\/[^"]*)" without its CSRF token$/`

Docs: https://webship.co/docs/webship-js/2.0.x/rails-step-definitions/then-the-web-application-should-refuse-a-without-its-csrf-token

### Then the web application's health check should answer 200

The app's health check (/up) answers 200.

```gherkin
Then the web application's health check should answer 200
And the web application's health check should answer 200
Then the web application's health check should answer 200
And the web application's health check should answer 200
* the web application's health check should answer 200
```

Pattern: `/^the web application's health check should answer 200$/`

Docs: https://webship.co/docs/webship-js/2.0.x/rails-step-definitions/then-the-web-application-s-health-check-should-answer-200

### When I ask the web application to reset the password of "reader@example.com"

Ask for a password reset for a user the scenario made, at /passwords/new.

```gherkin
When I ask the web application to reset the password of "reader@example.com"
When we ask the web application to reset the password of "editor@example.com"
And I ask the web application to reset the password of "reader@example.com"
Given I ask the web application to reset the password of "night-shift@example.org"
* I ask the web application to reset the password of "visitor@example.com"
```

Pattern: `/^(?:I|we) ask the web application to reset the password of "([^"]+@[^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/rails-step-definitions/when-i-ask-the-web-application-to-reset-the-password-of

### Then the web application should have mailed "reader@example.com" a password reset link

The app's mail catcher holds a mail to this address, sent since the reset was asked, with a password-reset link; the link is kept in memory for the scenario (never shown), and the mail is removed at its end.

```gherkin
Then the web application should have mailed "reader@example.com" a password reset link
And the web application should have mailed "editor@example.com" a password reset link
Then the web application should have mailed "night-shift@example.org" a password reset link
And the web application should have mailed "reader@example.com" a password reset link
* the web application should have mailed "visitor@example.com" a password reset link
```

Pattern: `/^the web application should have mailed "([^"]+@[^"]+)" a password reset link$/`

Docs: https://webship.co/docs/webship-js/2.0.x/rails-step-definitions/then-the-web-application-should-have-mailed-a-password-reset-link

### When I follow the password reset link and choose a new password

Follow the reset link from the mail (its path, at the app's address) and set a new password (random, in memory, now the user's); waits for the app's answer.

```gherkin
When I follow the password reset link and choose a new password
When we follow the password reset link and choose a new password
And I follow the password reset link and choose a new password
Then I follow the password reset link and choose a new password
* I follow the password reset link and choose a new password
```

Pattern: `/^(?:I|we) follow the password reset link and choose a new password$/`

Docs: https://webship.co/docs/webship-js/2.0.x/rails-step-definitions/when-i-follow-the-password-reset-link-and-choose-a-new-password

### Then the password reset link should be refused by the web application

The reset link, once used, is refused: the app sends the browser back to ask again.

```gherkin
Then the password reset link should be refused by the web application
And the password reset link should be refused by the web application
Then the password reset link should be refused by the web application
And the password reset link should be refused by the web application
* the password reset link should be refused by the web application
```

Pattern: `/^the password reset link should be refused by the web application$/`

Docs: https://webship.co/docs/webship-js/2.0.x/rails-step-definitions/then-the-password-reset-link-should-be-refused-by-the-web-application

### Then the web application should show its error page for a missing "note"

In development, the app's error page for a record that is not there (ActiveRecord::RecordNotFound), with nothing of the scenario's secrets on it. Tag the scenario @development: a production app answers a plain 404 page.

```gherkin
Then the web application should show its error page for a missing "note"
And the web application should show its error page for a missing "note"
Then the web application should show its error page for a missing "book"
And the web application should show its error page for a missing "note"
* the web application should show its error page for a missing "note"
```

Pattern: `/^the web application should show its error page for a missing "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/rails-step-definitions/then-the-web-application-should-show-its-error-page-for-a-missing

### Then the web application should have sent no request outside its address

Every request the page sent in the scenario went to the app's own address: nothing to another site.

```gherkin
Then the web application should have sent no request outside its address
And the web application should have sent no request outside its address
Then the web application should have sent no request outside its address
And the web application should have sent no request outside its address
* the web application should have sent no request outside its address
```

Pattern: `/^the web application should have sent no request outside its address$/`

Docs: https://webship.co/docs/webship-js/2.0.x/rails-step-definitions/then-the-web-application-should-have-sent-no-request-outside-its-address

### When I create a "note" in the web application with:

Make a record through the resource's new form (/<resources>/new), its fields by their labels; the app answers with the record's page. Removed at the scenario's end.

```gherkin
When I create a "note" in the web application with:
When we create a "note" in the web application with:
And I create a "note" in the web application with:
Given I create a "book" in the web application with:
* I create a "note" in the web application with:
```

Pattern: `/^(?:I|we) create a "([^"]+)" in the web application with:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/rails-step-definitions/when-i-create-a-in-the-web-application-with

### When I try to create a "note" in the web application with:

Send the resource's new form expecting the app to refuse it (422, its errors shown). The browser's own console line for that answer ("Failed to load resource … 422 … @ <address>/<resources>") is allowed in this step only.

```gherkin
When I try to create a "note" in the web application with:
When we try to create a "note" in the web application with:
And I try to create a "note" in the web application with:
Given I try to create a "book" in the web application with:
* I try to create a "note" in the web application with:
```

Pattern: `/^(?:I|we) try to create a "([^"]+)" in the web application with:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/rails-step-definitions/when-i-try-to-create-a-in-the-web-application-with

### When I edit the "note" "The harbour walk" in the web application with:

Open a record found on the list by a text it shows, edit it with its form, and wait for the app's answer.

```gherkin
When I edit the "note" "The harbour walk" in the web application with:
When we edit the "note" "The lighthouse steps" in the web application with:
And I edit the "note" "The market list" in the web application with:
Given I edit the "book" "The quiet garden" in the web application with:
* I edit the "note" "Webship notes" in the web application with:
```

Pattern: `/^(?:I|we) edit the "([^"]+)" "([^"]+)" in the web application with:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/rails-step-definitions/when-i-edit-the-in-the-web-application-with

### When I destroy the "note" "The harbour walk" in the web application and confirm

Destroy a record found on the list by a text it shows: its page's "Destroy this <resource>", and the browser's confirm answered (confirm: the record goes; cancel: it stays).

```gherkin
When I destroy the "note" "The harbour walk" in the web application and confirm
When we destroy the "note" "The lighthouse steps" in the web application and cancel
And I destroy the "note" "The market list" in the web application and confirm
Given I destroy the "book" "The quiet garden" in the web application and cancel
* I destroy the "note" "Webship notes" in the web application and confirm
```

Pattern: `/^(?:I|we) destroy the "([^"]+)" "([^"]+)" in the web application and (confirm|cancel)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/rails-step-definitions/when-i-destroy-the-in-the-web-application-and-confirm

### Then the web application should list the "note" "The harbour walk"

The resource's list (/<resources>) shows a record with this text.

```gherkin
Then the web application should list the "note" "The harbour walk"
And the web application should list the "note" "The lighthouse steps"
Then the web application should list the "note" "The market list"
And the web application should list the "book" "The quiet garden"
* the web application should list the "note" "Webship notes"
```

Pattern: `/^the web application should list the "([^"]+)" "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/rails-step-definitions/then-the-web-application-should-list-the

### Then the web application should not list the "note" "The harbour walk"

The resource's list (/<resources>) shows no record with this text.

```gherkin
Then the web application should not list the "note" "The harbour walk"
And the web application should not list the "note" "The lighthouse steps"
Then the web application should not list the "note" "The market list"
And the web application should not list the "book" "The quiet garden"
* the web application should not list the "note" "Webship notes"
```

Pattern: `/^the web application should not list the "([^"]+)" "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/rails-step-definitions/then-the-web-application-should-not-list-the

### Then the web application should say "Note was successfully created."

The page shows this text: a notice or an alert the app set ("Note was successfully created."), or any text of it.

```gherkin
Then the web application should say "Note was successfully created."
And the web application should say "Note was successfully destroyed."
Then the web application should say "Try another email address or password."
And the web application should say "Password has been reset."
* the web application should say "Note was successfully updated."
```

Pattern: `/^the web application should say "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/rails-step-definitions/then-the-web-application-should-say

### Then the web application should show the error "Title can't be blank"

The refused form shows this error among its errors (the scaffold's "… prohibited this … from being saved:" list).

```gherkin
Then the web application should show the error "Title can't be blank"
And the web application should show the error "1 error prohibited this note from being saved"
Then the web application should show the error "Name can't be blank"
And the web application should show the error "Title can't be blank"
* the web application should show the error "Title is too long"
```

Pattern: `/^the web application should show the error "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/rails-step-definitions/then-the-web-application-should-show-the-error

### Given the web application has a user "reader@example.com"

The app has a user with this email address, made through its console with a password made for it (random, in memory only); removed, with its sessions, at the scenario's end.

```gherkin
Given the web application has a user "reader@example.com"
And the web application has a user "editor@example.com"
Given the web application has a user "night-shift@example.org"
And the web application has a user "reader@example.com"
* the web application has a user "visitor@example.com"
```

Pattern: `/^the web application has a user "([^"]+@[^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/rails-step-definitions/given-the-web-application-has-a-user

### Given I am signed in to the web application as "reader@example.com"

Sign in at the app's sign-in page as a user the scenario made, with its password; ends on the page the app sends a signed-in person to.

```gherkin
Given I am signed in to the web application as "reader@example.com"
Given we are signed in to the web application as "editor@example.com"
When I am signed in to the web application as "reader@example.com"
And I am signed in to the web application as "night-shift@example.org"
* I am signed in to the web application as "visitor@example.com"
```

Pattern: `/^(?:I am|we are) signed in to the web application as "([^"]+@[^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/rails-step-definitions/given-i-am-signed-in-to-the-web-application-as

### When I try to sign in to the web application as "reader@example.com" with a wrong password

Try to sign in with a password that is not the user's; the app refuses it and stays on its sign-in page.

```gherkin
When I try to sign in to the web application as "reader@example.com" with a wrong password
When we try to sign in to the web application as "editor@example.com" with a wrong password
And I try to sign in to the web application as "reader@example.com" with a wrong password
Given I try to sign in to the web application as "night-shift@example.org" with a wrong password
* I try to sign in to the web application as "visitor@example.com" with a wrong password
```

Pattern: `/^(?:I|we) try to sign in to the web application as "([^"]+@[^"]+)" with a wrong password$/`

Docs: https://webship.co/docs/webship-js/2.0.x/rails-step-definitions/when-i-try-to-sign-in-to-the-web-application-as-with-a-wrong-password

### When I sign out of the web application

Sign out with the app's own "Sign out" (DELETE /session); waits for its answer.

```gherkin
When I sign out of the web application
When we sign out of the web application
And I sign out of the web application
Then I sign out of the web application
* I sign out of the web application
```

Pattern: `/^(?:I|we) sign out of the web application$/`

Docs: https://webship.co/docs/webship-js/2.0.x/rails-step-definitions/when-i-sign-out-of-the-web-application

### Then I should be signed out of the web application

Nobody is signed in: the app's home page sends the browser to its sign-in page.

```gherkin
Then I should be signed out of the web application
And I should be signed out of the web application
Then we should be signed out of the web application
And we should be signed out of the web application
* I should be signed out of the web application
```

Pattern: `/^(?:I|we) should be signed out of the web application$/`

Docs: https://webship.co/docs/webship-js/2.0.x/rails-step-definitions/then-i-should-be-signed-out-of-the-web-application
