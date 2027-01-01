# @webship-js/budibase-steps

> Source: @webship-js/budibase-steps 2.0.1 (npm, MIT), https://github.com/webship/budibase-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given I am using the app "Orders"
- Then the app should ask to sign in
- When I fill in the app field "Customer name" with "Webship"
- Then the app field "Customer name" should contain "Webship"
- When I press the app button "Say hello"
- Then the app should show the notification "Hello Webship"
- Then the app should show the text "Status chosen: Shipped"
- When I choose "Shipped" in the app picker "Status"
- Then the app picker "Status" should show "Shipped"
- Then the app table should show 3 rows
- Then the app table should show a row with "Beta Foods"
- Then the app table column "Customer" should read "Alpha Books, Beta Foods, Gamma Tools"
- Then the app should show the dialog "Order details"
- When I close the app dialog
- When I go to the app page "About"
- Then the app navigation should offer "About"
- When I open the app page at "/manage"
- Then the app page "/about" should be open
- When I open the apps portal
- Then the apps portal should list "Orders"
- When I open the app "Orders" from the portal
- When I add the "Button" component to the screen
- When I name the component "SayHello"
- When I select the component "SayHello"
- Then the screen should have the component "SayHello"
- When I set the "Text" setting to "Say hello"
- Then the "Text" setting should be "Say hello"
- When I make "On click" show the notification "Hello Webship"
- Then "On click" should have 1 action
- Then the preview should show "Say hello"
- When I add the screen "/help"
- Then the app should have the screen "/help"
- When I set the app live
- Then the app should be live
- When I publish the workspace
- Then the workspace should be published
- When I open the live app
- When I go to the workspace home
- Then the workspace home should list the app "Orders"
- Then the app "Orders" should be "Live"
- When I create the app "Webship test app"
- When I search the workspace for "Ord"
- Then the workspace home should list "Orders"
- When I edit the app "Orders"
- When I open the people of the workspace
- Then the person "creator" should have the access "Creator"
- When I search the people for "creator"
- Then the people should include "creator@example.com"
- When I try to invite "not-an-email"
- Then the invitation should be refused
- Given I am a logged in user with the "administrator" user
- When I log in with the "creator" user
- When I log in as "nobody@example.com" with the password "not-the-right-one"
- Given I am not logged in
- Then the login should be refused with "Incorrect password"
- Then I should see the sign-in form
- Then I should be logged in as "creator"
- Then I should not be logged in
- When I sign out
- Then the account menu should offer "Log out"
- Then the side bar should offer "Invite users"
- When I open the settings
- Then the settings should offer "People"

Cucumber step definitions for low-code platforms of the open-source Budibase kind, a pack for webship-js (Playwright and Cucumber): signing in and its refusal, the account menu and the settings each role may open, the workspace home and its apps, the people of the organisation and their access, the app builder (screens, components, their settings and actions, setting an app live, publishing) and a published app (fields, pickers, buttons, notifications, texts, its table, dialogs, pages, the navigation of a role, the apps portal). What a scenario makes is removed at its end.

- Install: `npm install --save-dev @webship-js/budibase-steps`
- npm: https://www.npmjs.com/package/@webship-js/budibase-steps
- Source: https://github.com/webship/budibase-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/budibase-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (63)

### Given I am using the app "Orders"

Open a published app of the workspace of the test app at its own address (/app/<workspace>/<app>), by the app's name, and wait until it has drawn its page. A visitor is sent to sign in.

```gherkin
Given I am using the app "Orders"
Given we are using the app "Orders"
And I am using the app "Webship test app"
When I am using the app "Orders"
Given I am using the app "Orders"
```

Pattern: `/^(I am|we are) using the app "([^"]*)"$/`

### Then the app should ask to sign in

A visitor who opens a published app is sent to the sign-in form, and back to the app after signing in.

```gherkin
Then the app should ask to sign in
Then the app should ask to sign in
And the app should ask to sign in
Then the app should ask to sign in
And the app should ask to sign in
```

Pattern: `/^the app should ask to sign in$/`

### When I fill in the app field "Customer name" with "Webship"

Fill in a text field of the app, by its label.

```gherkin
When I fill in the app field "Customer name" with "Webship"
When I fill in the app field "Customer name" with "Alpha Books"
And we fill in the app field "Customer name" with "Webship"
When I fill in the app field "Customer name" with ""
When fill in the app field "Customer name" with "Gamma Tools"
```

Pattern: `/^(I |we )*fill in the app field "([^"]*)" with "([^"]*)"$/`

### Then the app field "Customer name" should contain "Webship"

A text field of the app holds this value.

```gherkin
Then the app field "Customer name" should contain "Webship"
Then the app field "Customer name" should contain ""
And the app field "Customer name" should contain "Alpha Books"
Then the app field "Customer name" should contain "Webship"
And the app field "Customer name" should contain "Gamma Tools"
```

Pattern: `/^the app field "([^"]*)" should contain "([^"]*)"$/`

### When I press the app button "Say hello"

Press a button of the app, by its text (an open dialog's buttons first).

```gherkin
When I press the app button "Say hello"
When I press the app button "Open details"
And we press the app button "Say hello"
When I press the app button "Open details"
When press the app button "Say hello"
```

Pattern: `/^(I |we )*press the app button "([^"]*)"$/`

### Then the app should show the notification "Hello Webship"

The app showed a notification with this text since the page loaded (or did not). A notification shows for a few seconds: the pack notes each one as it shows.

```gherkin
Then the app should show the notification "Hello Webship"
Then the app should show the notification "Hello Alpha Books"
And the app should show the notification "Hello Webship"
Then the app should not show the notification "Hello Nobody"
And the app should not show the notification "Error"
```

Pattern: `/^the app should( not)? show the notification "([^"]*)"$/`

### Then the app should show the text "Status chosen: Shipped"

The page of the app shows a text (or does not), its bindings evaluated.

```gherkin
Then the app should show the text "Status chosen: Shipped"
Then the app should show the text "Webship Orders"
And the app should show the text "A test app of the step pack."
Then the app should not show the text "Manage orders"
And the app should not show the text "{{"
```

Pattern: `/^the app should( not)? show the text "([^"]*)"$/`

### When I choose "Shipped" in the app picker "Status"

Choose an option of a picker of the app (a select), by the picker's label and the option's text.

```gherkin
When I choose "Shipped" in the app picker "Status"
When I choose "New" in the app picker "Status"
And we choose "Shipped" in the app picker "Status"
When I choose "New" in the app picker "Status"
When choose "Shipped" in the app picker "Status"
```

Pattern: `/^(I |we )*choose "([^"]*)" in the app picker "([^"]*)"$/`

### Then the app picker "Status" should show "Shipped"

A picker of the app shows this choice.

```gherkin
Then the app picker "Status" should show "Shipped"
Then the app picker "Status" should show "Choose a status"
And the app picker "Status" should show "New"
Then the app picker "Status" should show "Shipped"
And the app picker "Status" should show "New"
```

Pattern: `/^the app picker "([^"]*)" should show "([^"]*)"$/`

### Then the app table should show 3 rows

The table of the app shows this many rows.

```gherkin
Then the app table should show 3 rows
Then the app table should show 1 row
And the app table should show 3 rows
Then the app table should show 0 rows
And the app table should show 3 rows
```

Pattern: `/^the app table should show (\d+) rows?$/`

### Then the app table should show a row with "Beta Foods"

The table of the app shows a row with a cell of this text (or does not).

```gherkin
Then the app table should show a row with "Beta Foods"
Then the app table should show a row with "Shipped"
And the app table should show a row with "Alpha Books"
Then the app table should not show a row with "Delta Parts"
And the app table should not show a row with "Nobody"
```

Pattern: `/^the app table should( not)? show a row with "([^"]*)"$/`

### Then the app table column "Customer" should read "Alpha Books, Beta Foods, Gamma Tools"

A column of the table of the app reads these values, top to bottom.

```gherkin
Then the app table column "Customer" should read "Alpha Books, Beta Foods, Gamma Tools"
Then the app table column "Status" should read "New, Shipped, New"
And the app table column "Total" should read "45, 120, 80"
Then the app table column "Customer" should read "Alpha Books, Beta Foods, Gamma Tools"
And the app table column "Status" should read "New, Shipped, New"
```

Pattern: `/^the app table column "([^"]*)" should read "([^"]*)"$/`

### Then the app should show the dialog "Order details"

The app shows a dialog (a modal) with this title or text (or does not).

```gherkin
Then the app should show the dialog "Order details"
Then the app should show the dialog "Orders ship within two days."
And the app should show the dialog "Order details"
Then the app should not show the dialog "Order details"
And the app should not show the dialog "Delete order"
```

Pattern: `/^the app should( not)? show the dialog "([^"]*)"$/`

### When I close the app dialog

Close the open dialog of the app (the Escape key, as a person does).

```gherkin
When I close the app dialog
When we close the app dialog
And I close the app dialog
Then I close the app dialog
When close the app dialog
```

Pattern: `/^(I |we )*close the app dialog$/`

### When I go to the app page "About"

Go to a page of the app through its navigation, by the link's text.

```gherkin
When I go to the app page "About"
When I go to the app page "Home"
And we go to the app page "About"
When I go to the app page "Manage"
When go to the app page "Home"
```

Pattern: `/^(I |we )*go to the app page "([^"]*)"$/`

### Then the app navigation should offer "About"

The app's navigation offers a page (or does not): a page of a role the account has not is not offered.

```gherkin
Then the app navigation should offer "About"
Then the app navigation should offer "Manage"
And the app navigation should offer "Home"
Then the app navigation should not offer "Manage"
And the app navigation should not offer "Admin"
```

Pattern: `/^the app navigation should( not)? offer "([^"]*)"$/`

### When I open the app page at "/manage"

Open a page of the app by its address ("/manage"), as a person who types it does.

```gherkin
When I open the app page at "/manage"
When I open the app page at "/about"
And we open the app page at "/manage"
When I open the app page at "/"
When open the app page at "/about"
```

Pattern: `/^(I |we )*open the app page at "([^"]*)"$/`

### Then the app page "/about" should be open

The app shows the page at this address ("/about"); an address the account may not open sends it to the home page ("/").

```gherkin
Then the app page "/about" should be open
Then the app page "/" should be open
And the app page "/manage" should be open
Then the app page "/" should be open
And the app page "/about" should be open
```

Pattern: `/^the app page "([^"]*)" should be open$/`

### When I open the apps portal

Open the apps portal of the site (/apps): the published apps the account may use.

```gherkin
When I open the apps portal
When we open the apps portal
And I open the apps portal
Given I open the apps portal
When open the apps portal
```

Pattern: `/^(I |we )*open the apps portal$/`

### Then the apps portal should list "Orders"

The apps portal lists an app (or does not), by its name.

```gherkin
Then the apps portal should list "Orders"
Then the apps portal should list "Orders"
And the apps portal should list "Orders"
Then the apps portal should not list "Webship test app"
And the apps portal should not list "Invoices"
```

Pattern: `/^the apps portal should( not)? list "([^"]*)"$/`

### When I open the app "Orders" from the portal

Open an app of the apps portal (a click on its card); the app opens in a new tab, which the step follows in this tab.

```gherkin
When I open the app "Orders" from the portal
When we open the app "Orders" from the portal
And I open the app "Orders" from the portal
Then I open the app "Orders" from the portal
When open the app "Orders" from the portal
```

Pattern: `/^(I |we )*open the app "([^"]*)" from the portal$/`

### When I add the "Button" component to the screen

Add a component to the selected screen from the components panel ("Add component", its search, the component by the name the panel shows); it is selected after.

```gherkin
When I add the "Button" component to the screen
When I add the "Text" component to the screen
And we add the "Text" component to the screen
When I add the "Text Field" component to the screen
When add the "Container" component to the screen
```

Pattern: `/^(I |we )*add the "([^"]*)" component to the screen$/`

### When I name the component "SayHello"

Give the selected component a name (the field at the top of its settings).

```gherkin
When I name the component "SayHello"
When I name the component "Greeting"
And we name the component "Title"
When I name the component "Customer"
When name the component "SayHello"
```

Pattern: `/^(I |we )*name the component "([^"]*)"$/`

### When I select the component "SayHello"

Select a component of the screen by its name in the tree of the editor.

```gherkin
When I select the component "SayHello"
When I select the component "New Button"
And we select the component "Title"
When I select the component "Greeting"
When select the component "SayHello"
```

Pattern: `/^(I |we )*select the component "([^"]*)"$/`

### Then the screen should have the component "SayHello"

The tree of the screen has a component of this name (or has not).

```gherkin
Then the screen should have the component "SayHello"
Then the screen should have the component "Title"
And the screen should have the component "SayHello"
Then the screen should not have the component "New Button"
And the screen should not have the component "Nope"
```

Pattern: `/^the screen should( not)? have the component "([^"]*)"$/`

### When I set the "Text" setting to "Say hello"

Set a setting of the selected component, by the label its settings panel shows, to a text (or a {{ binding }}).

```gherkin
When I set the "Text" setting to "Say hello"
When I set the "Text" setting to "Hello {{ Current User.First Name }}"
And we set the "Text" setting to "Webship"
When I set the "Placeholder" setting to "Who is it?"
When set the "Label" setting to "Customer name"
```

Pattern: `/^(I |we )*set the "([^"]*)" setting to "([^"]*)"$/`

### Then the "Text" setting should be "Say hello"

A setting of the selected component has this value.

```gherkin
Then the "Text" setting should be "Say hello"
Then the "Text" setting should be "Webship"
And the "Placeholder" setting should be "Who is it?"
Then the "Label" setting should be "Customer name"
And the "Text" setting should be "Say hello"
```

Pattern: `/^the "([^"]*)" setting should be "([^"]*)"$/`

### When I make "On click" show the notification "Hello Webship"

Give an event of the selected component ("On click" ...) an action that shows a notification with this message (a {{ binding }} is evaluated in the app), and save the actions.

```gherkin
When I make "On click" show the notification "Hello Webship"
When I make "On click" show the notification "Saved"
And we make "On click" show the notification "Hello {{ Current User.First Name }}"
When I make "On change" show the notification "Changed"
When make "On click" show the notification "Hello Webship"
```

Pattern: `/^(I |we )*make "([^"]*)" show the notification "([^"]*)"$/`

### Then "On click" should have 1 action

An event of the selected component has this many actions (the button of the event reads "1 action set" or "No actions set").

```gherkin
Then "On click" should have 1 action
Then "On click" should have 0 actions
And "On click" should have 1 action
Then "On change" should have 0 actions
And "On click" should have 2 actions
```

Pattern: `/^"([^"]*)" should have (\d+) actions?$/`

### Then the preview should show "Say hello"

The preview of the screen in the editor shows a text (or does not).

```gherkin
Then the preview should show "Say hello"
Then the preview should show "Webship Orders"
And the preview should show "Your screen is empty"
Then the preview should not show "New Button"
And the preview should not show "Your screen is empty"
```

Pattern: `/^the preview should( not)? show "([^"]*)"$/`

### When I add the screen "/help"

Add a blank screen to the app in the editor, at an address of its own ("/help"); it opens after.

```gherkin
When I add the screen "/help"
When I add the screen "/contact"
And we add the screen "/help"
When I add the screen "/orders/new"
When add the screen "/help"
```

Pattern: `/^(I |we )*add the screen "([^"]*)"$/`

### Then the app should have the screen "/help"

The screens of the app in the editor include one at this address (or do not).

```gherkin
Then the app should have the screen "/help"
Then the app should have the screen "/"
And the app should have the screen "/help"
Then the app should not have the screen "/contact"
And the app should not have the screen "/nope"
```

Pattern: `/^the app should( not)? have the screen "([^"]*)"$/`

### When I set the app live

Set the app in the editor live ("Set live"): it is published with its workspace and its users may open it.

```gherkin
When I set the app live
When we set the app live
And I set the app live
Given I set the app live
When set the app live
```

Pattern: `/^(I |we )*set the app live$/`

### Then the app should be live

The app in the editor is live (the editor offers "View live app") or is not (it offers "Set live").

```gherkin
Then the app should be live
Then the app should not be live
And the app should be live
Then the app should not be live
And the app should be live
```

Pattern: `/^the app should( not)? be live$/`

### When I publish the workspace

Publish the workspace from the editor ("Publish"): every app of it that is live, with its latest changes.

```gherkin
When I publish the workspace
When we publish the workspace
And I publish the workspace
Given I publish the workspace
When publish the workspace
```

Pattern: `/^(I |we )*publish the workspace$/`

### Then the workspace should be published

The site said the workspace was published (its notification).

```gherkin
Then the workspace should be published
Then the workspace should be published
And the workspace should be published
Then the workspace should be published
And the workspace should be published
```

Pattern: `/^the workspace should be published$/`

### When I open the live app

Open the live (published) app of the editor at its own address, in this tab.

```gherkin
When I open the live app
When we open the live app
And I open the live app
Then I open the live app
When open the live app
```

Pattern: `/^(I |we )*open the live app$/`

### When I go to the workspace home

Open the home of the workspace of the test app (worldParameters.workspace, "Webship Orders") in the builder.

```gherkin
When I go to the workspace home
Given I go to the workspace home
And we go to the workspace home
When I go to the workspace home
Then go to the workspace home
```

Pattern: `/^(I |we )*go to the workspace home$/`

### Then the workspace home should list the app "Orders"

The workspace home lists an app (or does not), by its name.

```gherkin
Then the workspace home should list the app "Orders"
Then the workspace home should list the app "Webship test app"
And the workspace home should list the app "Orders"
Then the workspace home should not list the app "Webship test app"
And the workspace home should not list the app "Invoices"
```

Pattern: `/^the workspace home should( not)? list the app "([^"]*)"$/`

### Then the app "Orders" should be "Live"

The status the workspace home shows for an app: "Live" (published and set live) or "Not Deployed".

```gherkin
Then the app "Orders" should be "Live"
Then the app "Webship test app" should be "Not Deployed"
And the app "Webship test app" should be "Live"
Then the app "Orders" should be "Live"
And the app "Webship test app" should be "Not Deployed"
```

Pattern: `/^the app "([^"]*)" should be "([^"]*)"$/`

### When I create the app "Webship test app"

Create an app in the workspace of the test app with "Create", "App", its name and "Confirm"; the editor opens on its first screen. The app is removed at the end of the scenario: name it "Webship test ...".

```gherkin
When I create the app "Webship test app"
When I create the app "Webship test orders"
And we create the app "Webship test app"
Given I create the app "Webship test builder"
When create the app "Webship test app"
```

Pattern: `/^(I |we )*create the app "([^"]*)"$/`

### When I search the workspace for "Ord"

Search the workspace home: its list keeps the resources whose name holds the text.

```gherkin
When I search the workspace for "Ord"
When I search the workspace for "Orders"
And we search the workspace for "nothing like it"
When I search the workspace for "Webship test"
When search the workspace for "Ord"
```

Pattern: `/^(I |we )*search the workspace for "([^"]*)"$/`

### Then the workspace home should list "Orders"

The workspace home lists exactly these resources by name (after a search), whatever their kind.

```gherkin
Then the workspace home should list "Orders"
Then the workspace home should list "Orders, Orders"
And the workspace home should list "Orders"
Then the workspace home should list nothing
And the workspace home should list nothing
```

Pattern: `/^the workspace home should list (?:"([^"]*)"|nothing)$/`

### When I edit the app "Orders"

Open an app of the workspace home in the editor (a click on its name).

```gherkin
When I edit the app "Orders"
When I edit the app "Webship test app"
And we edit the app "Orders"
Given I edit the app "Orders"
When edit the app "Webship test app"
```

Pattern: `/^(I |we )*edit the app "([^"]*)"$/`

### When I open the people of the workspace

Open the people of the workspace (its Workspace tab: each person's access to it) or of the organisation (all the accounts), in the settings. Only an Admin of the organisation may.

```gherkin
When I open the people of the workspace
When I open the people of the organisation
And we open the people of the workspace
Given I open the people of the organisation
When open the people of the workspace
```

Pattern: `/^(I |we )*open the people of the (workspace|organisation)$/`

### Then the person "creator" should have the access "Creator"

A person of the open People table has this access: "Organisation admin", "Creator", "End user: Basic" (the workspace's tab) or "End user" (the organisation's). The person is a handle of the users registry or an address.

```gherkin
Then the person "creator" should have the access "Creator"
Then the person "appuser" should have the access "End user: Basic"
And the person "administrator" should have the access "Organisation admin"
Then the person "appuser@example.com" should have the access "End user"
And the person "creator" should have the access "Creator"
```

Pattern: `/^the person "([^"]*)" should have the access "([^"]*)"$/`

### When I search the people for "creator"

Search the people of the organisation by their address.

```gherkin
When I search the people for "creator"
When I search the people for "example.com"
And we search the people for "appuser"
When I search the people for "nobody"
When search the people for "admin"
```

Pattern: `/^(I |we )*search the people for "([^"]*)"$/`

### Then the people should include "creator@example.com"

The open People table includes a person (or does not), by address.

```gherkin
Then the people should include "creator@example.com"
Then the people should include "appuser@example.com"
And the people should include "administrator@example.com"
Then the people should not include "appuser@example.com"
And the people should not include "nobody@example.com"
```

Pattern: `/^the people should( not)? include "([^"]*)"$/`

### When I try to invite "not-an-email"

Type an address into "Invite users" of the organisation's people, without sending anything: the dialog either takes it as a person to invite or refuses it.

```gherkin
When I try to invite "not-an-email"
When I try to invite "someone@"
And we try to invite "not-an-email"
When I try to invite "creator@example.com"
When try to invite "plainly wrong"
```

Pattern: `/^(I |we )*try to invite "([^"]*)"$/`

### Then the invitation should be refused

The "Invite users" dialog refuses the address typed (it takes no person and keeps "Invite users" disabled), or takes it; the dialog is closed after, and nothing is sent.

```gherkin
Then the invitation should be refused
Then the invitation should be refused
And the invitation should be refused
Then the invitation should not be refused
And the invitation should not be refused
```

Pattern: `/^the invitation should( not)? be refused$/`

### Given I am a logged in user with the "administrator" user

Log in with an account of the users registry in cucumber.js (`worldParameters.users`), by its handle, and make sure the session is that account's. The first time in a run the account goes through the sign-in form; after that its session is put back.

```gherkin
Given I am a logged in user with the "administrator" user
Given I am a logged in user with the "creator" user
Given we are a logged in user with the "appuser" user
And I am a logged in user with the "creator" user
When I am a logged in user with the "administrator" user
```

Pattern: `/^(I am|we are) a logged in user with the "([^"]*)" user$/`

### When I log in with the "creator" user

Log in through the sign-in form with the email address and the password of an account of the users registry, and assert nothing: the step to use when the scenario is about the sign-in itself.

```gherkin
When I log in with the "creator" user
When I log in with the "appuser" user
When we log in with the "administrator" user
And I log in with the "creator" user
When log in with the "appuser" user
```

Pattern: `/^(I |we )*log in with the "([^"]*)" user$/`

### When I log in as "nobody@example.com" with the password "not-the-right-one"

Fill in the sign-in form with an email address and a password as typed in the step, and send it. It asserts nothing. The site locks an account after five failed sign-ins in fifteen minutes: use an address that is no account's.

```gherkin
When I log in as "nobody@example.com" with the password "not-the-right-one"
When I log in as "nobody@example.org" with the password "whatever1"
When we log in as "someone@example.com" with the password "wrong-password"
And I log in as "nobody@example.com" with the password "x1234567"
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

### Then the login should be refused with "Incorrect password"

The sign-in form refused what it was sent, and says so with this message (a notification it shows).

```gherkin
Then the login should be refused with "Incorrect password"
Then the login should be refused with "incorrect password"
And the login should be refused with "Incorrect password"
Then the login should be refused with "Incorrect"
And the login should be refused with "password"
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

### Then I should see the sign-in form

The page shows the sign-in form (the builder's, which a published app also sends a visitor to).

```gherkin
Then I should see the sign-in form
Then we should see the sign-in form
And I should see the sign-in form
Then I should not see the sign-in form
And we should not see the sign-in form
```

Pattern: `/^(I |we )*should( not)? see the sign-in form$/`

### Then I should be logged in as "creator"

The site knows the browser's session as this account of the users registry (asked from its API).

```gherkin
Then I should be logged in as "creator"
Then we should be logged in as "administrator"
And I should be logged in as "appuser"
Then I should be logged in as "administrator"
And we should be logged in as "creator"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

### Then I should not be logged in

The site knows no session for the browser (a visitor).

```gherkin
Then I should not be logged in
Then we should not be logged in
And I should not be logged in
Then I should not be logged in
And we should not be logged in
```

Pattern: `/^(I |we )*should not be logged in$/`

### When I sign out

Sign out through the account menu (the builder's, or a published app's) and its "Log out"; the site then shows the sign-in form.

```gherkin
When I sign out
When we sign out
And I sign out
Then I sign out
When sign out
```

Pattern: `/^(I |we )*sign out$/`

### Then the account menu should offer "Log out"

The account menu offers an entry (or does not).

```gherkin
Then the account menu should offer "Log out"
Then the account menu should offer "Update password"
And the account menu should offer "My profile"
Then the account menu should not offer "View API key"
And the account menu should not offer "Go to portal"
```

Pattern: `/^the account menu should( not)? offer "([^"]*)"$/`

### Then the side bar should offer "Invite users"

The side bar of the builder offers an entry (or does not): "Invite users" only for an Admin, "Settings" for all.

```gherkin
Then the side bar should offer "Invite users"
Then the side bar should offer "Settings"
And the side bar should offer "Data tables"
Then the side bar should not offer "Invite users"
And the side bar should not offer "Billing"
```

Pattern: `/^the side bar should( not)? offer "([^"]*)"$/`

### When I open the settings

Open the settings of the builder from the side bar.

```gherkin
When I open the settings
When we open the settings
And I open the settings
Given I open the settings
When open the settings
```

Pattern: `/^(I |we )*open the settings$/`

### Then the settings should offer "People"

The settings offer a section (or do not): "People", "Email" and "Auth" of the organisation only for an Admin.

```gherkin
Then the settings should offer "People"
Then the settings should offer "General"
And the settings should offer "Account"
Then the settings should not offer "People"
And the settings should not offer "Auth"
```

Pattern: `/^the settings should( not)? offer "([^"]*)"$/`
