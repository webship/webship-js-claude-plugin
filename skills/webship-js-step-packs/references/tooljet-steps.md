# @webship-js/tooljet-steps

> Source: @webship-js/tooljet-steps 2.0.1 (npm, MIT), https://github.com/webship/tooljet-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given I am using the app "Webship Orders"
- When I open the app at "webship-orders"
- When I fill in the app field "Customer name" with "Webship"
- Then the app field "Customer name" should contain "Webship"
- When I press the app button "Say hello"
- Then the app should show the message "Hello Webship"
- Then the app should show the text "Typed: Webship"
- When I choose "Shipped" in the app select "Status"
- Then the app select "Status" should show "Shipped"
- When I search the app table for "Beta"
- Then the app table should show 5 rows
- Then the app table should show a row with "Beta Foods"
- When I select the app table row with "Gamma Tools"
- Then the selected app table row should have "Gamma Tools"
- When I sort the app table by "Total"
- Then the app table column "Total" should read "$45.00, $80.00, $120.00, $150.00, $300.00"
- Then the app should show the dialog "Order details"
- When I go to the app page "About"
- Then the app page "About" should be open
- When I open the editor of this app
- Then the site should restrict the app
- Then the app "Webship Orders" should ask to sign in
- When I add the "Input" component to the page
- When I name the component "NameInput"
- When I select the component "NameInput"
- When I set the "Label" property to "Say hello"
- Then the "Label" property should be "Say hello"
- Then the page should have the component "NameInput"
- Then the canvas should show "Say hello"
- When I delete the component "NameInput"
- When I make the "On click" event show the message "Hello {{components.NameInput.value}}"
- When I add the page "Help" to the app
- Then the app should have the page "Help"
- When I save the version "v1"
- When I release the version "v1"
- Then the version "v1" should be released
- When I open the released app
- When I go to the dashboard
- Then the dashboard should list the app "Webship Orders"
- Then I should be able to create apps
- Then I should be able to edit the app "Webship Orders"
- When I create the app "Webship test app"
- When I rename the app "Webship test app" to "Webship test renamed"
- When I delete the app "Webship test app"
- When I search the apps for "Orders"
- Then the search should show the app "Webship Orders"
- When I launch the app "Webship Orders"
- Then the workspaces should include "Webship"
- When I try to create the workspace "Webship"
- Then the workspace should be refused with "Workspace name already exists"
- When I open the users of the workspace
- Then the user "builder" should have the role "Builder"
- Then the user "builder" should be "Active"
- When I search the users for "builder"
- Then the users should include "builder@example.com"
- When I invite "not-an-email" to the workspace
- Then the invitation should be refused with "Email is not valid"
- Given I am a logged in user with the "administrator" user
- When I log in with the "builder" user
- When I log in as "nobody@example.com" with the password "not-the-right-one"
- Given I am not logged in
- Then the login should be refused with "Invalid credentials"
- Then I should see the sign-in form
- Then I should be logged in as "builder"
- Then I should not be logged in
- When I sign out
- Then the account menu should offer "Workspace settings"
- When I open the workspace settings
- Then the workspace settings should be open

Cucumber step definitions for low-code app builders of the open-source ToolJet kind, a pack for webship-js (Playwright and Cucumber): signing in and its refusals, the workspace and its apps, its users and their roles, the app builder (dragging a component onto the canvas, setting its properties, pages, releasing), and a released app (fields, buttons, messages, texts, tables, dialogs and pages). What a scenario makes is removed at its end.

- Install: `npm install --save-dev @webship-js/tooljet-steps`
- npm: https://www.npmjs.com/package/@webship-js/tooljet-steps
- Source: https://github.com/webship/tooljet-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/tooljet-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (69)

### Given I am using the app "Webship Orders"

Open a released app of the workspace of the test app by its name, at its own address, and wait until it has drawn.

```gherkin
Given I am using the app "Webship Orders"
Given we are using the app "Webship Orders"
And I am using the app "Webship test app"
When I am using the app "Webship Orders"
Given I am using the app "Webship Orders"
```

Pattern: `/^(I am|we are) using the app "([^"]*)"$/`

### When I open the app at "webship-orders"

Open a released app by its address (/applications/<address>), whoever the browser is, and wait for what the site shows: the app, its sign-in form, or its refusal.

```gherkin
When I open the app at "webship-orders"
When we open the app at "webship-orders"
And I open the app at "webship-orders/about"
Given I open the app at "webship-orders"
When open the app at "webship-orders"
```

Pattern: `/^(I |we )*open the app at "([^"]*)"$/`

### When I fill in the app field "Customer name" with "Webship"

Type in a field of the app, by its label.

```gherkin
When I fill in the app field "Customer name" with "Webship"
When we fill in the app field "Customer name" with "Ada"
And I fill in the app field "Search" with "Beta"
When I fill in the app field "Customer name" with ""
When fill in the app field "Customer name" with "Webship"
```

Pattern: `/^(I |we )*fill in the app field "([^"]*)" with "([^"]*)"$/`

### Then the app field "Customer name" should contain "Webship"

A field of the app holds this value.

```gherkin
Then the app field "Customer name" should contain "Webship"
Then the app field "Customer name" should contain ""
And the app field "Customer name" should contain "Ada"
Then the app field "Search" should contain "Beta"
And the app field "Customer name" should contain "Webship"
```

Pattern: `/^the app field "([^"]*)" should contain "([^"]*)"$/`

### When I press the app button "Say hello"

Press a button of the app by its text (an open dialog's buttons first).

```gherkin
When I press the app button "Say hello"
When I press the app button "Order details"
And we press the app button "Close"
When I press the app button "Done"
When press the app button "Say hello"
```

Pattern: `/^(I |we )*press the app button "([^"]*)"$/`

### Then the app should show the message "Hello Webship"

The app showed this message (a toast) since its page loaded, or did not. Messages stay a few seconds only: the pack notes each one as it shows.

```gherkin
Then the app should show the message "Hello Webship"
Then the app should show the message "Hello"
And the app should show the message "Hello Ada"
Then the app should not show the message "Hello Nobody"
And the app should not show the message "Error"
```

Pattern: `/^the app should( not)? show the message "([^"]*)"$/`

### Then the app should show the text "Typed: Webship"

The app shows this text (a text component, a label, a dialog's description ...), its bindings evaluated, or does not.

```gherkin
Then the app should show the text "Typed: Webship"
Then the app should show the text "Selected: Gamma Tools"
And the app should not show the text "Typed: Nobody"
Then the app should show the text "Orders of the Webship test app"
And the app should not show the text "Selected: Beta Foods"
```

Pattern: `/^the app should( not)? show the text "([^"]*)"$/`

### When I choose "Shipped" in the app select "Status"

Choose an option in a select of the app, by the select's label and the option's text.

```gherkin
When I choose "Shipped" in the app select "Status"
When we choose "Pending" in the app select "Status"
And I choose "Delivered" in the app select "Status"
When I choose "Shipped" in the app select "Status"
When choose "Pending" in the app select "Status"
```

Pattern: `/^(I |we )*choose "([^"]*)" in the app select "([^"]*)"$/`

### Then the app select "Status" should show "Shipped"

A select of the app shows this option as chosen.

```gherkin
Then the app select "Status" should show "Shipped"
Then the app select "Status" should show "Select an option"
And the app select "Status" should show "Pending"
Then the app select "Status" should show "Delivered"
And the app select "Status" should show "Shipped"
```

Pattern: `/^the app select "([^"]*)" should show "([^"]*)"$/`

### When I search the app table for "Beta"

Type in the search box of the app's table; the rows that match stay.

```gherkin
When I search the app table for "Beta"
When we search the app table for "Shipped"
And I search the app table for "Gamma"
When I search the app table for ""
When search the app table for "nothing like it"
```

Pattern: `/^(I |we )*search the app table for "([^"]*)"$/`

### Then the app table should show 5 rows

The app's table shows this many rows.

```gherkin
Then the app table should show 5 rows
Then the app table should show 1 row
And the app table should show 0 rows
Then the app table should show 2 rows
And the app table should show 5 rows
```

Pattern: `/^the app table should show (\d+) rows?$/`

### Then the app table should show a row with "Beta Foods"

The app's table shows a row with a cell of this text, or does not.

```gherkin
Then the app table should show a row with "Beta Foods"
Then the app table should not show a row with "Beta Foods"
And the app table should show a row with "Gamma Tools"
Then the app table should not show a row with "Omega Shop"
And the app table should show a row with "Shipped"
```

Pattern: `/^the app table should( not)? show a row with "([^"]*)"$/`

### When I select the app table row with "Gamma Tools"

Select the row of the app's table that has a cell of this text (click it).

```gherkin
When I select the app table row with "Gamma Tools"
When we select the app table row with "Beta Foods"
And I select the app table row with "Alpha Books"
When I select the app table row with "Delta Wear"
When select the app table row with "Epsilon Toys"
```

Pattern: `/^(I |we )*select the app table row with "([^"]*)"$/`

### Then the selected app table row should have "Gamma Tools"

The selected row of the app's table has a cell of this text.

```gherkin
Then the selected app table row should have "Gamma Tools"
Then the selected app table row should have "Delivered"
And the selected app table row should have "$300.00"
Then the selected app table row should have "Beta Foods"
And the selected app table row should have "3"
```

Pattern: `/^the selected app table row should have "([^"]*)"$/`

### When I sort the app table by "Total"

Sort the app's table by a column (press its header once; the table sorts ascending first, descending on the second press).

```gherkin
When I sort the app table by "Total"
When we sort the app table by "Customer"
And I sort the app table by "ID"
When I sort the app table by "Status"
When sort the app table by "Total"
```

Pattern: `/^(I |we )*sort the app table by "([^"]*)"$/`

### Then the app table column "Total" should read "$45.00, $80.00, $120.00, $150.00, $300.00"

A column of the app's table reads these values, top to bottom, separated by commas.

```gherkin
Then the app table column "Total" should read "$45.00, $80.00, $120.00, $150.00, $300.00"
Then the app table column "Customer" should read "Alpha Books, Beta Foods, Delta Wear, Epsilon Toys, Gamma Tools"
And the app table column "ID" should read "1, 2, 3, 4, 5"
Then the app table column "Status" should read "Pending"
And the app table column "Total" should read "$300.00, $150.00, $120.00, $80.00, $45.00"
```

Pattern: `/^the app table column "([^"]*)" should read "([^"]*)"$/`

### Then the app should show the dialog "Order details"

The app shows a dialog with this title (or a text it holds), or does not.

```gherkin
Then the app should show the dialog "Order details"
Then the app should not show the dialog "Order details"
And the app should show the dialog "Customer: Gamma Tools"
Then the app should show the dialog "Order details"
And the app should not show the dialog "Delete order"
```

Pattern: `/^the app should( not)? show the dialog "([^"]*)"$/`

### When I go to the app page "About"

Go to a page of the app through its navigation, by the page's name.

```gherkin
When I go to the app page "About"
When we go to the app page "Home"
And I go to the app page "About"
Given I go to the app page "Home"
When go to the app page "About"
```

Pattern: `/^(I |we )*go to the app page "([^"]*)"$/`

### Then the app page "About" should be open

The navigation of the app marks this page as the open one.

```gherkin
Then the app page "About" should be open
Then the app page "Home" should be open
And the app page "About" should be open
Then the app page "Home" should be open
And the app page "About" should be open
```

Pattern: `/^the app page "([^"]*)" should be open$/`

### When I open the editor of this app

Open the editor of the app the browser shows, by its address, as a person who knows it would (an End-user may not).

```gherkin
When I open the editor of this app
When we open the editor of this app
And I open the editor of this app
Then I open the editor of this app
When open the editor of this app
```

Pattern: `/^(I |we )*open the editor of this app$/`

### Then the site should restrict the app

The site restricts the app for this account ("Restricted access"), or the editor opened.

```gherkin
Then the site should restrict the app
Then the site should not restrict the app
And the site should restrict the app
And the site should not restrict the app
Then the site should restrict the app
```

Pattern: `/^the site should( not)? restrict the app$/`

### Then the app "Webship Orders" should ask to sign in

A released app asks a visitor to sign in ("Sign in to application - <name>"), naming the app.

```gherkin
Then the app "Webship Orders" should ask to sign in
And the app "Webship Orders" should ask to sign in
Then the app "Webship test app" should ask to sign in
Then the app "Webship Orders" should ask to sign in
And the app "Webship Orders" should ask to sign in
```

Pattern: `/^the app "([^"]*)" should ask to sign in$/`

### When I add the "Input" component to the page

Add a component from the components panel onto the canvas (dragged there, as a person does), by the name the panel shows. The editor selects the new component.

```gherkin
When I add the "Input" component to the page
When I add the "Button" component to the page
And we add the "Text" component to the page
When I add the "Data Table" component to the page
When add the "Select" component to the page
```

Pattern: `/^(I |we )*add the "([^"]*)" component to the page$/`

### When I name the component "NameInput"

Give the selected component a name (the name at the top of the inspector). Bindings use it: {{components.NameInput.value}}.

```gherkin
When I name the component "NameInput"
When I name the component "GreetButton"
And we name the component "GreetingText"
Then I name the component "OrdersTable"
When name the component "NameInput"
```

Pattern: `/^(I |we )*name the component "([^"]*)"$/`

### When I select the component "NameInput"

Select a component of the open page by its name: the inspector shows it.

```gherkin
When I select the component "NameInput"
When I select the component "GreetButton"
And we select the component "OrdersTable"
Given I select the component "GreetingText"
When select the component "StatusSelect"
```

Pattern: `/^(I |we )*select the component "([^"]*)"$/`

### When I set the "Label" property to "Say hello"

Set a property of the selected component, by the label the inspector shows, to a value: text, or a binding such as {{components.NameInput.value}}. The editor saves it.

```gherkin
When I set the "Label" property to "Say hello"
When I set the "Text" property to "Typed: {{components.NameInput.value}}"
And we set the "Placeholder" property to "Your name"
When I set the "Label" property to "Customer name"
When set the "Default value" property to "Webship"
```

Pattern: `/^(I |we )*set the "([^"]*)" property to "([^"]*)"$/`

### Then the "Label" property should be "Say hello"

A property of the selected component holds this value (as typed: a binding is not evaluated).

```gherkin
Then the "Label" property should be "Say hello"
Then the "Text" property should be "Typed: {{components.NameInput.value}}"
And the "Placeholder" property should be "Your name"
Then the "Label" property should be "Customer name"
And the "Default value" property should be "Webship"
```

Pattern: `/^the "([^"]*)" property should be "([^"]*)"$/`

### Then the page should have the component "NameInput"

The open page of the editor has a component of this name, or does not.

```gherkin
Then the page should have the component "NameInput"
Then the page should not have the component "NameInput"
And the page should have the component "GreetButton"
And the page should not have the component "OldButton"
Then the page should have the component "OrdersTable"
```

Pattern: `/^the page should( not)? have the component "([^"]*)"$/`

### Then the canvas should show "Say hello"

The canvas of the editor shows this text (a component's label or text, bindings evaluated as the editor does).

```gherkin
Then the canvas should show "Say hello"
Then the canvas should show "Customer name"
And the canvas should show "Typed:"
Then the canvas should not show "Say goodbye"
And the canvas should not show "Label"
```

Pattern: `/^the canvas should( not)? show "([^"]*)"$/`

### When I delete the component "NameInput"

Delete a component of the open page by its name (its handle's delete button, then "Delete").

```gherkin
When I delete the component "NameInput"
When we delete the component "GreetButton"
And I delete the component "OrdersTable"
Then I delete the component "button1"
When delete the component "text1"
```

Pattern: `/^(I |we )*delete the component "([^"]*)"$/`

### When I make the "On click" event show the message "Hello {{components.NameInput.value}}"

Give the selected component an event handler that shows a message: the event (as the inspector names it, such as "On click"), the message (text or a binding) and, optionally, its kind (Info, Success, Warning or Error).

```gherkin
When I make the "On click" event show the message "Hello {{components.NameInput.value}}"
When I make the "On click" event show the success message "Saved"
And we make the "On click" event show the warning message "Careful"
When I make the "On click" event show the error message "Refused"
When make the "On click" event show the info message "Hello"
```

Pattern: `/^(I |we )*make the "([^"]*)" event show the (?:(info|success|warning|error) )?message "([^"]*)"$/`

### When I add the page "Help" to the app

Add a page to the app through the pages panel ("New page"), and give it a name.

```gherkin
When I add the page "Help" to the app
When we add the page "About" to the app
And I add the page "Settings" to the app
Given I add the page "Orders" to the app
When add the page "Help" to the app
```

Pattern: `/^(I |we )*add the page "([^"]*)" to the app$/`

### Then the app should have the page "Help"

The pages panel of the editor lists this page, or does not.

```gherkin
Then the app should have the page "Help"
Then the app should not have the page "Help"
And the app should have the page "Home"
Then the app should have the page "About"
And the app should not have the page "Settings"
```

Pattern: `/^the app should( not)? have the page "([^"]*)"$/`

### When I save the version "v1"

Save the draft version of the app under a name ("Save version" in the version menu): a saved version is locked, and may be released.

```gherkin
When I save the version "v1"
When we save the version "v2"
And I save the version "v1"
Then I save the version "release-1"
When save the version "v1"
```

Pattern: `/^(I |we )*save the version "([^"]*)"$/`

### When I release the version "v1"

Release a saved version of the app ("Release" in the version menu, then "Yes"): the released app shows it.

```gherkin
When I release the version "v1"
When we release the version "v2"
And I release the version "v1"
Then I release the version "release-1"
When release the version "v1"
```

Pattern: `/^(I |we )*release the version "([^"]*)"$/`

### Then the version "v1" should be released

The version menu marks this version as the released one.

```gherkin
Then the version "v1" should be released
Then the version "v2" should be released
And the version "v1" should be released
Then the version "release-1" should be released
And the version "v1" should be released
```

Pattern: `/^the version "([^"]*)" should be released$/`

### When I open the released app

Leave the editor for the released app, in this tab (/applications/<the app's address>).

```gherkin
When I open the released app
When we open the released app
And I open the released app
Then I open the released app
When open the released app
```

Pattern: `/^(I |we )*open the released app$/`

### When I go to the dashboard

Open the dashboard: the apps of the workspace of the test app (worldParameters.workspace).

```gherkin
When I go to the dashboard
When we go to the dashboard
Given I go to the dashboard
And I go to the dashboard
When go to the dashboard
```

Pattern: `/^(I |we )*go to the dashboard$/`

### Then the dashboard should list the app "Webship Orders"

The dashboard lists this app, or does not.

```gherkin
Then the dashboard should list the app "Webship Orders"
Then the dashboard should not list the app "Webship test app"
And the dashboard should list the app "Webship test app"
Then the dashboard should not list the app "Nothing like it"
And the dashboard should list the app "Webship Orders"
```

Pattern: `/^the dashboard should( not)? list the app "([^"]*)"$/`

### Then I should be able to create apps

The dashboard offers "Create an app" to the account, or does not: a Builder and an Admin may create apps, an End-user may not.

```gherkin
Then I should be able to create apps
Then I should not be able to create apps
And we should be able to create apps
And I should not be able to create apps
Then we should not be able to create apps
```

Pattern: `/^(I |we )*should( not)? be able to create apps$/`

### Then I should be able to edit the app "Webship Orders"

An app's card offers "Edit" to the account, or only "Launch".

```gherkin
Then I should be able to edit the app "Webship Orders"
Then I should not be able to edit the app "Webship Orders"
And we should be able to edit the app "Webship test app"
And I should not be able to edit the app "Webship Orders"
Then we should be able to edit the app "Webship Orders"
```

Pattern: `/^(I |we )*should( not)? be able to edit the app "([^"]*)"$/`

### When I create the app "Webship test app"

Create an app through "Create an app" on the dashboard, and wait for its editor. The app is removed at the end of the scenario: name it "Webship test ...".

```gherkin
When I create the app "Webship test app"
When we create the app "Webship test orders"
And I create the app "Webship test form"
Given I create the app "Webship test app"
When create the app "Webship test page"
```

Pattern: `/^(I |we )*create the app "([^"]*)"$/`

### When I rename the app "Webship test app" to "Webship test renamed"

Rename an app through its card's menu ("Rename app").

```gherkin
When I rename the app "Webship test app" to "Webship test renamed"
When we rename the app "Webship test app" to "Webship test orders"
And I rename the app "Webship test one" to "Webship test two"
Then I rename the app "Webship test app" to "Webship test app 2"
When rename the app "Webship test app" to "Webship test renamed"
```

Pattern: `/^(I |we )*rename the app "([^"]*)" to "([^"]*)"$/`

### When I delete the app "Webship test app"

Delete an app through its card's menu ("Delete app", then "Yes").

```gherkin
When I delete the app "Webship test app"
When we delete the app "Webship test renamed"
And I delete the app "Webship test orders"
Then I delete the app "Webship test app"
When delete the app "Webship test app"
```

Pattern: `/^(I |we )*delete the app "([^"]*)"$/`

### When I search the apps for "Orders"

Type in the search box of the dashboard; the cards that match stay.

```gherkin
When I search the apps for "Orders"
When we search the apps for "Webship"
And I search the apps for "test"
When I search the apps for "nothing like it"
When search the apps for "Orders"
```

Pattern: `/^(I |we )*search the apps for "([^"]*)"$/`

### Then the search should show the app "Webship Orders"

The search of the dashboard shows this app, or does not.

```gherkin
Then the search should show the app "Webship Orders"
Then the search should not show the app "Webship Orders"
And the search should show the app "Webship test app"
And the search should not show the app "Webship test app"
Then the search should show the app "Webship Orders"
```

Pattern: `/^the search should( not)? show the app "([^"]*)"$/`

### When I launch the app "Webship Orders"

Open an app from its card: "Launch" (the released app; the site opens it in a new tab, which the step follows in this one) or "Edit" (the editor).

```gherkin
When I launch the app "Webship Orders"
When I edit the app "Webship test app"
And we launch the app "Webship Orders"
And I edit the app "Webship Orders"
When launch the app "Webship Orders"
```

Pattern: `/^(I |we )*(launch|edit) the app "([^"]*)"$/`

### Then the workspaces should include "Webship"

The workspace switcher (at the foot of the side bar) lists this workspace of the account, or does not.

```gherkin
Then the workspaces should include "Webship"
Then the workspaces should not include "Nothing like it"
And the workspaces should include "Webship"
And the workspaces should not include "Webship test space"
Then the workspaces should include "Webship"
```

Pattern: `/^the workspaces should( not)? include "([^"]*)"$/`

### When I try to create the workspace "Webship"

Fill in the "Create workspace" dialog of the workspace switcher with a name, and stop there: a suite never creates a workspace (the site does not let its Admin remove one again). Use it for the dialog's refusals.

```gherkin
When I try to create the workspace "Webship"
When we try to create the workspace "Webship"
And I try to create the workspace "Webship"
When I try to create the workspace "webship"
When try to create the workspace "Webship"
```

Pattern: `/^(I |we )*try to create the workspace "([^"]*)"$/`

### Then the workspace should be refused with "Workspace name already exists"

The "Create workspace" dialog refuses what it was given with this message, and keeps its button off.

```gherkin
Then the workspace should be refused with "Workspace name already exists"
Then the workspace should be refused with "Workspace slug already exists"
And the workspace should be refused with "already exists"
Then the workspace should be refused with "Workspace name already exists"
And the workspace should be refused with "Workspace slug already exists"
```

Pattern: `/^the workspace should be refused with "([^"]*)"$/`

### When I open the users of the workspace

Open the users of the workspace (Workspace settings, Users): only an Admin may.

```gherkin
When I open the users of the workspace
When we open the users of the workspace
And I open the users of the workspace
Given I open the users of the workspace
When open the users of the workspace
```

Pattern: `/^(I |we )*open the users of the workspace$/`

### Then the user "builder" should have the role "Builder"

A user of the workspace (an account of the users registry, by its handle) has this role on the users page: Admin, Builder or End-user.

```gherkin
Then the user "builder" should have the role "Builder"
Then the user "enduser" should have the role "End-user"
And the user "administrator" should have the role "Admin"
Then the user "builder" should have the role "Builder"
And the user "enduser" should have the role "End-user"
```

Pattern: `/^the user "([^"]*)" should have the role "([^"]*)"$/`

### Then the user "builder" should be "Active"

A user of the workspace (by handle) has this status on the users page: Active, Invited or Archived.

```gherkin
Then the user "builder" should be "Active"
Then the user "enduser" should be "Active"
And the user "administrator" should be "Active"
Then the user "builder" should be "Active"
And the user "enduser" should be "Active"
```

Pattern: `/^the user "([^"]*)" should be "([^"]*)"$/`

### When I search the users for "builder"

Type in the search box of the users page; the rows that match stay.

```gherkin
When I search the users for "builder"
When we search the users for "example.com"
And I search the users for "End user"
When I search the users for "nobody"
When search the users for "administrator"
```

Pattern: `/^(I |we )*search the users for "([^"]*)"$/`

### Then the users should include "builder@example.com"

The users page lists this address, or does not (after a search, for one).

```gherkin
Then the users should include "builder@example.com"
Then the users should not include "enduser@example.com"
And the users should include "administrator@example.com"
And the users should not include "nobody@example.com"
Then the users should include "enduser@example.com"
```

Pattern: `/^the users should( not)? include "([^"]*)"$/`

### When I invite "not-an-email" to the workspace

Fill in "Add users" ("Invite with email") with a name and an address, and send it. A suite invites nobody for real: use it for the refusals (an address that is not one, an address the workspace has already).

```gherkin
When I invite "not-an-email" to the workspace
When I invite "builder@example.com" to the workspace
And we invite "not-an-email" to the workspace
When I invite "enduser@example.com" to the workspace
When invite "nobody at example" to the workspace
```

Pattern: `/^(I |we )*invite "([^"]*)" to the workspace$/`

### Then the invitation should be refused with "Email is not valid"

"Add users" refused the invitation with this message: under the address field, or in the site's dialog (a taken address: "Duplicate email found ..."). The step closes what is open.

```gherkin
Then the invitation should be refused with "Email is not valid"
Then the invitation should be refused with "Duplicate email found"
And the invitation should be refused with "Please provide a unique email address"
Then the invitation should be refused with "not valid"
And the invitation should be refused with "Duplicate email"
```

Pattern: `/^the invitation should be refused with "([^"]*)"$/`

### Given I am a logged in user with the "administrator" user

Log in with an account of the users registry in cucumber.js (`worldParameters.users`), by its handle, and make sure the session is that account's. The first time in a run the account goes through the sign-in form; after that its session is put back.

```gherkin
Given I am a logged in user with the "administrator" user
Given I am a logged in user with the "builder" user
Given we are a logged in user with the "enduser" user
And I am a logged in user with the "builder" user
When I am a logged in user with the "administrator" user
```

Pattern: `/^(I am|we are) a logged in user with the "([^"]*)" user$/`

### When I log in with the "builder" user

Log in through the sign-in form with the email address and the password of an account of the users registry, and assert nothing: the step to use when the scenario is about the sign-in itself.

```gherkin
When I log in with the "builder" user
When I log in with the "enduser" user
When we log in with the "administrator" user
And I log in with the "builder" user
When log in with the "enduser" user
```

Pattern: `/^(I |we )*log in with the "([^"]*)" user$/`

### When I log in as "nobody@example.com" with the password "not-the-right-one"

Fill in the sign-in form with an email address and a password as typed in the step, and send it. It asserts nothing.

```gherkin
When I log in as "nobody@example.com" with the password "not-the-right-one"
When I log in as "nobody@example.org" with the password "whatever1"
When we log in as "someone@example.com" with the password "wrong-password"
And I log in as "builder@example.com" with the password "x1234567"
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

### Then the login should be refused with "Invalid credentials"

The sign-in form refused what it was sent, and says so with this message.

```gherkin
Then the login should be refused with "Invalid credentials"
Then the login should be refused with "invalid credentials"
And the login should be refused with "Invalid credentials"
Then the login should be refused with "Invalid"
And the login should be refused with "credentials"
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

### Then I should see the sign-in form

The page shows the sign-in form (the site's, or the one a released app shows to a visitor).

```gherkin
Then I should see the sign-in form
Then we should see the sign-in form
And I should see the sign-in form
Then I should not see the sign-in form
And we should not see the sign-in form
```

Pattern: `/^(I |we )*should( not)? see the sign-in form$/`

### Then I should be logged in as "builder"

The site knows the browser's session as this account of the users registry (asked from its API).

```gherkin
Then I should be logged in as "builder"
Then we should be logged in as "administrator"
And I should be logged in as "enduser"
Then I should be logged in as "administrator"
And we should be logged in as "builder"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

### Then I should not be logged in

The site knows the browser's session as nobody's: a visitor.

```gherkin
Then I should not be logged in
Then we should not be logged in
And I should not be logged in
Then I should not be logged in
And we should not be logged in
```

Pattern: `/^(I |we )*should not be logged in$/`

### When I sign out

Sign out through the account menu (the settings button at the foot of the side bar, then "Logout"), and wait for the sign-in form.

```gherkin
When I sign out
When we sign out
And I sign out
Then I sign out
When sign out
```

Pattern: `/^(I |we )*sign out$/`

### Then the account menu should offer "Workspace settings"

The account menu (the settings button at the foot of the side bar) offers this entry, or does not. An Admin is offered "Workspace settings"; a Builder and an End-user are not.

```gherkin
Then the account menu should offer "Workspace settings"
Then the account menu should not offer "Workspace settings"
And the account menu should offer "Profile settings"
Then the account menu should offer "Logout"
And the account menu should not offer "Workspace settings"
```

Pattern: `/^the account menu should( not)? offer "([^"]*)"$/`

### When I open the workspace settings

Open the settings of the workspace of the test app (its users) by their address, as a person who knows it would.

```gherkin
When I open the workspace settings
When we open the workspace settings
And I open the workspace settings
Given I open the workspace settings
When open the workspace settings
```

Pattern: `/^(I |we )*open the workspace settings$/`

### Then the workspace settings should be open

The workspace settings are open (their side bar lists "Users"), or the site sent the account away from them (back to the dashboard): only an Admin may open them.

```gherkin
Then the workspace settings should be open
Then the workspace settings should be refused
And the workspace settings should be open
And the workspace settings should be refused
Then the workspace settings should be open
```

Pattern: `/^the workspace settings should be (open|refused)$/`
