# @webship-js/laravel-steps

> Source: @webship-js/laravel-steps 2.0.4 (npm, MIT), https://github.com/webship/laravel-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I ask for a password reset link for "member"
- Then an email with the subject "Reset your password" should be sent to "member"
- Then no email should be sent to "nobody@example.com"
- Then the email with the subject "Reset your password" to "member" should contain "This password reset link will expire in 60 minutes."
- When I open the "Reset Password" link of the email to "member"
- Then I should see the email verification notice
- Then I should be asked to confirm my password
- When I confirm my password as "member"
- When I confirm my password with "wrong-password"
- When I open "Settings" from the user menu
- Then the user menu should offer "Settings"
- Then the user menu should name "member"
- Then the navigation should have the item "Dashboard"
- Then the navigation should show "Dashboard" as the current page
- When I choose the "Dark" appearance
- Then the chosen appearance should be "Dark"
- Then the page should be shown in the dark appearance
- Then I should see the 404 error page
- Then the page should not show debug information
- When a page of another site sends a form to "/login"
- When I use the maintenance bypass
- When I fill in "Password" with the password of "member"
- Then the "Name" field should hold the name of "member"
- Then the "Email address" field should have the error "These credentials do not match our records."
- Then the "Name" field should have no error
- Then the "Name" field should block submission as required
- Then I should see the status message "We have emailed your password reset link."
- Then I should see the notification "Profile updated."
- Then I should not see a notification
- When I show the value of the "Password" field
- Then the "Password" field should show its value
- Given I am a logged in user with the "member" user
- When I log in as "member" with the login form
- When I log in with the email "member@example.com" and the password "wrong-password"
- When I try to log in 6 times with the email "guess@example.com" and a wrong password
- When I log out
- Then I should be logged in
- Then I should be logged in as "member"
- Then I should see the login form

Cucumber step definitions for apps made from the official starter kits, a plugin for webship-js (Playwright and Cucumber): the session and its limits, registration refusals, the password reset through the mail, email verification, password confirmation, the settings pages, notifications, field errors, the error pages, maintenance mode and the debug page check.

- Install: `npm install --save-dev @webship-js/laravel-steps`
- npm: https://www.npmjs.com/package/@webship-js/laravel-steps
- Source: https://github.com/webship/laravel-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions
- Load it: add `'node_modules/@webship-js/laravel-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (39)

### When I ask for a password reset link for "member"

Ask for a password reset link, as a person does: the "Forgot password" page, the address of an account (a handle of the users registry stands for its address, anything else is used as it is), the button. Assert the outcome with the next step: the status message, or the error under the field.

```gherkin
When I ask for a password reset link for "member"
When we ask for a password reset link for "unverified"
When I ask for a password reset link for "nobody@example.com"
And I ask for a password reset link for "member" again
When we ask for a password reset link for "member@example.com"
```

Pattern: `/^(I |we )*ask for a password reset link for "([^"]*)"( again)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/when-i-ask-for-a-password-reset-link-for

### Then an email with the subject "Reset your password" should be sent to "member"

Assert that the app sent an e-mail with a subject to an address (a handle of the users registry stands for its address) since the step that asked for it.

```gherkin
Then an email with the subject "Reset your password" should be sent to "member"
Then an email with the subject "Verify your email address" should be sent to "unverified"
And an email with the subject "Reset your password" should be sent to "member@example.com"
Then an email with the subject "Reset your password" should be sent to "unverified"
And an email with the subject "Verify your email address" should be sent to "unverified@example.com"
```

Pattern: `/^an email with the subject "([^"]*)" should be sent to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/then-an-email-with-the-subject-should-be-sent-to

### Then no email should be sent to "nobody@example.com"

Assert that the app sent no e-mail to an address since the step that asked for one: a request it refused sends nothing.

```gherkin
Then no email should be sent to "nobody@example.com"
Then no email should be sent to "member"
And no email should be sent to "unverified"
Then no email should be sent to "no-such-account@example.org"
And no email should be sent to "nobody@example.com"
```

Pattern: `/^no email should be sent to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/then-no-email-should-be-sent-to

### Then the email with the subject "Reset your password" to "member" should contain "This password reset link will expire in 60 minutes."

Assert that the newest e-mail to an address with a subject holds a text.

```gherkin
Then the email with the subject "Reset your password" to "member" should contain "This password reset link will expire in 60 minutes."
Then the email with the subject "Verify your email address" to "unverified" should contain "Please click the button below to verify your email address."
And the email with the subject "Reset your password" to "member" should contain "If you did not request a password reset, no further action is required."
Then the email with the subject "Reset your password" to "member@example.com" should contain "Reset Password"
And the email with the subject "Verify your email address" to "unverified" should contain "Verify Email Address"
```

Pattern: `/^the email with the subject "([^"]*)" to "([^"]*)" should contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/then-the-email-with-the-subject-to-should-contain

### When I open the "Reset Password" link of the email to "member"

Open a link of an e-mail the app sent, by the text a person clicks (the button of the mail), as a person does: the newest e-mail to the address (a handle of the users registry stands for its address) that holds such a link, since the step that asked for it. "with a changed signature" opens a copy of a signed link whose signature was altered, as a link that was tampered with arrives.

```gherkin
When I open the "Reset Password" link of the email to "member"
When I open the "Verify Email Address" link of the email to "unverified" with a changed signature
And we open the "Reset Password" link of the email to "unverified"
When I open the "Reset Password" link of the email to "member@example.com"
When we open the "Verify Email Address" link of the email to "unverified@example.com" with a changed signature
```

Pattern: `/^(I |we )*open the "([^"]*)" link of the email to "([^"]*)"( with a changed signature)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/when-i-open-the-link-of-the-email-to

### Then I should see the email verification notice

Assert that the browser shows, or does not show, the email verification notice the app keeps an account on until its address is verified: the notice at /email/verify and its "Resend verification email" button.

```gherkin
Then I should see the email verification notice
Then I should not see the email verification notice
And we should see the email verification notice
Then we should not see the email verification notice
But I should see the email verification notice
```

Pattern: `/^(I |we )*should( not)* see the email verification notice$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/then-i-should-see-the-email-verification-notice

### Then I should be asked to confirm my password

Assert that the app asks for the password before it opens a page: the password confirmation page, with its password field and its "Confirm" button. The app asks again once the confirmation of the session is older than its timeout (three hours on a new app).

```gherkin
Then I should be asked to confirm my password
Then I should not be asked to confirm my password
And we should be asked to confirm our password
Then we should not be asked to confirm our password
But I should be asked to confirm my password
```

Pattern: `/^(I |we )*should( not)* be asked to confirm (?:my|our) password$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/then-i-should-be-asked-to-confirm-my-password

### When I confirm my password as "member"

Confirm the password on the password confirmation page with the password of an account of the users registry, as a person does, and wait for the answer: the page that asked for it, or the error under the field.

```gherkin
When I confirm my password as "member"
When we confirm our password as "member"
And I confirm my password as "member"
When I confirm my password as "unverified"
And we confirm our password as "member"
```

Pattern: `/^(I |we )*confirm (?:my|our) password as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/when-i-confirm-my-password-as

### When I confirm my password with "wrong-password"

Send the password confirmation form with a password as it is written: a wrong one, to see the form refuse it. Assert the outcome with the next step.

```gherkin
When I confirm my password with "wrong-password"
When we confirm our password with "not-my-password"
And I confirm my password with "wrong-password"
When I confirm my password with "12345678"
And we confirm our password with "wrong-password"
```

Pattern: `/^(I |we )*confirm (?:my|our) password with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/when-i-confirm-my-password-with

### When I open "Settings" from the user menu

Open an item of the user menu, as a person does: the button with the name of the signed-in account, then the item.

```gherkin
When I open "Settings" from the user menu
When we open "Settings" from the user menu
And I open "Settings" from the user menu
Then I open "Settings" from the user menu
Given I open "Settings" from the user menu
```

Pattern: `/^(I |we )*open "([^"]*)" from the user menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/when-i-open-from-the-user-menu

### Then the user menu should offer "Settings"

Assert the items the user menu offers, or that it does not offer one.

```gherkin
Then the user menu should offer "Settings"
Then the user menu should offer "Log out"
And the user menu should not offer "Administration"
Then the user menu should not offer "Billing"
And the user menu should offer "Settings"
```

Pattern: `/^the user menu should( not)* offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/then-the-user-menu-should-offer

### Then the user menu should name "member"

Assert that the user menu names an account of the users registry: its name (when the registry gives one) and its address. A menu that shows no address (an admin panel drawn on the app shows the name only) names the account by its name.

```gherkin
Then the user menu should name "member"
And the user menu should name "member"
Then the user menu should name "unverified"
Then the user menu should name "member"
But the user menu should name "member"
```

Pattern: `/^the user menu should name "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/then-the-user-menu-should-name

### Then the navigation should have the item "Dashboard"

Assert that the navigation of the page (the sidebar, the settings navigation) has, or does not have, an item.

```gherkin
Then the navigation should have the item "Dashboard"
Then the navigation should have the item "Appearance"
And the navigation should not have the item "Administration"
Then the navigation should have the item "Security"
And the navigation should not have the item "Billing"
```

Pattern: `/^the navigation should( not)* have the item "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/then-the-navigation-should-have-the-item

### Then the navigation should show "Dashboard" as the current page

Assert which item of the navigation is the page on screen: the item the page marks as current (aria-current, data-current, data-active), or, where a kit marks it only with a colour, the item whose address is the page's.

```gherkin
Then the navigation should show "Dashboard" as the current page
Then the navigation should show "Profile" as the current page
And the navigation should show "Security" as the current page
Then the navigation should not show "Dashboard" as the current page
And the navigation should show "Appearance" as the current page
```

Pattern: `/^the navigation should( not)* show "([^"]*)" as the current page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/then-the-navigation-should-show-as-the-current-page

### When I choose the "Dark" appearance

Choose an appearance on the appearance settings page, as a person does: the option named "Light", "Dark" or "System", whether the kit draws the options as a radio group or as a row of buttons.

```gherkin
When I choose the "Dark" appearance
When I choose the "Light" appearance
And we choose the "System" appearance
When we choose the "Dark" appearance
And I choose the "System" appearance
```

Pattern: `/^(I |we )*choose the "(Light|Dark|System)" appearance$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/when-i-choose-the-appearance

### Then the chosen appearance should be "Dark"

Assert the appearance chosen on the appearance settings page: the option marked as chosen, or, where a kit does not mark it, the preference it stored in the browser.

```gherkin
Then the chosen appearance should be "Dark"
Then the chosen appearance should be "Light"
And the chosen appearance should be "System"
Then the chosen appearance should be "System"
And the chosen appearance should be "Dark"
```

Pattern: `/^the chosen appearance should be "(Light|Dark|System)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/then-the-chosen-appearance-should-be

### Then the page should be shown in the dark appearance

Assert the appearance the page is drawn in: dark when the document carries the "dark" class the kits switch, light otherwise.

```gherkin
Then the page should be shown in the dark appearance
Then the page should be shown in the light appearance
And the page should be shown in the dark appearance
Then the page should be shown in the light appearance
But the page should be shown in the light appearance
```

Pattern: `/^the page should be shown in the (dark|light) appearance$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/then-the-page-should-be-shown-in-the-dark-appearance

### Then I should see the 404 error page

Assert that the browser shows the error page of a status: the page answered with that status, and it shows the code (and, for the statuses the framework names, the status text: "Not Found", "Page Expired", "Server Error", "Service Unavailable"). An app with error pages of its own passes as long as they print the code. On the single-page kits a form that gets an error page for an answer shows it in a dialog over the page, or, where the app answers with an error page of its own, in place of the page: the step reads that dialog or page and the status of the background answer it holds.

```gherkin
Then I should see the 404 error page
Then I should see the 403 error page
And I should see the 419 error page
Then we should see the 500 error page
Then I should not see the 404 error page
```

Pattern: `/^(I |we )*should( not)* see the (\d{3}) error page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/then-i-should-see-the-404-error-page

### Then the page should not show debug information

Assert that the page shows no debug information: no exception class, no exception trace, no source file and line, no runtime version. A live app answers an error with a plain error page; a debug page shows how the app is built to anybody.

```gherkin
Then the page should not show debug information
And the page should not show debug information
Then the page should show debug information
But the page should not show debug information
Then the page should not show debug information
```

Pattern: `/^the page should( not)* show debug information$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/then-the-page-should-not-show-debug-information

### When a page of another site sends a form to "/login"

Send a form to an address of the app from a page of another site, as a forged form on somebody else's page does: the browser posts it with no valid token and says it comes from another site. The app must refuse it with its "Page Expired" page (419); assert that with the next step.

```gherkin
When a page of another site sends a form to "/login"
When a page of another site sends a form to "/register"
And a page of another site sends a form to "/forgot-password"
When a page of another site sends a form to "/logout"
When a page of another site sends a form to "/user/confirm-password"
```

Pattern: `/^a page of another site sends a form to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/when-a-page-of-another-site-sends-a-form-to

### When I use the maintenance bypass

Open the address that lets this browser past the maintenance page: the secret the app was put down with (`php artisan down --secret=...`), from `worldParameters.maintenanceSecret` in cucumber.js. The app answers with a cookie and sends the browser to its home page.

```gherkin
When I use the maintenance bypass
When we use the maintenance bypass
And I use the maintenance bypass
Given I use the maintenance bypass
Then we use the maintenance bypass
```

Pattern: `/^(I |we )*use the maintenance bypass$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/when-i-use-the-maintenance-bypass

### When I fill in "Password" with the password of "member"

Fill in a field with the name, the address or the password of an account of the users registry, so a feature never writes a password and runs against an app whose accounts have other names. The field is found as webship-js's "I fill in" finds it: by its label, placeholder or name, exactly as written.

```gherkin
When I fill in "Password" with the password of "member"
When we fill in "Current password" with the password of "member"
And I fill in "Name" with the name of "member"
When I fill in "Email address" with the email of "member"
And we fill in "Confirm password" with the password of "member"
```

Pattern: `/^(I |we )*fill in "([^"]*)" with the (name|email|email address|password) of "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/when-i-fill-in-with-the-password-of

### Then the "Name" field should hold the name of "member"

Assert that a field holds the name or the address of an account of the users registry: the profile form shows the account's own details.

```gherkin
Then the "Name" field should hold the name of "member"
Then the "email" field should hold the email of "member"
And the "Name" field should hold the name of "unverified"
Then the "Email address" field should hold the email of "member"
And the "email" field should hold the email of "unverified"
```

Pattern: `/^the "([^"]*)" field should hold the (name|email|email address) of "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/then-the-field-should-hold-the-name-of

### Then the "Email address" field should have the error "These credentials do not match our records."

Assert the error the app shows under a field, or that it shows none. The field is found by its label (or name); the error is the message the app prints in the field's own group or names with aria-describedby. The step waits for the message, so it holds right after the press that sent the form.

```gherkin
Then the "Email address" field should have the error "These credentials do not match our records."
Then the "Password" field should have the error "The password field confirmation does not match."
And the "Current password" field should have the error "The password is incorrect."
Then the "Email address" field should not have the error "The email has already been taken."
Then the "email" field should have the error "The email has already been taken."
```

Pattern: `/^the "([^"]*)" field should( not)* have the error "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/then-the-field-should-have-the-error

### Then the "Name" field should have no error

Assert that a field shows no error at all.

```gherkin
Then the "Name" field should have no error
And the "Email address" field should have no error
Then the "Password" field should have no error
And the "Current password" field should have no error
Then the "email" field should have no error
```

Pattern: `/^the "([^"]*)" field should have no error$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/then-the-field-should-have-no-error

### Then the "Name" field should block submission as required

Assert that the browser refused to send a form because a required field is empty, naming the field: the form stays on screen and no request is made. The field is the one a person reads by that label (the label element, or the text `aria-labelledby` points at), or its name.

```gherkin
Then the "Name" field should block submission as required
And the "Email address" field should block submission as required
Then the "Password" field should block submission as required
And the "Confirm password" field should block submission as required
Then the "email" field should block submission as required
```

Pattern: `/^the "([^"]*)" field should block submission as required$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/then-the-field-should-block-submission-as-required

### Then I should see the status message "We have emailed your password reset link."

Assert the status line of the page: the short confirmation an auth page shows above its form after the app did what was asked ("We have emailed your password reset link.", "Your password has been reset."). A text that the page shows as the error of a field fails the step, so a refusal is never taken for a confirmation.

```gherkin
Then I should see the status message "We have emailed your password reset link."
Then we should see the status message "Your password has been reset."
And I should see the status message "A new verification link has been sent to the email address you provided during registration."
Then I should not see the status message "We have emailed your password reset link."
Then we should not see the status message "Your password has been reset."
```

Pattern: `/^(I |we )*should( not)* see the status message "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/then-i-should-see-the-status-message

### Then I should see the notification "Profile updated."

Assert a notification: the message a save shows at the corner of the page for a few seconds ("Profile updated.", "Password updated."). Notifications shown since the last action are remembered, so the step reads one even a moment after it faded. The type is success, error, warning or info.

```gherkin
Then I should see the notification "Profile updated."
Then I should see the success notification "Password updated."
And we should see the notification "Password updated."
Then I should see the error notification "Something went wrong."
And I should see the success notification "Profile updated."
```

Pattern: `/^(I |we )*should see the (?:(success|error|warning|info) )?notification "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/then-i-should-see-the-notification

### Then I should not see a notification

Assert that no notification was shown since the last action, or none of a type.

```gherkin
Then I should not see a notification
Then I should not see an error notification
And we should not see a notification
Then we should not see an error notification
And I should not see a success notification
```

Pattern: `/^(I |we )*should not see an? (?:(success|error|warning|info) )?notification$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/then-i-should-not-see-a-notification

### When I show the value of the "Password" field

Show or hide what a password field holds, with the button next to it, as a person does.

```gherkin
When I show the value of the "Password" field
When I hide the value of the "Password" field
And we show the value of the "Current password" field
When I show the value of the "Confirm password" field
And I hide the value of the "Current password" field
```

Pattern: `/^(I |we )*(show|hide) the value of the "([^"]*)" field$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/when-i-show-the-value-of-the-field

### Then the "Password" field should show its value

Assert that a password field shows what it holds, or hides it.

```gherkin
Then the "Password" field should show its value
Then the "Password" field should hide its value
And the "Current password" field should hide its value
Then the "Confirm password" field should show its value
And the "Password" field should hide its value
```

Pattern: `/^the "([^"]*)" field should (show|hide) its value$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/then-the-field-should-show-its-value

### Given I am a logged in user with the "member" user

Log in as an account of the users registry (`worldParameters.users` in cucumber.js), by its handle. An account that logged in earlier in the run takes its session over; otherwise the step logs in through the login form. The browser ends on the page the app shows after a login: the dashboard, or the verification notice for an account whose address is not verified.

```gherkin
Given I am a logged in user with the "member" user
Given we are a logged in user with the "unverified" user
Given I am a logged in user with "member"
And I am a logged in user with the "member" user
Given we are a logged in user with the "member" user
```

Pattern: `/^(I am |we are )*a logged in user with( the)* "([^"]*)"( user)*$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/given-i-am-a-logged-in-user-with-the-user

### When I log in as "member" with the login form

Log in through the login form as an account of the users registry, as a person does: a new session, never one taken over. For the scenarios that test the form itself; the step fails when the app refuses the login.

```gherkin
When I log in as "member" with the login form
When we log in as "unverified" with the login form
When I log in as "member" with the login form and "Remember me" checked
And I log in as "member" with the login form
When we log in as "member" with the login form and "Remember me" checked
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the login form( and "Remember me" checked)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/when-i-log-in-as-with-the-login-form

### When I log in with the email "member@example.com" and the password "wrong-password"

Submit the login form with an address and a password. The step does not expect the login to succeed: assert the outcome with the next step (an error under the "Email address" field, the dashboard). An app that counts every login attempt from one browser (an admin panel drawn on the app does) may refuse it for too many attempts first: the step then waits the time the app gives and sends the form once more, so the next step reads the answer to the address and the password.

```gherkin
When I log in with the email "member@example.com" and the password "wrong-password"
When we log in with the email "nobody@example.com" and the password "Whatever-123!"
When I log in with the email "unverified@example.com" and the password "wrong-password"
And I log in with the email "member@example.com" and the password "wrong-password"
When we log in with the email "no-such-account@example.org" and the password "Nothing-at-all-1!"
```

Pattern: `/^(I |we )*log in with the email "([^"]*)" and the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/when-i-log-in-with-the-email-and-the-password

### When I try to log in 6 times with the email "guess@example.com" and a wrong password

Submit the login form several times with an address and a wrong password, as a person who keeps guessing does, and stop as soon as the app refuses further attempts (HTTP 429). The app counts every attempt for one address for a minute; assert the outcome with "I should see the 429 error page". Use an address no other scenario logs in with: the limit is kept for a minute.

```gherkin
When I try to log in 6 times with the email "guess@example.com" and a wrong password
When we try to log in 6 times with the email "someone-else@example.com" and a wrong password
When I try to log in 3 times with the email "guess@example.org" and a wrong password
And I try to log in 10 times with the email "guess@example.com" and a wrong password
When I try to log in 6 times with the email "throttle@example.com" and a wrong password
```

Pattern: `/^(I |we )*try to log in (\d+) times with the email "([^"]*)" and a wrong password$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/when-i-try-to-log-in-6-times-with-the-email-and-a-wrong-password

### When I log out

Log out as a person does: through "Log out" in the user menu, or the "Log out" button of a page without the menu (the verification notice). The session ends on the server, so no later scenario takes it over.

```gherkin
When I log out
When we log out
And I log out
Then I log out
Given I log out
```

Pattern: `/^(I |we )*log out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/when-i-log-out

### Then I should be logged in

Assert that somebody is, or nobody is, logged in. The step opens the page signed-in users land on (`homePath`, /dashboard): a visitor is sent to the login form instead.

```gherkin
Then I should be logged in
Then I should not be logged in
Then we should be logged in
And we should not be logged in
But I should not be logged in
```

Pattern: `/^(I |we )*should( not)* be logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/then-i-should-be-logged-in

### Then I should be logged in as "member"

Assert who is logged in, by a handle of the users registry: the user menu names the address of the signed-in account (the profile settings page does, for an account the app keeps on the verification notice).

```gherkin
Then I should be logged in as "member"
Then we should be logged in as "unverified"
And I should be logged in as "member"
Then I should be logged in as "unverified"
And we should be logged in as "member"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/then-i-should-be-logged-in-as

### Then I should see the login form

Assert that the page shows, or does not show, the login form (the address and password fields and the "Log in" button), for instance after a page that needs a session sent a visitor to it.

```gherkin
Then I should see the login form
Then I should not see the login form
And we should see the login form
Then we should not see the login form
But I should see the login form
```

Pattern: `/^(I |we )*should( not)* see the login form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/laravel-step-definitions/then-i-should-see-the-login-form
