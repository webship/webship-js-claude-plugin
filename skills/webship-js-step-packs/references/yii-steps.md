# @webship-js/yii-steps

> Source: @webship-js/yii-steps 2.0.0 (npm, MIT), https://github.com/webship/yii-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then I should have access to "/country/create"
- Then the access to "/country/create" should be:
- When I fill in "Password" with the password of "viewer"
- Then the "Email" field should hold the email of "viewer"
- Then I should see the success message "Country added: Webship test country"
- Then I should not see any error message
- When the security token of the form expires
- Then the "Name" field should show the error "Name cannot be blank."
- Then the "Name" field should not show an error
- Then the form should be refused as a forged request
- When a page of another site sends the login form of "viewer" to "/site/login"
- Then the list should show 5 rows
- Then I should be on page 2 of the list
- Then the list should have 3 pages
- When I go to the next page of the list
- When I go to page 3 of the list
- Then the list should have a row with "Webship test country"
- When I click "Update" for the "Webship test country" row of the list
- When I click "Delete" and confirm the deletion
- Then I should be asked to confirm "Are you sure you want to delete this item?"
- When I confirm the deletion
- Given the list at "/country" has no row with "Webship test country"
- Then the list should show items 1-5 of 12
- Then the list should show no results
- When I sort the list by "Name"
- Then the list should be sorted by "Name" in ascending order
- When I filter the list by "Name" with "an"
- Then the "Name" of the record should be "Australia"
- Then I should see the 404 error page
- Then the page should not show debug information
- Then the debug page should name the exception "RuntimeException"
- Then I should see the welcome page
- Then I should see the debug toolbar
- Given I am a logged in user with the "administrator" user
- When I log in as "viewer" with the login form
- When I log in as "editor" with the login form and ask to be remembered
- When I log in with the username "viewer" and the password "wrong-password"
- When I log out
- Then I should be logged in
- Then I should be logged in as "viewer"
- Then I should see the login form
- When my session expires

Cucumber step definitions for apps built on the Yii framework, a pack for webship-js (Playwright and Cucumber): the login form and its refusals, remember me, role-based access, the welcome, error and debug pages and the debug toolbar, forms checked in the browser and on the server with the errors under each field, flash messages and security tokens, and the lists the framework's code generator makes (pages, sorting, filters, a record's details, deletion after the browser's confirmation). What a scenario makes is removed at its end.

- Install: `npm install --save-dev @webship-js/yii-steps`
- npm: https://www.npmjs.com/package/@webship-js/yii-steps
- Source: https://github.com/webship/yii-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/yii-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (42)

### Then I should have access to "/country/create"

Open a page and assert that the account in the browser may, or may not, open it. Allowed: the browser stays on the page and it answers without an error. Not allowed: the app sends the browser elsewhere (the login form for a visitor, another page for an account without the role or the permission) or answers HTTP 401 or 403.

```gherkin
Then I should have access to "/country/create"
Then I should not have access to "/country/create"
And we should have access to "/country/update?code=AU"
Then I should not have access to "/country/update?code=AU"
But we should not have access to "/account"
```

Pattern: `/^(I |we )*should( not)* have access to "([^"]*)"$/`

### Then the access to "/country/create" should be:

Assert who may open a page, row by row: an account of the users registry (by its handle), or "visitor" for a browser that is signed in as nobody, and what the app does with it: "allowed" (the page opens), "denied" (the app turns the account away, or answers HTTP 401 or 403) or "login" (a visitor is sent to the login form). Every row is checked, and the failure lists every row that differs.

```gherkin
Then the access to "/country/create" should be:
Then the access to "/country/update?code=AU" should be:
And the access to "/account" should be:
Then the access to "/country/create" should be:
And the access to "/country/update?code=AU" should be:
```

Pattern: `/^the access to "([^"]*)" should be:$/`

### When I fill in "Password" with the password of "viewer"

Fill in a field with the address, the user name or the password of an account of the users registry, so a feature never writes a password and runs against an app whose accounts have other names. The field is found as webship-js's "I fill in" finds it: by its label, placeholder or name, exactly as written.

```gherkin
When I fill in "Password" with the password of "viewer"
When we fill in "Email" with the email of "viewer"
And I fill in "Username" with the username of "administrator"
When I fill in "email" with the email address of "editor"
And we fill in "Population" with the password of "viewer"
```

Pattern: `/^(I |we )*fill in "([^"]*)" with the (email|email address|username|user name|password) of "([^"]*)"$/`

### Then the "Email" field should hold the email of "viewer"

Assert that a field holds the address or the user name of an account of the users registry: a form the app refused gives back what was typed in it.

```gherkin
Then the "Email" field should hold the email of "viewer"
Then the "Username" field should hold the username of "viewer"
And the "email" field should hold the email address of "administrator"
Then the "Email" field should hold the email of "editor"
And the "username" field should hold the user name of "administrator"
```

Pattern: `/^the "([^"]*)" field should hold the (email|email address|username|user name) of "([^"]*)"$/`

### Then I should see the success message "Country added: Webship test country"

Assert a message the page shows, by its kind: an error, a success (the flash message "Country added: Webship test country", the contact form's "Thank you for contacting us."), a warning or an information. The message is a line of a message box of the page (`role="alert"` or `role="status"`, marked by its kind: an `alert-danger` box is an error, `alert-success` a success); a box that lists several errors (a refused form) holds one per line. The step waits for the message, so it holds right after the press that sent the form.

```gherkin
Then I should see the success message "Country added: Webship test country"
Then I should see the success message "You have been logged out."
And I should see the error message "The form submitted did not originate from the expected site"
Then we should not see the error message "Incorrect username or password."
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

### Then the "Name" field should show the error "Name cannot be blank."

Assert an error the form prints for one field: the message of a rule of the field ("Name cannot be blank.", "Population must be an integer.", "Code "AU" has already been taken."), under the field. The form checks most rules in the browser before it sends anything; the app checks the rest after, and gives the form back with the errors. The step waits for either.

```gherkin
Then the "Name" field should show the error "Name cannot be blank."
And the "Code" field should show the error "Code cannot be blank."
Then the "Code" field should show the error "Code should contain at most 2 characters."
And the "Email" field should show the error "The input is not a valid email address"
Then the "population" field should show the error "must be an integer."
```

Pattern: `/^the "([^"]*)" field should show the error "([^"]*)"$/`

### Then the "Name" field should not show an error

Assert that a field shows no error: the app took what was typed in it, or the form was not sent yet.

```gherkin
Then the "Name" field should not show an error
And the "Population" field should not show an error
Then the "Username" field should not show an error
But the "Name" field should not show an error
And the "population" field should not show an error
```

Pattern: `/^the "([^"]*)" field should not show an error$/`

### Then the form should be refused as a forged request

Assert that the app refused the form it was just sent as a forged request: the security token of the form was out of date, or was not one the session issued. The app answers the form's page again with HTTP 400 or 403 (419 in some apps) and an error message about the form's origin or its token, and did not do what the form asked.

```gherkin
Then the form should be refused as a forged request
And the form should be refused as a forged request
Then the login form should be refused as a forged request
But the form should be refused as a forged request
And the login form should be refused as a forged request
```

Pattern: `/^the (login )?form should be refused as a forged request$/`

### When a page of another site sends the login form of "viewer" to "/site/login"

Send the login form of an account to an address of the app from a page of another site, as a forged form on somebody else's page does: the browser posts the user name and the password of the account (a handle of the users registry) with a security token the app never issued. An app that protects its forms refuses it; assert that with the next steps ("the login form should be refused as a forged request", "I should not be logged in").

```gherkin
When a page of another site sends the login form of "viewer" to "/site/login"
When a page of another site sends the login form of "administrator" to "/site/login"
And a page of another site sends the login form of "editor" to "/site/login"
When a page of another site sends the login form of "viewer" to "/site/login"
Given a page of another site sends the login form of "administrator" to "/site/login"
```

Pattern: `/^a page of another site sends the login form of "([^"]*)" to "([^"]*)"$/`

### Then the list should show 5 rows

Assert how many rows the list shows on the page on screen (the rows with cells: the header row does not count).

```gherkin
Then the list should show 5 rows
And the list should show 2 rows
Then the list should show 1 row
And the list should show 0 rows
Then the list should show 10 rows
```

Pattern: `/^the list should show (\d+) rows?$/`

### Then I should be on page 2 of the list

Assert the page of the list the browser shows: the current page of the pagination control under the table. A list that fits on one page is on page 1.

```gherkin
Then I should be on page 2 of the list
And I should be on page 1 of the list
Then we should be on page 3 of the list
And we should be on page 1 of the list
Then I should be on page 3 of the list
```

Pattern: `/^(I |we )*should be on page (\d+) of the list$/`

### Then the list should have 3 pages

Assert how many pages the list has: the highest page number of its pagination control (1 for a list without one).

```gherkin
Then the list should have 3 pages
And the list should have 1 page
Then the list should have 2 pages
And the list should have 3 pages
Then the list should have 4 pages
```

Pattern: `/^the list should have (\d+) pages?$/`

### When I go to the next page of the list

Go to the next or the previous page of the list, through the "Next" or "Previous" link of its pagination control.

```gherkin
When I go to the next page of the list
And I go to the previous page of the list
When we go to the next page of the list
Then I go to the next page of the list
When we go to the previous page of the list
```

Pattern: `/^(I |we )*go to the (next|previous) page of the list$/`

### When I go to page 3 of the list

Go to a page of the list by its number, through the link of its pagination control.

```gherkin
When I go to page 3 of the list
And I go to page 1 of the list
When we go to page 2 of the list
Then I go to page 2 of the list
When we go to page 3 of the list
```

Pattern: `/^(I |we )*go to page (\d+) of the list$/`

### Then the list should have a row with "Webship test country"

Assert that a row of the list holds, or that none holds, a text, on whichever page: the step reads the pages from the first one on, and the browser stays on the page of the row.

```gherkin
Then the list should have a row with "Webship test country"
Then the list should not have a row with "Webship test country"
And the list should have a row with "Adele"
But the list should not have a row with "Webship test country (edited)"
Then the list should have a row with "Tide and Time"
```

Pattern: `/^the list should( not)* have a row with "([^"]*)"$/`

### When I click "Update" for the "Webship test country" row of the list

Click a link or a button of the row of the list that holds a text, on whichever page holds it: an icon link of the row by its title ("View", "Update", "Delete"), or the text of a cell's link. webship-js's own "I click "..." in the "..." row" reads the page on screen only; this one finds the row in the list's pages first. A link that asks the browser's question before it acts ("Delete") is left with its question unanswered, so nothing is sent: read the question and answer it with the next steps (I should be asked to confirm "...", I confirm the deletion, I cancel the deletion).

```gherkin
When I click "Update" for the "Webship test country" row of the list
And I click "Delete" for the "Webship test country" row of the list
When we click "View" for the "Australia" row of the list
When I click "Delete" for the "Webship test country (changed)" row of the list
And we click "Update" for the "Japan" row of the list
```

Pattern: `/^(I |we )*click "([^"]*)" for the "([^"]*)" row of the list$/`

### When I click "Delete" and confirm the deletion

Click a link or a button of the page that asks the browser's question before it acts (a "Delete" link or button), and answer the question: "confirm" answers OK, so the app deletes; "cancel" answers Cancel, so nothing is sent. The question is kept for the next step to read.

```gherkin
When I click "Delete" and confirm the deletion
When I click "Delete" and cancel the deletion
And we click "Delete" and confirm the deletion
When I click "Remove" and confirm the deletion
Then I click "Delete" and cancel the deletion
```

Pattern: `/^(I |we )*click "([^"]*)" and (confirm|cancel) the deletion$/`

### Then I should be asked to confirm "Are you sure you want to delete this item?"

Assert the question the browser asked before the last click acted (the "OK / Cancel" question of a link that deletes): its text is the text, or holds it. The application template asks "Are you sure you want to delete this item?".

```gherkin
Then I should be asked to confirm "Are you sure you want to delete this item?"
Then we should be asked to confirm "Are you sure"
And I should be asked to confirm "delete this item"
Then I should be asked to confirm "Are you sure you want to delete this item?"
And we should be asked to confirm "Are you sure you want to delete this item?"
```

Pattern: `/^(I |we )*should be asked to confirm "([^"]*)"$/`

### When I confirm the deletion

Answer the question the last click of a row asked (I click "Delete" for the "..." row of the list): "confirm" clicks the link again and answers OK, so the app deletes, and waits for the page it goes to; "cancel" answers Cancel (the step that clicked left it unanswered, so nothing was sent) and the browser stays on the list.

```gherkin
When I confirm the deletion
When I cancel the deletion
And we confirm the deletion
Then I cancel the deletion
When we cancel the deletion
```

Pattern: `/^(I |we )*(confirm|cancel) the deletion$/`

### Given the list at "/country" has no row with "Webship test country"

Make sure the list at an address has no row that holds a text: each such row (on any page) is deleted through its "Delete" link, answering OK to the browser's question, as a person would, by the account in the browser. For the start of a scenario that adds the item, so a run that stopped half way leaves nothing in the way.

```gherkin
Given the list at "/country" has no row with "Webship test country"
Given the list at "/country" has no row with "WT"
And the list at "/country" has no row with "Webship test country (changed)"
Given the list at "/country?sort=name" has no row with "Webship test"
And the list at "/country" has no row with "Webship test"
```

Pattern: `/^the list at "([^"]*)" has no row with "([^"]*)"$/`

### Then the list should show items 1-5 of 12

Assert the line over the list that counts its items: the items the page shows and how many there are in all ("Showing 1-5 of 12 items."); "of 1 item" for a single one.

```gherkin
Then the list should show items 1-5 of 12
Then the list should show items 11-12 of 12
And the list should show items 1-1 of 1
Then the list should show items 6-10 of 13
But the list should show items 1-5 of 12
```

Pattern: `/^the list should show items (\d+)-(\d+) of (\d+)$/`

### Then the list should show no results

Assert that the list shows no rows and says so ("No results found."), as a filter that matches nothing leaves it.

```gherkin
Then the list should show no results
And the list should show no results
Then the list should show no results
But the list should show no results
Then the list should show no results
```

Pattern: `/^the list should show no results$/`

### When I sort the list by "Name"

Sort the list by a column, as a person does: click the link of the column's heading. A first click sorts the column from the lowest value up, a second one the other way. The step waits for the sorted page.

```gherkin
When I sort the list by "Name"
When we sort the list by "Population"
And I sort the list by "Code"
When I sort the list by "Name"
Then I sort the list by "Population"
```

Pattern: `/^(I |we )*sort the list by "([^"]*)"$/`

### Then the list should be sorted by "Name" in ascending order

Assert that the list is sorted by a column, in an order: the heading of the column marks it (its link's class "asc" or "desc"), and the rows of the page on screen follow it (numbers as numbers, text as text).

```gherkin
Then the list should be sorted by "Name" in ascending order
Then the list should be sorted by "Population" in descending order
And the list should be sorted by "Code" in ascending order
Then the list should be sorted by "Name" in descending order
But the list should be sorted by "Population" in ascending order
```

Pattern: `/^the list should be sorted by "([^"]*)" in (ascending|descending) order$/`

### When I filter the list by "Name" with "an"

Filter the list by a column, as a person does: type a value in the filter field under the column's heading and press Enter; the app answers with the rows that match. An empty value takes the filter away.

```gherkin
When I filter the list by "Name" with "an"
When we filter the list by "Code" with "DE"
And I filter the list by "Name" with ""
When I filter the list by "Population" with "0"
Then I filter the list by "Name" with "No such country"
```

Pattern: `/^(I |we )*filter the list by "([^"]*)" with "([^"]*)"$/`

### Then the "Name" of the record should be "Australia"

Assert a value of the details table of a record's own page: the row whose heading is the label holds the value (exactly, or a number written with thousands separators).

```gherkin
Then the "Name" of the record should be "Australia"
Then the "Population" of the record should be "24016400"
And the "Code" of the record should be "AU"
Then the "Name" of the record should be "Webship test country"
But the "Population" of the record should be "0"
```

Pattern: `/^the "([^"]*)" of the record should be "([^"]*)"$/`

### Then I should see the 404 error page

Assert that the browser shows the error page of a status: the page answered with that status, and it says so: the code in its title or main heading ("Not Found (#404)"), or the name of the status in its text ("An internal server error occurred." for an error that is not an HTTP one). An app with error pages of its own passes as long as they print the code or the name.

```gherkin
Then I should see the 404 error page
Then I should see the 500 error page
And we should see the 403 error page
Then I should not see the 404 error page
Then I should see the 400 error page
```

Pattern: `/^(I |we )*should( not)* see the (\d{3}) error page$/`

### Then the page should not show debug information

Assert that the page shows no debug information: no exception class, no stack frames, no source file and line, no class names, no request or environment data. A live app answers an error with its plain error page; the debug page of development mode shows how the app is built to anybody. "should show" asserts the other side: an app in development mode.

```gherkin
Then the page should not show debug information
Then the page should show debug information
And the page should not show debug information
But the page should not show debug information
And the page should show debug information
```

Pattern: `/^the page should( not)* show debug information$/`

### Then the debug page should name the exception "RuntimeException"

Assert the exception the debug page of an error names: its class ("RuntimeException") or its message, as the page's title of the error shows them. Only an app in development mode shows a debug page.

```gherkin
Then the debug page should name the exception "RuntimeException"
Then the debug page should name the exception "A page of the test app that fails on purpose."
And the debug page should name the exception "RuntimeException"
Then the debug page should name the exception "InvalidArgumentException"
And the debug page should name the exception "fails on purpose"
```

Pattern: `/^the debug page should name the exception "([^"]*)"$/`

### Then I should see the welcome page

Assert that the browser shows, or does not show, the welcome page of a new app made from the official application template: its main heading ("Build with … Framework" on the current template, "Congratulations!" on older ones) and its "Get started" link. A real app replaces it.

```gherkin
Then I should see the welcome page
Then I should not see the welcome page
And we should see the welcome page
But I should not see the welcome page
Then we should not see the welcome page
```

Pattern: `/^(I |we )*should( not)* see the welcome page$/`

### Then I should see the debug toolbar

Assert that the page carries, or does not carry, the debug toolbar an app in development mode adds at the foot of every page (it loads a moment after the page, so the step waits for it). A live app shows none.

```gherkin
Then I should see the debug toolbar
Then I should not see the debug toolbar
And we should see the debug toolbar
But I should not see the debug toolbar
Then we should not see the debug toolbar
```

Pattern: `/^(I |we )*should( not)* see the debug toolbar$/`

### Given I am a logged in user with the "administrator" user

Log in as an account of the users registry (`worldParameters.users` in cucumber.js), by its handle. An account that logged in earlier in the run takes its session over; otherwise the step logs in through the login form. The browser ends on the page the app shows after a login (the home page, or the page a visitor was sent to the login form from).

```gherkin
Given I am a logged in user with the "administrator" user
Given we are a logged in user with the "editor" user
Given I am a logged in user with "viewer"
And I am a logged in user with the "viewer" user
Given we are a logged in user with the "administrator" user
```

Pattern: `/^(I am |we are )*a logged in user with( the)* "([^"]*)"( user)*$/`

### When I log in as "viewer" with the login form

Log in through the login form as an account of the users registry, as a person does: a new session, never one taken over. For the scenarios that test the form itself; the step fails when the app refuses the login.

```gherkin
When I log in as "viewer" with the login form
When we log in as "administrator" with the login form
When I log in as "editor" with the login form
And I log in as "editor" with the login form
When we log in as "viewer" with the login form
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the login form$/`

### When I log in as "editor" with the login form and ask to be remembered

Log in through the login form as an account of the users registry with the "Remember me" box ticked: the app then also gives the browser a cookie that signs the account in again after its session ends. The step fails when the app refuses the login, or when the form has no such box.

```gherkin
When I log in as "editor" with the login form and ask to be remembered
When we log in as "viewer" with the login form and ask to be remembered
And I log in as "administrator" with the login form and ask to be remembered
Given I log in as "editor" with the login form and ask to be remembered
When I log in as "viewer" with the login form and ask to be remembered
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the login form and ask to be remembered$/`

### When I log in with the username "viewer" and the password "wrong-password"

Send the login form with a user name and a password. The step does not expect the login to succeed: assert the outcome with the next step (the error message of the login page, the page the app sends a signed-in account to).

```gherkin
When I log in with the username "viewer" and the password "wrong-password"
When we log in with the username "nobody" and the password "Whatever-123!"
When I log in with the username "administrator" and the password "wrong-password"
And I log in with the username "" and the password "wrong-password"
When we log in with the username "no-such-account" and the password "Nothing-at-all-1!"
```

Pattern: `/^(I |we )*log in with the username "([^"]*)" and the password "([^"]*)"$/`

### When I log out

Log out as a person does: the "Logout" (or "Log out", "Sign out") button or link of the page, which may name the account ("Logout (editor)"); on a page that offers none, the home page's. The application template's logout is a form sent with POST. The session ends on the server, so no later scenario takes it over.

```gherkin
When I log out
When we log out
And I log out
Then I log out
Given I log out
```

Pattern: `/^(I |we )*log out$/`

### Then I should be logged in

Assert that somebody is, or nobody is, logged in. The step opens the login page (`loginPath`, /site/login): the app sends a signed-in account away from it, and shows its form to a visitor.

```gherkin
Then I should be logged in
Then I should not be logged in
Then we should be logged in
And we should not be logged in
But I should not be logged in
```

Pattern: `/^(I |we )*should( not)* be logged in$/`

### Then I should be logged in as "viewer"

Assert who is logged in, by a handle of the users registry: the logout button of the home page names the account ("Logout (editor)"), or, when `worldParameters.accountPath` names a page of the app that shows the signed-in account, that page shows its address or its user name.

```gherkin
Then I should be logged in as "viewer"
Then we should be logged in as "administrator"
And I should be logged in as "editor"
Then I should be logged in as "administrator"
And we should be logged in as "viewer"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

### Then I should see the login form

Assert that the page shows, or does not show, the login form (a user name field, a password field and a button), for instance after a page that needs a session sent a visitor to it.

```gherkin
Then I should see the login form
Then I should not see the login form
And we should see the login form
Then we should not see the login form
But I should see the login form
```

Pattern: `/^(I |we )*should( not)* see the login form$/`

### When my session expires

Let the session of the browser end, as an expired session does: the browser drops the session cookie of the app (PHPSESSID for a PHP session) and keeps its other cookies (the "Remember me" cookie among them). Open a page next, and assert that the app asks for a login again, or, for an account that asked to be remembered, that it is still signed in. The session cookie is the one named by `worldParameters.sessionCookie`, else the cookie of the site whose name says "session".

```gherkin
When my session expires
When our session expires
And my session expires
Given my session expires
When the session expires
```

Pattern: `/^(my|our|the) session expires$/`
