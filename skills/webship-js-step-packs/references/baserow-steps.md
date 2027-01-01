# @webship-js/baserow-steps

> Source: @webship-js/baserow-steps 2.0.1 (npm, MIT), https://github.com/webship/baserow-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given I am a logged in user with the "administrator" user
- When I log in with the "member" user
- When I log in as "nobody@example.com" with the password "not-the-right-one"
- Given I am not logged in
- Then the login should be refused with "The provided e-mail address or password is incorrect."
- Then I should see the sign-in form
- Then I should be logged in as "member"
- Then I should not be logged in
- When I sign out
- When I go to the sign-up form
- When I sign up as "member@example.com" named "Someone" with the password "dD.123123ddd-other"
- When I open the table "Orders" of the database "Webship"
- Then the grid should show 5 rows
- Then the grid should count 5 rows
- Then the grid should show a row with "Beta Foods"
- Then the row with "Beta Foods" should show "Paid" in the field "Status"
- Then the field "Customer" should read "Alpha Shop, Beta Foods, Gamma Tools, Delta Books, Epsilon Cafe"
- Then the grid should have the fields "Customer, Status, Total"
- When I search the grid for "Beta"
- When I filter the grid where "Customer" contains "Beta"
- When I remove the filters of the grid
- When I sort the grid by "Total" ascending
- When I remove the sorts of the grid
- When I hide the field "Total"
- When I add a row named "Webship test order"
- When I set the field "Total" of the row with "Webship test order" to "99"
- When I expand the row with "Beta Foods"
- Then the expanded row should show "Paid" in the field "Status"
- When I fill in the field "Total" of the expanded row with "99"
- When I choose "Paid" in the field "Status" of the expanded row
- When I close the expanded row
- When I delete the row with "Webship test order"
- When I add the field "Webship test notes" of the kind "Single line text"
- When I delete the field "Webship test notes"
- When I create the "Grid" view "Webship test grid"
- Then the views should include "Grid"
- Then I should be on the view "Grid"
- When I switch to the view "Grid"
- When I delete the view "Webship test form"
- When I go to the workspaces
- Then the workspaces should include "Webship"
- Then my role in the workspace "Webship" should be "Member"
- Then the workspace "Webship" should list the database "Webship"
- When I go to the members of the workspace "Webship"
- Then I should not be able to see the members of the workspace "Webship"
- Then the members should include "member@example.com"
- When I go to the admin page "Users"
- Then I should not be able to open the admin page "Users"
- Then the admin page should show "member@example.com"

Cucumber step definitions for no-code databases of the open-source Baserow kind, a pack for webship-js (Playwright and Cucumber): signing in and its refusals, the sign-up form's refusals, the workspaces and their members, a table's grid (rows, fields, search, filters, sorts, hidden fields), adding, editing, expanding and deleting rows, adding and deleting fields, creating and deleting views, and the instance's admin pages. What a scenario makes is removed at its end.

- Install: `npm install --save-dev @webship-js/baserow-steps`
- npm: https://www.npmjs.com/package/@webship-js/baserow-steps
- Source: https://github.com/webship/baserow-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/baserow-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (49)

### Given I am a logged in user with the "administrator" user

Log in with an account of the users registry in cucumber.js (`worldParameters.users`), by its handle, and make sure the session is that account's. The first time in a run the account goes through the sign-in form; after that its session is put back.

```gherkin
Given I am a logged in user with the "administrator" user
Given I am a logged in user with the "member" user
Given we are a logged in user with the "non_member" user
And I am a logged in user with the "member" user
When I am a logged in user with the "administrator" user
```

Pattern: `/^(I am|we are) a logged in user with the "([^"]*)" user$/`

### When I log in with the "member" user

Log in through the sign-in form with the email address and the password of an account of the users registry, and assert nothing: the step to use when the scenario is about the sign-in itself.

```gherkin
When I log in with the "member" user
When I log in with the "administrator" user
When we log in with the "non_member" user
And I log in with the "member" user
When log in with the "administrator" user
```

Pattern: `/^(I |we )*log in with the "([^"]*)" user$/`

### When I log in as "nobody@example.com" with the password "not-the-right-one"

Fill in the sign-in form with an email address and a password as typed in the step, and send it. It asserts nothing. An empty value leaves the field empty.

```gherkin
When I log in as "nobody@example.com" with the password "not-the-right-one"
When I log in as "member@example.com" with the password "whatever1"
When we log in as "member@example.com" with the password "wrong-password"
And I log in as "" with the password ""
When log in as "not-an-address" with the password "nope12345"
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

### Then the login should be refused with "The provided e-mail address or password is incorrect."

The sign-in form or the sign-up form refused what it was sent, and says so: in its alert, or under a field.

```gherkin
Then the login should be refused with "The provided e-mail address or password is incorrect."
Then the login should be refused with "Incorrect credentials"
And the login should be refused with "Please enter a valid e-mail address."
Then the sign-up should be refused with "A user with the provided e-mail address already exists."
And the sign-up should be refused with "A minimum of 8 characters is required here."
```

Pattern: `/^the (login|sign-up) should be refused with "([^"]*)"$/`

### Then I should see the sign-in form

The page shows the sign-in form (its email address and password fields), or does not.

```gherkin
Then I should see the sign-in form
And I should see the sign-in form
Then I should not see the sign-in form
And we should not see the sign-in form
Then we should see the sign-in form
```

Pattern: `/^(I |we )*should( not)* see the sign-in form$/`

### Then I should be logged in as "member"

The site knows the browser's session as an account of the users registry (by its email address), and the sidebar shows the account's name at its foot.

```gherkin
Then I should be logged in as "member"
Then I should be logged in as "administrator"
And we should be logged in as "non_member"
Then I should be logged in as "member"
And I should be logged in as "administrator"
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

Sign out through the account's menu at the foot of the sidebar ("Log out"); the site takes the browser to its sign-in form.

```gherkin
When I sign out
And I sign out
When we sign out
Then I sign out
When sign out
```

Pattern: `/^(I |we )*sign out$/`

### When I go to the sign-up form

Open the sign-up form (/signup), as a visitor.

```gherkin
When I go to the sign-up form
And I go to the sign-up form
When we go to the sign-up form
Given I go to the sign-up form
When go to the sign-up form
```

Pattern: `/^(I |we )*go to the sign-up form$/`

### When I sign up as "member@example.com" named "Someone" with the password "dD.123123ddd-other"

Fill in the sign-up form with an email address, a name and a password, and send it. It asserts nothing; a suite uses it for the form's refusals only (a taken email address, a short password, an empty field), never to make an account.

```gherkin
When I sign up as "member@example.com" named "Someone" with the password "dD.123123ddd-other"
When I sign up as "" named "" with the password ""
When we sign up as "not-an-address" named "Someone" with the password "long-enough-1"
And I sign up as "administrator@example.com" named "A" with the password "short"
When sign up as "member@example.com" named "Someone" with the password "another-one-1"
```

Pattern: `/^(I |we )*sign up as "([^"]*)" named "([^"]*)" with the password "([^"]*)"$/`

### When I open the table "Orders" of the database "Webship"

Open a table of a database: from the list of the workspaces, the database's card, then the table in the sidebar. The table opens in its first view.

```gherkin
When I open the table "Orders" of the database "Webship"
And I open the table "Orders" of the database "Webship"
When we open the table "Customers" of the database "Shop"
Given I open the table "Orders" of the database "Webship"
When open the table "Orders" of the database "Webship"
```

Pattern: `/^(I |we )*open the table "([^"]*)" of the database "([^"]*)"$/`

### Then the grid should show 5 rows

The grid shows this many rows (the rows it has drawn: the rows the view's filters and the search leave).

```gherkin
Then the grid should show 5 rows
Then the grid should show 1 row
And the grid should show 6 rows
Then the grid should show 0 rows
And the grid should show 2 rows
```

Pattern: `/^the grid should show (\d+) rows?$/`

### Then the grid should count 5 rows

The count at the grid's foot ("5 rows"): the rows of the view, after its filters.

```gherkin
Then the grid should count 5 rows
Then the grid should count 1 row
And the grid should count 6 rows
Then the grid should count 0 rows
And the grid should count 3 rows
```

Pattern: `/^the grid should count (\d+) rows?$/`

### Then the grid should show a row with "Beta Foods"

The grid shows a row whose primary field (the first column) reads a text, or shows none.

```gherkin
Then the grid should show a row with "Beta Foods"
Then the grid should not show a row with "Alpha Shop"
And the grid should show a row with "Webship test order"
Then the grid should not show a row with "Webship test order"
And the grid should show a row with "Gamma Tools"
```

Pattern: `/^the grid should( not)* show a row with "([^"]*)"$/`

### Then the row with "Beta Foods" should show "Paid" in the field "Status"

A row's cell in a field reads a text (a select option's name, a number as shown, a text).

```gherkin
Then the row with "Beta Foods" should show "Paid" in the field "Status"
Then the row with "Gamma Tools" should show "300" in the field "Total"
And the row with "Webship test order" should show "99" in the field "Total"
Then the row with "Alpha Shop" should show "New" in the field "Status"
And the row with "Delta Books" should show "45" in the field "Total"
```

Pattern: `/^the row with "([^"]*)" should show "([^"]*)" in the field "([^"]*)"$/`

### Then the field "Customer" should read "Alpha Shop, Beta Foods, Gamma Tools, Delta Books, Epsilon Cafe"

A field's column reads these texts, top to bottom (a comma-separated list): the order of the rows.

```gherkin
Then the field "Customer" should read "Alpha Shop, Beta Foods, Gamma Tools, Delta Books, Epsilon Cafe"
Then the field "Total" should read "45, 80, 120, 150, 300"
And the field "Customer" should read "Gamma Tools, Epsilon Cafe, Alpha Shop, Beta Foods, Delta Books"
Then the field "Status" should read "New, Paid, Shipped, Paid, New"
And the field "Customer" should read "Beta Foods"
```

Pattern: `/^the field "([^"]*)" should read "([^"]*)"$/`

### Then the grid should have the fields "Customer, Status, Total"

The grid's head shows these fields, in this order (a comma-separated list), or shows a field, or does not.

```gherkin
Then the grid should have the fields "Customer, Status, Total"
Then the grid should have the field "Webship test notes"
And the grid should not have the field "Total"
Then the grid should not have the field "Webship test notes"
And the grid should have the fields "Customer, Status"
```

Pattern: `/^the grid should( not)* have the fields? "([^"]*)"$/`

### When I search the grid for "Beta"

Search the grid's rows for a text (the search of the header); the grid keeps the rows that hold it. An empty text clears the search. The search is the browser's own: it changes nothing on the site.

```gherkin
When I search the grid for "Beta"
When I search the grid for "Gamma"
And we search the grid for "Paid"
When I search the grid for ""
And I search the grid for "300"
```

Pattern: `/^(I |we )*search the grid for "([^"]*)"$/`

### When I filter the grid where "Customer" contains "Beta"

Add a filter to the view: a field, a comparison as the filter's list names it ("contains", "is", "is not", "higher than", ...), and a value. The filter is saved on the view (the scenario's end removes it).

```gherkin
When I filter the grid where "Customer" contains "Beta"
When I filter the grid where "Total" is "higher than" "100"
And we filter the grid where "Customer" contains "a"
When I filter the grid where "Customer" is "is" "Gamma Tools"
And I filter the grid where "Customer" is "doesn't contain" "Shop"
```

Pattern: `/^(I |we )*filter the grid where "([^"]*)" (?:contains|is "([^"]*)") "([^"]*)"$/`

### When I remove the filters of the grid

Remove every filter of the view (the bin beside each in the filters' popover).

```gherkin
When I remove the filters of the grid
And I remove the filters of the grid
When we remove the filters of the grid
Then I remove the filters of the grid
When remove the filters of the grid
```

Pattern: `/^(I |we )*remove the filters of the grid$/`

### When I sort the grid by "Total" ascending

Sort the view by a field, from its menu in the grid's head: ascending (A to Z, 1 to 9) or descending. The sort is saved on the view (the scenario's end removes it).

```gherkin
When I sort the grid by "Total" ascending
When I sort the grid by "Customer" descending
And we sort the grid by "Total" descending
When I sort the grid by "Customer" ascending
And I sort the grid by "Status" ascending
```

Pattern: `/^(I |we )*sort the grid by "([^"]*)" (ascending|descending)$/`

### When I remove the sorts of the grid

Remove every sort of the view (the bin beside each in the sorts' popover).

```gherkin
When I remove the sorts of the grid
And I remove the sorts of the grid
When we remove the sorts of the grid
Then I remove the sorts of the grid
When remove the sorts of the grid
```

Pattern: `/^(I |we )*remove the sorts of the grid$/`

### When I hide the field "Total"

Hide a field from the view (its menu's "Hide field"). It is saved on the view (the scenario's end shows it again).

```gherkin
When I hide the field "Total"
And I hide the field "Status"
When we hide the field "Total"
Then I hide the field "Status"
When hide the field "Total"
```

Pattern: `/^(I |we )*hide the field "([^"]*)"$/`

### When I add a row named "Webship test order"

Add a row from the foot of the grid, and type a text into its primary field.

```gherkin
When I add a row named "Webship test order"
And I add a row named "Webship test row"
When we add a row named "Webship test customer"
Then I add a row named "Webship test order 2"
When add a row named "Webship test order"
```

Pattern: `/^(I |we )*add a row named "([^"]*)"$/`

### When I set the field "Total" of the row with "Webship test order" to "99"

Change a cell of a text or number field in the grid: select it, type the new value, and press Enter. A field of another kind (a select, a date) is changed in the expanded row.

```gherkin
When I set the field "Total" of the row with "Webship test order" to "99"
When I set the field "Customer" of the row with "Webship test order" to "Webship test order renamed"
And we set the field "Total" of the row with "Webship test order" to "120"
When I set the field "Webship test notes" of the row with "Webship test order" to "Call first"
And I set the field "Total" of the row with "Webship test row" to "5"
```

Pattern: `/^(I |we )*set the field "([^"]*)" of the row with "([^"]*)" to "([^"]*)"$/`

### When I expand the row with "Beta Foods"

Expand a row (the button beside its number) to see and change all its fields in a dialog.

```gherkin
When I expand the row with "Beta Foods"
And I expand the row with "Webship test order"
When we expand the row with "Gamma Tools"
Then I expand the row with "Alpha Shop"
When expand the row with "Webship test order"
```

Pattern: `/^(I |we )*expand the row with "([^"]*)"$/`

### Then the expanded row should show "Paid" in the field "Status"

A field of the expanded row shows a value (a text, a number, a select option's name).

```gherkin
Then the expanded row should show "Paid" in the field "Status"
Then the expanded row should show "80" in the field "Total"
And the expanded row should show "Beta Foods" in the field "Customer"
Then the expanded row should show "Shipped" in the field "Status"
And the expanded row should show "99" in the field "Total"
```

Pattern: `/^the expanded row should show "([^"]*)" in the field "([^"]*)"$/`

### When I fill in the field "Total" of the expanded row with "99"

Change a text or number field of the expanded row: type the value, and leave the field (the site saves it then).

```gherkin
When I fill in the field "Total" of the expanded row with "99"
When I fill in the field "Customer" of the expanded row with "Webship test order renamed"
And we fill in the field "Total" of the expanded row with "120"
When I fill in the field "Webship test notes" of the expanded row with "Call first"
And I fill in the field "Total" of the expanded row with "5"
```

Pattern: `/^(I |we )*fill in the field "([^"]*)" of the expanded row with "([^"]*)"$/`

### When I choose "Paid" in the field "Status" of the expanded row

Choose an option of a select field of the expanded row.

```gherkin
When I choose "Paid" in the field "Status" of the expanded row
When I choose "Shipped" in the field "Status" of the expanded row
And we choose "New" in the field "Status" of the expanded row
When I choose "Paid" in the field "Status" of the expanded row
And I choose "New" in the field "Status" of the expanded row
```

Pattern: `/^(I |we )*choose "([^"]*)" in the field "([^"]*)" of the expanded row$/`

### When I close the expanded row

Close the expanded row (its cross); the page is the grid again.

```gherkin
When I close the expanded row
And I close the expanded row
When we close the expanded row
Then I close the expanded row
When close the expanded row
```

Pattern: `/^(I |we )*close the expanded row$/`

### When I delete the row with "Webship test order"

Delete a row from its menu (a right click on the row, then "Delete row").

```gherkin
When I delete the row with "Webship test order"
And I delete the row with "Webship test row"
When we delete the row with "Webship test order"
Then I delete the row with "Webship test order renamed"
When delete the row with "Webship test customer"
```

Pattern: `/^(I |we )*delete the row with "([^"]*)"$/`

### When I add the field "Webship test notes" of the kind "Single line text"

Add a field to the table from the "+" at the end of the grid's head: a name and a kind as the list names it ("Single line text", "Number", "Long text", "Boolean", "Date", ...).

```gherkin
When I add the field "Webship test notes" of the kind "Single line text"
When I add the field "Webship test count" of the kind "Number"
And we add the field "Webship test done" of the kind "Boolean"
When I add the field "Webship test notes" of the kind "Long text"
And I add the field "Webship test date" of the kind "Date"
```

Pattern: `/^(I |we )*add the field "([^"]*)" of the kind "([^"]*)"$/`

### When I delete the field "Webship test notes"

Delete a field of the table (its menu's "Delete field").

```gherkin
When I delete the field "Webship test notes"
And I delete the field "Webship test count"
When we delete the field "Webship test done"
Then I delete the field "Webship test notes"
When delete the field "Webship test date"
```

Pattern: `/^(I |we )*delete the field "([^"]*)"$/`

### When I create the "Grid" view "Webship test grid"

Create a view of the table, of a kind as the views' menu names it ("Grid", "Gallery" or "Form"), with a name; the page opens it.

```gherkin
When I create the "Grid" view "Webship test grid"
When I create the "Form" view "Webship test form"
And we create the "Gallery" view "Webship test gallery"
When I create the "Grid" view "Webship test view"
And I create the "Form" view "Webship test survey"
```

Pattern: `/^(I |we )*create the "([^"]*)" view "([^"]*)"$/`

### Then the views should include "Grid"

The table's views (its views' menu) include a view of this name, or do not.

```gherkin
Then the views should include "Grid"
Then the views should include "Webship test form"
And the views should not include "Webship test form"
Then the views should not include "Webship test grid"
And the views should include "Webship test grid"
```

Pattern: `/^the views should( not)* include "([^"]*)"$/`

### Then I should be on the view "Grid"

The page shows a view of this name (the first link of its header).

```gherkin
Then I should be on the view "Grid"
Then I should be on the view "Webship test form"
And we should be on the view "Webship test grid"
Then I should be on the view "Grid"
And I should be on the view "Webship test gallery"
```

Pattern: `/^(I |we )*should be on the view "([^"]*)"$/`

### When I switch to the view "Grid"

Switch to another view of the table, from the views' menu.

```gherkin
When I switch to the view "Grid"
When I switch to the view "Webship test form"
And we switch to the view "Webship test grid"
When I switch to the view "Grid"
And I switch to the view "Webship test gallery"
```

Pattern: `/^(I |we )*switch to the view "([^"]*)"$/`

### When I delete the view "Webship test form"

Delete a view of the table (its menu in the views' menu, then "Delete view").

```gherkin
When I delete the view "Webship test form"
And I delete the view "Webship test grid"
When we delete the view "Webship test gallery"
Then I delete the view "Webship test view"
When delete the view "Webship test survey"
```

Pattern: `/^(I |we )*delete the view "([^"]*)"$/`

### When I go to the workspaces

Open the list of the workspaces the signed-in account is a member of.

```gherkin
When I go to the workspaces
And I go to the workspaces
When we go to the workspaces
Given I go to the workspaces
When go to the workspaces
```

Pattern: `/^(I |we )*go to the workspaces$/`

### Then the workspaces should include "Webship"

The list of the account's workspaces has a workspace of this name, or has none.

```gherkin
Then the workspaces should include "Webship"
Then the workspaces should not include "Webship"
And the workspaces should include "Marketing"
Then the workspaces should not include "Webship test workspace"
And the workspaces should include "Webship"
```

Pattern: `/^the workspaces should( not)* include "([^"]*)"$/`

### Then my role in the workspace "Webship" should be "Member"

The account's role in a workspace, as the workspace's box shows it ("Admin" or "Member").

```gherkin
Then my role in the workspace "Webship" should be "Member"
Then my role in the workspace "Webship" should be "Admin"
And our role in the workspace "Webship" should be "Member"
Then my role in the workspace "Marketing" should be "Admin"
And my role in the workspace "Webship" should be "Admin"
```

Pattern: `/^(my|our) role in the workspace "([^"]*)" should be "([^"]*)"$/`

### Then the workspace "Webship" should list the database "Webship"

A workspace of the list holds a database (or an application) of this name, or holds none.

```gherkin
Then the workspace "Webship" should list the database "Webship"
Then the workspace "Webship" should not list the database "Webship test database"
And the workspace "Webship" should list the database "Webship"
Then the workspace "Marketing" should list the database "Campaigns"
And the workspace "Webship" should not list the database "Invoices"
```

Pattern: `/^the workspace "([^"]*)" should( not)* list the database "([^"]*)"$/`

### When I go to the members of the workspace "Webship"

Open the members page of a workspace (its "Members" button in the list of workspaces): the page of the workspace's admins.

```gherkin
When I go to the members of the workspace "Webship"
And I go to the members of the workspace "Webship"
When we go to the members of the workspace "Marketing"
Given I go to the members of the workspace "Webship"
When go to the members of the workspace "Webship"
```

Pattern: `/^(I |we )*go to the members of the workspace "([^"]*)"$/`

### Then I should not be able to see the members of the workspace "Webship"

The members page of a workspace does not open for the signed-in account (a member, not an admin of it): the site shows another settings page instead.

```gherkin
Then I should not be able to see the members of the workspace "Webship"
And I should not be able to see the members of the workspace "Webship"
Then we should not be able to see the members of the workspace "Marketing"
Then I should not be able to see the members of the workspace "Webship"
And we should not be able to see the members of the workspace "Webship"
```

Pattern: `/^(I |we )*should not be able to see the members of the workspace "([^"]*)"$/`

### Then the members should include "member@example.com"

The members page lists a member by email address, or does not; with a role, the member's role is that one.

```gherkin
Then the members should include "member@example.com"
Then the members should include "member@example.com" with the role "Member"
And the members should include "administrator@example.com" with the role "Admin"
Then the members should not include "non_member@example.com"
And the members should not include "nobody@example.com"
```

Pattern: `/^the members should( not)* include "([^"]*)"(?: with the role "([^"]*)")?$/`

### When I go to the admin page "Users"

Open a page of the instance's admin settings (staff accounts only): "Dashboard", "Settings", "Health", "Users" or "Workspaces".

```gherkin
When I go to the admin page "Users"
When I go to the admin page "Workspaces"
And we go to the admin page "Settings"
When I go to the admin page "Health"
Given I go to the admin page "Dashboard"
```

Pattern: `/^(I |we )*go to the admin page "([^"]*)"$/`

### Then I should not be able to open the admin page "Users"

An admin page does not open for the signed-in account: the site answers "Forbidden".

```gherkin
Then I should not be able to open the admin page "Users"
And I should not be able to open the admin page "Settings"
Then we should not be able to open the admin page "Workspaces"
Then I should not be able to open the admin page "Dashboard"
And I should not be able to open the admin page "Health"
```

Pattern: `/^(I |we )*should not be able to open the admin page "([^"]*)"$/`

### Then the admin page should show "member@example.com"

The open admin page shows a text: a user's email address on "Users", a workspace's name on "Workspaces", the version on "Settings".

```gherkin
Then the admin page should show "member@example.com"
Then the admin page should show "Webship"
And the admin page should not show "nobody@example.com"
Then the admin page should show "Total users"
And the admin page should not show "Webship test workspace"
```

Pattern: `/^the admin page should( not)* show "([^"]*)"$/`
