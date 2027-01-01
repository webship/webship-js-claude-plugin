# @webship-js/appsmith-steps

> Source: @webship-js/appsmith-steps 2.0.2 (npm, MIT), https://github.com/webship/appsmith-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given I am using the app "Webship Orders" of the workspace "Webship"
- Then the app should be named "Webship Orders"
- When I fill in the app field "Customer name" with "Webship"
- Then the app field "Customer name" should contain "Webship"
- When I press the app button "Say hello"
- Then the app should show the message "Hello Webship"
- Then the app should show the text "Selected: Alpha Supplies"
- When I choose "Shipped" in the app select "Status"
- Then the app select "Status" should show "Shipped"
- When I search the app table for "Beta"
- Then the app table should show 5 rows
- Then the app table should show a row with "Beta Foods"
- When I select the app table row with "Gamma Tools"
- Then the selected app table row should have "Gamma Tools"
- When I sort the app table by "total"
- Then the app table column "total" should read "300, 150, 120, 80, 45"
- Then the app should show the dialog "Order details"
- When I go to the app page "About"
- Then the app page "About" should be open
- Then the site should deny the page
- When I open the editor of this app
- When I add the "Input" widget to the page
- When I name the widget "NameInput"
- When I select the widget "NameInput"
- When I set the "Text" property to "Customer name"
- Then the "Text" property should be "Customer name"
- Then the page should have the widget "NameInput"
- Then the page should show "Customer name"
- When I delete the widget "NameInput"
- When I add a blank page to the app
- Then the app should have the page "Page2"
- When I deploy the app
- When I go to the list of workspaces
- When I open the workspace "Webship"
- Then the workspaces should include "Webship"
- Then the workspace "Webship" should list the app "Webship Orders"
- Then I should be able to edit the app "Webship Orders" in the workspace "Webship"
- Then I should be able to create apps in the workspace "Webship"
- When I create the app "Webship test app" in the workspace "Webship"
- When I delete the app "Webship test app" from the workspace "Webship"
- When I create the workspace "Webship test space"
- When I rename the workspace "Webship test space" to "Webship test renamed"
- When I delete the workspace "Webship test space"
- When I search the apps for "Orders"
- Then the search should offer the app "Webship Orders"
- When I launch the app "Webship Orders" from the workspace "Webship"
- When I open the members of the workspace "Webship"
- Then the member "developer" should have the role "Developer"
- When I invite "not-an-email" to the workspace "Webship"
- Then the invitation should be refused with "Invalid email address(es) found"
- Given I am a logged in user with the "administrator" user
- When I log in with the "developer" user
- When I log in as "nobody@example.com" with the password "not-the-right-one"
- When I log in as an unknown account with the password "not-the-right-one"
- Given I am not logged in
- Then the login should be refused with "It looks like you may have entered incorrect/invalid credentials."
- Then I should see the sign-in form
- Then I should be logged in as "developer"
- Then I should not be logged in
- When I sign out
- When I sign up as "developer@example.com" with the password "another-one-1"
- When I type "not-an-email" and the password "short" into the sign-up form
- Then the sign-up button should be disabled
- When I open the admin settings
- Then the admin settings should offer "General"
- Then the admin settings should be refused

Cucumber step definitions for low-code app builders of the open-source Appsmith kind, a pack for webship-js (Playwright and Cucumber): signing in and its refusals, the sign-up form's refusals, workspaces and their apps, the roles of a workspace's members, the editor (adding widgets, setting their properties and events, pages, deploying), and a deployed app (fields, buttons, messages, selects, tables, dialogs and pages). What a scenario makes is removed at its end.

- Install: `npm install --save-dev @webship-js/appsmith-steps`
- npm: https://www.npmjs.com/package/@webship-js/appsmith-steps
- Source: https://github.com/webship/appsmith-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/appsmith-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (66)

### Given I am using the app "Webship Orders" of the workspace "Webship"

Open a deployed app of a workspace by its name, as the signed-in account (its card's "Launch").

```gherkin
Given I am using the app "Webship Orders" of the workspace "Webship"
Given we are using the app "Webship Orders" of the workspace "Webship"
And I am using the app "Webship test app" of the workspace "Webship"
When I am using the app "Webship Orders" of the workspace "Webship"
Given I am using the app "Webship Orders" of the workspace "Webship"
```

Pattern: `/^(I am|we are) using the app "([^"]*)" of the workspace "([^"]*)"$/`

### Then the app should be named "Webship Orders"

The deployed app is this one: its name in the app's header.

```gherkin
Then the app should be named "Webship Orders"
And the app should be named "Webship test app"
Then the app should be named "Webship Orders"
But the app should be named "Webship Orders"
Then the app should be named "Webship test deploy"
```

Pattern: `/^the app should be named "([^"]*)"$/`

### When I fill in the app field "Customer name" with "Webship"

Type a value into a field of the app (found by its label).

```gherkin
When I fill in the app field "Customer name" with "Webship"
When we fill in the app field "Customer name" with "Alpha"
And I fill in the app field "Customer name" with ""
When I fill in the app field "Name" with "Webship"
When fill in the app field "Customer name" with "Webship"
```

Pattern: `/^(I |we )*fill in the app field "([^"]*)" with "([^"]*)"$/`

### Then the app field "Customer name" should contain "Webship"

A field of the app holds this value.

```gherkin
Then the app field "Customer name" should contain "Webship"
And the app field "Customer name" should contain ""
Then the app field "Name" should contain "Webship"
But the app field "Customer name" should contain "Alpha"
Then the app field "Customer name" should contain "Webship"
```

Pattern: `/^the app field "([^"]*)" should contain "([^"]*)"$/`

### When I press the app button "Say hello"

Press a button of the app by its text (what it runs is the app's: a message, a dialog, a page, a query).

```gherkin
When I press the app button "Say hello"
When I press the app button "Show details"
And we press the app button "Close"
When I press the app button "Confirm"
When press the app button "Say hello"
```

Pattern: `/^(I |we )*press the app button "([^"]*)"$/`

### Then the app should show the message "Hello Webship"

The app shows (or has shown, since the page loaded) a message with this text: the toast of an action such as showAlert. Its kind (success, error, warning, info) may be named too.

```gherkin
Then the app should show the message "Hello Webship"
Then the app should show the success message "Hello Webship"
And the app should show the error message "Could not save"
Then the app should show the message "Hello"
Then the app should show the info message "Saved"
```

Pattern: `/^the app should show the (?:(success|error|warning|info) )?message "([^"]*)"$/`

### Then the app should show the text "Selected: Alpha Supplies"

The app's page shows (or does not show) this text in its widgets (a Text widget's value, bindings evaluated).

```gherkin
Then the app should show the text "Selected: Alpha Supplies"
Then the app should show the text "Chosen status: Shipped"
And the app should not show the text "Chosen status: none"
Then the app should show the text "Orders"
But the app should not show the text "Selected: none"
```

Pattern: `/^the app should( not)? show the text "([^"]*)"$/`

### When I choose "Shipped" in the app select "Status"

Choose an option of a select of the app (found by its label): open it, and pick the option by its text.

```gherkin
When I choose "Shipped" in the app select "Status"
When we choose "Open" in the app select "Status"
And I choose "Closed" in the app select "Status"
When I choose "Shipped" in the app select "State"
When choose "Open" in the app select "Status"
```

Pattern: `/^(I |we )*choose "([^"]*)" in the app select "([^"]*)"$/`

### Then the app select "Status" should show "Shipped"

A select of the app shows this option as chosen (or its placeholder).

```gherkin
Then the app select "Status" should show "Shipped"
Then the app select "Status" should show "Choose a status"
And the app select "Status" should show "Open"
Then the app select "State" should show "Closed"
Then the app select "Status" should show "Shipped"
```

Pattern: `/^the app select "([^"]*)" should show "([^"]*)"$/`

### When I search the app table for "Beta"

Type into the search box of the app's table (it filters its rows).

```gherkin
When I search the app table for "Beta"
When we search the app table for "Shipped"
And I search the app table for ""
When I search the app table for "nothing like this"
When search the app table for "Alpha"
```

Pattern: `/^(I |we )*search the app table for "([^"]*)"$/`

### Then the app table should show 5 rows

The app's table shows this many rows (after its search, on its page).

```gherkin
Then the app table should show 5 rows
Then the app table should show 1 row
And the app table should show 0 rows
Then the app table should show 2 rows
But the app table should show 5 rows
```

Pattern: `/^the app table should show (\d+) rows?$/`

### Then the app table should show a row with "Beta Foods"

The app's table shows (or does not show) a row with a cell of this text.

```gherkin
Then the app table should show a row with "Beta Foods"
Then the app table should not show a row with "Alpha Supplies"
And the app table should show a row with "Shipped"
But the app table should not show a row with "Zeta"
Then the app table should show a row with "Delta Books"
```

Pattern: `/^the app table should( not)? show a row with "([^"]*)"$/`

### When I select the app table row with "Gamma Tools"

Select the row of the app's table that has a cell of this text (a click on the cell, as a person does).

```gherkin
When I select the app table row with "Gamma Tools"
When we select the app table row with "Beta Foods"
And I select the app table row with "4"
When I select the app table row with "Delta Books"
When select the app table row with "Alpha Supplies"
```

Pattern: `/^(I |we )*select the app table row with "([^"]*)"$/`

### Then the selected app table row should have "Gamma Tools"

The selected row of the app's table has a cell of this text.

```gherkin
Then the selected app table row should have "Gamma Tools"
And the selected app table row should have "Open"
Then the selected app table row should have "Alpha Supplies"
But the selected app table row should have "3"
Then the selected app table row should have "Beta Foods"
```

Pattern: `/^the selected app table row should have "([^"]*)"$/`

### When I sort the app table by "total"

Sort the app's table by a column: a click on the column's header (each click turns the order round).

```gherkin
When I sort the app table by "total"
When we sort the app table by "customer"
And I sort the app table by "id"
When I sort the app table by "status"
When sort the app table by "total"
```

Pattern: `/^(I |we )*sort the app table by "([^"]*)"$/`

### Then the app table column "total" should read "300, 150, 120, 80, 45"

A column of the app's table reads these values from the top down (comma-separated), as the table shows them now.

```gherkin
Then the app table column "total" should read "300, 150, 120, 80, 45"
Then the app table column "customer" should read "Beta Foods"
And the app table column "id" should read "1, 2, 3, 4, 5"
Then the app table column "status" should read "Open, Shipped, Open, Closed, Shipped"
Then the app table column "total" should read "45, 80, 120, 150, 300"
```

Pattern: `/^the app table column "([^"]*)" should read "([^"]*)"$/`

### Then the app should show the dialog "Order details"

The app shows (or no longer shows) a dialog, by a text it holds (its title).

```gherkin
Then the app should show the dialog "Order details"
Then the app should not show the dialog "Order details"
And the app should show the dialog "Order 4 for Delta Books"
But the app should not show the dialog "Order details"
Then the app should show the dialog "Order details"
```

Pattern: `/^the app should( not)? show the dialog "([^"]*)"$/`

### When I go to the app page "About"

Go to a page of the deployed app by its name, through the app's own page tabs.

```gherkin
When I go to the app page "About"
When we go to the app page "Orders"
And I go to the app page "About"
Then I go to the app page "Orders"
When go to the app page "About"
```

Pattern: `/^(I |we )*go to the app page "([^"]*)"$/`

### Then the app page "About" should be open

The page of the deployed app open now is this one (its tab is the active one).

```gherkin
Then the app page "About" should be open
Then the app page "Orders" should be open
And the app page "About" should be open
But the app page "Orders" should be open
Then the app page "About" should be open
```

Pattern: `/^the app page "([^"]*)" should be open$/`

### Then the site should deny the page

The site refused the page: its "page not found" answer, which it gives for a page the account may not open too.

```gherkin
Then the site should deny the page
And the site should deny the page
Then the site should deny the page
But the site should deny the page
Then the site should deny the page
```

Pattern: `/^the site should deny the page$/`

### When I open the editor of this app

Open the editor of the deployed app that is open now, by its address (the app's address and /edit): what a person does who has the address. The site opens it, or denies it.

```gherkin
When I open the editor of this app
When we open the editor of this app
And I open the editor of this app
Then I open the editor of this app
When open the editor of this app
```

Pattern: `/^(I |we )*open the editor of this app$/`

### When I add the "Input" widget to the page

Add a widget from the list of UI elements onto the canvas (dragged there, as a person does), by the name the list shows. The editor selects the new widget.

```gherkin
When I add the "Input" widget to the page
When I add the "Button" widget to the page
And we add the "Text" widget to the page
When I add the "Table" widget to the page
When add the "Select" widget to the page
```

Pattern: `/^(I |we )*add the "([^"]*)" widget to the page$/`

### When I name the widget "NameInput"

Give the selected widget a name (its name at the top of the property pane). Bindings and actions use the name.

```gherkin
When I name the widget "NameInput"
When I name the widget "GreetButton"
And we name the widget "GreetingText"
Then I name the widget "OrdersTable"
When name the widget "NameInput"
```

Pattern: `/^(I |we )*name the widget "([^"]*)"$/`

### When I select the widget "NameInput"

Select a widget of the page by its name (in the list of the page's UI elements); the property pane shows it.

```gherkin
When I select the widget "NameInput"
When I select the widget "Button1"
And we select the widget "GreetingText"
Given I select the widget "Input1"
When select the widget "NameInput"
```

Pattern: `/^(I |we )*select the widget "([^"]*)"$/`

### When I set the "Text" property to "Customer name"

Set a property (or an event) of the selected widget, by the label the property pane shows, to a value: plain text, a binding ({{ NameInput.text }}) or an action ({{ showAlert('Hello', 'success') }}). The editor saves the page.

```gherkin
When I set the "Text" property to "Customer name"
When I set the "Label" property to "Say hello"
And I set the "onClick" property to "{{showAlert('Hello ' + NameInput.text, 'success')}}"
When we set the "Placeholder" property to "Type a name"
When set the "Text" property to "Hello {{NameInput.text}}"
```

Pattern: `/^(I |we )*set the "([^"]*)" property to "([^"]*)"$/`

### Then the "Text" property should be "Customer name"

A property of the selected widget holds this value (its code field, as typed).

```gherkin
Then the "Text" property should be "Customer name"
Then the "Label" property should be "Say hello"
And the "onClick" property should be "{{showAlert('Hello ' + NameInput.text, 'success')}}"
Then the "Placeholder" property should be "Type a name"
And the "Text" property should be "Hello {{NameInput.text}}"
```

Pattern: `/^the "([^"]*)" property should be "([^"]*)"$/`

### Then the page should have the widget "NameInput"

The canvas of the editor has (or has not) a widget of this name.

```gherkin
Then the page should have the widget "NameInput"
Then the page should not have the widget "Input1"
And the page should have the widget "GreetButton"
But the page should not have the widget "GreetButton"
Then the page should have the widget "Text1"
```

Pattern: `/^the page should( not)? have the widget "([^"]*)"$/`

### Then the page should show "Customer name"

The canvas of the editor shows this text (a label, a button's text, a Text widget's value, as evaluated).

```gherkin
Then the page should show "Customer name"
Then the page should show "Say hello"
And the page should show "Hello"
Then the page should not show "Submit"
But the page should not show "Label"
```

Pattern: `/^the page should( not)? show "([^"]*)"$/`

### When I delete the widget "NameInput"

Delete a widget of the page (select it, then its delete button in the property pane). The editor saves the page.

```gherkin
When I delete the widget "NameInput"
When I delete the widget "Button1"
And we delete the widget "GreetingText"
Then I delete the widget "Input1"
When delete the widget "NameInput"
```

Pattern: `/^(I |we )*delete the widget "([^"]*)"$/`

### When I add a blank page to the app

Add a blank page to the app (the list of pages, its add button, "New blank page"); the editor opens it.

```gherkin
When I add a blank page to the app
When we add a blank page to the app
And I add a blank page to the app
Then I add a blank page to the app
When add a blank page to the app
```

Pattern: `/^(I |we )*add a blank page to the app$/`

### Then the app should have the page "Page2"

The app has (or has not) a page of this name in the editor's list of pages.

```gherkin
Then the app should have the page "Page2"
Then the app should not have the page "Page3"
And the app should have the page "Page1"
But the app should not have the page "Page2"
Then the app should have the page "Page1"
```

Pattern: `/^the app should( not)? have the page "([^"]*)"$/`

### When I deploy the app

Deploy the app (the editor's "Deploy" button), wait until the site has published it, and open the deployed app in this tab (the editor opens it in a new one; that one is closed).

```gherkin
When I deploy the app
When we deploy the app
And I deploy the app
Then I deploy the app
When deploy the app
```

Pattern: `/^(I |we )*deploy the app$/`

### When I go to the list of workspaces

Open the list of workspaces and apps (the home page of a signed-in account).

```gherkin
When I go to the list of workspaces
When we go to the list of workspaces
Given I go to the list of workspaces
And I go to the list of workspaces
When go to the list of workspaces
```

Pattern: `/^(I |we )*go to the list of workspaces$/`

### When I open the workspace "Webship"

Open a workspace of the signed-in account on the list of apps, by its name.

```gherkin
When I open the workspace "Webship"
When we open the workspace "Webship"
Given I open the workspace "Webship test space"
And I open the workspace "Webship"
When open the workspace "Webship"
```

Pattern: `/^(I |we )*open the workspace "([^"]*)"$/`

### Then the workspaces should include "Webship"

The list of workspaces has (or has not) a workspace of this name.

```gherkin
Then the workspaces should include "Webship"
Then the workspaces should not include "Webship test space"
And the workspaces should include "Webship test renamed"
But the workspaces should not include "Sales"
Then the workspaces should include "Webship"
```

Pattern: `/^the workspaces should( not)? include "([^"]*)"$/`

### Then the workspace "Webship" should list the app "Webship Orders"

The open workspace lists (or does not list) an app of this name.

```gherkin
Then the workspace "Webship" should list the app "Webship Orders"
Then the workspace "Webship" should not list the app "Webship test app"
And the workspace "Webship" should list the app "Webship test app"
But the workspace "Webship" should not list the app "Sales"
Then the workspace "Webship test space" should list the app "Webship test app"
```

Pattern: `/^the workspace "([^"]*)" should( not)? list the app "([^"]*)"$/`

### Then I should be able to edit the app "Webship Orders" in the workspace "Webship"

The account may (or may not) edit an app of the open workspace: its card offers "Edit" when the pointer is over it, or only "Launch".

```gherkin
Then I should be able to edit the app "Webship Orders" in the workspace "Webship"
Then I should not be able to edit the app "Webship Orders" in the workspace "Webship"
And we should be able to edit the app "Webship Orders" in the workspace "Webship"
But I should not be able to edit the app "Webship Orders" in the workspace "Webship"
Then I should be able to edit the app "Webship test app" in the workspace "Webship"
```

Pattern: `/^(I |we )*should( not)? be able to edit the app "([^"]*)" in the workspace "([^"]*)"$/`

### Then I should be able to create apps in the workspace "Webship"

The account may (or may not) create apps in the open workspace: its "Create new" button is there or not.

```gherkin
Then I should be able to create apps in the workspace "Webship"
Then I should not be able to create apps in the workspace "Webship"
And we should be able to create apps in the workspace "Webship"
But I should not be able to create apps in the workspace "Webship"
Then I should be able to create apps in the workspace "Webship test space"
```

Pattern: `/^(I |we )*should( not)? be able to create apps in the workspace "([^"]*)"$/`

### When I create the app "Webship test app" in the workspace "Webship"

Create an app in a workspace (its "Create new" menu, "Application"), give it a name in the editor that opens, and stay in the editor. The app is removed after the scenario.

```gherkin
When I create the app "Webship test app" in the workspace "Webship"
When we create the app "Webship test editor" in the workspace "Webship"
And I create the app "Webship test app" in the workspace "Webship test space"
Given I create the app "Webship test deploy" in the workspace "Webship"
When create the app "Webship test app" in the workspace "Webship"
```

Pattern: `/^(I |we )*create the app "([^"]*)" in the workspace "([^"]*)"$/`

### When I delete the app "Webship test app" from the workspace "Webship"

Delete an app of a workspace from its card's menu ("Delete", then "Are you sure?").

```gherkin
When I delete the app "Webship test app" from the workspace "Webship"
When we delete the app "Webship test editor" from the workspace "Webship"
And I delete the app "Webship test app" from the workspace "Webship test space"
Then I delete the app "Webship test deploy" from the workspace "Webship"
When delete the app "Webship test app" from the workspace "Webship"
```

Pattern: `/^(I |we )*delete the app "([^"]*)" from the workspace "([^"]*)"$/`

### When I create the workspace "Webship test space"

Create a workspace (the button beside "Workspaces"), and name it through its menu. The workspace is removed after the scenario.

```gherkin
When I create the workspace "Webship test space"
When we create the workspace "Webship test team"
And I create the workspace "Webship test space"
Given I create the workspace "Webship test space"
When create the workspace "Webship test space"
```

Pattern: `/^(I |we )*create the workspace "([^"]*)"$/`

### When I rename the workspace "Webship test space" to "Webship test renamed"

Rename a workspace through its menu. A workspace a scenario renames is removed after it under both names.

```gherkin
When I rename the workspace "Webship test space" to "Webship test renamed"
When we rename the workspace "Webship test space" to "Webship test team"
And I rename the workspace "Webship test team" to "Webship test space"
Then I rename the workspace "Webship test space" to "Webship test renamed"
When rename the workspace "Webship test space" to "Webship test renamed"
```

Pattern: `/^(I |we )*rename the workspace "([^"]*)" to "([^"]*)"$/`

### When I delete the workspace "Webship test space"

Delete a workspace through its menu ("Delete workspace", then "Are you sure?"). The site offers it for a workspace without apps only.

```gherkin
When I delete the workspace "Webship test space"
When we delete the workspace "Webship test renamed"
And I delete the workspace "Webship test space"
Then I delete the workspace "Webship test team"
When delete the workspace "Webship test space"
```

Pattern: `/^(I |we )*delete the workspace "([^"]*)"$/`

### When I search the apps for "Orders"

Type into the search box at the top of the list of workspaces.

```gherkin
When I search the apps for "Orders"
When we search the apps for "Webship"
And I search the apps for "Orders"
When I search the apps for "nothing like this"
When search the apps for "Orders"
```

Pattern: `/^(I |we )*search the apps for "([^"]*)"$/`

### Then the search should offer the app "Webship Orders"

The search's results (the list under the search box) offer, or do not offer, an app of this name.

```gherkin
Then the search should offer the app "Webship Orders"
Then the search should not offer the app "Webship Orders"
And the search should offer the app "Webship Orders"
But the search should not offer the app "Sales"
Then the search should offer the app "Webship Orders"
```

Pattern: `/^the search should( not)? offer the app "([^"]*)"$/`

### When I launch the app "Webship Orders" from the workspace "Webship"

Open an app of a workspace from its card: "Launch" opens the deployed app, "Edit" the editor.

```gherkin
When I launch the app "Webship Orders" from the workspace "Webship"
When I edit the app "Webship Orders" from the workspace "Webship"
And we launch the app "Webship Orders" from the workspace "Webship"
Given I launch the app "Webship Orders" from the workspace "Webship"
When edit the app "Webship test app" from the workspace "Webship"
```

Pattern: `/^(I |we )*(launch|edit) the app "([^"]*)" from the workspace "([^"]*)"$/`

### When I open the members of the workspace "Webship"

Open the members of a workspace (its menu, "Members").

```gherkin
When I open the members of the workspace "Webship"
When we open the members of the workspace "Webship"
And I open the members of the workspace "Webship"
Given I open the members of the workspace "Webship test space"
When open the members of the workspace "Webship"
```

Pattern: `/^(I |we )*open the members of the workspace "([^"]*)"$/`

### Then the member "developer" should have the role "Developer"

The members page lists this account (an email address, or a handle of the users registry) with this role.

```gherkin
Then the member "developer" should have the role "Developer"
Then the member "viewer" should have the role "App Viewer"
And the member "administrator" should have the role "Administrator"
Then the member "developer@example.com" should have the role "Developer"
And the member "viewer@example.com" should have the role "App Viewer"
```

Pattern: `/^the member "([^"]*)" should have the role "([^"]*)"$/`

### When I invite "not-an-email" to the workspace "Webship"

Invite an address to a workspace (its "Share" button) and send the invitation, for the dialog's refusals; a suite never invites an address that would make a new account.

```gherkin
When I invite "not-an-email" to the workspace "Webship"
When we invite "nobody" to the workspace "Webship"
And I invite "someone@" to the workspace "Webship"
When I invite "a b c" to the workspace "Webship"
When invite "not-an-email" to the workspace "Webship"
```

Pattern: `/^(I |we )*invite "([^"]*)" to the workspace "([^"]*)"$/`

### Then the invitation should be refused with "Invalid email address(es) found"

The invitation dialog refused, and says so with this message.

```gherkin
Then the invitation should be refused with "Invalid email address(es) found"
And the invitation should be refused with "Invalid email address"
Then the invitation should be refused with "Invalid email address(es) found"
But the invitation should be refused with "Invalid"
Then the invitation should be refused with "found"
```

Pattern: `/^the invitation should be refused with "([^"]*)"$/`

### Given I am a logged in user with the "administrator" user

Log in with an account of the users registry in cucumber.js (`worldParameters.users`), by its handle, and make sure the session is that account's. The first time in a run the account goes through the sign-in form; after that its session is put back.

```gherkin
Given I am a logged in user with the "administrator" user
Given I am a logged in user with the "developer" user
Given we are a logged in user with the "viewer" user
And I am a logged in user with the "developer" user
When I am a logged in user with the "administrator" user
```

Pattern: `/^(I am|we are) a logged in user with the "([^"]*)" user$/`

### When I log in with the "developer" user

Log in through the sign-in form with the email address and the password of an account of the users registry, and assert nothing: the step to use when the scenario is about the sign-in itself.

```gherkin
When I log in with the "developer" user
When I log in with the "viewer" user
When we log in with the "administrator" user
And I log in with the "developer" user
When log in with the "viewer" user
```

Pattern: `/^(I |we )*log in with the "([^"]*)" user$/`

### When I log in as "nobody@example.com" with the password "not-the-right-one"

Fill in the sign-in form with an email address and a password as typed in the step, and send it. It asserts nothing. The site suspends an address for a day after a few refused sign-ins (even one it does not have): for a refusal a suite runs again and again, use "I log in as an unknown account with the password ...".

```gherkin
When I log in as "nobody@example.com" with the password "not-the-right-one"
When I log in as "nobody@example.org" with the password "whatever1"
When we log in as "someone@example.com" with the password "wrong-password"
And I log in as "nobody@example.com" with the password "x1234567"
When log in as "nobody@example.com" with the password "nope12345"
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the password "([^"]*)"$/`

### When I log in as an unknown account with the password "not-the-right-one"

Fill in the sign-in form with an address the site does not have, new for each run (nobody-<time>@example.com), and a password as typed, and send it. It asserts nothing. The site suspends an address for a day after a few refused sign-ins, even one it does not have, so a suite that runs again and again refuses a new address each time.

```gherkin
When I log in as an unknown account with the password "not-the-right-one"
When we log in as an unknown account with the password "whatever1"
And I log in as an unknown account with the password "wrong-password"
When log in as an unknown account with the password "x1234567"
When I log in as an unknown account with the password "nope12345"
```

Pattern: `/^(I |we )*log in as an unknown account with the password "([^"]*)"$/`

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

### Then the login should be refused with "It looks like you may have entered incorrect/invalid credentials."

The sign-in form (or the sign-up form) refused, and says so with this message.

```gherkin
Then the login should be refused with "It looks like you may have entered incorrect/invalid credentials."
Then the login should be refused with "incorrect/invalid credentials"
And the login should be refused with "Please try again or reset password using the button below."
Then the sign-up should be refused with "There is already an account registered with this email"
And the sign-up should be refused with "Please sign in instead"
```

Pattern: `/^the (login|sign-up) should be refused with "([^"]*)"$/`

### Then I should see the sign-in form

The page shows the sign-in form.

```gherkin
Then I should see the sign-in form
Then we should see the sign-in form
And I should see the sign-in form
Then I should not see the sign-in form
And we should not see the sign-in form
```

Pattern: `/^(I |we )*should( not)? see the sign-in form$/`

### Then I should be logged in as "developer"

The site knows the browser's session as this account of the users registry (asked from its API), or as nobody.

```gherkin
Then I should be logged in as "developer"
Then we should be logged in as "administrator"
And I should be logged in as "viewer"
Then I should be logged in as "administrator"
And we should be logged in as "developer"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

### Then I should not be logged in

The site knows the browser's session as nobody: a visitor.

```gherkin
Then I should not be logged in
Then we should not be logged in
And I should not be logged in
Then I should not be logged in
And we should not be logged in
```

Pattern: `/^(I |we )*should not be logged in$/`

### When I sign out

Sign out through the account menu (the avatar at the top of the list of workspaces), and wait for the sign-in form.

```gherkin
When I sign out
When we sign out
And I sign out
Then I sign out
When sign out
```

Pattern: `/^(I |we )*sign out$/`

### When I sign up as "developer@example.com" with the password "another-one-1"

Fill in the sign-up form with an email address and a password, and send it. It asserts nothing. A suite only sends what the form refuses (an address of an account the build made), never a sign-up that makes a new account.

```gherkin
When I sign up as "developer@example.com" with the password "another-one-1"
When we sign up as "viewer@example.com" with the password "another-one-1"
And I sign up as "administrator@example.com" with the password "x1234567"
When sign up as "developer@example.com" with the password "nope12345"
When I sign up as "viewer@example.com" with the password "whatever1"
```

Pattern: `/^(I |we )*sign up as "([^"]*)" with the password "([^"]*)"$/`

### When I type "not-an-email" and the password "short" into the sign-up form

Type an email address and a password into the sign-up form without sending it, for the form's own checks (a button that stays disabled, a field's message).

```gherkin
When I type "not-an-email" and the password "short" into the sign-up form
When we type "nobody" and the password "x" into the sign-up form
And I type "someone@" and the password "12" into the sign-up form
When type "a@b" and the password "abc" into the sign-up form
When I type "" and the password "" into the sign-up form
```

Pattern: `/^(I |we )*type "([^"]*)" and the password "([^"]*)" into the sign-up form$/`

### Then the sign-up button should be disabled

The button of the sign-in or the sign-up form is enabled (the form would send) or disabled.

```gherkin
Then the sign-up button should be disabled
Then the sign-up button should be enabled
And the sign-in button should be disabled
Then the sign-in button should be enabled
And the sign-up button should be disabled
```

Pattern: `/^the (sign-up|sign-in) button should be (enabled|disabled)$/`

### When I open the admin settings

Open the admin settings of the instance (its general settings), as the signed-in account.

```gherkin
When I open the admin settings
When we open the admin settings
And I open the admin settings
Given I open the admin settings
When open the admin settings
```

Pattern: `/^(I |we )*open the admin settings$/`

### Then the admin settings should offer "General"

The admin settings are open, and offer this setting group in their side list (or they are not open: the site sent the account back to its workspaces).

```gherkin
Then the admin settings should offer "General"
Then the admin settings should offer "Authentication"
And the admin settings should offer "Configuration"
Then the admin settings should offer "Email"
And the admin settings should offer "User settings"
```

Pattern: `/^the admin settings should offer "([^"]*)"$/`

### Then the admin settings should be refused

The site refused the admin settings: it sent the account back to its workspaces.

```gherkin
Then the admin settings should be refused
And the admin settings should be refused
Then the admin settings should be refused
But the admin settings should be refused
Then the admin settings should be refused
```

Pattern: `/^the admin settings should be refused$/`
