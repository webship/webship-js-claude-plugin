# @webship-js/keycloak-steps

> Source: @webship-js/keycloak-steps 2.0.3 (npm, MIT), https://github.com/webship/keycloak-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I go to the account console
- When I open "Signing in" in the account console
- Then I should be on the "Signing in" page of the account console
- Then the personal info should show "user@example.com" as "Email"
- When I set my "First name" to "Webship tester" in the personal info
- When I save my personal info
- Then I should see the success notification "Your account has been updated."
- Then the signing-in page should list the authenticator "Test phone"
- When I start setting up an authenticator in the account console
- When I delete the authenticator "Second phone" in the account console
- Then the device activity should show the current session with "Webship test app"
- Then the applications should list "Webship partner app" as "Third-party"
- Then "Webship partner app" should have access to "Email address"
- When I remove the access of "Webship partner app" in the account console
- When I sign out of the account console
- When I ask for a password reset link for "user"
- Then I should see the status message "You should receive an email shortly with further instructions."
- Then I should be asked to update my password
- When I choose a new password
- When I choose the new password "Webship-New-Pass-1" confirmed as "Webship-Other-Pass-2"
- Then I should be asked to verify my email
- When I try to register with:
- Then the "Username" field should have the error "Username already exists."
- Then the "Username" field should have no error
- When I go to the admin console
- Then I should not be allowed into the admin console
- Then the admin console should show the realm "Webship test sign-in"
- When I open "Users" in the admin console
- When I search the users for "user"
- Then the user list should show "user"
- When I open the user "user" in the admin console
- When I open the "Credentials" tab
- When I reset the password of "user" in the admin console
- Then the user's details should show "editor@example.com" as "Email"
- Then the user should have the role "editor"
- Then the realm should have the client "webship-app"
- Then I should be asked to grant access to "Webship partner app"
- Then the consent screen should ask for "Email address"
- When I grant access
- Given the account "user" must update its password
- Given "user" has not granted access to "Webship partner app"
- When I start a sign-in for the client "webship-app" with the redirect "https://wrong.example.org/"
- Then I should see the error page "Invalid parameter: redirect_uri"
- When I go back to the application
- Then an email with the subject "Reset password" should be sent to "user"
- Then no email should be sent to "nobody@example.com"
- Then the email with the subject "Reset password" to "user" should contain "This link and code will expire within 5 minutes."
- When I open the "Link to reset credentials" link of the email to "user"
- Then I should be asked for a one-time code
- When I enter the one-time code of "otpuser"
- When I enter the one-time code "123456"
- Then the one-time code should be refused with "Invalid authenticator code."
- Then I should be asked to set up a one-time code
- When I set up a one-time code named "Test laptop"
- Given I am a logged in user with the "user" user
- Given I am not logged in
- Given I am on the login page
- When I go to the login page
- When I log in as "user" with the login form
- When I submit the login form as "otpuser"
- When I log in with the username "user" and the password "Wrong-password-1"
- Then the login should be refused with "Invalid username or password."
- When I log out
- Then I should be logged in
- Then I should not be logged in
- Then I should be on the login page
- Then I should be back in the app
- When I close the browser and open it again
- Then the sign-in should be remembered
- When I restart the login

Cucumber step definitions for the sign-in of any app that uses Keycloak, a plugin for webship-js (Playwright and Cucumber): the login page and its refusals, "Remember me", the registration form's refusals, forgot password through the mail catcher, the required actions (update the password, verify the email, set up a one-time code), one-time codes worked out from the account's secret the way an authenticator app does, the consent screen, logout, the error pages, the account console (personal info, signing in, devices, applications), and the admin console (find and open a user, reset a test account's password, the realm's clients and roles).

- Install: `npm install --save-dev @webship-js/keycloak-steps`
- npm: https://www.npmjs.com/package/@webship-js/keycloak-steps
- Source: https://github.com/webship/keycloak-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions
- Load it: add `'node_modules/@webship-js/keycloak-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (70)

### When I go to the account console

Open the realm's account console. With a session at the server it signs in by itself and shows the personal info; without one the server shows its login form first (log in there, and the console opens).

```gherkin
When I go to the account console
When we go to the account console
And I go to the account console
When I go to the account console
When I go to the account console
```

Pattern: `/^(?:I|we) go to the account console$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/when-i-go-to-the-account-console

### When I open "Signing in" in the account console

Open a page of the account console from its navigation, as a person does ("Account security" opens to show its pages): "Personal info", "Signing in", "Device activity", "Linked accounts", "Applications".

```gherkin
When I open "Signing in" in the account console
When I open "Device activity" in the account console
When I open "Applications" in the account console
When I open "Personal info" in the account console
When we open "Signing in" in the account console
```

Pattern: `/^(?:I|we) open "([^"]*)" in the account console$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/when-i-open-in-the-account-console

### Then I should be on the "Signing in" page of the account console

The account console shows a page: its navigation marks it as the current one (the page's own heading can read otherwise: "Applications" is headed "Application").

```gherkin
Then I should be on the "Signing in" page of the account console
Then I should be on the "Personal info" page of the account console
Then we should be on the "Device activity" page of the account console
Then I should be on the "Applications" page of the account console
And I should be on the "Signing in" page of the account console
```

Pattern: `/^(?:I|we) should be on the "([^"]*)" page of the account console$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-i-should-be-on-the-page-of-the-account-console

### Then the personal info should show "user@example.com" as "Email"

A field of the personal info holds a value ("Username", "Email", "First name", "Last name").

```gherkin
Then the personal info should show "user@example.com" as "Email"
Then the personal info should show "User" as "First name"
Then the personal info should show "Webship" as "Last name"
Then the personal info should show "user" as "Username"
And the personal info should show "editor@example.com" as "Email"
```

Pattern: `/^the personal info should show "([^"]*)" as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-the-personal-info-should-show-as

### When I set my "First name" to "Webship tester" in the personal info

Type a value in a field of the personal info ("Email", "First name", "Last name"). Save it with the next step; the clean-up gives the account back its names and email after the scenario.

```gherkin
When I set my "First name" to "Webship tester" in the personal info
When I set my "Last name" to "Tester" in the personal info
When I set my "First name" to "" in the personal info
When we set our "First name" to "Webship tester" in the personal info
When I set my "Email" to "not-an-address" in the personal info
```

Pattern: `/^(?:I|we) set (?:my|our) "([^"]*)" to "([^"]*)" in the personal info$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/when-i-set-my-to-in-the-personal-info

### When I save my personal info

Save the personal info ("Save") and wait for the server's answer: the notification "Your account has been updated.", or the error under a field it refused.

```gherkin
When I save my personal info
When we save our personal info
And I save my personal info
When I save my personal info
When I save my personal info
```

Pattern: `/^(?:I|we) save (?:my|our) personal info$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/when-i-save-my-personal-info

### Then I should see the success notification "Your account has been updated."

The page shows a notification: the account console's and the admin console's toasts over the page ("Your account has been updated.", "The password has been reset successfully."), of a kind or of any.

```gherkin
Then I should see the success notification "Your account has been updated."
Then I should see the notification "The password has been reset successfully."
Then we should see the error notification "Could not update account"
Then I should see the success notification "The password has been reset successfully."
Then I should see the info notification "Your account has been updated."
```

Pattern: `/^(?:I|we) should see the (?:(success|error|warning|info) )?notification "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-i-should-see-the-success-notification

### Then the signing-in page should list the authenticator "Test phone"

The signing-in page lists an authenticator of the one-time codes by its device name, or does not.

```gherkin
Then the signing-in page should list the authenticator "Test phone"
Then the signing-in page should not list the authenticator "Test laptop"
And the signing-in page should list the authenticator "Test laptop"
Then the signing-in page should list the authenticator "Second phone"
But the signing-in page should not list the authenticator "Second phone"
```

Pattern: `/^the signing-in page should( not)? list the authenticator "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-the-signing-in-page-should-list-the-authenticator

### When I start setting up an authenticator in the account console

Start setting a one-time code up from the signing-in page ("Set up Authenticator application"): the server shows its set-up page ("Mobile Authenticator Setup"); finish it with "I set up a one-time code named "…"", which brings the browser back to the console.

```gherkin
When I start setting up an authenticator in the account console
When we start setting up an authenticator in the account console
And I start setting up an authenticator in the account console
When I start setting up an authenticator in the account console
When I start setting up an authenticator in the account console
```

Pattern: `/^(?:I|we) start setting up an authenticator in the account console$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/when-i-start-setting-up-an-authenticator-in-the-account-console

### When I delete the authenticator "Second phone" in the account console

Delete an authenticator the scenario set up, from the signing-in page: its "Delete", then the server's question "Do you want to delete <device>?" answered with "Confirm deletion". The step refuses an authenticator the account had before the scenario: a suite takes away only what it made.

```gherkin
When I delete the authenticator "Second phone" in the account console
When we delete the authenticator "Second phone" in the account console
When I delete the authenticator "Test laptop" in the account console
And I delete the authenticator "Second phone" in the account console
When I delete the authenticator "Work phone" in the account console
```

Pattern: `/^(?:I|we) delete the authenticator "([^"]*)" in the account console$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/when-i-delete-the-authenticator-in-the-account-console

### Then the device activity should show the current session with "Webship test app"

The device activity shows the browser's own session ("Current session") with an app among its clients.

```gherkin
Then the device activity should show the current session with "Webship test app"
Then the device activity should show the current session with "Account Console"
And the device activity should show the current session with "Webship partner app"
Then the device activity should show the current session with "Webship test app"
But the device activity should show the current session with "Account Console"
```

Pattern: `/^the device activity should show the current session with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-the-device-activity-should-show-the-current-session-with

### Then the applications should list "Webship partner app" as "Third-party"

The applications page lists an app with its type ("Internal", "Third-party"), or lists it at all.

```gherkin
Then the applications should list "Webship partner app" as "Third-party"
Then the applications should list "Webship test app" as "Internal"
Then the applications should list "Account Console"
Then the applications should not list "Webship partner app"
And the applications should list "Webship test app"
```

Pattern: `/^the applications should( not)? list "([^"]*)"(?: as "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-the-applications-should-list-as

### Then "Webship partner app" should have access to "Email address"

The details of an app on the applications page say it has an access (a scope by the words a person reads, under "Has access to").

```gherkin
Then "Webship partner app" should have access to "Email address"
Then "Webship partner app" should have access to "User profile"
And "Webship partner app" should have access to "User roles"
Then "Webship test app" should have access to "Email address"
But "Webship partner app" should have access to "Email"
```

Pattern: `/^"([^"]*)" should have access to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-should-have-access-to

### When I remove the access of "Webship partner app" in the account console

Take back an app's access from the applications page: its details, "Remove access", and "Confirm" in the dialog. The app no longer has the grant; its consent screen comes again at its next sign-in.

```gherkin
When I remove the access of "Webship partner app" in the account console
When we remove the access of "Webship partner app" in the account console
And I remove the access of "Webship partner app" in the account console
When I remove the access of "Webship partner app" in the account console
When I remove the access of "Some other app" in the account console
```

Pattern: `/^(?:I|we) remove the access of "([^"]*)" in the account console$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/when-i-remove-the-access-of-in-the-account-console

### When I sign out of the account console

Sign out from the account console's user menu (the account's name, then "Sign out"): the session at the server ends, and the console shows the login form.

```gherkin
When I sign out of the account console
When we sign out of the account console
And I sign out of the account console
When I sign out of the account console
When I sign out of the account console
```

Pattern: `/^(?:I|we) sign out of the account console$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/when-i-sign-out-of-the-account-console

### When I ask for a password reset link for "user"

Ask for a password reset, as a person does: "Forgot Password?" on the login form, the username or email of an account of the users registry (anything else is typed as it is), "Submit". The server sends the account a mail with a link and shows its message over the login form; it answers the same for an address it does not know.

```gherkin
When I ask for a password reset link for "user"
When I ask for a password reset link for "nobody@example.com"
When we ask for a password reset link for "editor"
When I ask for a password reset link for "user@example.com"
When I ask for a password reset link for "user" again
```

Pattern: `/^(?:I|we) ask for a password reset link for "([^"]*)"( again)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/when-i-ask-for-a-password-reset-link-for

### Then I should see the status message "You should receive an email shortly with further instructions."

The page shows the server's message over the form (an alert of the login pages: "You should receive an email shortly with further instructions.", "Your account has been updated."), or does not.

```gherkin
Then I should see the status message "You should receive an email shortly with further instructions."
Then I should see the status message "You should receive an email shortly"
Then we should see the status message "Your email address has been verified."
Then I should not see the status message "Invalid username or password."
Then I should see the status message "further instructions"
```

Pattern: `/^(?:I|we) should( not)? see the status message "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-i-should-see-the-status-message

### Then I should be asked to update my password

The server asks the account for a new password: the page "Update password" of a password reset link or of the required action "Update Password".

```gherkin
Then I should be asked to update my password
Then we should be asked to update our password
And I should be asked to update my password
Then I should be asked to update my password
Then I should be asked to update my password
```

Pattern: `/^(?:I|we) should be asked to update (?:my|our) password$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-i-should-be-asked-to-update-my-password

### When I choose a new password

Choose a new password on the page "Update password", as a person does: a new password nobody chose before, typed twice, "Submit". The scenario's later steps sign the account in with it; the clean-up gives the account back the password of the users registry after the scenario.

```gherkin
When I choose a new password
When we choose a new password
And I choose a new password
When I choose a new password
When I choose a new password
```

Pattern: `/^(?:I|we) choose a new password$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/when-i-choose-a-new-password

### When I choose the new password "Webship-New-Pass-1" confirmed as "Webship-Other-Pass-2"

Type a new password and its confirmation on the page "Update password" and send them: a choice the server must refuse (they differ, or a policy of the realm refuses them).

```gherkin
When I choose the new password "Webship-New-Pass-1" confirmed as "Webship-Other-Pass-2"
When I choose the new password "" confirmed as ""
When we choose the new password "Webship-New-Pass-1" confirmed as "Webship-New-Pass-2"
When I choose the new password "short" confirmed as "short"
When I choose the new password "Webship-New-Pass-1" confirmed as "webship-new-pass-1"
```

Pattern: `/^(?:I|we) choose the new password "([^"]*)" confirmed as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/when-i-choose-the-new-password-confirmed-as

### Then I should be asked to verify my email

The server asks the account to verify its email before it lets it in (the required action "Verify Email"): its page "Email verification", and a mail with a link on its way.

```gherkin
Then I should be asked to verify my email
Then we should be asked to verify our email
And I should be asked to verify my email
Then I should be asked to verify my email
Then I should be asked to verify my email
```

Pattern: `/^(?:I|we) should be asked to verify (?:my|our) email$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-i-should-be-asked-to-verify-my-email

### When I try to register with:

Fill the server's registration form in ("Register" on the login form) from a table of labels and values, and send it: a sign-up the server must refuse (a taken username or email, a mismatch, a missing field). A suite never makes an account: when the server takes the sign-up, the step fails and says how to remove it.

```gherkin
When I try to register with:
When we try to register with:
When I try to register with:
When I try to register with:
And I try to register with:
```

Pattern: `/^(?:I|we) try to register with:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/when-i-try-to-register-with

### Then the "Username" field should have the error "Username already exists."

A field of the page shows the server's error under it, or shows none: the field by the label a person reads ("Username", "Email", "Confirm password", "New Password", "One-time code").

```gherkin
Then the "Username" field should have the error "Username already exists."
Then the "Email" field should have the error "Invalid email address."
Then the "Confirm password" field should have the error "Password confirmation doesn't match."
Then the "Email" field should not have the error "Email already exists."
Then the "First name" field should have the error "Please specify this field."
```

Pattern: `/^the "([^"]*)" field should( not)? have the error "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-the-field-should-have-the-error

### Then the "Username" field should have no error

A field of the page shows no error under it.

```gherkin
Then the "Username" field should have no error
Then the "Email" field should have no error
Then the "First name" field should have no error
Then the "Last name" field should have no error
Then the "Password" field should have no error
```

Pattern: `/^the "([^"]*)" field should have no error$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-the-field-should-have-no-error

### When I go to the admin console

Open the realm's admin console. With a session of an admin of the realm it signs in by itself; without a session the server shows its login form first.

```gherkin
When I go to the admin console
When we go to the admin console
And I go to the admin console
When I go to the admin console
When I go to the admin console
```

Pattern: `/^(?:I|we) go to the admin console$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/when-i-go-to-the-admin-console

### Then I should not be allowed into the admin console

The admin console refuses the account signed in: "You do not have permission to access this resource" (an account without the realm's admin rights). The browser logs the refused request (403).

```gherkin
Then I should not be allowed into the admin console
Then we should not be allowed into the admin console
And I should not be allowed into the admin console
Then I should not be allowed into the admin console
But I should not be allowed into the admin console
```

Pattern: `/^(?:I|we) should not be allowed into the admin console$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-i-should-not-be-allowed-into-the-admin-console

### Then the admin console should show the realm "Webship test sign-in"

The admin console is open on the realm: its navigation names it as the current realm (by its display name, or its name).

```gherkin
Then the admin console should show the realm "Webship test sign-in"
Then the admin console should show the realm "webship"
And the admin console should show the realm "Webship test sign-in"
Then the admin console should show the realm "Webship"
But the admin console should show the realm "Webship test sign-in"
```

Pattern: `/^the admin console should show the realm "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-the-admin-console-should-show-the-realm

### When I open "Users" in the admin console

Open a page of the admin console from its navigation ("Users", "Clients", "Realm roles", "Groups", "Sessions", "Realm settings", …) and wait for its list.

```gherkin
When I open "Users" in the admin console
When I open "Clients" in the admin console
When I open "Realm roles" in the admin console
When we open "Groups" in the admin console
When I open "Sessions" in the admin console
```

Pattern: `/^(?:I|we) open "([^"]*)" in the admin console$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/when-i-open-in-the-admin-console

### When I search the users for "user"

Search the users of the realm (the Users page, its "Search user" box): a search from the start of the username, email or name, as the console does it.

```gherkin
When I search the users for "user"
When I search the users for "otp"
When we search the users for "editor"
When I search the users for "nobody-at-all"
When I search the users for "administrator@example.com"
```

Pattern: `/^(?:I|we) search the users for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/when-i-search-the-users-for

### Then the user list should show "user"

The user list of the Users page shows a username, or does not.

```gherkin
Then the user list should show "user"
Then the user list should show "otpuser"
Then the user list should not show "otpuser"
And the user list should show "editor"
But the user list should not show "administrator"
```

Pattern: `/^the user list should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-the-user-list-should-show

### When I open the user "user" in the admin console

Open a user of the realm in the admin console, as an admin does: the Users page, a search for the username, the username's link; the step waits for the user's details. A handle of the users registry stands for its username.

```gherkin
When I open the user "user" in the admin console
When I open the user "editor" in the admin console
When I open the user "otpuser" in the admin console
When we open the user "user" in the admin console
When I open the user "administrator" in the admin console
```

Pattern: `/^(?:I|we) open the user "([^"]*)" in the admin console$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/when-i-open-the-user-in-the-admin-console

### When I open the "Credentials" tab

Open a tab of the page on screen ("Details", "Credentials", "Role mapping", "Groups", "Consents", "Sessions") and wait for it.

```gherkin
When I open the "Credentials" tab
When I open the "Role mapping" tab
When I open the "Details" tab
When we open the "Sessions" tab
When I open the "Consents" tab
```

Pattern: `/^(?:I|we) open the "([^"]*)" tab$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/when-i-open-the-tab

### When I reset the password of "user" in the admin console

Reset the password of a test account of the users registry from its page in the admin console: the "Credentials" tab, "Reset password", a new password typed twice, "Temporary" off (or on: the account must choose a new password at its next login), "Save", and "Reset password" in the confirmation. The scenario's later steps sign the account in with the new password; the clean-up gives it back the registry's after the scenario. The data administrator's own account is refused.

```gherkin
When I reset the password of "user" in the admin console
When I reset the password of "user" in the admin console as a temporary password
When we reset the password of "editor" in the admin console
When I reset the password of "otpuser" in the admin console
When I reset the password of "user" in the admin console
```

Pattern: `/^(?:I|we) reset the password of "([^"]*)" in the admin console( as a temporary password)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/when-i-reset-the-password-of-in-the-admin-console

### Then the user's details should show "editor@example.com" as "Email"

A field of the open user's details holds a value ("Username", "Email", "First name", "Last name").

```gherkin
Then the user's details should show "editor@example.com" as "Email"
Then the user's details should show "editor" as "Username"
Then the user's details should show "Editor" as "First name"
And the user's details should show "Webship" as "Last name"
Then the user's details should show "user@example.com" as "Email"
```

Pattern: `/^the user's details should show "([^"]*)" as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-the-user-s-details-should-show-as

### Then the user should have the role "editor"

The open user has a role (its "Role mapping" tab, opened by the step when it is not on screen).

```gherkin
Then the user should have the role "editor"
Then the user should have the role "default-roles-webship"
And the user should have the role "editor"
Then the user should not have the role "editor"
But the user should not have the role "admin"
```

Pattern: `/^the user should( not)? have the role "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-the-user-should-have-the-role

### Then the realm should have the client "webship-app"

The realm has a client (the Clients page, searched by its client ID) or a realm role (the Realm roles page, searched by its name).

```gherkin
Then the realm should have the client "webship-app"
Then the realm should have the role "editor"
Then the realm should have the client "webship-partner"
Then the realm should not have the client "no-such-client"
Then the realm should not have the role "no-such-role"
```

Pattern: `/^the realm should( not)? have the (client|role) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-the-realm-should-have-the-client

### Then I should be asked to grant access to "Webship partner app"

The server asks the account to grant an app access (its consent screen, "Grant Access to <app>").

```gherkin
Then I should be asked to grant access to "Webship partner app"
Then we should be asked to grant access to "Webship partner app"
And I should be asked to grant access to "Webship partner app"
Then I should be asked to grant access to "Webship partner app"
Then I should be asked to grant access to "partner app"
```

Pattern: `/^(?:I|we) should be asked to grant access to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-i-should-be-asked-to-grant-access-to

### Then the consent screen should ask for "Email address"

The consent screen lists an access the app asks for (a scope by the words a person reads: "User profile", "Email address", "User roles").

```gherkin
Then the consent screen should ask for "Email address"
Then the consent screen should ask for "User profile"
And the consent screen should ask for "User roles"
Then the consent screen should ask for "Email"
But the consent screen should ask for "User profile"
```

Pattern: `/^the consent screen should ask for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-the-consent-screen-should-ask-for

### When I grant access

Answer the consent screen: "Yes" grants the app access and the browser goes back to it signed in; "No" refuses, and the browser goes back to the app with the refusal. A grant is taken back after the scenario.

```gherkin
When I grant access
When I deny access
When we grant access
When we deny access
And I grant access
```

Pattern: `/^(?:I|we) (grant|deny) access$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/when-i-grant-access

### Given the account "user" must update its password

Make the server ask an account of the users registry for a required action at its next login: a new password, a verified email (its email is set as not verified), or a one-time code to set up. Its sessions end, so the browser must log in again. The clean-up gives the account back its state after the scenario.

```gherkin
Given the account "user" must update its password
Given the account "user" must verify its email
Given the account "user" must set up a one-time code
Given the account "editor" must update its password
And the account "user" must verify its email
```

Pattern: `/^the account "([^"]*)" must (update its password|verify its email|set up a one-time code)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/given-the-account-must-update-its-password

### Given "user" has not granted access to "Webship partner app"

Take away an app's grant of an account of the users registry, so the app's consent screen comes at the next sign-in: the app by its client's name or its client ID. A grant the scenario gives is taken back after it too.

```gherkin
Given "user" has not granted access to "Webship partner app"
Given "user" has not granted access to "webship-partner"
Given "editor" has not granted access to "Webship partner app"
And "user" has not granted access to "Webship partner app"
Given "otpuser" has not granted access to "webship-partner"
```

Pattern: `/^"([^"]*)" has not granted access to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/given-has-not-granted-access-to

### When I start a sign-in for the client "webship-app" with the redirect "https://wrong.example.org/"

Start a sign-in at the server for a client of the realm (its client ID), as an app does, coming back to an address (the app's own when none is given): an unknown client, or an address the client does not allow, ends on the server's error page.

```gherkin
When I start a sign-in for the client "webship-app" with the redirect "https://wrong.example.org/"
When I start a sign-in for the client "no-such-client"
When we start a sign-in for the client "webship-app"
When I start a sign-in for the client "webship-partner" with the redirect "https://keycloaksteps.ddev.site/elsewhere/"
When I start a sign-in for the client "account-console" with the redirect "https://wrong.example.org/"
```

Pattern: `/^(?:I|we) start a sign-in for the client "([^"]*)"(?: with the redirect "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/when-i-start-a-sign-in-for-the-client-with-the-redirect

### Then I should see the error page "Invalid parameter: redirect_uri"

The page is the server's error page ("We are sorry...") with a message: "Invalid parameter: redirect_uri", "Client not found.", "Page not found".

```gherkin
Then I should see the error page "Invalid parameter: redirect_uri"
Then I should see the error page "Client not found."
Then we should see the error page "Page not found"
And I should see the error page "redirect_uri"
Then I should see the error page "Action expired."
```

Pattern: `/^(?:I|we) should see the error page "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-i-should-see-the-error-page

### When I go back to the application

Follow the error or information page's link back to the app ("« Back to Application").

```gherkin
When I go back to the application
When we go back to the application
And I go back to the application
When I go back to the application
When I go back to the application
```

Pattern: `/^(?:I|we) go back to the application$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/when-i-go-back-to-the-application

### Then an email with the subject "Reset password" should be sent to "user"

A mail with a subject came to an account of the users registry (its email) or to an address, since the scenario began.

```gherkin
Then an email with the subject "Reset password" should be sent to "user"
Then an email with the subject "Verify email" should be sent to "user"
Then an email with the subject "Reset password" should be sent to "user@example.com"
And an email with the subject "Reset password" should be sent to "editor"
Then an email with the subject "Verify" should be sent to "user"
```

Pattern: `/^an email with the subject "([^"]*)" should be sent to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-an-email-with-the-subject-should-be-sent-to

### Then no email should be sent to "nobody@example.com"

No mail came to an address since the scenario began (the server answers a password reset for an unknown address as for a known one, and sends nothing). The step waits a moment for a mail that is late.

```gherkin
Then no email should be sent to "nobody@example.com"
Then no email should be sent to "user"
And no email should be sent to "nobody@example.com"
Then no email should be sent to "someone-else@example.org"
But no email should be sent to "nobody@example.com"
```

Pattern: `/^no email should be sent to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-no-email-should-be-sent-to

### Then the email with the subject "Reset password" to "user" should contain "This link and code will expire within 5 minutes."

The mail with a subject to an account or an address says a text (in its plain text or its HTML).

```gherkin
Then the email with the subject "Reset password" to "user" should contain "This link and code will expire within 5 minutes."
Then the email with the subject "Verify email" to "user" should contain "verify your email address"
Then the email with the subject "Reset password" to "user@example.com" should contain "Webship test sign-in"
And the email with the subject "Reset password" to "user" should contain "reset them"
Then the email with the subject "Reset password" to "editor" should contain "If this was you"
```

Pattern: `/^the email with the subject "([^"]*)" to "([^"]*)" should contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-the-email-with-the-subject-to-should-contain

### When I open the "Link to reset credentials" link of the email to "user"

Open a link of the newest mail to an account or an address, by the words of the link ("Link to reset credentials", "Link to e-mail address verification"), in the browser.

```gherkin
When I open the "Link to reset credentials" link of the email to "user"
When I open the "Link to e-mail address verification" link of the email to "user"
When we open the "Link to reset credentials" link of the email to "user@example.com"
When I open the "Link to reset credentials" link of the email to "editor"
And I open the "reset credentials" link of the email to "user"
```

Pattern: `/^(?:I|we) open the "([^"]*)" link of the email to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/when-i-open-the-link-of-the-email-to

### Then I should be asked for a one-time code

The server asks for the one-time code after the password: its page with the "One-time code" field.

```gherkin
Then I should be asked for a one-time code
Then we should be asked for a one-time code
And I should be asked for a one-time code
Then I should be asked for a one-time code
Then I should be asked for a one-time code
```

Pattern: `/^(?:I|we) should be asked for a one-time code$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-i-should-be-asked-for-a-one-time-code

### When I enter the one-time code of "otpuser"

Type the one-time code of an account of the users registry on the server's code page and send it: the code its secret gives now (users.<handle>.otpSecret in cucumber.js, the base32 key an authenticator app is given), or the key of a code this scenario set up. A code is taken once: a second sign-in in the same 30-second window waits for the next window's code, as a person does.

```gherkin
When I enter the one-time code of "otpuser"
When we enter the one-time code of "otpuser"
And I enter the one-time code of "otpuser"
When I enter the one-time code of "user"
When I enter the one-time code of "otpuser"
```

Pattern: `/^(?:I|we) enter the one-time code of "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/when-i-enter-the-one-time-code-of

### When I enter the one-time code "123456"

Type a given one-time code and send it, on the code page after the password or on the set-up page: a code the server must refuse.

```gherkin
When I enter the one-time code "123456"
When I enter the one-time code "000000"
When we enter the one-time code "999999"
When I enter the one-time code ""
When I enter the one-time code "12345"
```

Pattern: `/^(?:I|we) enter the one-time code "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/when-i-enter-the-one-time-code

### Then the one-time code should be refused with "Invalid authenticator code."

The page asks for the code again, with the server's refusal under the field ("Invalid authenticator code.").

```gherkin
Then the one-time code should be refused with "Invalid authenticator code."
Then the one-time code should be refused with "Invalid authenticator code"
And the one-time code should be refused with "Invalid authenticator code."
Then the one-time code should be refused with "authenticator code"
Then the one-time code should be refused with "Please specify authenticator code."
```

Pattern: `/^the one-time code should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-the-one-time-code-should-be-refused-with

### Then I should be asked to set up a one-time code

The server asks the account to set up a one-time code before it lets it in (the required action "Configure OTP"): its page "Mobile Authenticator Setup".

```gherkin
Then I should be asked to set up a one-time code
Then we should be asked to set up a one-time code
And I should be asked to set up a one-time code
Then I should be asked to set up a one-time code
Then I should be asked to set up a one-time code
```

Pattern: `/^(?:I|we) should be asked to set up a one-time code$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-i-should-be-asked-to-set-up-a-one-time-code

### When I set up a one-time code named "Test laptop"

Set a one-time code up on the server's set-up page, as a person with an authenticator app does: "Unable to scan?" shows the key, the app gives the code of that key, the code and a device name go in, "Submit". The key is kept for the scenario: "I enter the one-time code of "…"" works its codes out. The clean-up deletes the code set up after the scenario.

```gherkin
When I set up a one-time code named "Test laptop"
When we set up a one-time code named "Test laptop"
When I set up a one-time code named "Work phone"
When I set up a one-time code named "Test laptop"
When I set up a one-time code named ""
```

Pattern: `/^(?:I|we) set up a one-time code named "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/when-i-set-up-a-one-time-code-named

### Given I am a logged in user with the "user" user

Sign in to the app as an account of the users registry (worldParameters.users) and end on the app: an account that signed in earlier in the run gets its session at the server back; otherwise the app's sign-in button sends the browser to the server's login form, the form is filled in and sent, and an account with a one-time code types the code its secret gives. The browser ends back in the app.

```gherkin
Given I am a logged in user with the "user" user
Given I am a logged in user with the "editor" user
Given I am a logged in user with the "administrator" user
Given I am a logged in user with the "otpuser" user
Given we are a logged in user with the "user" user
```

Pattern: `/^(?:I am|we are) a logged in user with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/given-i-am-a-logged-in-user-with-the-user

### Given I am not logged in

Make the browser a visitor of the app and of the server: its cookies are dropped (the sessions on the server live on for a later scenario), then the app's start page opens.

```gherkin
Given I am not logged in
Given we are not logged in
When I am not logged in
Given I am not logged in
Given I am not logged in
```

Pattern: `/^(?:I am|we are) not logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/given-i-am-not-logged-in

### Given I am on the login page

Be a visitor on the server's login form: the browser's cookies dropped, then a sign-in started from the app (its start page and its sign-in button).

```gherkin
Given I am on the login page
Given we are on the login page
Given I am on the login page
Given I am on the login page
Given I am on the login page
```

Pattern: `/^(?:I am|we are) on the login page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/given-i-am-on-the-login-page

### When I go to the login page

Start a sign-in from the app as a person does (its start page, its sign-in button) and wait for the server's login form. The browser keeps its session: a browser signed in already is sent straight back, and the step says so.

```gherkin
When I go to the login page
When we go to the login page
And I go to the login page
When I go to the login page
When I go to the login page
```

Pattern: `/^(?:I|we) go to the login page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/when-i-go-to-the-login-page

### When I log in as "user" with the login form

Log in through the server's login form as an account of the users registry, as a person does: the form (a sign-in is started from the app when the browser is not on it), the username and the password, "Remember me" when asked, "Sign In", and the one-time code when the server asks for one and the account has a secret. The browser ends back in the app, or on the page the server shows next (a required action, the consent screen); a refused login fails the step.

```gherkin
When I log in as "user" with the login form
When I log in as "editor" with the login form
When I log in as "otpuser" with the login form
When I log in as "user" with the login form and "Remember me" checked
When we log in as "administrator" with the login form
```

Pattern: `/^(?:I|we) log in as "([^"]*)" with the login form( and "Remember me" checked)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/when-i-log-in-as-with-the-login-form

### When I submit the login form as "otpuser"

Fill the login form in with the username and the password of an account of the users registry and send it, nothing more: the browser stays on the page the server shows next (the one-time code, a required action, the consent), for the steps of that page.

```gherkin
When I submit the login form as "otpuser"
When I submit the login form as "user"
When we submit the login form as "otpuser"
When I submit the login form as "otpuser"
When I submit the login form as "editor"
```

Pattern: `/^(?:I|we) submit the login form as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/when-i-submit-the-login-form-as

### When I log in with the username "user" and the password "Wrong-password-1"

Fill the login form in with a username (or an email address) and a password, and send it: a login the server must refuse. Nothing is remembered.

```gherkin
When I log in with the username "user" and the password "Wrong-password-1"
When I log in with the username "nobody" and the password "Some-password-1"
When I log in with the username "user@example.com" and the password "Wrong-password-1"
When I log in with the username "" and the password ""
When we log in with the username "editor" and the password "Not-the-password-9"
```

Pattern: `/^(?:I|we) log in with the username "([^"]*)" and the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/when-i-log-in-with-the-username-and-the-password

### Then the login should be refused with "Invalid username or password."

The login form is on screen again with the server's refusal: the message under the field or over the form ("Invalid username or password.", "Account is disabled, contact your administrator.").

```gherkin
Then the login should be refused with "Invalid username or password."
Then the login should be refused with "Invalid username or password"
Then the login should be refused with "Invalid username or password."
Then the login should be refused with "username or password"
Then the login should be refused with "Account is disabled, contact your administrator."
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-the-login-should-be-refused-with

### When I log out

Log out of the server, as its own logout page does it: the realm's logout address, "Logout" on its question "Do you want to log out?", then "You are logged out". It ends the server's session, so every app that signed in through it is signed out at its next check.

```gherkin
When I log out
When we log out
And I log out
When I log out
When I log out
```

Pattern: `/^(?:I|we) log out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/when-i-log-out

### Then I should be logged in

The server knows the browser as a signed-in account (any, or the one of a handle of the users registry). The step asks the server itself, the way a silent sign-in check does, without touching the page.

```gherkin
Then I should be logged in
Then I should be logged in as "user"
Then I should be logged in as "otpuser"
Then we should be logged in as "editor"
Then I should be logged in as "administrator"
```

Pattern: `/^(?:I|we) should be logged in(?: as "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-i-should-be-logged-in

### Then I should not be logged in

The browser is a visitor of the server: the server knows no session for it.

```gherkin
Then I should not be logged in
Then we should not be logged in
And I should not be logged in
But I should not be logged in
Then I should not be logged in
```

Pattern: `/^(?:I|we) should not be logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-i-should-not-be-logged-in

### Then I should be on the login page

The page on screen is the server's login form.

```gherkin
Then I should be on the login page
Then we should be on the login page
And I should be on the login page
But I should be on the login page
Then I should be on the login page
```

Pattern: `/^(?:I|we) should be on the login page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-i-should-be-on-the-login-page

### Then I should be back in the app

The browser is back in the app after the server: its address is the app's (not the server's), and the page has finished loading and its requests (the app's exchange of the code for its tokens among them).

```gherkin
Then I should be back in the app
Then we should be back in the app
And I should be back in the app
Then I should be back in the app
Then I should be back in the app
```

Pattern: `/^(?:I|we) should be back in the app$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-i-should-be-back-in-the-app

### When I close the browser and open it again

Close the browser and open it again: the cookies that live only as long as the browser (the session cookies) go, the ones with an expiry stay, then the app's start page opens. A sign-in with "Remember me" outlives it; one without does not.

```gherkin
When I close the browser and open it again
When we close the browser and open it again
And I close the browser and open it again
When I close the browser and open it again
When I close the browser and open it again
```

Pattern: `/^(?:I|we) close the browser and open it again$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/when-i-close-the-browser-and-open-it-again

### Then the sign-in should be remembered

The server's session of the browser was made with "Remember me" (its session cookie has an expiry, so it outlives the browser), or not (it ends with the browser).

```gherkin
Then the sign-in should be remembered
Then the sign-in should not be remembered
And the sign-in should be remembered
But the sign-in should not be remembered
Then the sign-in should be remembered
```

Pattern: `/^the sign-in should( not)? be remembered$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/then-the-sign-in-should-be-remembered

### When I restart the login

Press "Restart login" on a page of the login flow (the one-time code, a required action): the server forgets the username typed and shows the empty login form.

```gherkin
When I restart the login
When we restart the login
And I restart the login
When I restart the login
When I restart the login
```

Pattern: `/^(?:I|we) restart the login$/`

Docs: https://webship.co/docs/webship-js/2.0.x/keycloak-step-definitions/when-i-restart-the-login
