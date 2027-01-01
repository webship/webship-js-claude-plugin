# @webship-js/pocketbase-steps

> Source: @webship-js/pocketbase-steps 2.0.0 (npm, MIT), https://github.com/webship/pocketbase-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then a visitor should see 4 records of "posts"
- Then a visitor should be able to read the record with "Getting started" in "posts"
- When the "member" user creates a record in "posts" through the API with:
- When the "member" user changes the record with "Webship test from the API" in "posts" through the API with:
- Then the API should accept it
- Then the API should refuse it with 400
- When I open "Logs" in the main menu
- When I open "Mail settings" in the settings menu
- Then the dashboard should show the "Logs" page
- When I open the collection "posts"
- Then the sidebar should list the collection "posts"
- Then the records list should show a record with "Getting started"
- Then the records list should show 6 records
- Then the record with "Getting started" should show "published" in the column "status"
- Then the column "title" should read "Plans for the next release, An unfinished guide"
- When I search the records for "guide"
- When I clear the search
- When I sort the records by "title" in ascending order
- When I open the record with "Getting started"
- When I start a new record
- When I fill in the record field "title" with "Webship test draft"
- When I choose "published" in the record field "status"
- When I switch on the record field "featured"
- When I attach the file "webship-test-note.txt" to the record field "cover"
- When I save the record
- Then the record field "title" should show the error "Must be at least 3 character(s)."
- Then the record field "title" should hold "Getting started"
- When I delete the record
- When I select the record with "Webship test draft"
- When I delete the selected records
- Then the dashboard should ask "Do you really want to delete the selected record?"
- When I confirm
- Then I should see the success message "Successfully created posts"
- Then the panel "Create posts record" should be open
- When I close the panel
- Given I am a logged in user with the "administrator" user
- When I log in with the "administrator" user
- When I log in as "nobody@example.com" with the password "not-the-right-one"
- Given I am not logged in
- Then I should be logged in as "administrator"
- Then I should not be logged in
- When I log out
- Then the login should be refused with "Invalid login credentials."
- Then I should see the login form
- When I go to the dashboard
- When I ask for a password reset link for "administrator@example.com"
- Then a mail "Reset your" should reach "administrator@example.com"
- When I open the settings of the collection "posts"
- Then the collection should have the field "title" of the kind "text"
- Then the "List/Search" rule should be "status = 'published' || @request.auth.id != ''"
- When I send the test email "Password reset" to "tester@example.com"
- Then the logs should list a request "GET /api/collections/posts/records"

Cucumber step definitions for open-source back ends of the PocketBase kind (the superuser dashboard and the app's API), a pack for webship-js (Playwright and Cucumber): signing in to the dashboard and its refusals, the password reset mail, the collections and their records (the list, its search and sort, the record panel with its fields, errors and deletion), the collection's fields and API rules, the settings and the test mail, the logs, and what the API rules let a visitor or a member read and write. What a scenario makes is removed at its end.

- Install: `npm install --save-dev @webship-js/pocketbase-steps`
- npm: https://www.npmjs.com/package/@webship-js/pocketbase-steps
- Source: https://github.com/webship/pocketbase-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/pocketbase-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (52)

### Then a visitor should see 4 records of "posts"

Assert how many records of a collection a visitor (no token) or an account (its token) sees through the site's API: the collection's list rule filters them.

```gherkin
Then a visitor should see 4 records of "posts"
Then the "member" user should see 6 records of "posts"
And a visitor should see 3 records of "categories"
Then the "administrator" user should see 6 records of "posts"
Then a visitor should see 0 records of "users"
```

Pattern: `/^(?:a visitor|the "([^"]*)" user) should see (\d+) records? of "([^"]*)"$/`

### Then a visitor should be able to read the record with "Getting started" in "posts"

Assert that a visitor or an account may, or may not, read a record of a collection by itself (the collection's view rule), through the site's API. The record is found by a text field that holds exactly the text.

```gherkin
Then a visitor should be able to read the record with "Getting started" in "posts"
Then a visitor should not be able to read the record with "An unfinished guide" in "posts"
And the "member" user should be able to read the record with "An unfinished guide" in "posts"
Then a visitor should be able to read the record with "Guides" in "categories"
But the "member" user should be able to read the record with "Getting started" in "posts"
```

Pattern: `/^(?:a visitor|the "([^"]*)" user) should( not)* be able to read the record with "([^"]*)" in "([^"]*)"$/`

### When the "member" user creates a record in "posts" through the API with:

Send a new record to a collection through the site's API, as a visitor or as an account, with the fields of the table (| field | value |; true, false and numbers are sent as such). It asserts nothing: "Then the API should accept it" or "should refuse it" says what happened. Name it "Webship test ...": the clean-up removes it.

```gherkin
When the "member" user creates a record in "posts" through the API with:
When a visitor creates a record in "posts" through the API with:
And the "member" user creates a record in "categories" through the API with:
When the "administrator" user creates a record in "posts" through the API with:
When a visitor creates a record in "categories" through the API with:
```

Pattern: `/^(?:a visitor|the "([^"]*)" user) creates a record in "([^"]*)" through the API with:$/`

### When the "member" user changes the record with "Webship test from the API" in "posts" through the API with:

Send a change of a record of a collection through the site's API, as a visitor or as an account, with the fields of the table. Only a record named "Webship test ..." may be changed this way (the test data is read, never changed). It asserts nothing.

```gherkin
When the "member" user changes the record with "Webship test from the API" in "posts" through the API with:
When a visitor changes the record with "Webship test from the API" in "posts" through the API with:
And the "administrator" user changes the record with "Webship test from the API" in "posts" through the API with:
When the "member" user changes the record with "Webship test category" in "categories" through the API with:
When a visitor changes the record with "Webship test category" in "categories" through the API with:
```

Pattern: `/^(?:a visitor|the "([^"]*)" user) changes the record with "([^"]*)" in "([^"]*)" through the API with:$/`

### Then the API should accept it

Assert that the site's API accepted the last request a step of this file sent (it answered 200 or 204).

```gherkin
Then the API should accept it
And the API should accept it
But the API should accept it
Then the API should accept it
And the API should accept it
```

Pattern: `/^the API should accept it$/`

### Then the API should refuse it with 400

Assert that the site's API refused the last request a step of this file sent, with that status (400 for a rule that does not let the request through or a field it refuses, 403 for a rule locked to superusers, 404 for a record the account may not see), and optionally a text of its message.

```gherkin
Then the API should refuse it with 400
Then the API should refuse it with 403
And the API should refuse it with 403 "Only superusers can perform this action."
Then the API should refuse it with 400 "Failed to create record."
But the API should refuse it with 404
```

Pattern: `/^the API should refuse it with (\d+)(?: "([^"]*)")?$/`

### When I open "Logs" in the main menu

Open a page of the dashboard from the menu of its top bar: "Collections", "Logs" or "Settings".

```gherkin
When I open "Logs" in the main menu
When I open "Settings" in the main menu
And I open "Collections" in the main menu
When we open "Logs" in the main menu
When open "Settings" in the main menu
```

Pattern: `/^(I |we )*open "([^"]*)" in the main menu$/`

### When I open "Mail settings" in the settings menu

Open a page of the settings from the menu at the left of the settings: "Application", "Mail settings", "Files storage", "Backups", "Crons" and the others.

```gherkin
When I open "Mail settings" in the settings menu
When I open "Application" in the settings menu
And I open "Backups" in the settings menu
When we open "Crons" in the settings menu
When open "Files storage" in the settings menu
```

Pattern: `/^(I |we )*open "([^"]*)" in the settings menu$/`

### Then the dashboard should show the "Logs" page

Assert the page the dashboard shows, by its title (the browser's title before the app's name: "Logs", "Mail settings", "posts").

```gherkin
Then the dashboard should show the "Logs" page
Then the dashboard should show the "Mail settings" page
And the dashboard should show the "posts" page
Then the dashboard should show the "Application settings" page
But the dashboard should show the "Superuser login" page
```

Pattern: `/^the dashboard should show the "([^"]*)" page$/`

### When I open the collection "posts"

Open the records of a collection from the sidebar of the collections, by its name, and wait for its list.

```gherkin
When I open the collection "posts"
When I open the collection "categories"
And I open the collection "users"
When we open the collection "posts"
When open the collection "categories"
```

Pattern: `/^(I |we )*open the collection "([^"]*)"$/`

### Then the sidebar should list the collection "posts"

Assert that the sidebar of the collections lists a collection, or that it does not.

```gherkin
Then the sidebar should list the collection "posts"
Then the sidebar should not list the collection "articles"
And the sidebar should list the collection "categories"
But the sidebar should not list the collection "secrets"
Then the sidebar should list the collection "users"
```

Pattern: `/^the sidebar should( not)* list the collection "([^"]*)"$/`

### Then the records list should show a record with "Getting started"

Assert that the records list shows a record with a cell that holds exactly the text, or that it does not.

```gherkin
Then the records list should show a record with "Getting started"
Then the records list should not show a record with "Webship test draft"
And the records list should show a record with "member@example.com"
But the records list should not show a record with "Getting started"
Then the records list should show a record with "Guides"
```

Pattern: `/^the records list should( not)* show a record with "([^"]*)"$/`

### Then the records list should show 6 records

Assert how many records the list found ("Total: n" under the list), and that it shows that many rows.

```gherkin
Then the records list should show 6 records
Then the records list should show 1 record
And the records list should show 0 records
Then the records list should show 3 records
But the records list should show 2 records
```

Pattern: `/^the records list should show (\d+) records?$/`

### Then the record with "Getting started" should show "published" in the column "status"

Assert the value a record shows in a column of the list (the column of a field, by the field's name), for the row with a cell that holds exactly a text.

```gherkin
Then the record with "Getting started" should show "published" in the column "status"
Then the record with "Getting started" should show "Guides" in the column "category"
And the record with "Release notes 1.0" should show "300" in the column "views"
Then the record with "member@example.com" should show "True" in the column "verified"
But the record with "Release notes 1.0" should show "True" in the column "featured"
```

Pattern: `/^the record with "([^"]*)" should show "([^"]*)" in the column "([^"]*)"$/`

### Then the column "title" should read "Plans for the next release, An unfinished guide"

Assert the values of a column of the list from top to bottom, separated by commas.

```gherkin
Then the column "title" should read "Plans for the next release, An unfinished guide"
Then the column "views" should read "0, 42, 85, 120, 300"
And the column "name" should read "Guides, News, Releases"
Then the column "status" should read "draft, draft"
But the column "email" should read "member@example.com"
```

Pattern: `/^the column "([^"]*)" should read "([^"]*)"$/`

### When I search the records for "guide"

Search the records list: a word it looks for in the record's text fields, or a filter of the site's own filter syntax (`status = "draft"`, `views > 50 && featured = true`). The search goes into the page's address, as the dashboard does.

```gherkin
When I search the records for "guide"
When I search the records for "status = 'draft'"
And I search the records for "views > 50 && featured = true"
When we search the records for "Webship test"
When search the records for "category.name = 'Guides'"
```

Pattern: `/^(I |we )*search the records for "([^"]*)"$/`

### When I clear the search

Clear the search of the records list (its "Clear" button), and wait for the whole list.

```gherkin
When I clear the search
When we clear the search
And I clear the search
Then I clear the search
When clear the search
```

Pattern: `/^(I |we )*clear the search$/`

### When I sort the records by "title" in ascending order

Sort the records list by a column (the column of a field, by the field's name), and say the order: the step clicks the column's header until the list is sorted that way.

```gherkin
When I sort the records by "title" in ascending order
When I sort the records by "views" in descending order
And I sort the records by "created" in ascending order
When we sort the records by "name" in descending order
When sort the records by "title" in descending order
```

Pattern: `/^(I |we )*sort the records by "([^"]*)" in (ascending|descending) order$/`

### When I open the record with "Getting started"

Open a record of the list in its panel, by a cell of its row that holds exactly the text.

```gherkin
When I open the record with "Getting started"
When I open the record with "member@example.com"
And I open the record with "Webship test draft"
When we open the record with "Guides"
When open the record with "Release notes 1.0"
```

Pattern: `/^(I |we )*open the record with "([^"]*)"$/`

### When I start a new record

Open the panel of a new record of the collection the page lists ("New record").

```gherkin
When I start a new record
When we start a new record
And I start a new record
Then I start a new record
When start a new record
```

Pattern: `/^(I |we )*start a new record$/`

### When I fill in the record field "title" with "Webship test draft"

Fill in a field of the open record panel, by the field's name: a text, a number, an email address, a date, or the rich text of an editor field (its text replaced).

```gherkin
When I fill in the record field "title" with "Webship test draft"
When I fill in the record field "views" with "12"
And I fill in the record field "body" with "A body of the test."
When we fill in the record field "name" with "Webship test category"
When fill in the record field "title" with ""
```

Pattern: `/^(I |we )*fill in the record field "([^"]*)" with "([^"]*)"$/`

### When I choose "published" in the record field "status"

Choose a value of a select field, or a record of a relation field (from its records picker, by the text the picker shows for it), in the open record panel.

```gherkin
When I choose "published" in the record field "status"
When I choose "Guides" in the record field "category"
And I choose "draft" in the record field "status"
When we choose "News" in the record field "category"
When choose "Releases" in the record field "category"
```

Pattern: `/^(I |we )*choose "([^"]*)" in the record field "([^"]*)"$/`

### When I switch on the record field "featured"

Switch a yes/no field of the open record panel on or off.

```gherkin
When I switch on the record field "featured"
When I switch off the record field "featured"
And I switch on the record field "verified"
When we switch off the record field "emailVisibility"
When switch on the record field "featured"
```

Pattern: `/^(I |we )*switch (on|off) the record field "([^"]*)"$/`

### When I attach the file "webship-test-note.txt" to the record field "cover"

Attach a file of the fixtures (tests/fixtures/ of the project, then of this pack) to a file field of the open record panel. The file is sent when the record is saved.

```gherkin
When I attach the file "webship-test-note.txt" to the record field "cover"
When we attach the file "webship-test-note.txt" to the record field "cover"
And I attach the file "webship-test-note.txt" to the record field "avatar"
When I attach the file "webship-test-image.png" to the record field "cover"
When attach the file "webship-test-note.txt" to the record field "cover"
```

Pattern: `/^(I |we )*attach the file "([^"]*)" to the record field "([^"]*)"$/`

### When I save the record

Save the open record panel ("Create" for a new record, "Save changes" for one opened from the list), and wait for the site's answer. It asserts nothing: a message or an error under a field says what happened.

```gherkin
When I save the record
When we save the record
And I save the record
Then I save the record
When save the record
```

Pattern: `/^(I |we )*save the record$/`

### Then the record field "title" should show the error "Must be at least 3 character(s)."

Assert the error the open record panel shows under a field, by the field's name (the text it holds, letter case aside).

```gherkin
Then the record field "title" should show the error "Must be at least 3 character(s)."
Then the record field "status" should show the error "Cannot be blank."
And the record field "title" should show the error "Cannot be blank"
Then the record field "views" should show the error "Must be larger than"
But the record field "name" should show the error "Value must be unique."
```

Pattern: `/^the record field "([^"]*)" should show the error "([^"]*)"$/`

### Then the record field "title" should hold "Getting started"

Assert the value a field of the open record panel holds, by the field's name: the text of a text, number or editor field, the chosen option of a select, the record of a relation, "on" or "off" for a yes/no field.

```gherkin
Then the record field "title" should hold "Getting started"
Then the record field "status" should hold "published"
And the record field "category" should hold "Guides"
Then the record field "featured" should hold "off"
Then the record field "views" should hold "85"
```

Pattern: `/^the record field "([^"]*)" should hold "([^"]*)"$/`

### When I delete the record

Delete the record of the open panel through its "More options" menu ("Delete"). The dashboard asks first: answer with "When I confirm" (or "When I cancel").

```gherkin
When I delete the record
When we delete the record
And I delete the record
Then I delete the record
When delete the record
```

Pattern: `/^(I |we )*delete the record$/`

### When I select the record with "Webship test draft"

Select a record of the list by its row's box, for an action on the selection (the bar under the list).

```gherkin
When I select the record with "Webship test draft"
When we select the record with "Webship test draft"
And I select the record with "Webship test second"
When I select the record with "Webship test category"
When select the record with "Webship test draft"
```

Pattern: `/^(I |we )*select the record with "([^"]*)"$/`

### When I delete the selected records

Delete the records selected in the list (the "Delete" of the bar under the list). The dashboard asks first: answer with "When I confirm" (or "When I cancel").

```gherkin
When I delete the selected records
When we delete the selected records
And I delete the selected records
Then I delete the selected records
When delete the selected records
```

Pattern: `/^(I |we )*delete the selected records$/`

### Then the dashboard should ask "Do you really want to delete the selected record?"

Assert the question the dashboard asks before it does something (its confirmation), by a text it holds.

```gherkin
Then the dashboard should ask "Do you really want to delete the selected record?"
Then the dashboard should ask "Do you really want to delete the selected records?"
And the dashboard should ask "delete the selected record"
Then the dashboard should ask "You have unsaved changes"
Then the dashboard should ask "Do you really want to delete"
```

Pattern: `/^the dashboard should ask "([^"]*)"$/`

### When I confirm

Answer the dashboard's confirmation: "confirm" presses its yes button (its last button: "Yes", "Delete record" …), "cancel" its no button. When the answer deletes or saves, the step waits for the site's answer.

```gherkin
When I confirm
When I cancel
And we confirm
Then I cancel
When confirm
```

Pattern: `/^(I |we )*(confirm|cancel)$/`

### Then I should see the success message "Successfully created posts"

Assert that the dashboard has shown a message of that kind with the text (it holds it, letter case aside) since the page loaded: a success after a save or a deletion, an error after a refusal. Or that it has shown none.

```gherkin
Then I should see the success message "Successfully created posts"
Then I should see the success message "Successfully deleted 1 record."
Then I should see the error message "Invalid login credentials."
Then I should not see the error message "Failed to create record."
And I should see the success message "Successfully sent test email."
```

Pattern: `/^(I |we )*should( not)* see the (success|error|info) message "([^"]*)"$/`

### Then the panel "Create posts record" should be open

Assert the panel that is open, by its heading ("Create posts record", "Edit posts record", "Send test email", "Edit posts collection"), or that none is.

```gherkin
Then the panel "Create posts record" should be open
Then the panel "Edit posts record" should be open
And the panel "Send test email" should be open
Then no panel should be open
Then the panel "Edit posts collection" should be open
```

Pattern: `/^(?:the panel "([^"]*)" should be open|no panel should be open)$/`

### When I close the panel

Close the open panel with its "Close" button. A panel with changes asks first whether to discard them.

```gherkin
When I close the panel
When we close the panel
And I close the panel
Then I close the panel
When close the panel
```

Pattern: `/^(I |we )*close the panel$/`

### Given I am a logged in user with the "administrator" user

Log in to the dashboard with an account of the users registry in cucumber.js (`worldParameters.users`), by its handle, and make sure the session is that account's. The first time in a run the account goes through the login form; after that its session is put back. The dashboard is for superusers only.

```gherkin
Given I am a logged in user with the "administrator" user
Given we are a logged in user with the "administrator" user
And I am a logged in user with the "administrator" user
When I am a logged in user with the "administrator" user
Given I am a logged in user with the "owner" user
```

Pattern: `/^(I am|we are) a logged in user with the "([^"]*)" user$/`

### When I log in with the "administrator" user

Log in through the dashboard's login form with the email address and the password of an account of the users registry, and assert nothing: the step to use when the scenario is about the login itself (an account of the app's own users is refused there).

```gherkin
When I log in with the "administrator" user
When I log in with the "member" user
When we log in with the "administrator" user
And I log in with the "member" user
When log in with the "administrator" user
```

Pattern: `/^(I |we )*log in with the "([^"]*)" user$/`

### When I log in as "nobody@example.com" with the password "not-the-right-one"

Fill in the login form with an email address and a password as typed in the step, and send it. It asserts nothing.

```gherkin
When I log in as "nobody@example.com" with the password "not-the-right-one"
When I log in as "administrator@example.com" with the password "wrong-password"
When we log in as "member@example.com" with the password "whatever123"
And I log in as "someone@example.org" with the password "nope12345"
When log in as "nobody@example.org" with the password "not-it-either"
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the password "([^"]*)"$/`

### Given I am not logged in

Forget the dashboard's session in the browser (its key of the site's local storage, nothing else): a visitor.

```gherkin
Given I am not logged in
Given we are not logged in
And I am not logged in
When I am not logged in
But I am not logged in
```

Pattern: `/^(I am|we are) not logged in$/`

### Then I should be logged in as "administrator"

Assert that the dashboard's session is the account of the users registry (by its handle), asked from the site's own API with the session's token, not read from the page.

```gherkin
Then I should be logged in as "administrator"
Then we should be logged in as "administrator"
And I should be logged in as "administrator"
Then should be logged in as "administrator"
But I should be logged in as "administrator"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

### Then I should not be logged in

Assert that the dashboard has no session the site accepts (a visitor).

```gherkin
Then I should not be logged in
Then we should not be logged in
And I should not be logged in
But I should not be logged in
Then should not be logged in
```

Pattern: `/^(I |we )*should not be logged in$/`

### When I log out

Log out through the account's menu of the top bar ("Logout"), and wait for the login page.

```gherkin
When I log out
When we log out
And I log out
Then I log out
When log out
```

Pattern: `/^(I |we )*log out$/`

### Then the login should be refused with "Invalid login credentials."

Assert that the login form refused what it was sent, with a message that holds the text (letter case aside), and that no session was made.

```gherkin
Then the login should be refused with "Invalid login credentials."
Then the login should be refused with "Invalid login credentials"
And the login should be refused with "invalid login"
But the login should be refused with "credentials"
Then the login should be refused with "Invalid"
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

### Then I should see the login form

Assert that the page shows the dashboard's login form, or that it does not (a logged-in page).

```gherkin
Then I should see the login form
Then I should not see the login form
And we should see the login form
But I should not see the login form
Then should see the login form
```

Pattern: `/^(I |we )*should( not)* see the login form$/`

### When I go to the dashboard

Open the dashboard (/_/ of the site) and wait for its page: the login form for a visitor, its collections for a superuser.

```gherkin
When I go to the dashboard
Given I go to the dashboard
And we go to the dashboard
When go to the dashboard
Then I go to the dashboard
```

Pattern: `/^(I |we )*go to the dashboard$/`

### When I ask for a password reset link for "administrator@example.com"

Ask for a password reset link through the "Forgotten password" form of the login page. The password does not change: the site only sends a mail with a link. The site sends one link per account every two minutes and answers the same in between, so a link it sent in the two minutes before counts for the mail step that follows.

```gherkin
When I ask for a password reset link for "administrator@example.com"
When we ask for a password reset link for "administrator@example.com"
And I ask for a password reset link for "administrator@example.com"
When I ask for a password reset link for "nobody@example.com"
When ask for a password reset link for "administrator@example.com"
```

Pattern: `/^(I |we )*ask for a password reset link for "([^"]*)"$/`

### Then a mail "Reset your" should reach "administrator@example.com"

Assert that a mail whose subject holds the text reached the address since the scenario began (or since the step that asked for it), read from the mail catcher's API (Mailpit, worldParameters.mailUrl). Mail leaves the site in the background, so the step waits for it.

```gherkin
Then a mail "Reset your" should reach "administrator@example.com"
Then a mail "password" should reach "administrator@example.com"
And a mail "Reset your Webship test app password" should reach "tester@example.com"
Then a mail "Login from a new location" should reach "administrator@example.com"
But a mail "Reset" should reach "tester@example.com"
```

Pattern: `/^a mail "([^"]*)" should reach "([^"]*)"$/`

### When I open the settings of the collection "posts"

Open the settings panel of a collection (its fields and its API rules), read only: the scenario closes it without saving.

```gherkin
When I open the settings of the collection "posts"
When I open the settings of the collection "categories"
And I open the settings of the collection "users"
When we open the settings of the collection "posts"
When open the settings of the collection "categories"
```

Pattern: `/^(I |we )*open the settings of the collection "([^"]*)"$/`

### Then the collection should have the field "title" of the kind "text"

Assert that the collection of the open settings panel has a field of that name, and of that kind (text, number, bool, email, url, editor, date, autodate, select, file, relation, json, geoPoint, password).

```gherkin
Then the collection should have the field "title" of the kind "text"
Then the collection should have the field "status" of the kind "select"
And the collection should have the field "category" of the kind "relation"
Then the collection should have the field "featured" of the kind "bool"
Then the collection should have the field "cover" of the kind "file"
```

Pattern: `/^the collection should have the field "([^"]*)" of the kind "([^"]*)"$/`

### Then the "List/Search" rule should be "status = 'published' || @request.auth.id != ''"

Assert an API rule of the collection of the open settings panel ("List/Search", "View", "Create", "Update", "Delete"), as its "API rules" tab shows it: the rule's filter, "superusers only" when it is locked, or "everyone" when it is empty.

```gherkin
Then the "List/Search" rule should be "status = 'published' || @request.auth.id != ''"
Then the "Update" rule should be "superusers only"
And the "Create" rule should be "@request.auth.collectionName = 'users'"
Then the "View" rule should be "everyone"
Then the "Delete" rule should be "superusers only"
```

Pattern: `/^the "([^"]*)" rule should be "([^"]*)"$/`

### When I send the test email "Password reset" to "tester@example.com"

Send a test mail from the mail settings ("Send test email"): the template by its name ("Verification", "Password reset", "Confirm email change", "OTP", "Login alert") to an address, and wait for the site's answer.

```gherkin
When I send the test email "Password reset" to "tester@example.com"
When I send the test email "Verification" to "tester@example.com"
And I send the test email "Login alert" to "tester@example.org"
When we send the test email "OTP" to "tester@example.com"
When send the test email "Confirm email change" to "tester@example.com"
```

Pattern: `/^(I |we )*send the test email "([^"]*)" to "([^"]*)"$/`

### Then the logs should list a request "GET /api/collections/posts/records"

Assert that the logs (the dashboard's "Logs" page) list a request whose message holds the text, such as "GET /api/collections/posts/records". The step opens the logs and asks them to include the superusers' own requests.

```gherkin
Then the logs should list a request "GET /api/collections/posts/records"
Then the logs should list a request "POST /api/collections/_superusers/auth-with-password"
And the logs should list a request "/api/health"
Then the logs should list a request "DELETE /api/collections/posts/records"
Then the logs should list a request "POST /api/settings/test/email"
```

Pattern: `/^the logs should list a request "([^"]*)"$/`
