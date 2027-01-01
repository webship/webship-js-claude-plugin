# @webship-js/meteor-steps

> Source: @webship-js/meteor-steps 2.0.2 (npm, MIT), https://github.com/webship/meteor-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then the app should be connected to the server
- When the connection to the server is lost
- When the connection to the server comes back
- When I wait for the data of the page
- When I wait for the server to answer
- Then my changes should be waiting for the server
- Then the page should hold 3 documents of "tasks"
- When I call the server method "webship-test.fail"
- When I call the server method "tasks.insert" with:
- Then the server method should succeed
- Then the server method should answer "1"
- Then the server should refuse the call with "You may not change the tasks."
- When "administrator" calls the server method "tasks.insert" in another browser with:
- Then the page should not have reloaded
- Then the app should run in production mode
- Then an email should be sent to "editor@example.com" with the subject "How to reset your password on Tasks"
- When I open the link in the email to "editor@example.com"
- Then no email should be sent to "nobody@example.org"
- Given I am a logged in user with the "administrator" user
- When I log in as "viewer" with the login form
- When I log in with the username "viewer" and the password "wrong-password"
- When I log out
- Then I should be logged in
- Then I should be logged in as "viewer"
- When I open the account menu
- Then the account menu should offer "Sign out"
- When I choose "Create account" in the account menu
- When I send the account form
- Then I should see the account error message "Something went wrong. Please check your credentials."

Cucumber step definitions for apps of the full-stack JavaScript framework Meteor, a pack for webship-js (Playwright and Cucumber): the account menu of the standard login buttons (sign in, its refusals, sign out, create-account refusals, the reset-password mail and link, the password change), who is signed in, the live connection to the server (lost and back), the data of a page and the server's answers waited on through the framework's own signals, server methods with their refusals, changes shown at once and confirmed or undone by the server, changes made in another browser that show without a reload, and the production mode. What a scenario makes is removed at its end.

- Install: `npm install --save-dev @webship-js/meteor-steps`
- npm: https://www.npmjs.com/package/@webship-js/meteor-steps
- Source: https://github.com/webship/meteor-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/meteor-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (29)

### Then the app should be connected to the server

Assert that the page is, or is not, connected to the server: the connection status of the framework's client is "connected" (or anything else: "connecting", "waiting", "offline", "failed").

```gherkin
Then the app should be connected to the server
Then the app should not be connected to the server
And the app should be connected to the server
But the app should not be connected to the server
Given the app should be connected to the server
```

Pattern: `/^the app should( not)* be connected to the server$/`

### When the connection to the server is lost

Cut the live connection of the page to the server, as a network that drops does: the page stays, its data stays, and the changes made now wait in the page until the connection comes back. The step waits until the client says so (status "offline").

```gherkin
When the connection to the server is lost
Given the connection to the server is lost
And the connection to the server is lost
When the connection to the server is lost
Then the connection to the server is lost
```

Pattern: `/^the connection to the server is lost$/`

### When the connection to the server comes back

Let the live connection come back: the client connects again, sends the changes that waited, and the step waits until the server has answered every one of them and the data of the page is ready again.

```gherkin
When the connection to the server comes back
And the connection to the server comes back
Then the connection to the server comes back
Given the connection to the server comes back
When the connection to the server comes back
```

Pattern: `/^the connection to the server comes back$/`

### When I wait for the data of the page

Wait until the data of the page is ready: the page is connected and every subscription it made has its first data. The assertion form fails when it is not ready within the wait budget.

```gherkin
When I wait for the data of the page
Then the data of the page should be ready
And we wait for the data of the page
Given I wait for the data of the page
And the data of the page should be ready
```

Pattern: `/^((I |we )*wait for the data of the page|the data of the page should be ready)$/`

### When I wait for the server to answer

Wait until the server has answered every change the page sent (no server method of the page is still waiting for its answer): a change shown at once is then confirmed, or undone with its error. The page must be connected.

```gherkin
When I wait for the server to answer
And we wait for the server to answer
Then I wait for the server to answer
When I wait for the server to answer
Given we wait for the server to answer
```

Pattern: `/^(I |we )*wait for the server to answer$/`

### Then my changes should be waiting for the server

Assert that changes of the page are, or are not, waiting for the server's answer (a server method sent, or kept in the page while the connection is lost). Not waiting: every change was confirmed or undone.

```gherkin
Then my changes should be waiting for the server
Then my changes should not be waiting for the server
And our changes should be waiting for the server
But my changes should not be waiting for the server
And the changes should be waiting for the server
```

Pattern: `/^(my|our|the) changes should( not)* be waiting for the server$/`

### Then the page should hold 3 documents of "tasks"

Assert how many documents of a collection the page holds (the client's own copy of the data its subscriptions sent, and the changes shown at once), all of them or those whose field has a value. The step waits for the number.

```gherkin
Then the page should hold 3 documents of "tasks"
Then the page should hold 0 documents of "tasks"
And the page should hold 1 document of "tasks" with "text" "Webship test call"
Then the page should hold 2 documents of "tasks" with "checked" "false"
And the page should hold 1 document of "users"
```

Pattern: `/^the page should hold (\d+) documents? of "([^"]*)"(?: with "([^"]*)" "([^"]*)")?$/`

### When I call the server method "webship-test.fail"

Call a server method of the app by its name, with no arguments, as the signed-in account of the page (or as a visitor). The step keeps the answer or the error for the next step; it does not fail on a refusal.

```gherkin
When I call the server method "webship-test.fail"
When we call the server method "no.such.method"
And I call the server method "webship-test.fail"
And I call the server method "no.such.method"
When we call the server method "tasks.count"
```

Pattern: `/^(I |we )*call the server method "([^"]*)"$/`

### When I call the server method "tasks.insert" with:

Call a server method of the app by its name, as the signed-in account of the page (or as a visitor), with its arguments as a JSON array in a doc string (one JSON value is one argument). The step keeps the answer or the error for the next step; it does not fail on a refusal.

```gherkin
When I call the server method "tasks.insert" with:
When we call the server method "tasks.remove" with:
And I call the server method "tasks.setChecked" with:
And we call the server method "tasks.insert" with:
When I call the server method "tasks.remove" with:
```

Pattern: `/^(I |we )*call the server method "([^"]*)" with:$/`

### Then the server method should succeed

Assert that the last server method called (I call the server method "...") succeeded.

```gherkin
Then the server method should succeed
And the server method should succeed
Then the server method should succeed
But the server method should succeed
Given the server method should succeed
```

Pattern: `/^the server method should succeed$/`

### Then the server method should answer "1"

Assert that the last server method called succeeded with an answer: a text as it is, any other value as JSON ("1", "null", "true", "[1,2]").

```gherkin
Then the server method should answer "1"
And the server method should answer "null"
Then the server method should answer "0"
And the server method should answer "true"
Then the server method should answer "Webship test call"
```

Pattern: `/^the server method should answer "([^"]*)"$/`

### Then the server should refuse the call with "You may not change the tasks."

Assert that the server refused the last server method called, with its reason or its error code ("not-authorized", "404", "500") as the text given; the text matches the reason, the code, or the whole message ("Internal server error [500]"). A server failure that is not a refusal of the app reaches the page as "Internal server error", never with its details.

```gherkin
Then the server should refuse the call with "You may not change the tasks."
Then the server should refuse the call with "not-authorized"
And the server should refuse the call with "Internal server error"
Then the server should refuse the call with "404"
And the server should refuse the call with "Enter the text of the task."
```

Pattern: `/^the server should refuse the call with "([^"]*)"$/`

### When "administrator" calls the server method "tasks.insert" in another browser with:

As another account, in another browser of its own (a new session, as another person on another computer), call a server method of the app with its arguments as a JSON array. The page of this scenario stays as it is: assert next that the change shows on it without a reload. The other browser is closed after the call; the step fails when the server refuses.

```gherkin
When "administrator" calls the server method "tasks.insert" in another browser with:
When "editor" calls the server method "tasks.remove" in another browser with:
And "editor" calls the server method "tasks.insert" in another browser with:
Given "administrator" calls the server method "tasks.setChecked" in another browser with:
And "administrator" calls the server method "tasks.remove" in another browser with:
```

Pattern: `/^"([^"]*)" calls the server method "([^"]*)" in another browser with:$/`

### Then the page should not have reloaded

Assert that the browser still shows the page it loaded: no reload and no new page since a step of this pack first saw it (a change that shows came through the live connection, not through a page load).

```gherkin
Then the page should not have reloaded
And the page should not have reloaded
But the page should not have reloaded
Then the page should not have reloaded
And the page should not have reloaded
```

Pattern: `/^the page should not have reloaded$/`

### Then the app should run in production mode

Assert the mode the app runs in: production (a built app: no development tools, minified code) or development (the app's development server).

```gherkin
Then the app should run in production mode
Then the app should run in development mode
And the app should run in production mode
But the app should run in production mode
Given the app should run in production mode
```

Pattern: `/^the app should run in (production|development) mode$/`

### Then an email should be sent to "editor@example.com" with the subject "How to reset your password on Tasks"

Assert that a mail reached an address during this scenario, with a subject (matched as a whole, letter case ignored), and keep it for the next steps. The address is an address, or a handle of the users registry. The step waits for the mail.

```gherkin
Then an email should be sent to "editor@example.com" with the subject "How to reset your password on Tasks"
Then an email should be sent to "editor" with the subject "How to reset your password on Tasks"
And an email should be sent to "viewer@example.com" with the subject "How to reset your password on Tasks"
Then an email should be sent to "administrator" with the subject "How to verify email address on Tasks"
And an email should be sent to "editor" with the subject "How to reset your password on Tasks"
```

Pattern: `/^an email should be sent to "([^"]*)" with the subject "([^"]*)"$/`

### When I open the link in the email to "editor@example.com"

Open in the browser the link of the newest mail an address got during this scenario, as a person who clicks it in the mail does: a new page load (the app reads a link such as /#/reset-password/<token> when it starts). The first link to the site is taken, or the first link whose text has the given words.

```gherkin
When I open the link in the email to "editor@example.com"
When I open the link in the email to "editor"
And we open the link in the email to "viewer@example.com"
When I open the "reset-password" link in the email to "editor"
And I open the link in the email to "administrator"
```

Pattern: `/^(I |we )*open the( "([^"]*)")* link in the email to "([^"]*)"$/`

### Then no email should be sent to "nobody@example.org"

Assert that no mail reached an address during this scenario. The app sends its mail before it answers the form that asks for it, so the step reads the mail catcher once the form has answered (two seconds at most).

```gherkin
Then no email should be sent to "nobody@example.org"
And no email should be sent to "viewer"
Then no email should be sent to "someone-new@example.org"
But no email should be sent to "editor@example.com"
And no email should be sent to "administrator"
```

Pattern: `/^no email should be sent to "([^"]*)"$/`

### Given I am a logged in user with the "administrator" user

Log in as an account of the users registry (`worldParameters.users` in cucumber.js), by its handle, through the framework's own client. An account that logged in earlier in the run resumes its session (its login token); otherwise, or when the server no longer knows the token, the step sends the user name and the password. The browser stays on the page of the app it shows (the home page when it showed none).

```gherkin
Given I am a logged in user with the "administrator" user
Given we are a logged in user with the "editor" user
Given I am a logged in user with "viewer"
And I am a logged in user with the "viewer" user
Given we are a logged in user with the "administrator" user
```

Pattern: `/^(I am |we are )*a logged in user with( the)* "([^"]*)"( user)*$/`

### When I log in as "viewer" with the login form

Log in through the account menu as a person does: open it ("Sign in ▾"), fill in "Username or Email" and "Password" with the account of the users registry, and press "Sign in". A new session, never one resumed. For the scenarios that test the menu itself; the step fails when the app refuses the login.

```gherkin
When I log in as "viewer" with the login form
When we log in as "administrator" with the login form
When I log in as "editor" with the login form
And I log in as "editor" with the login form
When we log in as "viewer" with the login form
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the login form$/`

### When I log in with the username "viewer" and the password "wrong-password"

Send the login form of the account menu with a user name (or an address) and a password. The step does not expect the login to succeed: assert the outcome with the next step (the account error message, who is logged in).

```gherkin
When I log in with the username "viewer" and the password "wrong-password"
When we log in with the username "nobody" and the password "Whatever-123!"
When I log in with the username "editor@example.com" and the password "wrong-password"
And I log in with the username "" and the password "wrong-password"
When we log in with the username "no-such-account" and the password "Nothing-at-all-1!"
```

Pattern: `/^(I |we )*log in with the username "([^"]*)" and the password "([^"]*)"$/`

### When I log out

Log out as a person does: open the account menu (the name of the signed-in account) and choose "Sign out". The step waits until nobody is signed in. The session of the account ends on the server, so no later scenario resumes it.

```gherkin
When I log out
When we log out
And I log out
Then I log out
Given I log out
```

Pattern: `/^(I |we )*log out$/`

### Then I should be logged in

Assert that somebody is, or nobody is, signed in, as the framework's client of the page knows it (after any login that is still running).

```gherkin
Then I should be logged in
Then I should not be logged in
Then we should be logged in
And we should not be logged in
But I should not be logged in
```

Pattern: `/^(I |we )*should( not)* be logged in$/`

### Then I should be logged in as "viewer"

Assert who is signed in, by a handle of the users registry: the account the framework's client holds has its user name (or its address), and the account menu shows that name.

```gherkin
Then I should be logged in as "viewer"
Then we should be logged in as "administrator"
And I should be logged in as "editor"
Then I should be logged in as "administrator"
And we should be logged in as "viewer"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

### When I open the account menu

Open the account menu: "Sign in ▾" for a visitor, the name of the account for somebody signed in.

```gherkin
When I open the account menu
When we open the account menu
And I open the account menu
Given I open the account menu
Then I open the account menu
```

Pattern: `/^(I |we )*open the account menu$/`

### Then the account menu should offer "Sign out"

Assert the entries the open account menu (or the dialog it opened) offers, by their text: links ("Create account", "Forgot password"), buttons ("Sign in") and the entries of a signed-in account ("Change password", "Sign out"). Letter case is ignored.

```gherkin
Then the account menu should offer "Sign out"
Then the account menu should not offer "Create account"
And the account menu should offer "Change password"
Then the account menu should offer "Forgot password"
But the account menu should not offer "Sign out"
```

Pattern: `/^the account menu should( not)* offer "([^"]*)"$/`

### When I choose "Create account" in the account menu

Choose an entry of the open account menu, by its text (letter case ignored): a form ("Create account", "Forgot password", "Change password"), the way back ("Sign in") or "Close". The menu is opened first when it is closed. To send a form, use: I send the account form.

```gherkin
When I choose "Create account" in the account menu
When we choose "Forgot password" in the account menu
And I choose "Change password" in the account menu
When I choose "Close" in the account menu
And we choose "Sign in" in the account menu
```

Pattern: `/^(I |we )*choose "([^"]*)" in the account menu$/`

### When I send the account form

Send the form the account menu (or a dialog of it) shows, with its own button: "Sign in", "Create account", "Reset password", "Change password" or "Set password". Fill in its fields first by their labels (I fill in "Username" with "..."). The step waits for the answer: a message of the form, a change of who is signed in, or the form closing.

```gherkin
When I send the account form
When we send the account form
And I send the account form
Then I send the account form
And we send the account form
```

Pattern: `/^(I |we )*send the account form$/`

### Then I should see the account error message "Something went wrong. Please check your credentials."

Assert the message of the open account menu or dialog: an error ("Something went wrong. Please check your credentials.", "Password must be at least 6 characters long") or information ("Email sent", "Password changed"). The text matches as a whole, letter case and spaces ignored; "message" alone accepts either kind.

```gherkin
Then I should see the account error message "Something went wrong. Please check your credentials."
Then I should see the account information message "Email sent"
And we should see the account message "Password changed"
Then I should see the account error message "Password must be at least 6 characters long"
Then we should see the account information message "Password changed"
```

Pattern: `/^(I |we )*should see the account( error| information)* message "([^"]*)"$/`
