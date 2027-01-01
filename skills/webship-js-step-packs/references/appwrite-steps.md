# @webship-js/appwrite-steps

> Source: @webship-js/appwrite-steps 2.0.2 (npm, MIT), https://github.com/webship/appwrite-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I go to the organization
- Then the organization should be named "Webship"
- Then the organization should list the project "Shop"
- When I open the project "Shop"
- When I open "Databases" in the project menu
- Then the page heading should be "Databases"
- When I open the tab "Users"
- Then the tab "Rows" should be selected
- When I open the database "Store"
- When I go to the members of the organization
- Then the member "administrator" should have the role "Owner"
- When I invite "newcomer@example.com" to the organization
- Then the invitation should be refused with "not allowed to send invitations"
- Then the list should show a row with "Beta Foods"
- Then the list should show 5 rows
- Then the row with "Beta Foods" should show "paid" in the column "status"
- Then the column "customer" should read "Echo Trading, Delta Shop, Cobalt Ltd, Beta Foods, Acme Corp"
- When I search the list for "Jane"
- When I choose "Update" on the row with "Webship test Zeta"
- When I open the dialog "Create row"
- Then the dialog "Create row" should be open
- Then no dialog should be open
- When I fill in the dialog field "customer" with "Webship test Zeta"
- When I choose the file "webship-test-note.txt" in the dialog
- When I press "Create row" in the dialog
- When I close the dialog
- Then the dialog should ask "Are you sure you want to delete 1 row?"
- Then I should see the success message "Row created successfully"
- Then I should see the button "Create row"
- Given I am a logged in user with the "administrator" user
- When I log in with the "administrator" user
- When I log in as "nobody@example.com" with the password "not-the-right-one"
- Given I am not logged in
- Then I should be logged in as "administrator"
- Then I should not be logged in
- When I sign out
- Then the login should be refused with "Invalid credentials"
- Then I should see the sign-in form
- When I sign up as "Webship test outsider" with the email of the "developer" user
- Then the sign-up should be refused with "Sign up to the console is restricted"
- When I ask for a password recovery link for "developer@example.com"
- Then a mail "Password Reset" should reach "developer@example.com"

Cucumber step definitions for open-source back ends of the Appwrite kind (the self-hosted console), a pack for webship-js (Playwright and Cucumber): signing in and its refusals, the sign-up's refusal, the recovery mail, the organization, its projects and members, a project's sections, the rows of a database table, the users of a project's auth, the files of a storage bucket, the dialogs that create, update and delete them with their fields, refusals and messages, and what a member's role may not do. What a scenario makes is removed at its end.

- Install: `npm install --save-dev @webship-js/appwrite-steps`
- npm: https://www.npmjs.com/package/@webship-js/appwrite-steps
- Source: https://github.com/webship/appwrite-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/appwrite-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (42)

### When I go to the organization

Open the organization's page: its name, its projects and its members.

```gherkin
When I go to the organization
When we go to the organization
Given I go to the organization
And I go to the organization
When go to the organization
```

Pattern: `/^(I |we )*go to the organization$/`

### Then the organization should be named "Webship"

Assert the name of the organization as its page shows it (the page's heading).

```gherkin
Then the organization should be named "Webship"
And the organization should be named "Webship"
Then the organization should be named "webship"
Then the organization should be named "Webship"
But the organization should be named "Webship"
```

Pattern: `/^the organization should be named "([^"]*)"$/`

### Then the organization should list the project "Shop"

Assert that the organization's page lists a project (a card with its name), or does not.

```gherkin
Then the organization should list the project "Shop"
Then the organization should not list the project "Webship test project"
And the organization should list the project "Shop"
But the organization should not list the project "Blog"
Then the organization should list the project "shop"
```

Pattern: `/^the organization should( not)* list the project "([^"]*)"$/`

### When I open the project "Shop"

Open a project of the organization by its name (its card on the organization's page), and wait for its page.

```gherkin
When I open the project "Shop"
When we open the project "Shop"
Given I open the project "Shop"
And I open the project "shop"
When open the project "Shop"
```

Pattern: `/^(I |we )*open the project "([^"]*)"$/`

### When I open "Databases" in the project menu

Open a section of the project from the project's menu (the navigation at the left), by its name as the menu shows it: "Overview", "Auth", "Databases", "Storage", "Functions", "Messaging", "Settings" …

```gherkin
When I open "Databases" in the project menu
When I open "Auth" in the project menu
And we open "Storage" in the project menu
When I open "Settings" in the project menu
When open "Overview" in the project menu
```

Pattern: `/^(I |we )*open "([^"]*)" in the project menu$/`

### Then the page heading should be "Databases"

Assert the heading of the page (its main title), which starts with the text as given: a table's heading carries its id after its name ("Orders orders").

```gherkin
Then the page heading should be "Databases"
Then the page heading should be "Orders"
And the page heading should be "Auth"
Then the page heading should be "Shop"
Then the page heading should be "Documents"
```

Pattern: `/^the page heading should be "([^"]*)"$/`

### When I open the tab "Users"

Open a tab of the page by its name ("Users", "Columns", "Settings" …), or assert which tab is selected.

```gherkin
When I open the tab "Users"
When I open the tab "Columns"
And I open the tab "Members"
When open the tab "Files"
When we open the tab "Settings"
```

Pattern: `/^(I |we )*open the tab "([^"]*)"$/`

### Then the tab "Rows" should be selected

Assert that a tab of the page is the selected one.

```gherkin
Then the tab "Rows" should be selected
And the tab "Files" should be selected
Then the tab "Users" should be selected
Then the tab "Projects" should be selected
But the tab "Overview" should be selected
```

Pattern: `/^the tab "([^"]*)" should be selected$/`

### When I open the database "Store"

Open a place of the section by its name: a database (its card), a table (in the database's list of tables), a bucket (in the list of buckets), or a user (in the list of users).

```gherkin
When I open the database "Store"
When I open the table "Orders"
When I open the bucket "Documents"
When I open the user "Jane Customer"
And we open the database "Store"
```

Pattern: `/^(I |we )*open the (database|table|bucket|user) "([^"]*)"$/`

### When I go to the members of the organization

Open the members of the organization (its settings' "Members"), a list of the accounts with their roles.

```gherkin
When I go to the members of the organization
When we go to the members of the organization
Given I go to the members of the organization
And I go to the members of the organization
When go to the members of the organization
```

Pattern: `/^(I |we )*go to the members of the organization$/`

### Then the member "administrator" should have the role "Owner"

Assert the role of a member of the organization, by the account's handle in the users registry (its email address in the list of members).

```gherkin
Then the member "administrator" should have the role "Owner"
Then the member "developer" should have the role "Developer"
And the member "developer" should have the role "developer"
Then the member "administrator" should have the role "Owner"
But the member "developer" should have the role "Developer"
```

Pattern: `/^the member "([^"]*)" should have the role "([^"]*)"$/`

### When I invite "newcomer@example.com" to the organization

Invite an email address to the organization through the "Invite" dialog, as an account whose role may not invite, and assert nothing. The step refuses to send an invitation as an owner: the site would send it, and make an account.

```gherkin
When I invite "newcomer@example.com" to the organization
When we invite "Webship-test@example.com" to the organization
And I invite "newcomer@example.org" to the organization
When invite "newcomer@example.com" to the organization
When I invite "someone@example.com" to the organization
```

Pattern: `/^(I |we )*invite "([^"]*)" to the organization$/`

### Then the invitation should be refused with "not allowed to send invitations"

Assert that the invitation was refused with the message as given, in part.

```gherkin
Then the invitation should be refused with "not allowed to send invitations"
Then the invitation should be refused with "Failed to invite 1 member"
And the invitation should be refused with "User is not allowed to send invitations for this team"
Then the invitation should be refused with "not allowed"
Then the invitation should be refused with "Failed to invite"
```

Pattern: `/^the invitation should be refused with "([^"]*)"$/`

### Then the list should show a row with "Beta Foods"

Assert that the list of the page has a row with a cell of this text, or has none.

```gherkin
Then the list should show a row with "Beta Foods"
Then the list should not show a row with "Webship test Zeta"
And the list should show a row with "Jane Customer"
Then the list should show a row with "welcome.txt"
But the list should not show a row with "Zeta Corp"
```

Pattern: `/^the list should( not)* show a row with "([^"]*)"$/`

### Then the list should show 5 rows

Assert how many rows the list shows on its page.

```gherkin
Then the list should show 5 rows
Then the list should show 2 rows
And the list should show 1 row
Then the list should show 6 rows
Then the list should show 0 rows
```

Pattern: `/^the list should show (\d+) rows?$/`

### Then the row with "Beta Foods" should show "paid" in the column "status"

Assert the text of a cell: the one in the column as given (its header) of the row with a cell of a text.

```gherkin
Then the row with "Beta Foods" should show "paid" in the column "status"
Then the row with "Cobalt Ltd" should show "300" in the column "total"
And the row with "jane@example.org" should show "Email" in the column "Verification"
Then the row with "welcome.txt" should show "text/plain" in the column "mimeType"
Then the row with "Acme Corp" should show "new" in the column "status"
```

Pattern: `/^the row with "([^"]*)" should show "([^"]*)" in the column "([^"]*)"$/`

### Then the column "customer" should read "Echo Trading, Delta Shop, Cobalt Ltd, Beta Foods, Acme Corp"

Assert the cells of a column from top to bottom, separated by commas.

```gherkin
Then the column "customer" should read "Echo Trading, Delta Shop, Cobalt Ltd, Beta Foods, Acme Corp"
Then the column "total" should read "150, 45, 300, 80, 120"
And the column "Role" should read "Owner, Developer"
Then the column "name" should read "welcome.txt"
Then the column "status" should read "paid, new, shipped, paid, new"
```

Pattern: `/^the column "([^"]*)" should read "([^"]*)"$/`

### When I search the list for "Jane"

Search the list with its search box ("Search users...", "Search files..." …), and wait for the list again.

```gherkin
When I search the list for "Jane"
When I search the list for "welcome"
And we search the list for "example.org"
When I search the list for "nobody"
When search the list for "John"
```

Pattern: `/^(I |we )*search the list for "([^"]*)"$/`

### When I choose "Update" on the row with "Webship test Zeta"

Choose an action of a row from its "Actions" menu ("Update", "Duplicate", "Delete" …): the row with a cell of a text.

```gherkin
When I choose "Update" on the row with "Webship test Zeta"
When I choose "Delete" on the row with "Webship test Zeta"
And we choose "Update" on the row with "Webship test Zeta"
When I choose "Delete" on the row with "webship-test-note.txt"
When choose "Duplicate" on the row with "Webship test Zeta"
```

Pattern: `/^(I |we )*choose "([^"]*)" on the row with "([^"]*)"$/`

### When I open the dialog "Create row"

Press a button of the page (outside any dialog) that opens a dialog ("Create row", "Create User", "Create file", "Delete user" …), and wait for the dialog.

```gherkin
When I open the dialog "Create row"
When I open the dialog "Create User"
When I open the dialog "Create file"
And I open the dialog "Delete user"
When we open the dialog "Create row"
```

Pattern: `/^(I |we )*open the dialog "([^"]*)"$/`

### Then the dialog "Create row" should be open

Assert that a dialog with this title is open, or that no dialog is open.

```gherkin
Then the dialog "Create row" should be open
Then the dialog "Update row" should be open
Then the dialog "Delete rows" should be open
And the dialog "Delete user" should be open
Then the dialog "Create User" should be open
```

Pattern: `/^the dialog "([^"]*)" should be open$/`

### Then no dialog should be open

Assert that no dialog is open (a dialog that saved closes itself).

```gherkin
Then no dialog should be open
And no dialog should be open
Then no dialog should be open
But no dialog should be open
Then no dialog should be open
```

Pattern: `/^no dialog should be open$/`

### When I fill in the dialog field "customer" with "Webship test Zeta"

Fill in a field of the open dialog, by its label as the dialog shows it ("customer", "Name", "Email" …): a text, a number or a password field.

```gherkin
When I fill in the dialog field "customer" with "Webship test Zeta"
When I fill in the dialog field "total" with "99"
When I fill in the dialog field "Email" with "jane@example.org"
And I fill in the dialog field "Name" with "Webship test Kim"
When we fill in the dialog field "status" with "paid"
```

Pattern: `/^(I |we )*fill in the dialog field "([^"]*)" with "([^"]*)"$/`

### When I choose the file "webship-test-note.txt" in the dialog

Choose a file of the test suite for the open dialog's file field (a file of tests/fixtures/, named "webship-test..." so that the scenario's end removes it from the bucket).

```gherkin
When I choose the file "webship-test-note.txt" in the dialog
And I choose the file "webship-test-note.txt" in the dialog
When we choose the file "webship-test-note.txt" in the dialog
When choose the file "webship-test-note.txt" in the dialog
When I choose the file "webship-test-note.txt" in the dialog
```

Pattern: `/^(I |we )*choose the file "([^"]*)" in the dialog$/`

### When I press "Create row" in the dialog

Press a button of the open dialog ("Create row", "Update", "Create User", "Create", "Delete", "Cancel" …), and wait for the site's answer to what it sends (if it sends anything).

```gherkin
When I press "Create row" in the dialog
When I press "Update" in the dialog
When I press "Delete" in the dialog
And I press "Cancel" in the dialog
When we press "Create User" in the dialog
```

Pattern: `/^(I |we )*press "([^"]*)" in the dialog$/`

### When I close the dialog

Close the open dialog with Escape, without sending it.

```gherkin
When I close the dialog
And I close the dialog
When we close the dialog
Then I close the dialog
When close the dialog
```

Pattern: `/^(I |we )*close the dialog$/`

### Then the dialog should ask "Are you sure you want to delete 1 row?"

Assert that the open dialog asks a question (its text holds the one as given): the confirmation of a deletion.

```gherkin
Then the dialog should ask "Are you sure you want to delete 1 row?"
Then the dialog should ask "This action cannot be undone"
And the dialog should ask "Are you sure you want to delete Webship test Kim"
Then the dialog should ask "delete 1 row"
Then the dialog should ask "cannot be undone"
```

Pattern: `/^the dialog should ask "([^"]*)"$/`

### Then I should see the success message "Row created successfully"

Assert that the site showed a message since the page loaded (a success, an error, or any kind), whose text holds the one as given; or that it showed none such. A message shows for a few seconds: the page notes each one.

```gherkin
Then I should see the success message "Row created successfully"
Then I should see the error message "A user with the same id, email, or phone already exists"
Then I should see the message "Successfully deleted 1 row"
And I should not see the error message "Invalid document structure"
Then we should see the success message "User created successfully"
```

Pattern: `/^(I |we )*should( not)* see the( success| error)* message "([^"]*)"$/`

### Then I should see the button "Create row"

Assert that the page (outside any dialog) shows a button, enabled; or that it shows none, or only a disabled one: what a role may do.

```gherkin
Then I should see the button "Create row"
Then I should not see the button "Delete user"
And I should see the button "Invite"
Then we should see the button "Create User"
But I should not see the button "Create database"
```

Pattern: `/^(I |we )*should( not)* see the button "([^"]*)"$/`

### Given I am a logged in user with the "administrator" user

Log in with an account of the users registry in cucumber.js (`worldParameters.users`), by its handle, and make sure the session is that account's. The first time in a run the account goes through the sign-in form; after that its session is put back.

```gherkin
Given I am a logged in user with the "administrator" user
Given I am a logged in user with the "developer" user
Given we are a logged in user with the "administrator" user
And I am a logged in user with the "developer" user
When I am a logged in user with the "administrator" user
```

Pattern: `/^(I am|we are) a logged in user with the "([^"]*)" user$/`

### When I log in with the "administrator" user

Log in through the sign-in form with the email address and the password of an account of the users registry, and assert nothing: the step to use when the scenario is about the sign-in itself.

```gherkin
When I log in with the "administrator" user
When I log in with the "developer" user
When we log in with the "administrator" user
And I log in with the "developer" user
When log in with the "administrator" user
```

Pattern: `/^(I |we )*log in with the "([^"]*)" user$/`

### When I log in as "nobody@example.com" with the password "not-the-right-one"

Fill in the sign-in form with an email address and a password as typed in the step, and send it. It asserts nothing. An empty value leaves the field empty.

```gherkin
When I log in as "nobody@example.com" with the password "not-the-right-one"
When I log in as "developer@example.com" with the password "whatever123"
When we log in as "administrator@example.com" with the password "wrong-password"
And I log in as "" with the password ""
When log in as "nobody@example.org" with the password "nope12345"
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the password "([^"]*)"$/`

### Given I am not logged in

Forget the browser's session on the site (its cookies, for the site's address only): a visitor.

```gherkin
Given I am not logged in
Given we are not logged in
And I am not logged in
When I am not logged in
Given I am not logged in
```

Pattern: `/^(I am|we are) not logged in$/`

### Then I should be logged in as "administrator"

Assert that the site knows the browser's session as an account of the users registry (by its handle), asked from the site's own API, not read from the page.

```gherkin
Then I should be logged in as "administrator"
Then I should be logged in as "developer"
Then we should be logged in as "administrator"
And I should be logged in as "developer"
Then should be logged in as "administrator"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

### Then I should not be logged in

Assert that the site knows no session for the browser (a visitor), asked from the site's own API.

```gherkin
Then I should not be logged in
Then we should not be logged in
And I should not be logged in
But I should not be logged in
Then should not be logged in
```

Pattern: `/^(I |we )*should not be logged in$/`

### When I sign out

Sign out through the account's menu of the top bar ("Sign out"), and wait for the sign-in page.

```gherkin
When I sign out
When we sign out
And I sign out
Then I sign out
When sign out
```

Pattern: `/^(I |we )*sign out$/`

### Then the login should be refused with "Invalid credentials"

Assert that the sign-in was refused: the browser stays on the sign-in form and the site shows the message (or the form shows the field error) as given, in part.

```gherkin
Then the login should be refused with "Invalid credentials"
Then the login should be refused with "Please check the email and password"
Then the login should be refused with "Please enter a valid email address"
And the login should be refused with "Password is required"
Then the login should be refused with "Invalid credentials. Please check the email and password."
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

### Then I should see the sign-in form

Assert that the page shows the sign-in form (its email and password fields and its "Login" button), or not.

```gherkin
Then I should see the sign-in form
Then I should not see the sign-in form
And we should see the sign-in form
Then should see the sign-in form
But I should not see the sign-in form
```

Pattern: `/^(I |we )*should( not)* see the sign-in form$/`

### When I sign up as "Webship test outsider" with the email of the "developer" user

Fill in the sign-up form with a name, the email address of an account of the users registry (one the site has already, so the site must refuse it) and a password, and send it. It asserts nothing. The step refuses to send a form for an address the registry does not hold: a sign-up the site accepted would make an account, and a suite never makes one.

```gherkin
When I sign up as "Webship test outsider" with the email of the "developer" user
When I sign up as "Webship test newcomer" with the email of the "administrator" user
When we sign up as "Webship test outsider" with the email of the "developer" user
And I sign up as "Webship test outsider" with the email of the "administrator" user
When sign up as "Someone else" with the email of the "developer" user
```

Pattern: `/^(I |we )*sign up as "([^"]*)" with the email of the "([^"]*)" user$/`

### Then the sign-up should be refused with "Sign up to the console is restricted"

Assert that the sign-up was refused: the site shows the message as given, in part, and the browser stays on the sign-up form.

```gherkin
Then the sign-up should be refused with "Sign up to the console is restricted"
Then the sign-up should be refused with "restricted"
And the sign-up should be refused with "Sign up to the console is restricted"
Then the sign-up should be refused with "already exists"
Then the sign-up should be refused with "contact an administrator"
```

Pattern: `/^the sign-up should be refused with "([^"]*)"$/`

### When I ask for a password recovery link for "developer@example.com"

Ask for a password recovery link on the recovery form (/recovery) for an email address, and wait for the site's answer. The link only arrives by mail: the password does not change.

```gherkin
When I ask for a password recovery link for "developer@example.com"
When we ask for a password recovery link for "administrator@example.com"
And I ask for a password recovery link for "developer@example.com"
When ask for a password recovery link for "developer@example.com"
When I ask for a password recovery link for "nobody@example.com"
```

Pattern: `/^(I |we )*ask for a password recovery link for "([^"]*)"$/`

### Then a mail "Password Reset" should reach "developer@example.com"

Assert that the mail catcher holds a mail to an address, sent during the scenario, whose subject holds the text as given (letter case ignored). The mail catcher is the one worldParameters.mailUrl names (Mailpit's API).

```gherkin
Then a mail "Password Reset" should reach "developer@example.com"
Then a mail "Password Reset" should reach "administrator@example.com"
And a mail "Invitation" should reach "developer@example.com"
Then a mail "Reset" should reach "developer@example.com"
Then a mail "password" should reach "developer@example.com"
```

Pattern: `/^a mail "([^"]*)" should reach "([^"]*)"$/`
