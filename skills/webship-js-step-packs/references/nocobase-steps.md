# @webship-js/nocobase-steps

> Source: @webship-js/nocobase-steps 2.0.1 (npm, MIT), https://github.com/webship/nocobase-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then I should see the settings menu
- Then the settings menu should offer "Plugin manager"
- When I open the settings "Plugin manager"
- Then I should not be able to open the settings "plugin-manager"
- When I go to the collections
- Then the collections should include "Orders"
- When I create the collection "Webship test things" named "webship_test_things"
- When I delete the collection "Webship test things"
- Then the collection "Orders" should have the field "Customer"
- When I go to the users
- Then the user "manager" should have the roles "Admin"
- Then the roles should include "Admin"
- Then the role "Admin" should list the user "manager"
- When I search the plugins for "Access control"
- Then the plugin "Access control" should be enabled
- When I turn the UI editor on
- Then I should be able to use the UI editor
- When I add the page "Webship test page" to the menu
- When I delete the page "Webship test page" from the menu
- When I go to the page "Orders"
- Then the menu should have the page "Orders"
- Then I should be on the page "Orders"
- Then the table should show 5 rows
- Then the table should count 5 records
- Then the table should show a row with "Beta Foods"
- Then the row with "Beta Foods" should show "Paid" in the column "Status"
- Then the column "Customer" should read "Alpha Shop, Beta Foods, Gamma Tools, Delta Books, Epsilon Cafe"
- When I filter the table by "Customer" with "Beta"
- When I reset the filter of the table
- When I press the button "Add new"
- Then I should see the button "Add new"
- When I press "View" on the row with "Beta Foods"
- Then I should see "Edit" on the row with "Beta Foods"
- When I fill in the form field "Customer" with "Webship test order"
- When I choose "Paid" in the form field "Status"
- Then the form field "Customer" should contain "Alpha Shop"
- When I submit the form
- Then the form field "Customer" should show the error "The field value is required"
- Then I should see the message "Saved successfully"
- Then the popup should show "Beta Foods"
- Then the popup should be closed
- When I close the popup
- Then I should see the confirmation "Delete record"
- When I confirm
- Given I am a logged in user with the "administrator" user
- When I log in with the "manager" user
- When I log in with the "member" user by its email address
- When I log in as "nobody" with the password "not-the-right-one"
- Given I am not logged in
- Then the login should be refused with "The username/email or password is incorrect, please re-enter"
- Then I should see the sign-in form
- Then I should be logged in as "manager"
- Then I should not be logged in
- When I sign out
- When I go to the sign-up form
- When I sign up as "member" with the password "Abc.12345678" confirmed as "Abc.12345678"
- When I switch to the role "Admin"
- Then I should be able to switch to the roles "Admin, Member, Root"
- Then I should not be able to switch roles
- Then my current role should be "Root"
- When I change my password from "wrong-one" to "Abc.12345678" confirmed as "Abc.12345678"
- Then the password change should be refused with "The password is incorrect, please re-enter"
- Then my profile should show "member@example.com" as the "Email"

Cucumber step definitions for low-code app builders of the open-source NocoBase kind, a pack for webship-js (Playwright and Cucumber): signing in and its refusals, the sign-up form's and the password change's refusals, switching roles, the menu of pages, a page's table of records (rows, columns, filter, buttons), adding, viewing, editing and deleting records in popups with their forms, fields, errors and messages, and the settings (collections and fields, users and roles, plugins, the UI editor). What a scenario makes is removed at its end.

- Install: `npm install --save-dev @webship-js/nocobase-steps`
- npm: https://www.npmjs.com/package/@webship-js/nocobase-steps
- Source: https://github.com/webship/nocobase-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/nocobase-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (63)

### Then I should see the settings menu

The top bar has the settings menu (the gear), or has not: an account whose roles may not configure the site has none.

```gherkin
Then I should see the settings menu
Then I should not see the settings menu
And I should see the settings menu
Then we should not see the settings menu
And we should see the settings menu
```

Pattern: `/^(I |we )*should( not)* see the settings menu$/`

### Then the settings menu should offer "Plugin manager"

The settings menu offers an entry, or does not.

```gherkin
Then the settings menu should offer "Plugin manager"
Then the settings menu should offer "Users & Permissions"
And the settings menu should offer "Data sources"
Then the settings menu should not offer "Backup manager"
And the settings menu should offer "System settings"
```

Pattern: `/^the settings menu should( not)* offer "([^"]*)"$/`

### When I open the settings "Plugin manager"

Open an entry of the settings menu, by its title, and wait until its page has drawn.

```gherkin
When I open the settings "Plugin manager"
When I open the settings "Users & Permissions"
And I open the settings "Data sources"
When we open the settings "System settings"
When open the settings "Plugin manager"
```

Pattern: `/^(I |we )*open the settings "([^"]*)"$/`

### Then I should not be able to open the settings "plugin-manager"

The page of a setting opened by its address is refused: the site sends the account back to its pages.

```gherkin
Then I should not be able to open the settings "plugin-manager"
Then I should not be able to open the settings "users-permissions"
And I should not be able to open the settings "data-source-manager"
Then we should not be able to open the settings "system-settings"
And I should not be able to open the settings "plugin-manager"
```

Pattern: `/^(I |we )*should not be able to open the settings "([^"]*)"$/`

### When I go to the collections

Open the collections of the main data source (Settings, Data sources, "Main").

```gherkin
When I go to the collections
Given I go to the collections
When we go to the collections
And I go to the collections
When go to the collections
```

Pattern: `/^(I |we )*go to the collections$/`

### Then the collections should include "Orders"

The collections of the main data source include one, by its display name (or its name), or do not.

```gherkin
Then the collections should include "Orders"
Then the collections should include "Users"
And the collections should not include "Webship test things"
Then the collections should include "Webship test things"
And the collections should include "orders"
```

Pattern: `/^the collections should( not)* include "([^"]*)"$/`

### When I create the collection "Webship test things" named "webship_test_things"

Create a general collection in the main data source ("Create collection", "General collection"), by its display name and its name, with the preset fields. A collection a scenario makes is named "Webship test ..." and removed at its end.

```gherkin
When I create the collection "Webship test things" named "webship_test_things"
When I create the collection "Webship test notes" named "webship_test_notes"
And we create the collection "Webship test items" named "webship_test_items"
When I create the collection "Webship test things" named "webship_test_things"
When create the collection "Webship test tasks" named "webship_test_tasks"
```

Pattern: `/^(I |we )*create the collection "([^"]*)" named "([^"]*)"$/`

### When I delete the collection "Webship test things"

Delete a collection of the main data source with its row's "Delete" and the confirmation, by its display name. Only a collection a scenario made ("Webship test ...").

```gherkin
When I delete the collection "Webship test things"
When I delete the collection "Webship test notes"
And we delete the collection "Webship test items"
When I delete the collection "Webship test things"
When delete the collection "Webship test tasks"
```

Pattern: `/^(I |we )*delete the collection "([^"]*)"$/`

### Then the collection "Orders" should have the field "Customer"

A collection of the main data source has a field, by the field's display name (or its name), as its "Configure fields" lists them; or has not.

```gherkin
Then the collection "Orders" should have the field "Customer"
Then the collection "Orders" should have the field "Status"
And the collection "Users" should have the field "Email"
Then the collection "Orders" should not have the field "Price"
And the collection "Webship test things" should have the field "Created at"
```

Pattern: `/^the collection "([^"]*)" should( not)* have the field "([^"]*)"$/`

### When I go to the users

Open the users of the site (Users & Permissions, Users).

```gherkin
When I go to the users
Given I go to the users
When we go to the users
And I go to the users
When go to the users
```

Pattern: `/^(I |we )*go to the users$/`

### Then the user "manager" should have the roles "Admin"

The users of the site list an account (by its username) with these roles, in any order.

```gherkin
Then the user "manager" should have the roles "Admin"
Then the user "member" should have the roles "Member"
And the user "administrator" should have the roles "Root, Admin, Member"
Then the user "manager" should have the roles "Admin"
And the user "member" should have the roles "Member"
```

Pattern: `/^the user "([^"]*)" should have the roles "([^"]*)"$/`

### Then the roles should include "Admin"

The roles of the site (Users & Permissions, Roles & Permissions) include one, by its title, or do not. The roles page lists the roles an account may be given (not Root).

```gherkin
Then the roles should include "Admin"
Then the roles should include "Member"
And the roles should not include "Root"
Then the roles should not include "Editor"
And the roles should include "Admin"
```

Pattern: `/^the roles should( not)* include "([^"]*)"$/`

### Then the role "Admin" should list the user "manager"

A role's "Users" tab lists an account (by its username), or does not.

```gherkin
Then the role "Admin" should list the user "manager"
Then the role "Member" should list the user "member"
And the role "Admin" should not list the user "member"
Then the role "Member" should not list the user "manager"
And the role "Admin" should list the user "administrator"
```

Pattern: `/^the role "([^"]*)" should( not)* list the user "([^"]*)"$/`

### When I search the plugins for "Access control"

Search the plugins of the plugin manager by a text.

```gherkin
When I search the plugins for "Access control"
When I search the plugins for "Workflow"
And we search the plugins for "Users"
When I search the plugins for "Data source"
When search the plugins for "Kanban"
```

Pattern: `/^(I |we )*search the plugins for "([^"]*)"$/`

### Then the plugin "Access control" should be enabled

A plugin of the plugin manager is enabled, or not, by its title. A built-in plugin is enabled and cannot be turned off.

```gherkin
Then the plugin "Access control" should be enabled
Then the plugin "Workflow" should be enabled
And the plugin "Kanban" should be enabled
Then the plugin "Access control" should not be enabled
And the plugin "Users" should be enabled
```

Pattern: `/^the plugin "([^"]*)" should( not)* be enabled$/`

### When I turn the UI editor on

Turn the UI editor on or off (the button at the right of the top bar). On, the menu offers "Add menu item" and each block its settings.

```gherkin
When I turn the UI editor on
When I turn the UI editor off
And I turn the UI editor on
When we turn the UI editor off
When turn the UI editor on
```

Pattern: `/^(I |we )*turn the UI editor (on|off)$/`

### Then I should be able to use the UI editor

The top bar offers the UI editor, or does not: an account whose roles may not configure the interface has none.

```gherkin
Then I should be able to use the UI editor
Then I should not be able to use the UI editor
And I should be able to use the UI editor
Then we should not be able to use the UI editor
And we should be able to use the UI editor
```

Pattern: `/^(I |we )*should( not)* be able to use the UI editor$/`

### When I add the page "Webship test page" to the menu

Add a page to the menu with the UI editor ("Add menu item", "Modern page (v2)"), by its title. A page a scenario adds is named "Webship test ..." and removed at its end. The UI editor stays on.

```gherkin
When I add the page "Webship test page" to the menu
When I add the page "Webship test report" to the menu
And we add the page "Webship test page" to the menu
When I add the page "Webship test list" to the menu
When add the page "Webship test page" to the menu
```

Pattern: `/^(I |we )*add the page "([^"]*)" to the menu$/`

### When I delete the page "Webship test page" from the menu

Delete a page from the menu with the UI editor (the menu item's settings, "Delete", "Confirm"), by its title. Only a page a scenario added ("Webship test ..."). The UI editor stays on.

```gherkin
When I delete the page "Webship test page" from the menu
When I delete the page "Webship test report" from the menu
And we delete the page "Webship test page" from the menu
When I delete the page "Webship test list" from the menu
When delete the page "Webship test page" from the menu
```

Pattern: `/^(I |we )*delete the page "([^"]*)" from the menu$/`

### When I go to the page "Orders"

Open a page of the site from the menu of the top bar, by its title, and wait until it has drawn.

```gherkin
When I go to the page "Orders"
Given I go to the page "Orders"
When we go to the page "Orders"
And I go to the page "Orders"
When go to the page "Orders"
```

Pattern: `/^(I |we )*go to the page "([^"]*)"$/`

### Then the menu should have the page "Orders"

The menu of the top bar has (or has not) a page, by its title.

```gherkin
Then the menu should have the page "Orders"
Then the menu should not have the page "Webship test page"
And the menu should have the page "Webship test page"
Then the menu should not have the page "Orders"
And the menu should have the page "Orders"
```

Pattern: `/^the menu should( not)* have the page "([^"]*)"$/`

### Then I should be on the page "Orders"

The page that is open, by its title.

```gherkin
Then I should be on the page "Orders"
And I should be on the page "Orders"
Then we should be on the page "Orders"
And we should be on the page "Orders"
Then I should be on the page "Orders"
```

Pattern: `/^(I |we )*should be on the page "([^"]*)"$/`

### Then the table should show 5 rows

The table of the page shows this many rows (on its page of rows).

```gherkin
Then the table should show 5 rows
Then the table should show 1 row
And the table should show 0 rows
Then the table should show 6 rows
And the table should show 2 rows
```

Pattern: `/^the table should show (\d+) rows?$/`

### Then the table should count 5 records

The table's pager tells how many records there are in all ("Total 5 items").

```gherkin
Then the table should count 5 records
Then the table should count 1 record
And the table should count 6 records
Then the table should count 0 records
And the table should count 5 records
```

Pattern: `/^the table should count (\d+) records?$/`

### Then the table should show a row with "Beta Foods"

The table shows (or does not show) a row with a cell of this text.

```gherkin
Then the table should show a row with "Beta Foods"
Then the table should not show a row with "Webship test order"
And the table should show a row with "Webship test order"
Then the table should not show a row with "Alpha Shop"
And the table should show a row with "Gamma Tools"
```

Pattern: `/^the table should( not)* show a row with "([^"]*)"$/`

### Then the row with "Beta Foods" should show "Paid" in the column "Status"

A row of the table (found by a cell's text) shows this text in a column, by the column's title.

```gherkin
Then the row with "Beta Foods" should show "Paid" in the column "Status"
Then the row with "Gamma Tools" should show "300" in the column "Total"
And the row with "Alpha Shop" should show "New" in the column "Status"
Then the row with "Webship test order" should show "99" in the column "Total"
And the row with "Delta Books" should show "Delta Books" in the column "Customer"
```

Pattern: `/^the row with "([^"]*)" should show "([^"]*)" in the column "([^"]*)"$/`

### Then the column "Customer" should read "Alpha Shop, Beta Foods, Gamma Tools, Delta Books, Epsilon Cafe"

The column of the table, read from top to bottom, separated by commas.

```gherkin
Then the column "Customer" should read "Alpha Shop, Beta Foods, Gamma Tools, Delta Books, Epsilon Cafe"
Then the column "Total" should read "120, 80, 300, 45, 150"
And the column "Status" should read "Paid, Paid"
Then the column "Customer" should read "Beta Foods"
And the column "Total" should read "80"
```

Pattern: `/^the column "([^"]*)" should read "([^"]*)"$/`

### When I filter the table by "Customer" with "Beta"

Filter the table by a field: its "Filter" button, a condition on the field (its default comparison, "contains" for a text), and the value. The table loads its rows again.

```gherkin
When I filter the table by "Customer" with "Beta"
When I filter the table by "Customer" with "Webship test"
And we filter the table by "Customer" with "Gamma"
When I filter the table by "Customer" with "Shop"
When filter the table by "Customer" with "o"
```

Pattern: `/^(I |we )*filter the table by "([^"]*)" with "([^"]*)"$/`

### When I reset the filter of the table

Remove the table's filter (its "Reset"): the table shows every record again.

```gherkin
When I reset the filter of the table
And I reset the filter of the table
When we reset the filter of the table
Then I reset the filter of the table
When reset the filter of the table
```

Pattern: `/^(I |we )*reset the filter of the table$/`

### When I press the button "Add new"

Press a button of the table (its block's actions: "Add new", "Refresh", "Filter", "Delete"), or of the open popup.

```gherkin
When I press the button "Add new"
When I press the button "Refresh"
And I press the button "Submit"
When we press the button "Add new"
When press the button "Refresh"
```

Pattern: `/^(I |we )*press the button "([^"]*)"$/`

### Then I should see the button "Add new"

The page (or the open popup) shows a button, or does not: the buttons a role sees are the actions it may take.

```gherkin
Then I should see the button "Add new"
Then I should not see the button "Add new"
And I should not see the button "Delete"
Then we should see the button "Refresh"
And I should see the button "Filter"
```

Pattern: `/^(I |we )*should( not)* see the button "([^"]*)"$/`

### When I press "View" on the row with "Beta Foods"

Press an action of a row of the table ("View", "Edit", "Delete"), the row found by a cell's text.

```gherkin
When I press "View" on the row with "Beta Foods"
When I press "Edit" on the row with "Webship test order"
And I press "Delete" on the row with "Webship test order"
When we press "View" on the row with "Gamma Tools"
When press "Edit" on the row with "Webship test order"
```

Pattern: `/^(I |we )*press "([^"]*)" on the row with "([^"]*)"$/`

### Then I should see "Edit" on the row with "Beta Foods"

A row of the table (found by a cell's text) offers an action, or does not.

```gherkin
Then I should see "Edit" on the row with "Beta Foods"
Then I should not see "Delete" on the row with "Beta Foods"
And I should see "View" on the row with "Alpha Shop"
Then we should not see "Edit" on the row with "Gamma Tools"
And I should see "Delete" on the row with "Delta Books"
```

Pattern: `/^(I |we )*should( not)* see "([^"]*)" on the row with "([^"]*)"$/`

### When I fill in the form field "Customer" with "Webship test order"

Fill in a field of the open form (a popup's form, or a form of the page), by its label. A text field takes the text, a number field the number.

```gherkin
When I fill in the form field "Customer" with "Webship test order"
When I fill in the form field "Total" with "99"
And I fill in the form field "Customer" with "Webship test order edited"
When we fill in the form field "Customer" with ""
When fill in the form field "Total" with "120"
```

Pattern: `/^(I |we )*fill in the form field "([^"]*)" with "([^"]*)"$/`

### When I choose "Paid" in the form field "Status"

Choose an option of a select of the open form, by the field's label and the option's label.

```gherkin
When I choose "Paid" in the form field "Status"
When I choose "Shipped" in the form field "Status"
And I choose "New" in the form field "Status"
When we choose "Paid" in the form field "Status"
When choose "Shipped" in the form field "Status"
```

Pattern: `/^(I |we )*choose "([^"]*)" in the form field "([^"]*)"$/`

### Then the form field "Customer" should contain "Alpha Shop"

A field of the open form holds this value (a text or a number typed, or a select's chosen option).

```gherkin
Then the form field "Customer" should contain "Alpha Shop"
Then the form field "Total" should contain "120"
And the form field "Status" should contain "New"
Then the form field "Customer" should contain "Webship test order"
And the form field "Status" should contain "Paid"
```

Pattern: `/^the form field "([^"]*)" should contain "([^"]*)"$/`

### When I submit the form

Send the open form (its "Submit" button), and wait until the site has answered: either it saved (the popup closes and the table loads its rows again) or it refused (a message, or errors under the fields).

```gherkin
When I submit the form
And I submit the form
When we submit the form
Then I submit the form
When submit the form
```

Pattern: `/^(I |we )*submit the form$/`

### Then the form field "Customer" should show the error "The field value is required"

A field of the open form shows this error under it.

```gherkin
Then the form field "Customer" should show the error "The field value is required"
And the form field "Customer" should show the error "required"
Then the form field "Customer" should show the error "The field value is required"
And the form field "Customer" should show the error "is required"
Then the form field "Customer" should show the error "The field value is required"
```

Pattern: `/^the form field "([^"]*)" should show the error "([^"]*)"$/`

### Then I should see the message "Saved successfully"

The site showed a message (a toast) since the step before the last action, or did not; optionally of a kind (success, error, warning, info). A message shows for a few seconds only: the page notes each one as it shows.

```gherkin
Then I should see the message "Saved successfully"
Then I should see the success message "Record deleted successfully"
And I should see the error message "Save failed"
Then I should not see the message "Saved successfully"
And we should see the message "Saved successfully"
```

Pattern: `/^(I |we )*should( not)* see the (success |error |warning |info )?message "([^"]*)"$/`

### Then the popup should show "Beta Foods"

A popup of the page is open, and shows this text (a record's details read "Customer : Beta Foods Status : Paid ...").

```gherkin
Then the popup should show "Beta Foods"
Then the popup should show "Customer : Beta Foods"
And the popup should show "Status : Paid"
Then the popup should show "Total : 80"
And the popup should show "Details"
```

Pattern: `/^the popup should show "([^"]*)"$/`

### Then the popup should be closed

No popup is open (or one is): after a form was saved, or after the popup was closed.

```gherkin
Then the popup should be closed
Then the popup should be open
And the popup should be closed
Then the popup should be open
And the popup should be closed
```

Pattern: `/^the popup should be (closed|open)$/`

### When I close the popup

Close the open popup (as the Escape key does).

```gherkin
When I close the popup
And I close the popup
When we close the popup
Then I close the popup
When close the popup
```

Pattern: `/^(I |we )*close the popup$/`

### Then I should see the confirmation "Delete record"

A confirmation dialog is open, with this title and (optionally) this question.

```gherkin
Then I should see the confirmation "Delete record"
Then I should see the confirmation "Delete record" asking "Are you sure you want to delete it?"
And I should see the confirmation "Confirm delete"
Then we should see the confirmation "Delete record"
And I should see the confirmation "Delete record" asking "Are you sure"
```

Pattern: `/^(I |we )*should see the confirmation "([^"]*)"(?: asking "([^"]*)")?$/`

### When I confirm

Answer the open confirmation dialog: "Confirm" (the action goes ahead) or "Cancel".

```gherkin
When I confirm
When I cancel the confirmation
And I confirm
When we cancel the confirmation
And we confirm
```

Pattern: `/^(I |we )*(confirm|cancel the confirmation)$/`

### Given I am a logged in user with the "administrator" user

Log in with an account of the users registry in cucumber.js (`worldParameters.users`), by its handle, and make sure the session is that account's. The first time in a run the account goes through the sign-in form; after that its session is put back.

```gherkin
Given I am a logged in user with the "administrator" user
Given I am a logged in user with the "manager" user
Given we are a logged in user with the "member" user
And I am a logged in user with the "manager" user
When I am a logged in user with the "administrator" user
```

Pattern: `/^(I am|we are) a logged in user with the "([^"]*)" user$/`

### When I log in with the "manager" user

Log in through the sign-in form with the username and the password of an account of the users registry, and assert nothing: the step to use when the scenario is about the sign-in itself.

```gherkin
When I log in with the "manager" user
When I log in with the "member" user
When we log in with the "administrator" user
And I log in with the "manager" user
When log in with the "member" user
```

Pattern: `/^(I |we )*log in with the "([^"]*)" user$/`

### When I log in with the "member" user by its email address

Log in through the sign-in form with the email address (not the username) and the password of an account of the users registry, and assert nothing.

```gherkin
When I log in with the "member" user by its email address
When I log in with the "manager" user by its email address
When we log in with the "administrator" user by its email address
And I log in with the "member" user by its email address
When log in with the "manager" user by its email address
```

Pattern: `/^(I |we )*log in with the "([^"]*)" user by its email address$/`

### When I log in as "nobody" with the password "not-the-right-one"

Fill in the sign-in form with a username (or an email address) and a password as typed in the step, and send it. It asserts nothing. An empty value leaves the field empty.

```gherkin
When I log in as "nobody" with the password "not-the-right-one"
When I log in as "member@example.com" with the password "whatever1"
When we log in as "manager" with the password "wrong-password"
And I log in as "" with the password ""
When log in as "nobody@example.com" with the password "nope12345"
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the password "([^"]*)"$/`

### Given I am not logged in

Forget the browser's session on the site: a visitor.

```gherkin
Given I am not logged in
Given we are not logged in
And I am not logged in
When I am not logged in
Given I am not logged in
```

Pattern: `/^(I am|we are) not logged in$/`

### Then the login should be refused with "The username/email or password is incorrect, please re-enter"

The sign-in form or the sign-up form refused what it was sent, and says so: in its message, or under a field.

```gherkin
Then the login should be refused with "The username/email or password is incorrect, please re-enter"
Then the login should be refused with "Please enter your username or email"
And the login should be refused with "password is incorrect"
Then the sign-up should be refused with "Username already exists"
And the sign-up should be refused with "Password mismatch"
```

Pattern: `/^the (login|sign-up) should be refused with "([^"]*)"$/`

### Then I should see the sign-in form

The page shows the sign-in form (or does not).

```gherkin
Then I should see the sign-in form
Then I should not see the sign-in form
And I should see the sign-in form
Then we should see the sign-in form
And we should not see the sign-in form
```

Pattern: `/^(I |we )*should( not)* see the sign-in form$/`

### Then I should be logged in as "manager"

The site's own API knows the browser's session as this account of the users registry (by its username).

```gherkin
Then I should be logged in as "manager"
Then I should be logged in as "member"
And we should be logged in as "administrator"
Then I should be logged in as "administrator"
And I should be logged in as "manager"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

### Then I should not be logged in

The browser has no session the site accepts: a visitor.

```gherkin
Then I should not be logged in
And I should not be logged in
Then we should not be logged in
And we should not be logged in
Then I should not be logged in
```

Pattern: `/^(I |we )*should not be logged in$/`

### When I sign out

Sign out with the account's menu ("Sign out"), and wait until the site has ended the session.

```gherkin
When I sign out
And I sign out
When we sign out
Then I sign out
When sign out
```

Pattern: `/^(I |we )*sign out$/`

### When I go to the sign-up form

Open the sign-up form ("Create an account" of the sign-in page), as a visitor.

```gherkin
When I go to the sign-up form
Given I go to the sign-up form
When we go to the sign-up form
And I go to the sign-up form
When go to the sign-up form
```

Pattern: `/^(I |we )*go to the sign-up form$/`

### When I sign up as "member" with the password "Abc.12345678" confirmed as "Abc.12345678"

Fill in the sign-up form with a username, a password and its confirmation, and send it: for the form's refusals only. A suite never completes a sign-up (accounts are configuration), so the step sends the form only when the site must refuse it: a username an account has already, a confirmation that differs, or an empty field. It refuses to send any other form, before sending it.

```gherkin
When I sign up as "member" with the password "Abc.12345678" confirmed as "Abc.12345678"
When I sign up as "newcomer" with the password "Abc.12345678" confirmed as "Abc.87654321"
When I sign up as "" with the password "" confirmed as ""
And we sign up as "manager" with the password "Abc.12345678" confirmed as "Abc.12345678"
When sign up as "someone" with the password "" confirmed as ""
```

Pattern: `/^(I |we )*sign up as "([^"]*)" with the password "([^"]*)" confirmed as "([^"]*)"$/`

### When I switch to the role "Admin"

Switch the session's role with the account's menu ("Switch role"), by the role's title as the menu shows it.

```gherkin
When I switch to the role "Admin"
When I switch to the role "Member"
And I switch to the role "Root"
When we switch to the role "Member"
When switch to the role "Admin"
```

Pattern: `/^(I |we )*switch to the role "([^"]*)"$/`

### Then I should be able to switch to the roles "Admin, Member, Root"

The roles the account may switch to, as the account's menu lists them, in any order.

```gherkin
Then I should be able to switch to the roles "Admin, Member, Root"
Then I should be able to switch to the roles "Root, Admin"
And we should be able to switch to the roles "Member"
Then I should be able to switch to the roles "Admin, Member"
And I should be able to switch to the roles "Root"
```

Pattern: `/^(I |we )*should be able to switch to the roles "([^"]*)"$/`

### Then I should not be able to switch roles

The account's menu offers no "Switch role": the account has one role.

```gherkin
Then I should not be able to switch roles
And I should not be able to switch roles
Then we should not be able to switch roles
And we should not be able to switch roles
Then I should not be able to switch roles
```

Pattern: `/^(I |we )*should not be able to switch roles$/`

### Then my current role should be "Root"

The session's current role, by its title (the one "Switch role" shows), read from the site's API.

```gherkin
Then my current role should be "Root"
Then my current role should be "Admin"
And my current role should be "Member"
Then our current role should be "Admin"
And my current role should be "Root"
```

Pattern: `/^(my|our) current role should be "([^"]*)"$/`

### When I change my password from "wrong-one" to "Abc.12345678" confirmed as "Abc.12345678"

Fill in the "Change password" form of the account's menu, and send it: for the form's refusals only. A suite never changes a password (the accounts are configuration), so the step refuses, before sending, a form with the account's own password and a confirmation that matches.

```gherkin
When I change my password from "wrong-one" to "Abc.12345678" confirmed as "Abc.12345678"
When I change my password from "wrong-one" to "Abc.12345678" confirmed as "Abc.87654321"
And we change our password from "not-mine1" to "Abc.12345678" confirmed as "Abc.12345678"
When I change my password from "" to "" confirmed as ""
When I change my password from "wrong-one" to "x" confirmed as "y"
```

Pattern: `/^(I |we )*change (my|our) password from "([^"]*)" to "([^"]*)" confirmed as "([^"]*)"$/`

### Then the password change should be refused with "The password is incorrect, please re-enter"

The "Change password" form refused what it was sent, and says so: in its message, or under a field. The form is closed after the step.

```gherkin
Then the password change should be refused with "The password is incorrect, please re-enter"
Then the password change should be refused with "Password mismatch"
And the password change should be refused with "The field value is required"
Then the password change should be refused with "password is incorrect"
And the password change should be refused with "mismatch"
```

Pattern: `/^the password change should be refused with "([^"]*)"$/`

### Then my profile should show "member@example.com" as the "Email"

The account's profile ("Edit profile" of the account's menu) shows this value in a field, by the field's label. The form is closed without saving.

```gherkin
Then my profile should show "member@example.com" as the "Email"
Then my profile should show "manager" as the "Username"
And my profile should show "administrator" as the "Nickname"
Then our profile should show "manager@example.com" as the "Email"
And my profile should show "member" as the "Username"
```

Pattern: `/^(my|our) profile should show "([^"]*)" as the "([^"]*)"$/`
