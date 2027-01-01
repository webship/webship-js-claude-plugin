# @webship-js/react-admin-steps

> Source: @webship-js/react-admin-steps 2.0.0 (npm, MIT), https://github.com/webship/react-admin-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I enter "Webship test post" in the "Title" field
- When I choose "Draft" in the "Status" field
- Then the "Title" field should show the error "Required"
- Then the "Title" field should not show an error
- When I open the form tab "Body"
- Then the form tab "Body" should show an error
- When I add an item to "Tags"
- When I remove item 1 of "Tags"
- Then "Tags" should have 2 items
- When I save the form
- Then the form should be ready to save
- Then the "Title" field should read "Walking the old town"
- Then the list should show 10 rows
- Then the list should show a row with "Walking the old town"
- Then the row "Walking the old town" should show "published" in the "Status" column
- When I open the row "Walking the old town"
- When I click "Edit" in the row "Walking the old town"
- When I search the list for "garden"
- When I add the filter "Status"
- When I set the filter "Status" to "Draft"
- When I remove the filter "Status"
- When I sort the list by "Title"
- Then the list should be sorted by "Title" in ascending order
- Then the pagination should read "1-10 of 13"
- When I go to page 2 of the list
- When I select the row "Walking the old town"
- When I select all the rows of the page
- Then 2 rows should be selected
- When I apply the bulk action "Delete"
- Then I should see the notification "Element created"
- Then I should not see a notification
- Then the change should be waiting for the server
- When I undo the change
- When I wait for the change to reach the server
- Then I should see the confirmation "Delete comment"
- When I confirm the dialog
- Given I am a logged in user with the "administrator" user
- When I log in as "viewer" with the login form
- When I log in with the username "viewer" and the password "wrong-password"
- When I log out
- Then I should be logged in as "editor"
- Then I should be logged in
- When I wait for the data to load
- When I refresh the data
- When I open "Posts" in the menu
- Then the menu should offer "Authors"
- Then the app bar should show the title "Posts"
- Then I should see the access-denied page
- Then I should see the not-found page
- When I switch to the dark theme
- Then the admin should use the dark theme
- When I choose the language "Français"
- Then the admin should be in "Français"

Cucumber step definitions for admin apps built with the single-page admin framework React Admin, a pack for webship-js (Playwright and Cucumber): the login page and the account menu, the menu, lists (search, filters, sort, pagination, row selection and bulk actions), forms (field errors, tabs, select and autocomplete inputs, repeated fields), the notifications with their Undo, the confirmation dialog, the access-denied and not-found pages, the theme and the language, all waited on through the admin's own loading indicator. What a scenario makes is removed at its end.

- Install: `npm install --save-dev @webship-js/react-admin-steps`
- npm: https://www.npmjs.com/package/@webship-js/react-admin-steps
- Source: https://github.com/webship/react-admin-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/react-admin-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (53)

### When I enter "Webship test post" in the "Title" field

Type a value into a text field of a form or a filter, by its label. The label of a required field ends with "*", which a field's accessible name keeps: this step reads the label as a person does, without it. An empty value empties the field.

```gherkin
When I enter "Webship test post" in the "Title" field
When I enter "A body." in the "Body" field
And we enter "webship" in the "Tag" field
And I enter "" in the "Teaser" field
When we enter "Webship test comment" in the "Author" field
```

Pattern: `/^(I |we )*enter "([^"]*)" in the "([^"]*)" field$/`

### When I choose "Draft" in the "Status" field

Choose an option of a select input, or of an autocomplete input (the text is typed, so the input can ask its server, then the option is chosen), by the field's label and the option's text.

```gherkin
When I choose "Draft" in the "Status" field
When I choose "Ben Carter" in the "Author" field
And we choose "Published" in the "Status" field
And I choose "Getting started with the garden" in the "Post" field
When we choose "Ada Brook" in the "Author" field
```

Pattern: `/^(I |we )*choose "([^"]*)" in the "([^"]*)" field$/`

### Then the "Title" field should show the error "Required"

The error a field shows under it, after a save or once it was touched.

```gherkin
Then the "Title" field should show the error "Required"
Then the "Title" field should show the error "A post with this title exists."
And the "Author" field should show the error "Required"
And the "Email" field should show the error "Must be a valid email"
Then the "Body" field should show the error "Required"
```

Pattern: `/^the "([^"]*)" field should show the error "([^"]*)"$/`

### Then the "Title" field should not show an error

A field that shows no error.

```gherkin
Then the "Title" field should not show an error
And the "Author" field should not show an error
Then the "Body" field should not show an error
And the "Email" field should not show an error
Then the "Status" field should not show an error
```

Pattern: `/^the "([^"]*)" field should not show an error$/`

### When I open the form tab "Body"

Open a tab of the form (or of a record's page), by its label.

```gherkin
When I open the form tab "Body"
When we open the form tab "Tags"
And I open the form tab "Summary"
And we open the form tab "Body"
When I open the form tab "Tags"
```

Pattern: `/^(I |we )*open the form tab "([^"]*)"$/`

### Then the form tab "Body" should show an error

Whether a tab of the form is marked with an error (a field on it breaks its rules), so a person finds the field on another tab.

```gherkin
Then the form tab "Body" should show an error
Then the form tab "Tags" should not show an error
And the form tab "Summary" should show an error
And the form tab "Body" should not show an error
Then the form tab "Summary" should not show an error
```

Pattern: `/^the form tab "([^"]*)" should( not)* show an error$/`

### When I add an item to "Tags"

Add an item to a repeated field ("Add" under it).

```gherkin
When I add an item to "Tags"
When we add an item to "Tags"
And I add an item to "Tags"
And we add an item to "Links"
When I add an item to "Links"
```

Pattern: `/^(I |we )*add an item to "([^"]*)"$/`

### When I remove item 1 of "Tags"

Remove an item of a repeated field, by its position (1 is the first).

```gherkin
When I remove item 1 of "Tags"
When we remove item 2 of "Tags"
And I remove item 1 of "Tags"
And we remove item 3 of "Links"
When I remove item 2 of "Links"
```

Pattern: `/^(I |we )*remove item (\d+) of "([^"]*)"$/`

### Then "Tags" should have 2 items

How many items a repeated field holds.

```gherkin
Then "Tags" should have 2 items
Then "Tags" should have 0 items
And "Tags" should have 1 item
And "Links" should have 3 items
Then "Links" should have 1 item
```

Pattern: `/^"([^"]*)" should have (\d+) items?$/`

### When I save the form

Save the form (its "Save" button). The step waits for the admin's answer: the next page, a notification, or the errors of the fields. A change that can be undone has not reached the server yet: see "I wait for the change to reach the server".

```gherkin
When I save the form
When we save the form
And I save the form
And we save the form
Then I save the form
```

Pattern: `/^(I |we )*save the form$/`

### Then the form should be ready to save

Whether the form can be saved: its "Save" button is on (the form has a change) or off (nothing changed yet).

```gherkin
Then the form should be ready to save
Then the form should not be ready to save
And the form should be ready to save
And the form should not be ready to save
Then the form should not be ready to save
```

Pattern: `/^the form should( not)* be ready to save$/`

### Then the "Title" field should read "Walking the old town"

What a field of a record's page (its show page) reads, by its label.

```gherkin
Then the "Title" field should read "Walking the old town"
Then the "Status" field should read "published"
And the "Author" field should read "Chloe Dunn"
And the "Teaser" field should read "A short look at walking the old town."
Then the "Views" field should read "12"
```

Pattern: `/^the "([^"]*)" field should read "([^"]*)"$/`

### Then the list should show 10 rows

How many rows the list of the page shows (one page of it).

```gherkin
Then the list should show 10 rows
Then the list should show 1 row
And the list should show 4 rows
Then the list should show 0 rows
And the list should show 3 rows
```

Pattern: `/^the list should show (\d+) rows?$/`

### Then the list should show a row with "Walking the old town"

Whether the list shows a row with a text in one of its cells.

```gherkin
Then the list should show a row with "Walking the old town"
Then the list should not show a row with "Webship test post"
And the list should show a row with "Ada Brook"
And the list should not show a row with "Webship test comment"
Then the list should show a row with "draft"
```

Pattern: `/^the list should( not)* show a row with "([^"]*)"$/`

### Then the row "Walking the old town" should show "published" in the "Status" column

What a cell of a row shows, by the row's text and the column's header.

```gherkin
Then the row "Walking the old town" should show "published" in the "Status" column
And the row "Webship test post" should show "draft" in the "Status" column
Then the row "Ada Brook" should show "ada.brook@example.org" in the "Email" column
And the row "Mia" should show "Getting started with the garden" in the "Post" column
Then the row "Webship test post" should show "Ben Carter" in the "Author" column
```

Pattern: `/^the row "([^"]*)" should show "([^"]*)" in the "([^"]*)" column$/`

### When I open the row "Walking the old town"

Open a row of the list as a click on it does (its edit or its show page, as the list is made). Waits for the page and its data.

```gherkin
When I open the row "Walking the old town"
When we open the row "Webship test post"
And I open the row "Mia"
And I open the row "Ada Brook"
When I open the row "Webship test comment"
```

Pattern: `/^(I |we )*open the row "([^"]*)"$/`

### When I click "Edit" in the row "Walking the old town"

Press a button or a link of a row ("Edit", "Show"), by its label.

```gherkin
When I click "Edit" in the row "Walking the old town"
When I click "Show" in the row "Webship test post"
And we click "Edit" in the row "Webship test post"
And I click "Show" in the row "Getting started with the garden"
When we click "Edit" in the row "Walking the old town"
```

Pattern: `/^(I |we )*click "([^"]*)" in the row "([^"]*)"$/`

### When I search the list for "garden"

Search the list: type into its search box and wait for the list of the text (the admin asks its server after a short pause in the typing).

```gherkin
When I search the list for "garden"
When we search the list for "Webship test"
And I search the list for "old town"
When I search the list for ""
And we search the list for "maps"
```

Pattern: `/^(I |we )*search the list for "([^"]*)"$/`

### When I add the filter "Status"

Show a filter of the list: "Add filter", then the filter by its label.

```gherkin
When I add the filter "Status"
When we add the filter "Author"
And I add the filter "Status"
And we add the filter "Status"
When I add the filter "Author"
```

Pattern: `/^(I |we )*add the filter "([^"]*)"$/`

### When I set the filter "Status" to "Draft"

Set a filter of the list that shows (a choice of a select or an autocomplete, or a text typed into a text filter), and wait for the list.

```gherkin
When I set the filter "Status" to "Draft"
When we set the filter "Author" to "Ben Carter"
And I set the filter "Status" to "Published"
And we set the filter "Status" to "Draft"
When I set the filter "Author" to "Ada Brook"
```

Pattern: `/^(I |we )*set the filter "([^"]*)" to "([^"]*)"$/`

### When I remove the filter "Status"

Remove a filter of the list (its "Remove this filter" button), and wait for the list.

```gherkin
When I remove the filter "Status"
When we remove the filter "Author"
And I remove the filter "Status"
And we remove the filter "Status"
When I remove the filter "Author"
```

Pattern: `/^(I |we )*remove the filter "([^"]*)"$/`

### When I sort the list by "Title"

Sort the list by a column: a click on its header (a second click on the same header turns the order around). Waits for the list.

```gherkin
When I sort the list by "Title"
When we sort the list by "Views"
And I sort the list by "Title"
And we sort the list by "Published on"
When I sort the list by "Author"
```

Pattern: `/^(I |we )*sort the list by "([^"]*)"$/`

### Then the list should be sorted by "Title" in ascending order

The sort of the list: the column whose header is active, and the direction.

```gherkin
Then the list should be sorted by "Title" in ascending order
Then the list should be sorted by "Published on" in descending order
And the list should be sorted by "Views" in descending order
And the list should be sorted by "Title" in descending order
Then the list should be sorted by "Author" in ascending order
```

Pattern: `/^the list should be sorted by "([^"]*)" in (ascending|descending) order$/`

### Then the pagination should read "1-10 of 13"

What the pagination of the list says: the records shown and how many in all ("1-10 of 13").

```gherkin
Then the pagination should read "1-10 of 13"
Then the pagination should read "11-13 of 13"
And the pagination should read "1-4 of 4"
And the pagination should read "1-1 of 1"
Then the pagination should read "1-6 of 6"
```

Pattern: `/^the pagination should read "([^"]*)"$/`

### When I go to page 2 of the list

Go to a page of the list with its pagination ("Go to page 2", or the next or the previous page). Waits for the list.

```gherkin
When I go to page 2 of the list
When we go to page 1 of the list
When I go to the next page of the list
When I go to the previous page of the list
And we go to the next page of the list
```

Pattern: `/^(I |we )*go to (?:page (\d+)|the (next|previous) page) of the list$/`

### When I select the row "Walking the old town"

Select rows of the list with their checkboxes, by their text (one row, or several in a comma-separated list of quoted texts).

```gherkin
When I select the row "Walking the old town"
When I select the rows "Webship test one", "Webship test two"
And we select the row "Webship test post"
And I select the rows "Mia", "Noah"
When we select the row "Webship test comment"
```

Pattern: `/^(I |we )*select the rows? ((?:"[^"]*"(?:,\s*|\s+and\s+)?)+)$/`

### When I select all the rows of the page

Select every row of the page of the list (the checkbox of its header).

```gherkin
When I select all the rows of the page
When we select all the rows of the page
And I select all the rows of the page
And we select all the rows of the page
Then I select all the rows of the page
```

Pattern: `/^(I |we )*select all the rows of the page$/`

### Then 2 rows should be selected

How many rows are selected, as the bulk actions bar of the list says it.

```gherkin
Then 2 rows should be selected
Then 1 row should be selected
And 0 rows should be selected
And 10 rows should be selected
Then 3 rows should be selected
```

Pattern: `/^(\d+) rows? should be selected$/`

### When I apply the bulk action "Delete"

Run a bulk action on the selected rows: a button of the bulk actions bar ("Delete", "Export", or one of the app's own). An action that asks first opens its confirmation; one that can be undone shows its notification.

```gherkin
When I apply the bulk action "Delete"
When we apply the bulk action "Publish"
And I apply the bulk action "Publish"
And we apply the bulk action "Delete"
When I apply the bulk action "Export"
```

Pattern: `/^(I |we )*apply the bulk action "([^"]*)"$/`

### Then I should see the notification "Element created"

A notification of the admin with a text ("Element updated", a refusal of the server), or an error notification only.

```gherkin
Then I should see the notification "Element created"
Then I should see the error notification "Only an administrator may publish a post."
And I should see the notification "2 elements updated"
And we should see the error notification "Invalid username or password."
Then we should see the notification "Element deleted"
```

Pattern: `/^(I |we )*should see the (error )?notification "([^"]*)"$/`

### Then I should not see a notification

No notification shows (any more), or none with a text.

```gherkin
Then I should not see a notification
Then I should not see the notification "Element deleted"
And we should not see a notification
And I should not see the notification "Server communication error"
Then we should not see the notification "Element updated"
```

Pattern: `/^(I |we )*should not see (?:a notification|the notification "([^"]*)")$/`

### Then the change should be waiting for the server

A change shown at once that has not reached the server yet: its notification offers "Undo".

```gherkin
Then the change should be waiting for the server
Then the change should not be waiting for the server
And the change should be waiting for the server
And the change should not be waiting for the server
Then the change should be waiting for the server
```

Pattern: `/^the change should( not)* be waiting for the server$/`

### When I undo the change

Undo the change that waits in its notification ("Undo"): it never reaches the server, and the page shows the data as it was.

```gherkin
When I undo the change
When we undo the change
And I undo the change
And we undo the change
Then I undo the change
```

Pattern: `/^(I |we )*undo the change$/`

### When I wait for the change to reach the server

Wait until the change shown at once has reached the server: its notification (with "Undo") has closed and the server has answered. A refusal of the server then shows as an error notification, and the page goes back to the data as it was.

```gherkin
When I wait for the change to reach the server
When we wait for the change to reach the server
And I wait for the change to reach the server
And we wait for the change to reach the server
Then I wait for the change to reach the server
```

Pattern: `/^(I |we )*wait for the change to reach the server$/`

### Then I should see the confirmation "Delete comment"

The confirmation an action asks before it runs: a dialog with its title ("Delete comment", "Delete 2 comments").

```gherkin
Then I should see the confirmation "Delete comment"
Then I should see the confirmation "Delete 2 comments"
And we should see the confirmation "Delete comment"
And I should see the confirmation "Delete post Walking the old town"
Then we should see the confirmation "Delete 2 comments"
```

Pattern: `/^(I |we )*should see the confirmation "([^"]*)"$/`

### When I confirm the dialog

Answer the confirmation dialog: confirm the action (its "Confirm" button) or cancel it. Confirming waits for the server's answer.

```gherkin
When I confirm the dialog
When I cancel the dialog
And we confirm the dialog
And we cancel the dialog
Then I confirm the dialog
```

Pattern: `/^(I |we )*(confirm|cancel) the dialog$/`

### Given I am a logged in user with the "administrator" user

Log in as an account of the users registry (`worldParameters.users` in cucumber.js), by its handle. An account that logged in earlier in the run gets its session back; otherwise, or when the server no longer takes that session, the step sends the user name and the password through the login form. The admin's own preferences (list filters, theme, language) start from their defaults.

```gherkin
Given I am a logged in user with the "administrator" user
Given we are a logged in user with the "editor" user
Given I am a logged in user with "viewer"
And I am a logged in user with the "viewer" user
Given we are a logged in user with the "administrator" user
```

Pattern: `/^(I am |we are )*a logged in user with( the)* "([^"]*)"( user)*$/`

### When I log in as "viewer" with the login form

Log in through the login page as a person does: the user name and the password of the account of the users registry, then the form's button. A new session, never one kept from earlier. Fails when the admin refuses it.

```gherkin
When I log in as "viewer" with the login form
When we log in as "administrator" with the login form
When I log in as "editor" with the login form
And I log in as "editor" with the login form
When we log in as "viewer" with the login form
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the login form$/`

### When I log in with the username "viewer" and the password "wrong-password"

Send the login form with a user name and a password. The step does not expect the login to succeed: assert the outcome with the next step (a notification, who is logged in).

```gherkin
When I log in with the username "viewer" and the password "wrong-password"
When we log in with the username "nobody" and the password "Whatever-123!"
When I log in with the username "editor" and the password "wrong-password"
And I log in with the username "administrator" and the password "not-the-password"
When we log in with the username "" and the password "wrong-password"
```

Pattern: `/^(I |we )*log in with the username "([^"]*)" and the password "([^"]*)"$/`

### When I log out

Log out: "Logout" in the account menu of the app bar. Waits for the login page.

```gherkin
When I log out
When we log out
And I log out
Then I log out
And we log out
```

Pattern: `/^(I |we )*log out$/`

### Then I should be logged in as "editor"

Who is signed in: the account button of the app bar shows the name of the account of the users registry (its `name`, else its user name).

```gherkin
Then I should be logged in as "editor"
Then we should be logged in as "administrator"
And I should be logged in as "viewer"
Then I should be logged in as "administrator"
And we should be logged in as "editor"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

### Then I should be logged in

Whether anybody is signed in: the app bar with its account button, or the login page.

```gherkin
Then I should be logged in
Then I should not be logged in
And we should be logged in
And we should not be logged in
Then I should not be logged in
```

Pattern: `/^(I |we )*should( not)* be logged in$/`

### When I wait for the data to load

Wait for the data of the page: the admin shows (its layout or its login form), and its loading indicator is gone and stays gone. The steps of this pack wait so on their own; this one is for the steps of webship-js that read the page right after a change.

```gherkin
When I wait for the data to load
And I wait for the data to load
When we wait for the data to load
Then I wait for the data to load
And we wait for the data to load
```

Pattern: `/^(I |we )*wait for the data to load$/`

### When I refresh the data

Press the "Refresh" button of the app bar: the admin asks its server for the data of the page again. Waits for the answer.

```gherkin
When I refresh the data
And I refresh the data
When we refresh the data
Then I refresh the data
And we refresh the data
```

Pattern: `/^(I |we )*refresh the data$/`

### When I open "Posts" in the menu

Open an entry of the menu of the admin (the side bar), by its label. Waits for its page and its data.

```gherkin
When I open "Posts" in the menu
When we open "Comments" in the menu
And I open "Dashboard" in the menu
When I open "Authors" in the menu
And we open "Posts" in the menu
```

Pattern: `/^(I |we )*open "([^"]*)" in the menu$/`

### Then the menu should offer "Authors"

Whether the menu of the admin offers an entry: the menu lists only what the account may open.

```gherkin
Then the menu should offer "Authors"
Then the menu should not offer "Authors"
And the menu should offer "Posts"
And the menu should not offer "Settings"
Then the menu should offer "Comments"
```

Pattern: `/^the menu should( not)* offer "([^"]*)"$/`

### Then the app bar should show the title "Posts"

The title the app bar shows for the page ("Posts", "Post Getting started", "Create Post").

```gherkin
Then the app bar should show the title "Posts"
And the app bar should show the title "Create Post"
Then the app bar should show the title "Comments"
And the app bar should show the title "Post Walking the old town"
Then the app bar should show the title "Dashboard"
```

Pattern: `/^the app bar should show the title "([^"]*)"$/`

### Then I should see the access-denied page

The page the admin shows to an account that may not open a page.

```gherkin
Then I should see the access-denied page
Then I should not see the access-denied page
And we should see the access-denied page
And I should not see the access-denied page
Then we should see the access-denied page
```

Pattern: `/^(I |we )*should( not)* see the access-denied page$/`

### Then I should see the not-found page

The page the admin shows for an address it has no page for.

```gherkin
Then I should see the not-found page
Then I should not see the not-found page
And we should see the not-found page
And I should not see the not-found page
Then we should see the not-found page
```

Pattern: `/^(I |we )*should( not)* see the not-found page$/`

### When I switch to the dark theme

Switch the theme with the button of the app bar ("Toggle light/dark mode"). The admin keeps the choice in its store.

```gherkin
When I switch to the dark theme
When I switch to the light theme
And we switch to the dark theme
And I switch to the light theme
When we switch to the dark theme
```

Pattern: `/^(I |we )*switch to the (dark|light) theme$/`

### Then the admin should use the dark theme

The theme the admin uses, read from the colour of its page.

```gherkin
Then the admin should use the dark theme
Then the admin should use the light theme
And the admin should use the dark theme
And the admin should use the light theme
Then the admin should use the light theme
```

Pattern: `/^the admin should use the (dark|light) theme$/`

### When I choose the language "Français"

Choose a language in the language menu of the app bar, by its name as the menu lists it ("Français"). Waits for the admin to show it.

```gherkin
When I choose the language "Français"
When I choose the language "English"
And we choose the language "Français"
And I choose the language "English"
When we choose the language "Français"
```

Pattern: `/^(I |we )*choose the language "([^"]*)"$/`

### Then the admin should be in "Français"

The language the admin shows: the name its language menu shows.

```gherkin
Then the admin should be in "Français"
Then the admin should be in "English"
And the admin should be in "Français"
And the admin should be in "English"
Then the admin should be in "English"
```

Pattern: `/^the admin should be in "([^"]*)"$/`
