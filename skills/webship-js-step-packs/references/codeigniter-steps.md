# @webship-js/codeigniter-steps

> Source: @webship-js/codeigniter-steps 2.0.3 (npm, MIT), https://github.com/webship/codeigniter-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then I should have access to "/admin"
- Then the access to "/admin" should be:
- When I fill in "Password" with the password of "user"
- Then the "Email Address" field should hold the email of "user"
- Then I should see the error message "Unable to log you in. Please check your credentials."
- Then I should not see any error message
- Then the "Username" field should block submission as required
- When the security token of the form expires
- Then an email with the subject "Your Login Link" should be sent to "user"
- Then no email should be sent to "nobody@example.com"
- Then the email with the subject "Your Login Link" to "user" should contain "Username: user"
- When I open the "Login" link of the email to "user"
- Then I should see the 404 error page
- Then the page should not show debug information
- When a page of another site sends the login form of "user" to "/login"
- Then I should see the welcome page
- Then the page should say it runs in the "production" environment
- Given I am a logged in user with the "admin" user
- When I log in as "user" with the login form
- When I log in with the email "user@example.com" and the password "wrong-password"
- When I log out
- Then I should be logged in
- Then I should be logged in as "user"
- Then I should see the login form
- When my session expires
- When I ask for a login link for "user"
- Then I should see the debug toolbar
- When I open the "Routes" panel of the debug toolbar
- Then the "Routes" panel of the debug toolbar should show "TestFixtures::account"

Cucumber step definitions for apps made from the official app starter with the official auth library, a plugin for webship-js (Playwright and Cucumber): the session and the login link through the mail, remembering a login, registration refusals, groups and permissions, error and success messages, the welcome page, the error pages, the CSRF refusal, and the debug toolbar and debug page checks.

- Install: `npm install --save-dev @webship-js/codeigniter-steps`
- npm: https://www.npmjs.com/package/@webship-js/codeigniter-steps
- Source: https://github.com/webship/codeigniter-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/codeigniter-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (29)

### Then I should have access to "/admin"

Open a page and assert that the account in the browser may, or may not, open it. Allowed: the browser stays on the page and it answers without an error. Not allowed: the app sends the browser elsewhere (the login form for a visitor, another page for an account without the group or the permission) or answers HTTP 401 or 403.

```gherkin
Then I should have access to "/admin"
Then I should not have access to "/admin"
And we should have access to "/settings"
Then I should not have access to "/settings"
But we should not have access to "/account"
```

Pattern: `/^(I |we )*should( not)* have access to "([^"]*)"$/`

### Then the access to "/admin" should be:

Assert who may open a page, row by row: an account of the users registry (by its handle), or "visitor" for a browser that is signed in as nobody, and what the app does with it: "allowed" (the page opens), "denied" (the app turns the account away, or answers HTTP 401 or 403) or "login" (a visitor is sent to the login form). Every row is checked, and the failure lists every row that differs.

```gherkin
Then the access to "/admin" should be:
Then the access to "/settings" should be:
And the access to "/account" should be:
Then the access to "/admin" should be:
And the access to "/settings" should be:
```

Pattern: `/^the access to "([^"]*)" should be:$/`

### When I fill in "Password" with the password of "user"

Fill in a field with the address, the user name or the password of an account of the users registry, so a feature never writes a password and runs against an app whose accounts have other names. The field is found as webship-js's "I fill in" finds it: by its label, placeholder or name, exactly as written.

```gherkin
When I fill in "Password" with the password of "user"
When we fill in "Email Address" with the email of "user"
And I fill in "Username" with the username of "admin"
When I fill in "email" with the email address of "developer"
And we fill in "Password (again)" with the password of "user"
```

Pattern: `/^(I |we )*fill in "([^"]*)" with the (email|email address|username|user name|password) of "([^"]*)"$/`

### Then the "Email Address" field should hold the email of "user"

Assert that a field holds the address or the user name of an account of the users registry: a form the app refused gives back what was typed in it.

```gherkin
Then the "Email Address" field should hold the email of "user"
Then the "Username" field should hold the username of "user"
And the "email" field should hold the email address of "admin"
Then the "Email Address" field should hold the email of "developer"
And the "username" field should hold the user name of "admin"
```

Pattern: `/^the "([^"]*)" field should hold the (email|email address|username|user name) of "([^"]*)"$/`

### Then I should see the error message "Unable to log you in. Please check your credentials."

Assert a message the page shows, by its kind: an error ("Unable to log you in. Please check your credentials."), a success ("You have successfully logged out."), a warning or an information. The message is a line of a message box of the page (`role="alert"` or `role="status"`, marked by its kind: an `alert-danger` box is an error, `alert-success` a success); a box that lists several errors (a refused form) holds one per line. The step waits for the message, so it holds right after the press that sent the form.

```gherkin
Then I should see the error message "Unable to log you in. Please check your credentials."
Then I should see the success message "You have successfully logged out."
And I should see the error message "The Email Address field must contain a unique value."
Then we should not see the error message "Unable to log you in. Please check your credentials."
Then I should see the warning message "Your session will end in five minutes."
```

Pattern: `/^(I |we )*should( not)* see the (error|success|warning|info) message "([^"]*)"$/`

### Then I should not see any error message

Assert that the page shows no message of a kind at all: no error after a form the app took, no success after one it refused.

```gherkin
Then I should not see any error message
And we should not see any success message
Then I should not see any error messages
But I should not see any warning message
Then we should not see any info message
```

Pattern: `/^(I |we )*should not see any (error|success|warning|info) messages?$/`

### Then the "Username" field should block submission as required

Assert that the browser refused to send a form because a required field is empty, naming the field: the form stays on screen and no request is made. The field is the one a person reads by that label (or its name).

```gherkin
Then the "Username" field should block submission as required
And the "Email Address" field should block submission as required
Then the "Password" field should block submission as required
And the "Password (again)" field should block submission as required
Then the "email" field should block submission as required
```

Pattern: `/^the "([^"]*)" field should block submission as required$/`

### When the security token of the form expires

Make the security token of the forms on the page out of date, as a form left open in a tab while the session behind it was renewed: the hidden field that carries the token (named like "csrf" or "token") gets a value the app never issued. Send the form next, and assert the refusal.

```gherkin
When the security token of the form expires
And the security token of the form expires
Given the security token of the form expires
When the security tokens of the forms expire
And the security tokens of the forms expire
```

Pattern: `/^the security tokens? of the forms? (?:expires|expire)$/`

### Then an email with the subject "Your Login Link" should be sent to "user"

Assert that the app sent an e-mail with a subject to an address (a handle of the users registry stands for its address) since the step that asked for it.

```gherkin
Then an email with the subject "Your Login Link" should be sent to "user"
Then an email with the subject "Your Login Link" should be sent to "admin"
And an email with the subject "Your Login Link" should be sent to "user@example.com"
Then an email with the subject "Your Login Link" should be sent to "developer"
And an email with the subject "Your Login Link" should be sent to "developer@example.com"
```

Pattern: `/^an email with the subject "([^"]*)" should be sent to "([^"]*)"$/`

### Then no email should be sent to "nobody@example.com"

Assert that the app sent no e-mail to an address since the step that asked for one: a request it refused sends nothing.

```gherkin
Then no email should be sent to "nobody@example.com"
Then no email should be sent to "user"
And no email should be sent to "banned"
Then no email should be sent to "no-such-account@example.org"
And no email should be sent to "nobody@example.com"
```

Pattern: `/^no email should be sent to "([^"]*)"$/`

### Then the email with the subject "Your Login Link" to "user" should contain "Username: user"

Assert that the newest e-mail to an address with a subject holds a text (in its text or its HTML version, white space collapsed).

```gherkin
Then the email with the subject "Your Login Link" to "user" should contain "Username: user"
Then the email with the subject "Your Login Link" to "admin" should contain "Some information about the person:"
And the email with the subject "Your Login Link" to "user" should contain "IP Address:"
Then the email with the subject "Your Login Link" to "user@example.com" should contain "Login"
And the email with the subject "Your Login Link" to "developer" should contain "Username: developer"
```

Pattern: `/^the email with the subject "([^"]*)" to "([^"]*)" should contain "([^"]*)"$/`

### When I open the "Login" link of the email to "user"

Open a link of an e-mail the app sent, by the text a person clicks (the button of the mail), as a person does: the newest e-mail to the address (a handle of the users registry stands for its address) that holds such a link, since the step that asked for it.

```gherkin
When I open the "Login" link of the email to "user"
When we open the "Login" link of the email to "admin"
And I open the "Login" link of the email to "user@example.com"
When I open the "Login" link of the email to "developer"
When we open the "Login" link of the email to "developer@example.com"
```

Pattern: `/^(I |we )*open the "([^"]*)" link of the email to "([^"]*)"$/`

### Then I should see the 404 error page

Assert that the browser shows the error page of a status: the page answered with that status, and it says so: the code in its title or main heading ("404 - Page Not Found"), or the words the framework's own error page uses for it ("Whoops!" for 500). An app with error pages of its own passes as long as they print the code.

```gherkin
Then I should see the 404 error page
Then I should see the 500 error page
And I should see the 403 error page
Then we should see the 404 error page
Then I should not see the 404 error page
```

Pattern: `/^(I |we )*should( not)* see the (\d{3}) error page$/`

### Then the page should not show debug information

Assert that the page shows no debug information: no exception class, no backtrace, no source file and line, no runtime version, no class names. A live app answers an error with a plain error page; a debug page shows how the app is built to anybody. "should show" asserts the other side: the debug page of an app that runs in development.

```gherkin
Then the page should not show debug information
And the page should not show debug information
Then the page should show debug information
But the page should not show debug information
And the page should show debug information
```

Pattern: `/^the page should( not)* show debug information$/`

### When a page of another site sends the login form of "user" to "/login"

Send the login form of an account to an address of the app from a page of another site, as a forged form on somebody else's page does: the browser posts the address and the password of the account (a handle of the users registry), with no valid security token, and says it comes from another site. An app that protects its forms refuses it; assert that with the next step ("I should not be logged in").

```gherkin
When a page of another site sends the login form of "user" to "/login"
When a page of another site sends the login form of "admin" to "/login"
And a page of another site sends the login form of "developer" to "/login"
When a page of another site sends the login form of "user" to "/register"
When a page of another site sends the login form of "admin" to "/login/magic-link"
```

Pattern: `/^a page of another site sends the login form of "([^"]*)" to "([^"]*)"$/`

### Then I should see the welcome page

Assert that the browser shows, or does not show, the welcome page of a new app: its main heading starts with "Welcome to", it has the "About this page" section, and its footer says how long the page took and in which environment it runs. A real app replaces it; a new app shows it at its home address.

```gherkin
Then I should see the welcome page
Then I should not see the welcome page
And we should see the welcome page
Then we should not see the welcome page
But I should see the welcome page
```

Pattern: `/^(I |we )*should( not)* see the welcome page$/`

### Then the page should say it runs in the "production" environment

Assert the environment the page says the app runs in: the "Environment:" line of the welcome page's footer, or of the banner of the debug page. "production" is how a live app runs; "development" shows the debug toolbar and the debug page.

```gherkin
Then the page should say it runs in the "production" environment
Then the page should say it runs in the "development" environment
And the page should say it runs in the "production" environment
Then the page should say it runs in the "testing" environment
But the page should say it runs in the "production" environment
```

Pattern: `/^the page should say it runs in the "([^"]*)" environment$/`

### Given I am a logged in user with the "admin" user

Log in as an account of the users registry (`worldParameters.users` in cucumber.js), by its handle. An account that logged in earlier in the run takes its session over; otherwise the step logs in through the login form. The browser ends on the page the app shows after a login (the home page, or the page a visitor was sent to the login form from).

```gherkin
Given I am a logged in user with the "admin" user
Given we are a logged in user with the "developer" user
Given I am a logged in user with "user"
And I am a logged in user with the "user" user
Given we are a logged in user with the "admin" user
```

Pattern: `/^(I am |we are )*a logged in user with( the)* "([^"]*)"( user)*$/`

### When I log in as "user" with the login form

Log in through the login form as an account of the users registry, as a person does: a new session, never one taken over. For the scenarios that test the form itself; the step fails when the app refuses the login. "and ask to be remembered" ticks the "Remember me?" box first.

```gherkin
When I log in as "user" with the login form
When we log in as "admin" with the login form
When I log in as "user" with the login form and ask to be remembered
And I log in as "developer" with the login form
When we log in as "user" with the login form and ask to be remembered
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the login form( and ask to be remembered)?$/`

### When I log in with the email "user@example.com" and the password "wrong-password"

Send the login form with an address and a password. The step does not expect the login to succeed: assert the outcome with the next step (the error message of the login page, the page the app sends a signed-in account to).

```gherkin
When I log in with the email "user@example.com" and the password "wrong-password"
When we log in with the email "nobody@example.com" and the password "Whatever-123!"
When I log in with the email "banned@example.com" and the password "wrong-password"
And I log in with the email "a@b" and the password "wrong-password"
When we log in with the email "no-such-account@example.org" and the password "Nothing-at-all-1!"
```

Pattern: `/^(I |we )*log in with the email "([^"]*)" and the password "([^"]*)"$/`

### When I log out

Log out as a person does: the "Log out" (or "Logout", "Sign out") link or button of the page; on a page that offers none, the logout address of the app (`worldParameters.logoutPath`, /logout). The session ends on the server, so no later scenario takes it over.

```gherkin
When I log out
When we log out
And I log out
Then I log out
Given I log out
```

Pattern: `/^(I |we )*log out$/`

### Then I should be logged in

Assert that somebody is, or nobody is, logged in. The step opens the login page (`loginPath`, /login): the app sends a signed-in account away from it, and shows its form to a visitor.

```gherkin
Then I should be logged in
Then I should not be logged in
Then we should be logged in
And we should not be logged in
But I should not be logged in
```

Pattern: `/^(I |we )*should( not)* be logged in$/`

### Then I should be logged in as "user"

Assert who is logged in, by a handle of the users registry: the page that names the signed-in account (`worldParameters.accountPath`, /account on the test app) shows its user name or its address.

```gherkin
Then I should be logged in as "user"
Then we should be logged in as "admin"
And I should be logged in as "developer"
Then I should be logged in as "admin"
And we should be logged in as "user"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

### Then I should see the login form

Assert that the page shows, or does not show, the login form (an address or user name field, a password field and a button), for instance after a page that needs a session sent a visitor to it.

```gherkin
Then I should see the login form
Then I should not see the login form
And we should see the login form
Then we should not see the login form
But I should see the login form
```

Pattern: `/^(I |we )*should( not)* see the login form$/`

### When my session expires

Let the session of the browser end, as an expired session does: the browser drops the session cookie of the app and keeps its other cookies, such as the one of a remembered login. Reload or open a page next, and assert who is still signed in. The session cookie is the one named by `worldParameters.sessionCookie`, else the cookie of the site whose name says "session".

```gherkin
When my session expires
When our session expires
And my session expires
Given my session expires
When the session expires
```

Pattern: `/^(my|our|the) session expires$/`

### When I ask for a login link for "user"

Ask for a login link by mail, as a person does: the page of the login form that sends one (`worldParameters.loginLinkPath`, /login/magic-link), the address of an account (a handle of the users registry stands for its address, anything else is used as it is), the "Send" button. Assert the outcome with the next step: the page's message, the mail.

```gherkin
When I ask for a login link for "user"
When we ask for a login link for "admin"
When I ask for a login link for "nobody@example.com"
And I ask for a login link for "developer"
When we ask for a login link for "user@example.com"
```

Pattern: `/^(I |we )*ask for a login link for "([^"]*)"$/`

### Then I should see the debug toolbar

Assert that the page has, or has not, the debug toolbar: its icon at the corner of the page, put there by the script that loads it. A page of a live app has neither.

```gherkin
Then I should see the debug toolbar
Then I should not see the debug toolbar
And we should see the debug toolbar
But I should not see the debug toolbar
Then we should not see the debug toolbar
```

Pattern: `/^(I |we )*should( not)* see the debug toolbar$/`

### When I open the "Routes" panel of the debug toolbar

Open a panel of the debug toolbar, as a person does: the icon opens the toolbar, then the tab of that name opens its panel. A tab is named by the word of its label ("Routes", "Auth", "Vars"); the two tabs without a word by the panel they open ("Timeline", "Config").

```gherkin
When I open the "Routes" panel of the debug toolbar
When we open the "Auth" panel of the debug toolbar
And I open the "Timeline" panel of the debug toolbar
When I open the "Vars" panel of the debug toolbar
And we open the "Config" panel of the debug toolbar
```

Pattern: `/^(I |we )*open the "([^"]*)" panel of the debug toolbar$/`

### Then the "Routes" panel of the debug toolbar should show "TestFixtures::account"

Assert what an open panel of the debug toolbar shows, or does not show: a text of the panel (a route, a view, the name of the signed-in account), white space collapsed. Open the panel first.

```gherkin
Then the "Routes" panel of the debug toolbar should show "TestFixtures::account"
Then the "Auth" panel of the debug toolbar should show "user@example.com"
And the "Timeline" panel of the debug toolbar should show "welcome_message"
Then the "Routes" panel of the debug toolbar should not show "admin/settings"
And the "Config" panel of the debug toolbar should show "Environment: development"
```

Pattern: `/^the "([^"]*)" panel of the debug toolbar should( not)* show "([^"]*)"$/`
