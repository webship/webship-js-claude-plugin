# @webship-js/aspnet-core-steps

> Source: @webship-js/aspnet-core-steps 2.1.0 (npm, MIT), https://github.com/webship/aspnet-core-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then I should not be allowed to open "/Admin"
- Then every form that posts on this page should carry an anti-forgery token
- Then the form of the "Log in" button should carry an anti-forgery token
- When I press "Save" with a forged token
- When a page of another site sends a form to "/Identity/Account/Logout"
- When a page of another site sends a form to "/Movies/Edit/2" with:
- Then the form of the other site should be refused
- When I ask for a password reset link for "user"
- When I reset the password of "user" on the reset page
- When I ask for a new confirmation email for "unconfirmeduser"
- When I try to register with:
- Then I should see the lockout page
- Then I should see the access denied page
- When I go to the "Password" page of my account
- Then I should be on the "Password" page of my account
- Then I should see the status message "Your profile has been updated"
- When I change my password to "Changed-Pass-123"
- When I change my password back
- When I change my email to "user-changed@example.com"
- When I change my email back
- When I download my personal data
- Then my personal data should show "Email" as "user@example.com"
- Then I should see the 404 error page
- Then the page should not show debug information
- Then I should see the developer exception page
- Then the error page should show its request ID
- Then the "Email" field should have the error "The Email field is required."
- Then the "Email" field should have no error
- Then the form should show the errors:
- Then the form should show the error "Username 'user@example.com' is already taken."
- Then the form should show no errors
- When I press "Create" with the checks of the page turned off
- Then the details should show "Genre" as "Comedy"
- Then the page should have finished loading
- When I wait for the page to be interactive
- Then the page should be interactive
- Then the page should have no interactive parts
- Then the "Click me" button should be interactive
- Then the page should have changed without a full page load
- Then the page should have been loaded in full
- Then the page "/weather" should stream its content
- Then the page "/weather" should show "Loading..." while its content streams
- When the live connection to the server drops
- Then I should see the reconnect dialog
- Then the page should be connected again
- Then I should see the unhandled error notice
- When I dismiss the unhandled error notice
- When I reload the page from the unhandled error notice
- Then the "Name" field should be marked as invalid
- Then an email with the subject "Reset your password" should be sent to "user"
- Then no email should be sent to "nobody@example.com"
- Then the email with the subject "Reset your password" to "user" should contain "If you didn't request a password reset, you can ignore this email."
- When I open the "clicking here" link of the email to "user"
- Given I am a logged in user with the "administrator" user
- Given I am not logged in
- Given I am on the login page
- When I go to the login page
- When I log in as "administrator" with the login form
- When I submit the login form as "twofactoruser"
- When I log in with the email "user@example.com" and the password "Wrong-password-1"
- Then the login should be refused with "Invalid login attempt."
- Then I should be on the login page
- Then I should see the login form
- When I log out
- When I go to the logout page
- Then I should be asked to confirm the logout
- When I confirm the logout
- Then I should be logged in
- Then I should be logged in as "administrator"
- When I close the browser and open it again
- When my session expires
- Then I should be back on the page I asked for
- Then the session cookie should be HttpOnly
- Then the session cookie should be SameSite Lax
- Then the session cookie should last 14 days
- Then I should be asked for the authenticator code
- When I enter the authenticator code of "twofactoruser"
- When I enter the authenticator code "000000"
- Then the authenticator code should be refused with "Invalid authenticator code."
- When I set up two-factor authentication with an authenticator app
- When I verify the authenticator app with the code "123456"
- When I turn two-factor authentication off
- Then two-factor authentication should be on
- Then I should see 10 recovery codes
- Then this browser should be remembered for two-factor sign-in

Cucumber step definitions for the account pages every ASP.NET Core app with individual accounts has, a plugin for webship-js (Playwright and Cucumber): log in and out and the refusals of the login form, two-factor sign-in with a code worked out from the authenticator key, a locked-out account, the confirmation mail and the password reset through the mail catcher, the Manage pages (profile, email, password, two-factor set-up, personal data), registration refusals, a page only a role may open and the access-denied page, the anti-forgery token of every form, the app's error page and status code pages without debug information, the validation messages of server-rendered forms, and the interactive parts of a Blazor Web App and its page handling: a wait until the interactive parts have started, a page change without a full page load, a page that streams its content, the reconnect dialog of the live connection, the notice of an unhandled error, and the valid and invalid marks of an interactive form's fields.

- Install: `npm install --save-dev @webship-js/aspnet-core-steps`
- npm: https://www.npmjs.com/package/@webship-js/aspnet-core-steps
- Source: https://github.com/webship/aspnet-core-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions
- Load it: add `'node_modules/@webship-js/aspnet-core-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (85)

### Then I should not be allowed to open "/Admin"

Assert that the session of the browser may, or may not, open a page of the app. A refused visitor is sent to the login page; a refused account is sent to the Access denied page (the app answers a refusal with a redirect, so the browser never sees a 403 there) or gets a 401 or 403 answer.

```gherkin
Then I should not be allowed to open "/Admin"
Then I should be allowed to open "/Admin"
And we should not be allowed to open "/Movies"
Then I should be allowed to open "/Movies/Create"
But I should not be allowed to open "/Identity/Account/Manage"
```

Pattern: `/^(I |we )*should( not)* be allowed to open "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-i-should-not-be-allowed-to-open

### Then every form that posts on this page should carry an anti-forgery token

Assert that every form of the page that posts carries its anti-forgery token (a hidden `__RequestVerificationToken` field with a value), the token the app checks on every post.

```gherkin
Then every form that posts on this page should carry an anti-forgery token
Then every form that posts on this page should carry a CSRF token
And every form that posts on this page should carry an anti-forgery token
Then every form that posts on this page should carry a CSRF token
And every form that posts on this page should carry an anti-forgery token
```

Pattern: `/^every form that posts on this page should carry (?:an anti-forgery|a CSRF) token$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-every-form-that-posts-on-this-page-should-carry-an-anti-forgery-token

### Then the form of the "Log in" button should carry an anti-forgery token

Assert that the form of a button (found by its words) carries its anti-forgery token.

```gherkin
Then the form of the "Log in" button should carry an anti-forgery token
Then the form of the "Save" button should carry a CSRF token
And the form of the "Logout" button should carry an anti-forgery token
Then the form of the "Register" button should carry an anti-forgery token
And the form of the "Change email" button should carry a CSRF token
```

Pattern: `/^the form of the "([^"]*)" button should carry (?:an anti-forgery|a CSRF) token$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-the-form-of-the-button-should-carry-an-anti-forgery-token

### When I press "Save" with a forged token

Press a button of a form after replacing its anti-forgery token with a forged one, as a forged request carries, and wait for the page the app answers with: it refuses it (400 Bad Request) and changes nothing.

```gherkin
When I press "Save" with a forged token
When we press "Log in" with a forged token
And I press "Update password" with a forged token
When I press "Delete" with a forged token
When I press "Logout" with a forged token
```

Pattern: `/^(I |we )*press "([^"]*)" with a forged token$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/when-i-press-with-a-forged-token

### When a page of another site sends a form to "/Identity/Account/Logout"

Send a form to a path of the app from a page of another site, with the browser's cookies as the browser sends them (a forged cross-site request): an empty form, with no token of the app. The app must refuse it; assert it with "the form of the other site should be refused" and what it changed with the steps after. The page of the other site is closed afterwards and the scenario goes on in its own page.

```gherkin
When a page of another site sends a form to "/Identity/Account/Logout"
When a page of another site sends a form to "/Identity/Account/Manage"
And a page of another site sends a form to "/Movies/Delete/1"
When a page of another site sends a form to "/Identity/Account/Manage/ChangePassword"
When a page of another site sends a form to "/Identity/Account/Manage/Disable2fa"
```

Pattern: `/^a page of another site sends a form to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/when-a-page-of-another-site-sends-a-form-to

### When a page of another site sends a form to "/Movies/Edit/2" with:

Send a form to a path of the app from a page of another site, with the field values of a table (name | value) and no token of the app, as a forged cross-site request carries them.

```gherkin
When a page of another site sends a form to "/Movies/Edit/2" with:
When a page of another site sends a form to "/Identity/Account/Manage" with:
And a page of another site sends a form to "/Movies/Create" with:
When a page of another site sends a form to "/Identity/Account/Manage/Email?handler=ChangeEmail" with:
When a page of another site sends a form to "/Movies/Delete/1" with:
```

Pattern: `/^a page of another site sends a form to "([^"]*)" with:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/when-a-page-of-another-site-sends-a-form-to-with

### Then the form of the other site should be refused

Assert that the app refused the form a page of another site sent: it answered with a refusal (400) or sent the browser to the login page (the sign-in cookie is not sent with a form of another site), and nothing it guards was done.

```gherkin
Then the form of the other site should be refused
And the form of the other site should be refused
Then the form of the other site should be refused
But the form of the other site should be refused
Then the form of the other site should be refused
```

Pattern: `/^the form of the other site should be refused$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-the-form-of-the-other-site-should-be-refused

### When I ask for a password reset link for "user"

Ask for a password reset link for an account of the registry (its email) or an address, on the account page ForgotPassword ("Forgot your password?"), as a visitor does. The app answers every address the same way ("Please check your email to reset your password.") and mails a link to a confirmed account only.

```gherkin
When I ask for a password reset link for "user"
When we ask for a password reset link for "nobody@example.com"
And I ask for a password reset link for "unconfirmeduser"
When I ask for a password reset link for "user@example.com"
When I ask for a password reset link for "administrator"
```

Pattern: `/^(I |we )*ask for a password reset link for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/when-i-ask-for-a-password-reset-link-for

### When I reset the password of "user" on the reset page

On the page the reset link of the mail opened (ResetPassword), reset the password of an account of the registry to the password the registry has for it (so the account keeps the password the suite knows): its email, the password and its confirmation, then "Reset". The page then says "Your password has been reset."

```gherkin
When I reset the password of "user" on the reset page
When we reset the password of "administrator" on the reset page
And I reset the password of "user" on the reset page
When I reset the password of "twofactoruser" on the reset page
Then we reset the password of "user" on the reset page
```

Pattern: `/^(I |we )*reset the password of "([^"]*)" on the reset page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/when-i-reset-the-password-of-on-the-reset-page

### When I ask for a new confirmation email for "unconfirmeduser"

Ask the app to send the confirmation mail of an account again (the account page ResendEmailConfirmation, "Resend email confirmation"). The page answers "Verification email sent. Please check your email." for every address, and mails an existing account a link that confirms its email.

```gherkin
When I ask for a new confirmation email for "unconfirmeduser"
When we ask for a new confirmation email for "user"
And I ask for a new confirmation email for "nobody@example.com"
When I ask for a new confirmation email for "unconfirmeduser@example.com"
When I ask for a new confirmation email for "user"
```

Pattern: `/^(I |we )*ask for a new confirmation email for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/when-i-ask-for-a-new-confirmation-email-for

### When I try to register with:

Fill in the registration form (the account page Register) with the values of a table (field | value) and press its button, as a person does. A suite tests registration through its refusals only (a taken address, a weak or a mismatched password, a missing field): it never creates an account.

```gherkin
When I try to register with:
When we try to register with:
And I try to register with:
When I try to register with:
Then I try to register with:
```

Pattern: `/^(I |we )*try to register with:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/when-i-try-to-register-with

### Then I should see the lockout page

Assert that the browser shows the Lockout page ("Locked out", "This account has been locked out, please try again later."), where the app sends an account that is locked out.

```gherkin
Then I should see the lockout page
Then we should see the lockout page
And I should see the lockout page
Then I should see the lockout page
And we should see the lockout page
```

Pattern: `/^(I |we )*should see the lockout page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-i-should-see-the-lockout-page

### Then I should see the access denied page

Assert that the browser shows the Access denied page ("Access denied", "You do not have access to this resource."), where the app sends a signed-in account that a page refuses.

```gherkin
Then I should see the access denied page
Then we should see the access denied page
And I should see the access denied page
Then I should see the access denied page
And we should see the access denied page
```

Pattern: `/^(I |we )*should see the access denied page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-i-should-see-the-access-denied-page

### When I go to the "Password" page of my account

Go to a page of the signed-in account's Manage pages by the words of its link ("Profile", "Email", "Password", "Two-factor authentication", "Personal data"), as a person does from the account's page.

```gherkin
When I go to the "Password" page of my account
When we go to the "Email" page of my account
And I go to the "Two-factor authentication" page of my account
When I go to the "Personal data" page of my account
When I go to the "Profile" page of my account
```

Pattern: `/^(I |we )*go to the "([^"]*)" page of (?:my|our) account$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/when-i-go-to-the-page-of-my-account

### Then I should be on the "Password" page of my account

Assert which page of the Manage pages is on screen: the active link of their navigation.

```gherkin
Then I should be on the "Password" page of my account
Then we should be on the "Email" page of my account
And I should be on the "Two-factor authentication" page of my account
Then I should be on the "Profile" page of my account
And I should be on the "Personal data" page of my account
```

Pattern: `/^(I |we )*should be on the "([^"]*)" page of (?:my|our) account$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-i-should-be-on-the-page-of-my-account

### Then I should see the status message "Your profile has been updated"

Assert the status message a page shows after it did something ("Your profile has been updated", "Your password has been changed."): the alert of the Manage pages, a dismissible one with a close button, read without the button. A message that ends with a full stop matches with or without it.

```gherkin
Then I should see the status message "Your profile has been updated"
Then I should see the status message "Your password has been changed."
And we should see the status message "Confirmation link to change email sent. Please check your email."
Then I should see the status message "Your authenticator app has been verified."
And I should see the status message "2fa has been disabled. You can reenable 2fa when you setup an authenticator app"
```

Pattern: `/^(I |we )*should see the status message "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-i-should-see-the-status-message

### When I change my password to "Changed-Pass-123"

Change the password of the signed-in account on its Password page ("Current password", "New password", "Confirm new password", "Update password"): from the one it has to a new one. The scenario logs in with the new one from then on; change it back before the scenario ends ("I change my password back"), or it is put back after it.

```gherkin
When I change my password to "Changed-Pass-123"
When we change our password to "Another-Pass-456"
And I change my password to "Changed-Pass-123"
When I change my password to "New.Password.789"
When we change our password to "Changed-Pass-123"
```

Pattern: `/^(I |we )*change (?:my|our) password to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/when-i-change-my-password-to

### When I change my password back

Change the password of the signed-in account back to the one the users registry has for it.

```gherkin
When I change my password back
When we change our password back
And I change my password back
Then I change my password back
When I change my password back
```

Pattern: `/^(I |we )*change (?:my|our) password back$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/when-i-change-my-password-back

### When I change my email to "user-changed@example.com"

Ask to change the email of the signed-in account on its Email page ("New email", "Change email"). The app mails a confirmation link to the new address and changes nothing until it is opened; opening it ("I open the "clicking here" link of the email to "<new address>"") changes the email, and the name the account logs in with. Change it back before the scenario ends ("I change my email back"), or it is put back after it.

```gherkin
When I change my email to "user-changed@example.com"
When we change our email to "someone-else@example.org"
And I change my email to "user-changed@example.com"
When I change my email to "user@example.com"
When I change my email to "not-an-address"
```

Pattern: `/^(I |we )*change (?:my|our) email to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/when-i-change-my-email-to

### When I change my email back

Change the email of the signed-in account back to the one the users registry has for it, the whole way: the request on its Email page, the confirmation mail to that address, and its link.

```gherkin
When I change my email back
When we change our email back
And I change my email back
Then I change my email back
When I change my email back
```

Pattern: `/^(I |we )*change (?:my|our) email back$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/when-i-change-my-email-back

### When I download my personal data

Download the personal data of the signed-in account from its Personal data page (the button "Download"). The file is kept where webship-js's download steps read it (`the downloaded file name should be "PersonalData.json"`, `the downloaded file should contain:`).

```gherkin
When I download my personal data
When we download our personal data
And I download my personal data
Then I download my personal data
When I download my personal data
```

Pattern: `/^(I |we )*download (?:my|our) personal data$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/when-i-download-my-personal-data

### Then my personal data should show "Email" as "user@example.com"

Assert a value of the personal data downloaded last: its field ("Email", "UserName", "TwoFactorEnabled") and the value the file gives it, as text.

```gherkin
Then my personal data should show "Email" as "user@example.com"
Then our personal data should show "EmailConfirmed" as "True"
And my personal data should show "TwoFactorEnabled" as "False"
Then my personal data should show "UserName" as "user@example.com"
And my personal data should show "PhoneNumber" as "null"
```

Pattern: `/^(?:my|our) personal data should show "([^"]*)" as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-my-personal-data-should-show-as

### Then I should see the 404 error page

Assert that the browser shows the error page of a status: the status the app answered with, and a page that is an error page (the exception handler's page for 500, "An error occurred while processing your request."; the status code page of the app for the others, which names the status or says the page was not found).

```gherkin
Then I should see the 404 error page
Then I should see the 500 error page
And we should see the 400 error page
Then I should see the 404 error page
And I should see the 500 error page
```

Pattern: `/^(I |we )*should see the (\d{3}) error page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-i-should-see-the-404-error-page

### Then the page should not show debug information

Assert that the page shows no debug information: not the developer exception page, no exception type, no stack frame, no source file with its line. A live app runs in production, where its error page gives a request ID and nothing of the exception.

```gherkin
Then the page should not show debug information
And the page should not show debug information
Then the page should not show debug information
But the page should not show debug information
And the page should not show debug information
```

Pattern: `/^the page should not show debug information$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-the-page-should-not-show-debug-information

### Then I should see the developer exception page

Assert that the browser shows the developer exception page, which a development run shows for an exception ("An unhandled exception occurred while processing the request.", the exception, its stack): what a live app must never show.

```gherkin
Then I should see the developer exception page
Then we should see the developer exception page
And I should see the developer exception page
Then I should see the developer exception page
And we should see the developer exception page
```

Pattern: `/^(I |we )*should see the developer exception page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-i-should-see-the-developer-exception-page

### Then the error page should show its request ID

Assert that the error page gives the request ID of the failed request ("Request ID: 00-…"), which the logs of the app carry, so a person can report it.

```gherkin
Then the error page should show its request ID
And the error page should show its request ID
Then the error page should show its request ID
And the error page should show its request ID
Then the error page should show its request ID
```

Pattern: `/^the error page should show its request ID$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-the-error-page-should-show-its-request-id

### Then the "Email" field should have the error "The Email field is required."

Assert the validation message next to a field (found by its label), as the page's own checks or the app's write it ("The Email field is required.", "The password and confirmation password do not match.").

```gherkin
Then the "Email" field should have the error "The Email field is required."
Then the "Confirm Password" field should have the error "The password and confirmation password do not match."
And the "Title" field should have the error "The field Title must be a string with a minimum length of 3 and a maximum length of 60."
Then the "Phone number" field should have the error "The Phone number field is not a valid phone number."
And the "Price" field should have the error "The field Price must be between 1 and 100."
```

Pattern: `/^the "([^"]*)" field should have the error "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-the-field-should-have-the-error

### Then the "Email" field should have no error

Assert that a field (found by its label) shows no validation message.

```gherkin
Then the "Email" field should have no error
Then the "Password" field should have no error
And the "Genre" field should have no error
Then the "Rating" field should have no error
But the "Phone number" field should have no error
```

Pattern: `/^the "([^"]*)" field should have no error$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-the-field-should-have-no-error

### Then the form should show the errors:

Assert the validation messages of a form, field by field (a table with the columns field and error). A field may be listed more than once for more than one message.

```gherkin
Then the form should show the errors:
And the form should show the errors:
Then the form should show the errors:
Then the form should show the errors:
But the form should show the errors:
```

Pattern: `/^the form should show the errors:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-the-form-should-show-the-errors

### Then the form should show the error "Username 'user@example.com' is already taken."

Assert an error the form shows, wherever the page writes it: its validation summary (a message the app gives for the form rather than one field: "Username 'user@example.com' is already taken.", "Incorrect password."), its error status message ("Error: ..." in a Blazor Web App), or the message next to one of its fields ("Verification code is invalid." is a field's on the default account pages and the page's in a Blazor Web App).

```gherkin
Then the form should show the error "Username 'user@example.com' is already taken."
Then the form should show the error "Incorrect password."
And the form should show the error "Passwords must have at least one digit ('0'-'9')."
Then the form should show the error "Invalid login attempt."
And the form should show the error "Verification code is invalid."
```

Pattern: `/^the form should show the error "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-the-form-should-show-the-error

### Then the form should show no errors

Assert that the form shows no validation message at all: no field error and no error of the whole form.

```gherkin
Then the form should show no errors
And the form should show no errors
Then the form should show no errors
But the form should show no errors
Then the form should show no errors
```

Pattern: `/^the form should show no errors$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-the-form-should-show-no-errors

### When I press "Create" with the checks of the page turned off

Press a button of a form with the page's own checks turned off for that form (the scripts that check the fields before the form is sent, and the browser's), so the form reaches the app and its own validation answers: the app must refuse what the page would have refused. The step waits for the page the app answers with.

```gherkin
When I press "Create" with the checks of the page turned off
When we press "Save" with the checks of the page turned off
And I press "Register" with the checks of the page turned off
When I press "Update password" with the checks of the page turned off
When I press "Log in" with the checks of the page turned off
```

Pattern: `/^(I |we )*press "([^"]*)" with the checks of the page turned off$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/when-i-press-with-the-checks-of-the-page-turned-off

### Then the details should show "Genre" as "Comedy"

Assert a value of the details a page lists (a `dl` of labels and values, as the Details and Delete pages the official scaffolder writes have): the label as the page writes it, and its value.

```gherkin
Then the details should show "Genre" as "Comedy"
Then the details should show "Title" as "Ghostbusters"
And the details should show "Release Date" as "03/13/1984"
Then the details should show "Rating" as "G"
And the details should show "Title" as "The Test Movie"
```

Pattern: `/^the details should show "([^"]*)" as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-the-details-should-show-as

### Then the page should have finished loading

Wait until the page has finished loading: the document is loaded, a page change of the app (a link or a form followed without a full page load) has ended, and the content it streams has all arrived. It also notes the page, for "the page should have changed without a full page load".

```gherkin
Then the page should have finished loading
And the page should have finished loading
Given the page should have finished loading
When the page should have finished loading
But the page should have finished loading
```

Pattern: `/^the page should have finished loading$/`

### When I wait for the page to be interactive

Wait until the interactive parts of the page have started, so a click on them is not lost: no part is still waiting for its live session (or its code in the browser), and the page has elements that answer events.

```gherkin
When I wait for the page to be interactive
And I wait for the page to be interactive
Given I wait for the page to be interactive
When we wait for the page to be interactive
Then I wait for the page to be interactive
```

Pattern: `/^(I |we )*wait for the page to be interactive$/`

### Then the page should be interactive

Assert that the interactive parts of the page have started (waiting for them, within the wait budget).

```gherkin
Then the page should be interactive
And the page should be interactive
Given the page should be interactive
But the page should be interactive
When the page should be interactive
```

Pattern: `/^the page should be interactive$/`

### Then the page should have no interactive parts

Assert that the page is rendered on the server only: no element of it answers events of its own (its links and forms are still followed by the app's page handling).

```gherkin
Then the page should have no interactive parts
And the page should have no interactive parts
But the page should have no interactive parts
Given the page should have no interactive parts
When the page should have no interactive parts
```

Pattern: `/^the page should have no interactive parts$/`

### Then the "Click me" button should be interactive

Assert that a button (found by its words) answers clicks of its own: the framework has attached its handler. With "not", that it has none (yet): a click on it would be lost or sent as a form.

```gherkin
Then the "Click me" button should be interactive
And the "Break the page" button should be interactive
Then the "Place order" button should be interactive
But the "Send" button should not be interactive
And the "Log in" button should not be interactive
```

Pattern: `/^the "([^"]*)" button should (not )?be interactive$/`

### Then the page should have changed without a full page load

Assert that the page changed (a link followed, a form sent) without a full page load: the app patched the page it shows, after the step that last noted it.

```gherkin
Then the page should have changed without a full page load
And the page should have changed without a full page load
But the page should have changed without a full page load
Given the page should have changed without a full page load
When the page should have changed without a full page load
```

Pattern: `/^the page should have changed without a full page load$/`

### Then the page should have been loaded in full

Assert that the page was loaded in full since the step that last noted it (a link that leaves the app's page handling, a form sent the classic way).

```gherkin
Then the page should have been loaded in full
And the page should have been loaded in full
But the page should have been loaded in full
Given the page should have been loaded in full
When the page should have been loaded in full
```

Pattern: `/^the page should have been loaded in full$/`

### Then the page "/weather" should stream its content

Assert that the app streams the content of a page: it sends the page at once and the rest of its content after it, in streamed parts. With "not", that the page comes in one piece.

```gherkin
Then the page "/weather" should stream its content
And the page "/counter" should not stream its content
Then the page "/" should not stream its content
But the page "/order" should not stream its content
And the page "/weather" should stream its content
```

Pattern: `/^the page "([^"]*)" should (not )?stream its content$/`

### Then the page "/weather" should show "Loading..." while its content streams

Assert what a page that streams its content shows before its content arrives (its placeholder).

```gherkin
Then the page "/weather" should show "Loading..." while its content streams
And the page "/weather" should show "Weather" while its content streams
Then the page "/reports" should show "Loading the report..." while its content streams
And the page "/orders" should show "Please wait" while its content streams
Then the page "/weather/2026" should show "Loading..." while its content streams
```

Pattern: `/^the page "([^"]*)" should show "([^"]*)" while its content streams$/`

### When the live connection to the server drops

Cut the live connection of the page to the server, the way a network drop does (the framework's own way of closing it, which its tests use). The page then tries to reconnect.

```gherkin
When the live connection to the server drops
And the live connection to the server drops
Given the live connection to the server drops
When the live connection to the server is lost
And the live connection to the server is lost
```

Pattern: `/^the live connection to the server (?:drops|is lost)$/`

### Then I should see the reconnect dialog

Assert that the page shows its reconnect dialog: the live connection to the server is lost and the page is trying to get it back.

```gherkin
Then I should see the reconnect dialog
And I should see the reconnect dialog
Then we should see the reconnect dialog
But I should see the reconnect dialog
Given I should see the reconnect dialog
```

Pattern: `/^(I |we )*should see the reconnect dialog$/`

### Then the page should be connected again

Assert that the page got its live connection back: the reconnect dialog is gone and the interactive parts answer again (with the state they had: a session the server kept is taken up again).

```gherkin
Then the page should be connected again
And the page should be connected again
When the page should be connected again
Given the page should be connected again
But the page should be connected again
```

Pattern: `/^the page should be connected again$/`

### Then I should see the unhandled error notice

Assert that the page shows (or, with "not", does not show) the notice of an unhandled error, which an interactive part shows when its code fails ("An unhandled error has occurred. Reload").

```gherkin
Then I should see the unhandled error notice
And I should not see the unhandled error notice
Then we should see the unhandled error notice
But I should not see the unhandled error notice
Given I should not see the unhandled error notice
```

Pattern: `/^(I |we )*should (not )?see the unhandled error notice$/`

### When I dismiss the unhandled error notice

Dismiss the notice of an unhandled error with its close button.

```gherkin
When I dismiss the unhandled error notice
And I dismiss the unhandled error notice
When we dismiss the unhandled error notice
Given I dismiss the unhandled error notice
Then I dismiss the unhandled error notice
```

Pattern: `/^(I |we )*dismiss the unhandled error notice$/`

### When I reload the page from the unhandled error notice

Load the page again with the Reload link of the notice of an unhandled error: a full page load, a new session.

```gherkin
When I reload the page from the unhandled error notice
And I reload the page from the unhandled error notice
When we reload the page from the unhandled error notice
Given I reload the page from the unhandled error notice
Then I reload the page from the unhandled error notice
```

Pattern: `/^(I |we )*reload the page from the unhandled error notice$/`

### Then the "Name" field should be marked as invalid

Assert the state an interactive form gives a field (found by its label) once its value was checked: valid or invalid (the classes `valid` and `invalid`, and `aria-invalid`).

```gherkin
Then the "Name" field should be marked as invalid
And the "Quantity" field should be marked as valid
Then the "Size" field should be marked as invalid
But the "Name" field should be marked as valid
And the "Message" field should be marked as invalid
```

Pattern: `/^the "([^"]*)" field should be marked as (valid|invalid)$/`

### Then an email with the subject "Reset your password" should be sent to "user"

A mail with a subject came to an account of the users registry (its email) or to an address, since the scenario began.

```gherkin
Then an email with the subject "Reset your password" should be sent to "user"
Then an email with the subject "Confirm your email" should be sent to "unconfirmeduser"
Then an email with the subject "Reset your password" should be sent to "user@example.com"
And an email with the subject "Confirm your email" should be sent to "user-changed@example.com"
Then an email with the subject "Confirm" should be sent to "user"
```

Pattern: `/^an email with the subject "([^"]*)" should be sent to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-an-email-with-the-subject-should-be-sent-to

### Then no email should be sent to "nobody@example.com"

No mail came to an address since the scenario began (the app answers a password reset for an unknown or an unconfirmed address as for a known one, and sends nothing). The step waits a moment for a mail that is late.

```gherkin
Then no email should be sent to "nobody@example.com"
Then no email should be sent to "unconfirmeduser"
And no email should be sent to "nobody@example.com"
Then no email should be sent to "someone-else@example.org"
But no email should be sent to "nobody@example.com"
```

Pattern: `/^no email should be sent to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-no-email-should-be-sent-to

### Then the email with the subject "Reset your password" to "user" should contain "If you didn't request a password reset, you can ignore this email."

The mail with a subject to an account or an address says a text (in its plain text or its HTML).

```gherkin
Then the email with the subject "Reset your password" to "user" should contain "If you didn't request a password reset, you can ignore this email."
Then the email with the subject "Confirm your email" to "unconfirmeduser" should contain "Please confirm your account by clicking here"
Then the email with the subject "Reset your password" to "user@example.com" should contain "clicking here"
And the email with the subject "Confirm your email" to "user" should contain "confirm your account"
Then the email with the subject "Reset your password" to "user" should contain "Please reset your password"
```

Pattern: `/^the email with the subject "([^"]*)" to "([^"]*)" should contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-the-email-with-the-subject-to-should-contain

### When I open the "clicking here" link of the email to "user"

Open a link of the newest mail to an account or an address since the scenario began, by the words of the link ("clicking here"), in the browser.

```gherkin
When I open the "clicking here" link of the email to "user"
When we open the "clicking here" link of the email to "user@example.com"
And I open the "clicking here" link of the email to "user-changed@example.com"
When I open the "clicking here" link of the email to "unconfirmeduser"
When I open the "here" link of the email to "user"
```

Pattern: `/^(?:I|we) open the "([^"]*)" link of the email to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/when-i-open-the-link-of-the-email-to

### Given I am a logged in user with the "administrator" user

Log in as an account of the users registry (`worldParameters.users` in cucumber.js), by its handle, as a new visitor. An account that logged in earlier in the run takes its session over; otherwise the step logs in through the login form, and types the code of the account's authenticator app (worked out from `otpSecret`) when the app asks for one.

```gherkin
Given I am a logged in user with the "administrator" user
Given we are a logged in user with the "user" user
Given I am a logged in user with "twofactoruser"
And I am a logged in user with the "user" user
Given we are a logged in user with the "administrator" user
```

Pattern: `/^(I am |we are )*a logged in user with( the)* "([^"]*)"( user)*$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/given-i-am-a-logged-in-user-with-the-user

### Given I am not logged in

Start as a visitor: the browser holds no cookie of the site, so no session.

```gherkin
Given I am not logged in
Given we are not logged in
And I am not logged in
Given I am not logged in
And we are not logged in
```

Pattern: `/^(I am |we are )*not logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/given-i-am-not-logged-in

### Given I am on the login page

Open the login page (the account page Login) and wait for its form. The cookies of the browser stay.

```gherkin
Given I am on the login page
Given we are on the login page
And I am on the login page
Given I am on the login page
And we are on the login page
```

Pattern: `/^(I am |we are )*on the login page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/given-i-am-on-the-login-page

### When I go to the login page

Go to the login page (the account page Login) and wait for its form.

```gherkin
When I go to the login page
When we go to the login page
And I go to the login page
When I go to the login page
Then I go to the login page
```

Pattern: `/^(I |we )*go to the login page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/when-i-go-to-the-login-page

### When I log in as "administrator" with the login form

Log in through the login form as an account of the users registry, as a person with the account's authenticator app does: the login page on screen (so the page asked for before it opens after the login), or the login page opened for it; the code of the authenticator app typed when the app asks for one (worked out from `otpSecret`). A checkbox of the form can be ticked or unticked on the way ("Remember me?"). The step fails when the app refuses the login; to stop at the page that asks for the code, use "I submit the login form as ...".

```gherkin
When I log in as "administrator" with the login form
When we log in as "user" with the login form
When I log in as "user" with the login form and "Remember me?" checked
And I log in as "twofactoruser" with the login form and "Remember me?" unchecked
When we log in as "twofactoruser" with the login form
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the login form(?: and "([^"]*)" (checked|unchecked))?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/when-i-log-in-as-with-the-login-form

### When I submit the login form as "twofactoruser"

Submit the login form as an account of the users registry (its email and its password) and stop on the page the app answers with: the page that asks for the code of an authenticator app, the Lockout page, the login page with its refusal, or the app. Assert the outcome with the next step.

```gherkin
When I submit the login form as "twofactoruser"
When we submit the login form as "lockeduser"
When I submit the login form as "unconfirmeduser"
And I submit the login form as "user"
When I submit the login form as "twofactoruser" with "Remember me?" checked
```

Pattern: `/^(I |we )*submit the login form as "([^"]*)"(?: with "([^"]*)" (checked|unchecked))?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/when-i-submit-the-login-form-as

### When I log in with the email "user@example.com" and the password "Wrong-password-1"

Submit the login form with an email (or a user name) and a password. The step does not expect the login to succeed: assert the outcome with the next step (the refusal of the login page, the page it goes to).

```gherkin
When I log in with the email "user@example.com" and the password "Wrong-password-1"
When we log in with the email "nobody@example.com" and the password "Whatever-123"
And I log in with the username "administrator@example.com" and the password "not-the-password"
When I log in with the email address "user@example.com" and the password ""
When we log in with the email "unconfirmeduser@example.com" and the password "Wrong-password-1"
```

Pattern: `/^(I |we )*log in with the (?:email address|email|username|user name) "([^"]*)" and the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/when-i-log-in-with-the-email-and-the-password

### Then the login should be refused with "Invalid login attempt."

Assert that the login was refused: the browser is back on the login page (or on the page of the code of an authenticator app), which says why. The default account pages say "Invalid login attempt." for a wrong password, an unknown account and an account whose email is not confirmed alike, and "Invalid authenticator code." for a wrong code.

```gherkin
Then the login should be refused with "Invalid login attempt."
Then the login should be refused with "Invalid authenticator code."
And the login should be refused with "Invalid login attempt."
Then the login should be refused with "Invalid login attempt"
But the login should be refused with "Invalid login attempt."
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-the-login-should-be-refused-with

### Then I should be on the login page

Assert that the browser shows the login page with its form: a page that needs a session sent a visitor there, a refused login came back.

```gherkin
Then I should be on the login page
Then we should be on the login page
And I should be on the login page
Then I should be on the login page
But we should be on the login page
```

Pattern: `/^(I |we )*should be on the login page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-i-should-be-on-the-login-page

### Then I should see the login form

Assert that the page shows, or does not show, a login form (a password field and a submit button).

```gherkin
Then I should see the login form
Then we should see the login form
And I should see the login form
Then I should not see the login form
But we should not see the login form
```

Pattern: `/^(I |we )*should( not)* see the login form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-i-should-see-the-login-form

### When I log out

Log out as a person does: the logout button of the page (a form that posts to the Logout account page, in the navigation of the app), else the one of the home page, else the button of the Logout page. The session cookie goes.

```gherkin
When I log out
When we log out
And I log out
Then I log out
When I log out
```

Pattern: `/^(I |we )*log out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/when-i-log-out

### When I go to the logout page

Go to the Logout account page. For a signed-in account the default account pages answer a GET with a page whose button ("Click here to Logout") logs out; nothing ends until it is pressed.

```gherkin
When I go to the logout page
When we go to the logout page
And I go to the logout page
When I go to the logout page
Then I go to the logout page
```

Pattern: `/^(I |we )*go to the logout page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/when-i-go-to-the-logout-page

### Then I should be asked to confirm the logout

Assert that the browser shows the Logout page with a button that logs out, the page asking to confirm the logout.

```gherkin
Then I should be asked to confirm the logout
Then we should be asked to confirm the logout
And I should be asked to confirm the logout
Then I should be asked to confirm the logout
And we should be asked to confirm the logout
```

Pattern: `/^(I |we )*should be asked to confirm the logout$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-i-should-be-asked-to-confirm-the-logout

### When I confirm the logout

Press the button of the Logout page, and wait for the page the logout leads to.

```gherkin
When I confirm the logout
When we confirm the logout
And I confirm the logout
When I confirm the logout
Then I confirm the logout
```

Pattern: `/^(I |we )*confirm the logout$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/when-i-confirm-the-logout

### Then I should be logged in

Assert that somebody is, or nobody is, logged in. The step opens a page only a signed-in account may open (`worldParameters.protectedPath`): a visitor is sent to the login page instead.

```gherkin
Then I should be logged in
Then we should be logged in
Then I should not be logged in
And we should not be logged in
But I should not be logged in
```

Pattern: `/^(I |we )*should( not)* be logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-i-should-be-logged-in

### Then I should be logged in as "administrator"

Assert who is logged in, by a handle of the users registry: the step opens a page only a signed-in account may open (`worldParameters.protectedPath`), whose navigation names the account in its link to the Manage pages ("Hello user@example.com!" on the default pages; the email in a Blazor Web App).

```gherkin
Then I should be logged in as "administrator"
Then we should be logged in as "user"
And I should be logged in as "twofactoruser"
Then I should be logged in as "user"
And we should be logged in as "administrator"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-i-should-be-logged-in-as

### When I close the browser and open it again

Close the browser and open it again: the browser keeps only what outlives it, its persistent cookies (a sign-in kept with "Remember me?", a browser remembered for two-factor sign-in) and its local storage, and forgets its session cookies. Open a page afterwards to see what the app makes of it.

```gherkin
When I close the browser and open it again
When we close the browser and open it again
And I close the browser and open it again
When I close the browser and open it again
Then we close the browser and open it again
```

Pattern: `/^(I |we )*close the browser and open it again$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/when-i-close-the-browser-and-open-it-again

### When my session expires

Let the session end, as the app sees it once its sign-in cookie is no good any more (its time is up, or the keys that protect it changed): the browser keeps a sign-in cookie, but one the app never issued. Open a page afterwards to see what the app makes of it.

```gherkin
When my session expires
When our session expires
And my session expires
When my session expires
Then our session expires
```

Pattern: `/^(?:my|our) session expires$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/when-my-session-expires

### Then I should be back on the page I asked for

Assert that the page a visitor asked for opens after the login: the app sent the browser to the login page instead of it (with the page in its ReturnUrl), and the login brought the browser back to it.

```gherkin
Then I should be back on the page I asked for
Then we should be back on the page we asked for
And I should be back on the page I asked for
Then I should be back on the page I asked for
And we should be back on the page we asked for
```

Pattern: `/^(I |we )*should be back on the page (?:I|we) asked for$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-i-should-be-back-on-the-page-i-asked-for

### Then the session cookie should be HttpOnly

Assert a flag of the session cookie (`worldParameters.sessionCookie`, the sign-in cookie) or of the anti-forgery cookie (`.AspNetCore.Antiforgery.<id>`), as the app set it: HttpOnly (out of reach of the page's scripts) or Secure (sent over HTTPS only).

```gherkin
Then the session cookie should be HttpOnly
Then the session cookie should be Secure
And the anti-forgery cookie should be HttpOnly
Then the anti-forgery cookie should not be Secure
And the session cookie should not be Secure
```

Pattern: `/^the (session|anti-forgery) cookie should( not)* be (HttpOnly|Secure)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-the-session-cookie-should-be-httponly

### Then the session cookie should be SameSite Lax

Assert the SameSite value of the session cookie or of the anti-forgery cookie: Lax (sent when a person follows a link to the site, not with a form another site posts), Strict, or None.

```gherkin
Then the session cookie should be SameSite Lax
Then the anti-forgery cookie should be SameSite Strict
And the session cookie should be SameSite Lax
Then the anti-forgery cookie should be SameSite Strict
And the session cookie should be SameSite Strict
```

Pattern: `/^the (session|anti-forgery) cookie should be SameSite (Lax|Strict|None)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-the-session-cookie-should-be-samesite-lax

### Then the session cookie should last 14 days

Assert how long the session cookie keeps the browser signed in: a number of days (with "Remember me?" ticked the sign-in cookie lasts 14 days by default), give or take an hour, or only as long as the browser (no expiry).

```gherkin
Then the session cookie should last 14 days
Then the session cookie should end with the browser
And the session cookie should last 14 days
Then the session cookie should last 1 day
And the session cookie should end with the browser
```

Pattern: `/^the session cookie should (?:last (\d+) days?|end with the browser)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-the-session-cookie-should-last-14-days

### Then I should be asked for the authenticator code

Assert that the browser shows the page that asks for the code of an authenticator app after the password (the account page LoginWith2fa, "Your login is protected with an authenticator app. Enter your authenticator code below.").

```gherkin
Then I should be asked for the authenticator code
Then I should be asked for a one-time code
And we should be asked for the authenticator code
Then I should be asked for the one-time code
And I should be asked for an authenticator code
```

Pattern: `/^(I |we )*should be asked for (?:a|an|the) (?:one-time|authenticator) code$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-i-should-be-asked-for-the-authenticator-code

### When I enter the authenticator code of "twofactoruser"

Type the code of an account's authenticator app on the page that asks for it, worked out from its key (the registry's `otpSecret`, or the key of a set-up made in this scenario), and send it. "Remember this machine" can be ticked on the way.

```gherkin
When I enter the authenticator code of "twofactoruser"
When I enter the one-time code of "twofactoruser"
And we enter the authenticator code of "user"
When I enter the authenticator code of "twofactoruser" with "Remember this machine" checked
When I enter the one-time code of "twofactoruser" with "Remember this machine" unchecked
```

Pattern: `/^(I |we )*enter the (?:one-time|authenticator) code of "([^"]*)"(?: with "([^"]*)" (checked|unchecked))?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/when-i-enter-the-authenticator-code-of

### When I enter the authenticator code "000000"

Type a code of one's own on the page that asks for the code of an authenticator app, and send it: a wrong code, for the refusal.

```gherkin
When I enter the authenticator code "000000"
When I enter the one-time code "123456"
And we enter the authenticator code "999999"
When I enter the authenticator code "12345"
When I enter the one-time code "000000"
```

Pattern: `/^(I |we )*enter the (?:one-time|authenticator) code "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/when-i-enter-the-authenticator-code

### Then the authenticator code should be refused with "Invalid authenticator code."

Assert that a code was refused: the page that asks for it is back, with its reason ("Invalid authenticator code.").

```gherkin
Then the authenticator code should be refused with "Invalid authenticator code."
Then the one-time code should be refused with "Invalid authenticator code."
And the authenticator code should be refused with "Invalid authenticator code."
Then the authenticator code should be refused with "Invalid authenticator code"
But the one-time code should be refused with "Invalid authenticator code."
```

Pattern: `/^the (?:one-time|authenticator) code should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-the-authenticator-code-should-be-refused-with

### When I set up two-factor authentication with an authenticator app

Set up an authenticator app for the signed-in account on its Manage pages, as a person does: the link of the two-factor page ("Add authenticator app", or "Set up authenticator app"), the key the page shows typed into the app (the step works the code out from it), the code verified. The page then says "Your authenticator app has been verified." and shows the recovery codes. The key is kept for the rest of the scenario: a login of the account types its codes. Turn it off again before the scenario ends ("I turn two-factor authentication off"); a scenario that does not is put back after it.

```gherkin
When I set up two-factor authentication with an authenticator app
When we set up two-factor authentication with an authenticator app
And I set up two-factor authentication with an authenticator app
When I set up two-factor authentication with an authenticator app
Then we set up two-factor authentication with an authenticator app
```

Pattern: `/^(I |we )*set up two-factor authentication with an authenticator app$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/when-i-set-up-two-factor-authentication-with-an-authenticator-app

### When I verify the authenticator app with the code "123456"

Send a code of one's own on the set-up page of an authenticator app (it is opened from the two-factor page when it is not on screen): a wrong code, for the refusal ("Verification code is invalid.").

```gherkin
When I verify the authenticator app with the code "123456"
When we verify the authenticator app with the code "000000"
And I verify the authenticator app with the code "999999"
When I verify the authenticator app with the code "12345"
When I verify the authenticator app with the code ""
```

Pattern: `/^(I |we )*verify the authenticator app with the code "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/when-i-verify-the-authenticator-app-with-the-code

### When I turn two-factor authentication off

Turn two-factor sign-in off for the signed-in account: the page "Disable two-factor authentication (2FA)" of its Manage pages and its button "Disable 2FA". The page then says "2fa has been disabled."

```gherkin
When I turn two-factor authentication off
When we turn two-factor authentication off
And I turn two-factor authentication off
When I turn two-factor authentication off
Then we turn two-factor authentication off
```

Pattern: `/^(I |we )*turn two-factor authentication off$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/when-i-turn-two-factor-authentication-off

### Then two-factor authentication should be on

Assert whether two-factor sign-in is on for the signed-in account, as its two-factor page shows it: on, the page offers "Disable 2FA"; off, it does not.

```gherkin
Then two-factor authentication should be on
Then two-factor authentication should be off
And two-factor authentication should be on
And two-factor authentication should be off
But two-factor authentication should be off
```

Pattern: `/^two-factor authentication should be (on|off)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-two-factor-authentication-should-be-on

### Then I should see 10 recovery codes

Assert the recovery codes the page shows after a set-up (or after "Reset recovery codes"): their number, each a code of its own.

```gherkin
Then I should see 10 recovery codes
Then we should see 10 recovery codes
And I should see 10 recovery codes
Then I should see 5 recovery codes
And we should see 10 recovery codes
```

Pattern: `/^(I |we )*should see (\d+) recovery codes?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-i-should-see-10-recovery-codes

### Then this browser should be remembered for two-factor sign-in

Assert that this browser is, or is not, remembered for two-factor sign-in ("Remember this machine" on the page of the code): the app keeps a cookie for it (`worldParameters.twoFactorRememberCookie`), and asks the account for no code in this browser while it lasts. "Forget this browser" on the two-factor page takes it away.

```gherkin
Then this browser should be remembered for two-factor sign-in
Then this browser should not be remembered for two-factor sign-in
And this browser should be remembered for two-factor sign-in
And this browser should not be remembered for two-factor sign-in
But this browser should not be remembered for two-factor sign-in
```

Pattern: `/^this browser should( not)* be remembered for two-factor sign-in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/aspnet-core-step-definitions/then-this-browser-should-be-remembered-for-two-factor-sign-in
