# @webship-js/ant-design-steps

> Source: @webship-js/ant-design-steps 2.0.1 (npm, MIT), https://github.com/webship/ant-design-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I enter "ada" in the "User name" form item
- Then the "User name" form item should report "Please enter a user name."
- Then the "User name" form item should report no problem
- Then the "User name" form item should be invalid
- Then the "Website" form item should warn "This does not look like a web address."
- Then the "User name" form item should be required
- Then the "User name" form item should have the help text "Three letters or more."
- Then the "Create an account" form should have 6 invalid items
- When I go to the "Billing" tab
- Then the "Billing" tab should be the current one
- Then the "Archive" tab should be unavailable
- Then the content of the "Billing" tab should read "The plan is free."
- Then the tab bar of "General" should list "General, Billing, Members, Archive"
- When I close the "Draft 1" tab
- When I add a tab to the tab bar of "Draft 1"
- When I choose "Settings > Profile" in the "Main menu" navigation menu
- Then "Profile" should be the selected entry of the "Main menu" navigation menu
- When I expand the "Settings" submenu of the "Main menu" navigation menu
- Then the "Settings" submenu of the "Main menu" navigation menu should be expanded
- Then "Settings > Billing" should be unavailable in the "Main menu" navigation menu
- Then the "Top menu" navigation menu should list "Home, Help"
- When I choose "Banana" in the "Fruit" select box
- When I search "an" in the "Fruit" select box
- Then the "Fruit" select box should offer "Banana"
- Then the "Fruit" select box should offer nothing
- Then "Atlantis" should be disabled in the "Country" select box
- Then the "Fruit" select box should show "Banana"
- Then the "Fruit" select box should be empty
- When I clear the "Fruit" select box
- When I remove "Design" from the "Teams" select box
- When I choose "Europe / Germany / Berlin" in the "Delivery address" cascading select
- Then "Antarctica" should be disabled in the "Delivery address" cascading select
- When I set the "Delivery date" date picker to "2026-12-24"
- When I set the "Trip dates" date range picker to "2026-12-24" and "2026-12-31"
- When I pick the day "2026-12-24" in the calendar of the "Delivery date" date picker
- When I sort the "Team members" table by "Age"
- Then the "Team members" table should be sorted by "Age" in ascending order
- Then the "Team members" table should not be sorted
- When I filter the "City" column of the "Team members" table by "London"
- When I search the "Name" column of the "Team members" table for "ada"
- When I reset the filter of the "City" column of the "Team members" table
- Then the "City" column of the "Team members" table should be filtered
- Then the "Team members" table should show 10 rows
- Then the "Age" column of the "Team members" table should start with "21, 22, 24"
- Then every row of the "Team members" table should have "London" in the "City" column
- Then the "Team members" table should have a row with "Ada Lovelace"
- When I press "Delete" in the row of "Ada Lovelace" in the "Team members" table
- When I select the rows of "Ada Lovelace, Ben Stone" in the "Team members" table
- Then 2 rows of the "Team members" table should be selected
- When I go to page 2 of the "Team members" table
- Then the "Team members" table should be on page 2
- When I show 5 rows per page in the "Team members" table
- Then the pagination of the "Team members" table should say "25 users"
- When I upload "notes.txt" with the "Select files" button
- Then the file "notes.txt" should be uploaded
- Then the file "picture.png" should not be in the upload list
- Then the upload list should hold 2 files
- When I remove the file "notes.txt" from the upload list
- When I open the "Edit profile" window with the "Edit profile" button
- Then the "Edit profile" window should be open
- Then the "Delete user" window should read "This cannot be undone."
- When I press "Save" in the "Edit profile" window
- When I close the "Edit profile" window
- Then the focus should be in the "Edit profile" window
- Then the question "Delete the project?" should be asked
- Then the question "Delete the project?" should say "The project and its files will be removed."
- When I answer "Delete" to the question "Delete the project?"
- Then the message "Changes saved" should pop up
- Then the message "Changes saved" should go away by itself
- Then no message should pop up
- Then the notice "New comment" should pop up
- Then the notice "New comment" should go away by itself
- When I close the notice "Backup failed"
- When I press "Accept" in the notice "Invitation"

Cucumber step definitions for apps built with the Ant Design component set, a pack for webship-js (Playwright and Cucumber): form items and their validation messages, select boxes, cascading selects, date and time pickers, tables (sort, filter, search, pagination, row selection), modal windows, drawers, confirmations, pop-up messages and notices, tabs, menus and uploads, all found by roles and labels and waited on through the components' own states.

- Install: `npm install --save-dev @webship-js/ant-design-steps`
- npm: https://www.npmjs.com/package/@webship-js/ant-design-steps
- Source: https://github.com/webship/ant-design-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/ant-design-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (74)

### When I enter "ada" in the "User name" form item

Type a value in the field of a form item (a text box, a password, a number, a text area), found by the label of the form item. What the field held before is replaced. An empty value empties the field.

```gherkin
When I enter "ada" in the "User name" form item
And I enter "ada@example.com" in the "Email" form item
When we enter "Correct.Horse.42" in the "Password" form item
And I enter "" in the "Full name" form item
When I enter "17" in the "Age" form item
```

Pattern: `/^(?:I |we )?enter "([^"]*)" in the "([^"]*)" form item$/`

### Then the "User name" form item should report "Please enter a user name."

A form item shows a message under its field: an error or a warning of its validation, as a person reads it.

```gherkin
Then the "User name" form item should report "Please enter a user name."
And the "Email" form item should report "This is not a valid email address."
Then the "Confirm password" form item should report "The two passwords do not match."
And the "I accept the terms" form item should report "Please accept the terms."
Then the "Age" form item should report "The age must be between 18 and 120."
```

Pattern: `/^the "([^"]*)" form item should report "([^"]*)"$/`

### Then the "User name" form item should report no problem

A form item shows no message of its validation (no error, no warning).

```gherkin
Then the "User name" form item should report no problem
And the "Email" form item should report no problem
Then the "Confirm password" form item should report no problem
And the "Country" form item should report no problem
Then the "Website" form item should report no problem
```

Pattern: `/^the "([^"]*)" form item should report no problem$/`

### Then the "User name" form item should be invalid

A form item is marked invalid (its field carries aria-invalid, its error is shown), or not.

```gherkin
Then the "User name" form item should be invalid
And the "Email" form item should not be invalid
Then the "Password" form item should be invalid
But the "Website" form item should not be invalid
Then the "Birthday" form item should be invalid
```

Pattern: `/^the "([^"]*)" form item should( not)? be invalid$/`

### Then the "Website" form item should warn "This does not look like a web address."

A form item shows a warning (a rule that only warns: the form can still be sent).

```gherkin
Then the "Website" form item should warn "This does not look like a web address."
And the "Password" form item should warn "This password is weak."
Then the "Phone" form item should warn "Add the country code."
And the "Website" form item should warn "does not look like"
Then the "Nickname" form item should warn "This name is taken."
```

Pattern: `/^the "([^"]*)" form item should warn "([^"]*)"$/`

### Then the "User name" form item should be required

A form item is marked as required (its label carries the required mark, its field aria-required), or not.

```gherkin
Then the "User name" form item should be required
And the "Age" form item should not be required
Then the "Email" form item should be required
But the "Website" form item should not be required
Then the "Country" form item should be required
```

Pattern: `/^the "([^"]*)" form item should( not)? be required$/`

### Then the "User name" form item should have the help text "Three letters or more."

A form item shows a help text under its field (the text that is always there, not a message of the validation).

```gherkin
Then the "User name" form item should have the help text "Three letters or more."
And the "Password" form item should have the help text "At least 8 characters."
Then the "Email" form item should have the help text "We never share it."
And the "User name" form item should have the help text "Three letters"
Then the "Phone" form item should have the help text "With the country code."
```

Pattern: `/^the "([^"]*)" form item should have the help text "([^"]*)"$/`

### Then the "Create an account" form should have 6 invalid items

How many form items of a form report a problem (an error), the form found by its name (aria-label, or its name attribute).

```gherkin
Then the "Create an account" form should have 6 invalid items
And the "Create an account" form should have no invalid items
Then the "profile" form should have 1 invalid item
And the "Edit profile" form should have no invalid items
Then the "sign-up" form should have 2 invalid items
```

Pattern: `/^the "([^"]*)" form should have (\d+|no) invalid items?$/`

### When I go to the "Billing" tab

Go to a tab (a click on it), and wait until it is the current one.

```gherkin
When I go to the "Billing" tab
And I go to the "Members" tab
When we go to the "General" tab
And I go to the "Draft 2" tab
When I go to the "Security" tab
```

Pattern: `/^(?:I |we )?go to the "([^"]*)" tab$/`

### Then the "Billing" tab should be the current one

A tab is the current one (aria-selected), or not.

```gherkin
Then the "Billing" tab should be the current one
And the "General" tab should not be the current one
Then the "Draft 3" tab should be the current one
But the "Members" tab should not be the current one
Then the "General" tab should be the current one
```

Pattern: `/^the "([^"]*)" tab should( not)? be the current one$/`

### Then the "Archive" tab should be unavailable

A tab is unavailable (aria-disabled), or not.

```gherkin
Then the "Archive" tab should be unavailable
And the "Billing" tab should not be unavailable
Then the "History" tab should be unavailable
But the "Members" tab should not be unavailable
Then the "Archive" tab should be unavailable
```

Pattern: `/^the "([^"]*)" tab should( not)? be unavailable$/`

### Then the content of the "Billing" tab should read "The plan is free."

The content of a tab (the panel it controls) shows a text, or not.

```gherkin
Then the content of the "Billing" tab should read "The plan is free."
And the content of the "General" tab should read "The name and the description"
Then the content of the "Draft 3" tab should read "Draft 3 is empty."
But the content of the "Billing" tab should not read "Card ending"
Then the content of the "Members" tab should read "Three people"
```

Pattern: `/^the content of the "([^"]*)" tab should( not)? read "([^"]*)"$/`

### Then the tab bar of "General" should list "General, Billing, Members, Archive"

The tabs of the tab bar that holds a tab, in order (separated by commas).

```gherkin
Then the tab bar of "General" should list "General, Billing, Members, Archive"
And the tab bar of "Draft 1" should list "Draft 1, Draft 2"
Then the tab bar of "Draft 2" should list "Draft 2, Draft 3"
And the tab bar of "Draft 1" should list "Draft 1, Draft 2, Draft 3"
Then the tab bar of "Profile" should list "Profile, Security"
```

Pattern: `/^the tab bar of "([^"]*)" should list "([^"]*)"$/`

### When I close the "Draft 1" tab

Close a tab of a tab bar whose tabs can be closed (its remove button), and wait until it is gone.

```gherkin
When I close the "Draft 1" tab
And I close the "Draft 2" tab
When we close the "Draft 3" tab
And I close the "Untitled" tab
When I close the "Draft 1" tab
```

Pattern: `/^(?:I |we )?close the "([^"]*)" tab$/`

### When I add a tab to the tab bar of "Draft 1"

Add a tab to the tab bar that holds a tab (its add button).

```gherkin
When I add a tab to the tab bar of "Draft 1"
And I add a tab to the tab bar of "Draft 2"
When we add a tab to the tab bar of "Untitled"
And I add a tab to the tab bar of "Draft 1"
When I add a tab to the tab bar of "Query 1"
```

Pattern: `/^(?:I |we )?add a tab to the tab bar of "([^"]*)"$/`

### When I choose "Settings > Profile" in the "Main menu" navigation menu

Choose an entry of a navigation menu by its path ("Settings > Profile"): each submenu on the way is opened (a click for a submenu that opens in place, the pointer over it for one that opens a pop-up layer), then the entry is clicked.

```gherkin
When I choose "Settings > Profile" in the "Main menu" navigation menu
And I choose "Users" in the "Main menu" navigation menu
When we choose "Help > Documentation" in the "Top menu" navigation menu
And I choose "Files > Upload" in the "Main menu" navigation menu
When I choose "Help > Support" in the "Top menu" navigation menu
```

Pattern: `/^(?:I |we )?choose "([^"]*)" in the "([^"]*)" navigation menu$/`

### Then "Profile" should be the selected entry of the "Main menu" navigation menu

The entry of a navigation menu that is marked as the selected one (the page the app shows), or not.

```gherkin
Then "Profile" should be the selected entry of the "Main menu" navigation menu
And "Users" should not be the selected entry of the "Main menu" navigation menu
Then "Documentation" should be the selected entry of the "Top menu" navigation menu
But "Home" should not be the selected entry of the "Top menu" navigation menu
Then "Users" should be the selected entry of the "Main menu" navigation menu
```

Pattern: `/^"([^"]*)" should( not)? be the selected entry of the "([^"]*)" navigation menu$/`

### When I expand the "Settings" submenu of the "Main menu" navigation menu

Open or close a submenu of a navigation menu that opens in place (a click on its title).

```gherkin
When I expand the "Settings" submenu of the "Main menu" navigation menu
And I collapse the "Settings" submenu of the "Main menu" navigation menu
When we expand the "Files" submenu of the "Main menu" navigation menu
And I collapse the "Files" submenu of the "Main menu" navigation menu
When I expand the "Reports" submenu of the "Side menu" navigation menu
```

Pattern: `/^(?:I |we )?(expand|collapse) the "([^"]*)" submenu of the "([^"]*)" navigation menu$/`

### Then the "Settings" submenu of the "Main menu" navigation menu should be expanded

A submenu of a navigation menu is expanded or collapsed (aria-expanded of its title).

```gherkin
Then the "Settings" submenu of the "Main menu" navigation menu should be expanded
And the "Files" submenu of the "Main menu" navigation menu should be collapsed
Then the "Help" submenu of the "Top menu" navigation menu should be collapsed
And the "Settings" submenu of the "Main menu" navigation menu should be collapsed
Then the "Files" submenu of the "Main menu" navigation menu should be expanded
```

Pattern: `/^the "([^"]*)" submenu of the "([^"]*)" navigation menu should be (expanded|collapsed)$/`

### Then "Settings > Billing" should be unavailable in the "Main menu" navigation menu

An entry of a navigation menu (by its path) is unavailable, or not.

```gherkin
Then "Settings > Billing" should be unavailable in the "Main menu" navigation menu
And "Settings > Profile" should not be unavailable in the "Main menu" navigation menu
Then "Users" should not be unavailable in the "Main menu" navigation menu
And "Help > Support" should not be unavailable in the "Top menu" navigation menu
Then "Reports > Export" should be unavailable in the "Side menu" navigation menu
```

Pattern: `/^"([^"]*)" should( not)? be unavailable in the "([^"]*)" navigation menu$/`

### Then the "Top menu" navigation menu should list "Home, Help"

The entries of the first level of a navigation menu, in order (separated by commas).

```gherkin
Then the "Top menu" navigation menu should list "Home, Help"
And the "Main menu" navigation menu should list "Sign up, Pickers, Users, Windows, Feedback, Project tabs, Files, Settings"
Then the "Side menu" navigation menu should list "Dashboard, Reports"
And the "Top menu" navigation menu should list "Home, Help"
Then the "Account menu" navigation menu should list "Profile, Sign out"
```

Pattern: `/^the "([^"]*)" navigation menu should list "([^"]*)"$/`

### When I choose "Banana" in the "Fruit" select box

Choose one option of a select box, or several (separated by commas) of a select box that takes several values. The options are found by the text a person reads; the list is closed afterwards.

```gherkin
When I choose "Banana" in the "Fruit" select box
And I choose "Design, Research" in the "Teams" select box
When we choose "Jordan" in the "Country" select box
And I choose "Mango" in the "Fruit" select box
When I choose "Support" in the "Teams" select box
```

Pattern: `/^(?:I |we )?choose "([^"]*)" in the "([^"]*)" select box$/`

### When I search "an" in the "Fruit" select box

Type in the search of a select box (it opens its list and narrows it).

```gherkin
When I search "an" in the "Fruit" select box
And I search "jor" in the "Country" select box
When we search "zzz" in the "Fruit" select box
And I search "new" in the "Country" select box
When I search "Ma" in the "Fruit" select box
```

Pattern: `/^(?:I |we )?search "([^"]*)" in the "([^"]*)" select box$/`

### Then the "Fruit" select box should offer "Banana"

The open list of a select box offers an option (or not). The list opens when it is closed.

```gherkin
Then the "Fruit" select box should offer "Banana"
And the "Fruit" select box should not offer "Apple"
Then the "Country" select box should offer "Jordan"
But the "Country" select box should not offer "Narnia"
Then the "Teams" select box should offer "Research"
```

Pattern: `/^the "([^"]*)" select box should( not)? offer "([^"]*)"$/`

### Then the "Fruit" select box should offer nothing

The open list of a select box says it has nothing to offer (its empty state, after a search that finds nothing).

```gherkin
Then the "Fruit" select box should offer nothing
And the "Country" select box should offer nothing
Then the "Teams" select box should offer nothing
And the "Status" select box should offer nothing
Then the "Owner" select box should offer nothing
```

Pattern: `/^the "([^"]*)" select box should offer nothing$/`

### Then "Atlantis" should be disabled in the "Country" select box

An option of a select box is disabled (shown, but it cannot be chosen), or not.

```gherkin
Then "Atlantis" should be disabled in the "Country" select box
And "Jordan" should not be disabled in the "Country" select box
Then "Archived" should be disabled in the "Status" select box
But "Banana" should not be disabled in the "Fruit" select box
Then "Sold out" should be disabled in the "Size" select box
```

Pattern: `/^"([^"]*)" should( not)? be disabled in the "([^"]*)" select box$/`

### Then the "Fruit" select box should show "Banana"

The value a select box, a cascading select or a picker shows: one value, the values of a select box of several values (separated by commas, in order), the path of a cascading select ("Europe / Germany / Berlin"), a date, a time, or a date range ("2026-12-24 to 2026-12-31").

```gherkin
Then the "Fruit" select box should show "Banana"
And the "Teams" select box should show "Design, Research"
Then the "Delivery address" cascading select should show "Europe / Germany / Berlin"
And the "Delivery date" date picker should show "2026-12-24"
Then the "Trip dates" date range picker should show "2026-12-24 to 2026-12-31"
```

Pattern: `/^the "([^"]*)" (select box|cascading select|date picker|time picker|date range picker) should show "([^"]*)"$/`

### Then the "Fruit" select box should be empty

A select box, a cascading select or a picker shows no value (only its placeholder, if it has one).

```gherkin
Then the "Fruit" select box should be empty
And the "Teams" select box should be empty
Then the "Delivery address" cascading select should be empty
And the "Delivery date" date picker should be empty
Then the "Meeting time" time picker should be empty
```

Pattern: `/^the "([^"]*)" (select box|cascading select|date picker|time picker|date range picker) should be empty$/`

### When I clear the "Fruit" select box

Empty a select box, a cascading select or a picker with its clear button (the cross that shows when the pointer is over a field that holds a value).

```gherkin
When I clear the "Fruit" select box
And I clear the "Teams" select box
When we clear the "Delivery address" cascading select
And I clear the "Delivery date" date picker
When I clear the "Trip dates" date range picker
```

Pattern: `/^(?:I |we )?clear the "([^"]*)" (select box|cascading select|date picker|time picker|date range picker)$/`

### When I remove "Design" from the "Teams" select box

Remove one value of a select box of several values, with the cross of its tag.

```gherkin
When I remove "Design" from the "Teams" select box
And I remove "Research" from the "Teams" select box
When we remove "Support" from the "Teams" select box
And I remove "Red" from the "Colours" select box
When I remove "Admin" from the "Roles" select box
```

Pattern: `/^(?:I |we )?remove "([^"]*)" from the "([^"]*)" select box$/`

### When I choose "Europe / Germany / Berlin" in the "Delivery address" cascading select

Choose a path in a cascading select: each level of the path in the list that the level before it opens ("Europe / Germany / Berlin").

```gherkin
When I choose "Europe / Germany / Berlin" in the "Delivery address" cascading select
And I choose "Asia / Jordan / Amman" in the "Place of residence" cascading select
When we choose "Europe / United Kingdom / London" in the "Delivery address" cascading select
And I choose "Asia / Jordan / Aqaba" in the "Delivery address" cascading select
When I choose "Clothing / Shirts" in the "Category" cascading select
```

Pattern: `/^(?:I |we )?choose "([^"]*)" in the "([^"]*)" cascading select$/`

### Then "Antarctica" should be disabled in the "Delivery address" cascading select

An entry of a cascading select (at a path) is disabled, or not.

```gherkin
Then "Antarctica" should be disabled in the "Delivery address" cascading select
And "Europe" should not be disabled in the "Delivery address" cascading select
Then "Asia / Jordan" should not be disabled in the "Place of residence" cascading select
But "Antarctica" should be disabled in the "Place of residence" cascading select
Then "Europe / Germany" should not be disabled in the "Delivery address" cascading select
```

Pattern: `/^"([^"]*)" should( not)? be disabled in the "([^"]*)" cascading select$/`

### When I set the "Delivery date" date picker to "2026-12-24"

Set a date picker or a time picker by typing its value in the format the field shows (for example "2026-12-24" or "09:30"), as a person can.

```gherkin
When I set the "Delivery date" date picker to "2026-12-24"
And I set the "Birthday" date picker to "1990-05-17"
When we set the "Meeting time" time picker to "09:30"
And I set the "Start" date picker to "2027-01-01"
When I set the "Meeting time" time picker to "17:45"
```

Pattern: `/^(?:I |we )?set the "([^"]*)" (date|time) picker to "([^"]*)"$/`

### When I set the "Trip dates" date range picker to "2026-12-24" and "2026-12-31"

Set a date range picker: the first date, then the second one.

```gherkin
When I set the "Trip dates" date range picker to "2026-12-24" and "2026-12-31"
And I set the "Holiday" date range picker to "2027-07-01" and "2027-07-14"
When we set the "Trip dates" date range picker to "2027-01-02" and "2027-01-09"
And I set the "Report period" date range picker to "2026-01-01" and "2026-12-31"
When I set the "Booking" date range picker to "2026-12-20" and "2026-12-22"
```

Pattern: `/^(?:I |we )?set the "([^"]*)" date range picker to "([^"]*)" and "([^"]*)"$/`

### When I pick the day "2026-12-24" in the calendar of the "Delivery date" date picker

Pick a day in the calendar of a date picker, the way a person does: open it, go back or forward month by month to the month of the date, and click the day. The date is written as the field shows it (YYYY-MM-DD by default).

```gherkin
When I pick the day "2026-12-24" in the calendar of the "Delivery date" date picker
And I pick the day "2027-02-14" in the calendar of the "Delivery date" date picker
When we pick the day "2026-11-30" in the calendar of the "Birthday" date picker
And I pick the day "2027-01-01" in the calendar of the "Start" date picker
When I pick the day "2026-12-31" in the calendar of the "Delivery date" date picker
```

Pattern: `/^(?:I |we )?pick the day "(\d{4})-(\d{2})-(\d{2})" in the calendar of the "([^"]*)" date picker$/`

### When I sort the "Team members" table by "Age"

Sort a table by a column, in ascending order (the default) or in descending order: the column's header is clicked until its aria-sort says so.

```gherkin
When I sort the "Team members" table by "Age"
And I sort the "Team members" table by "Name" in descending order
When we sort the "Team members" table by "Age" in ascending order
And I sort the "Orders" table by "Total" in descending order
When I sort the "Invoices" table by "Date"
```

Pattern: `/^(?:I |we )?sort the "([^"]*)" table by "([^"]*)"(?: in (ascending|descending) order)?$/`

### Then the "Team members" table should be sorted by "Age" in ascending order

A table is sorted by a column, in an order (read from the aria-sort of the column's header).

```gherkin
Then the "Team members" table should be sorted by "Age" in ascending order
And the "Team members" table should be sorted by "Name" in descending order
Then the "Orders" table should be sorted by "Date" in descending order
And the "Team members" table should be sorted by "Name" in ascending order
Then the "Invoices" table should be sorted by "Total" in ascending order
```

Pattern: `/^the "([^"]*)" table should be sorted by "([^"]*)" in (ascending|descending) order$/`

### Then the "Team members" table should not be sorted

A table is sorted by no column.

```gherkin
Then the "Team members" table should not be sorted
And the "Orders" table should not be sorted
Then the "Invoices" table should not be sorted
And the "Team members" table should not be sorted
Then the "Products" table should not be sorted
```

Pattern: `/^the "([^"]*)" table should not be sorted$/`

### When I filter the "City" column of the "Team members" table by "London"

Filter a table by the choices of a column's filter menu: tick each one (separated by commas), then OK. Choices ticked before stay ticked.

```gherkin
When I filter the "City" column of the "Team members" table by "London"
And I filter the "City" column of the "Team members" table by "London, Sydney"
When we filter the "Status" column of the "Orders" table by "Paid"
And I filter the "City" column of the "Team members" table by "Amman"
When I filter the "Role" column of the "Users" table by "Editor, Author"
```

Pattern: `/^(?:I |we )?filter the "([^"]*)" column of the "([^"]*)" table by "([^"]*)"$/`

### When I search the "Name" column of the "Team members" table for "ada"

Search a table by the search box of a column's filter menu (type, then Enter).

```gherkin
When I search the "Name" column of the "Team members" table for "ada"
And I search the "Name" column of the "Team members" table for "Stone"
When we search the "Email" column of the "Users" table for "example.org"
And I search the "Name" column of the "Team members" table for "zzz"
When I search the "Title" column of the "Articles" table for "release"
```

Pattern: `/^(?:I |we )?search the "([^"]*)" column of the "([^"]*)" table for "([^"]*)"$/`

### When I reset the filter of the "City" column of the "Team members" table

Take a column's filter away: Reset in its filter menu, then OK.

```gherkin
When I reset the filter of the "City" column of the "Team members" table
And I reset the filter of the "Name" column of the "Team members" table
When we reset the filter of the "Status" column of the "Orders" table
And I reset the filter of the "Role" column of the "Users" table
When I reset the filter of the "City" column of the "Team members" table
```

Pattern: `/^(?:I |we )?reset the filter of the "([^"]*)" column of the "([^"]*)" table$/`

### Then the "City" column of the "Team members" table should be filtered

A column of a table is filtered (its filter button is marked as in use), or not.

```gherkin
Then the "City" column of the "Team members" table should be filtered
And the "Name" column of the "Team members" table should not be filtered
Then the "Status" column of the "Orders" table should be filtered
But the "City" column of the "Team members" table should not be filtered
Then the "Name" column of the "Team members" table should be filtered
```

Pattern: `/^the "([^"]*)" column of the "([^"]*)" table should( not)? be filtered$/`

### Then the "Team members" table should show 10 rows

How many rows a table shows on its current page ("no rows": the table shows its empty state).

```gherkin
Then the "Team members" table should show 10 rows
And the "Team members" table should show no rows
Then the "Team members" table should show 1 row
And the "Orders" table should show 5 rows
Then the "Team members" table should show 3 rows
```

Pattern: `/^the "([^"]*)" table should show (\d+|no) rows?$/`

### Then the "Age" column of the "Team members" table should start with "21, 22, 24"

The first values of a column of a table on its current page, in order (separated by commas): what a sort gives.

```gherkin
Then the "Age" column of the "Team members" table should start with "21, 22, 24"
And the "Name" column of the "Team members" table should start with "Ada Lovelace, Ben Stone"
Then the "City" column of the "Team members" table should start with "London"
And the "Name" column of the "Team members" table should start with "Yara Hart"
Then the "Total" column of the "Orders" table should start with "10.00, 12.50"
```

Pattern: `/^the "([^"]*)" column of the "([^"]*)" table should start with "([^"]*)"$/`

### Then every row of the "Team members" table should have "London" in the "City" column

Every row of a table on its current page has a value in a column (what a filter gives).

```gherkin
Then every row of the "Team members" table should have "London" in the "City" column
And every row of the "Team members" table should have "Active" in the "Status" column
Then every row of the "Orders" table should have "Paid" in the "Status" column
And every row of the "Team members" table should have "Sydney" in the "City" column
Then every row of the "Users" table should have "Editor" in the "Role" column
```

Pattern: `/^every row of the "([^"]*)" table should have "([^"]*)" in the "([^"]*)" column$/`

### Then the "Team members" table should have a row with "Ada Lovelace"

A table has a row with a text in one of its cells on its current page, or not.

```gherkin
Then the "Team members" table should have a row with "Ada Lovelace"
And the "Team members" table should not have a row with "Ada Lovelace"
Then the "Orders" table should have a row with "#1042"
But the "Team members" table should not have a row with "Zed Unknown"
Then the "Team members" table should have a row with "Ben Stone"
```

Pattern: `/^the "([^"]*)" table should( not)? have a row with "([^"]*)"$/`

### When I press "Delete" in the row of "Ada Lovelace" in the "Team members" table

Press a button (or a link) in the row of a table that holds a text.

```gherkin
When I press "Delete" in the row of "Ada Lovelace" in the "Team members" table
And I press "Edit" in the row of "Ben Stone" in the "Team members" table
When we press "Open" in the row of "#1042" in the "Orders" table
And I press "Delete" in the row of "Chloe Park" in the "Team members" table
When I press "Archive" in the row of "Spring sale" in the "Campaigns" table
```

Pattern: `/^(?:I |we )?press "([^"]*)" in the row of "([^"]*)" in the "([^"]*)" table$/`

### When I select the rows of "Ada Lovelace, Ben Stone" in the "Team members" table

Select rows of a table (their checkboxes), by a text of each row (separated by commas), or every row of the current page (the checkbox of the header).

```gherkin
When I select the rows of "Ada Lovelace, Ben Stone" in the "Team members" table
And I select the rows of "Chloe Park" in the "Team members" table
When we select every row of the page in the "Team members" table
And I select the rows of "#1042, #1043" in the "Orders" table
When I select every row of the page in the "Orders" table
```

Pattern: `/^(?:I |we )?select (?:the rows of "([^"]*)"|every row of the page) in the "([^"]*)" table$/`

### Then 2 rows of the "Team members" table should be selected

How many rows of a table are selected on its current page.

```gherkin
Then 2 rows of the "Team members" table should be selected
And no rows of the "Team members" table should be selected
Then 10 rows of the "Team members" table should be selected
And 1 row of the "Orders" table should be selected
Then 5 rows of the "Team members" table should be selected
```

Pattern: `/^(\d+|no) rows? of the "([^"]*)" table should be selected$/`

### When I go to page 2 of the "Team members" table

Go to a page of a table (its number, or the next or the previous one), with its pagination.

```gherkin
When I go to page 2 of the "Team members" table
And I go to the next page of the "Team members" table
When we go to the previous page of the "Team members" table
And I go to page 3 of the "Team members" table
When I go to page 1 of the "Orders" table
```

Pattern: `/^(?:I |we )?go to (?:page (\d+)|the (next|previous) page) of the "([^"]*)" table$/`

### Then the "Team members" table should be on page 2

The page of a table that is shown.

```gherkin
Then the "Team members" table should be on page 2
And the "Team members" table should be on page 1
Then the "Orders" table should be on page 3
And the "Team members" table should be on page 3
Then the "Invoices" table should be on page 1
```

Pattern: `/^the "([^"]*)" table should be on page (\d+)$/`

### When I show 5 rows per page in the "Team members" table

Show a number of rows per page in a table, with the page size choice of its pagination.

```gherkin
When I show 5 rows per page in the "Team members" table
And I show 20 rows per page in the "Team members" table
When we show 10 rows per page in the "Team members" table
And I show 50 rows per page in the "Orders" table
When I show 5 rows per page in the "Orders" table
```

Pattern: `/^(?:I |we )?show (\d+) rows per page in the "([^"]*)" table$/`

### Then the pagination of the "Team members" table should say "25 users"

The total a table's pagination says (its total text, for example "25 users").

```gherkin
Then the pagination of the "Team members" table should say "25 users"
And the pagination of the "Team members" table should say "24 users"
Then the pagination of the "Orders" table should say "Total 120 items"
And the pagination of the "Team members" table should say "5 users"
Then the pagination of the "Invoices" table should say "1-10 of 42"
```

Pattern: `/^the pagination of the "([^"]*)" table should say "([^"]*)"$/`

### When I upload "notes.txt" with the "Select files" button

Upload files (separated by commas) with an upload button, or with the drop area that reads a text (a click on it opens the same file chooser). The file chooser the page opens gets the files.

```gherkin
When I upload "notes.txt" with the "Select files" button
And I upload "notes.txt, report.pdf" with the "Select files" button
When we upload "report.pdf" with the "Click or drag files here to upload" drop area
And I upload "fail-notes.txt" with the "Select files" button
When I upload "picture.png" with the "Select files" button
```

Pattern: `/^(?:I |we )?upload "([^"]*)" with the "([^"]*)" (button|drop area)$/`

### Then the file "notes.txt" should be uploaded

A file is in the upload list, uploaded or failed. Waits for the upload to end.

```gherkin
Then the file "notes.txt" should be uploaded
And the file "fail-notes.txt" should have failed to upload
Then the file "report.pdf" should be uploaded
And the file "notes.txt" should be uploaded
Then the file "fail-report.pdf" should have failed to upload
```

Pattern: `/^the file "([^"]*)" should (be uploaded|have failed to upload)$/`

### Then the file "picture.png" should not be in the upload list

A file is not in the upload list (it was refused before the upload, or removed).

```gherkin
Then the file "picture.png" should not be in the upload list
And the file "notes.txt" should not be in the upload list
Then the file "report.pdf" should not be in the upload list
And the file "big.pdf" should not be in the upload list
Then the file "fail-notes.txt" should not be in the upload list
```

Pattern: `/^the file "([^"]*)" should not be in the upload list$/`

### Then the upload list should hold 2 files

How many files the upload lists of the page show.

```gherkin
Then the upload list should hold 2 files
And the upload list should hold no files
Then the upload list should hold 1 file
And the upload list should hold 3 files
Then the upload list should hold no files
```

Pattern: `/^the upload list should hold (\d+|no) files?$/`

### When I remove the file "notes.txt" from the upload list

Remove a file from the upload list (its remove button).

```gherkin
When I remove the file "notes.txt" from the upload list
And I remove the file "fail-notes.txt" from the upload list
When we remove the file "report.pdf" from the upload list
And I remove the file "notes.txt" from the upload list
When I remove the file "summary.pdf" from the upload list
```

Pattern: `/^(?:I |we )?remove the file "([^"]*)" from the upload list$/`

### When I open the "Edit profile" window with the "Edit profile" button

Open a window or a drawer with a button (or a link) of the page, and wait until it is open.

```gherkin
When I open the "Edit profile" window with the "Edit profile" button
And I open the "Filters" drawer with the "Open filters" button
When we open the "New user" window with the "Add user" button
And I open the "Details" drawer with the "Show details" link
When I open the "Settings" drawer with the "Settings" button
```

Pattern: `/^(?:I |we )?open the "([^"]*)" (window|drawer) with the "([^"]*)" (button|link)$/`

### Then the "Edit profile" window should be open

A window or a drawer is open (visible, its opening motion over), or not (gone, its closing motion over).

```gherkin
Then the "Edit profile" window should be open
And the "Edit profile" window should not be open
Then the "Filters" drawer should be open
But the "Filters" drawer should not be open
Then the "New user" window should be open
```

Pattern: `/^the "([^"]*)" (window|drawer) should( not)? be open$/`

### Then the "Delete user" window should read "This cannot be undone."

A window or a drawer shows a text (in its body), or not.

```gherkin
Then the "Delete user" window should read "This cannot be undone."
And the "Filters" drawer should read "Filters narrow the list of projects."
Then the "Edit profile" window should not read "Please enter a name."
And the "Edit profile" window should read "Please enter a name."
Then the "Filters" drawer should not read "No filters"
```

Pattern: `/^the "([^"]*)" (window|drawer) should( not)? read "([^"]*)"$/`

### When I press "Save" in the "Edit profile" window

Press a button of a window or a drawer (its footer, its header, its body).

```gherkin
When I press "Save" in the "Edit profile" window
And I press "Apply" in the "Filters" drawer
When we press "Cancel" in the "Edit profile" window
And I press "Delete" in the "Delete user" window
When I press "Reset" in the "Filters" drawer
```

Pattern: `/^(?:I |we )?press "([^"]*)" in the "([^"]*)" (window|drawer)$/`

### When I close the "Edit profile" window

Close a window or a drawer: with its close button (the cross), with Escape, or with a click outside it (on the mask). Waits until it is gone.

```gherkin
When I close the "Edit profile" window
And I close the "Filters" drawer
When we close the "Edit profile" window with Escape
And I close the "Filters" drawer with a click outside it
When I close the "Filters" drawer with Escape
```

Pattern: `/^(?:I |we )?close the "([^"]*)" (window|drawer)( with Escape| with a click outside it)?$/`

### Then the focus should be in the "Edit profile" window

The focus is inside a window or a drawer (it keeps the keyboard in it while it is open).

```gherkin
Then the focus should be in the "Edit profile" window
And the focus should be in the "Filters" drawer
Then the focus should be in the "New user" window
And the focus should be in the "Delete user" window
Then the focus should be in the "Details" drawer
```

Pattern: `/^the focus should be in the "([^"]*)" (window|drawer)$/`

### Then the question "Delete the project?" should be asked

The app asks a question before an action (a confirmation window, or a small confirmation next to its button), by the question's title; or it does not (any more).

```gherkin
Then the question "Delete the project?" should be asked
And the question "Archive this project?" should be asked
Then the question "Delete the project?" should not be asked
But the question "Delete the user?" should not be asked
Then the question "Delete the user?" should be asked
```

Pattern: `/^the question "([^"]*)" should( not)? be asked$/`

### Then the question "Delete the project?" should say "The project and its files will be removed."

The text a question shows under its title (what the action will do).

```gherkin
Then the question "Delete the project?" should say "The project and its files will be removed."
And the question "Delete the user?" should say "Ada Lovelace will be removed."
Then the question "Leave the page?" should say "Your changes are not saved."
And the question "Delete the project?" should say "its files"
Then the question "Delete the user?" should say "will be removed"
```

Pattern: `/^the question "([^"]*)" should say "([^"]*)"$/`

### When I answer "Delete" to the question "Delete the project?"

Answer a question with one of its buttons (for example "OK", "Yes", "Cancel", or the app's own words). Waits until the question is gone.

```gherkin
When I answer "Delete" to the question "Delete the project?"
And I answer "Keep it" to the question "Delete the project?"
When we answer "Yes" to the question "Archive this project?"
And I answer "No" to the question "Delete the user?"
When I answer "Yes" to the question "Delete the user?"
```

Pattern: `/^(?:I |we )?answer "([^"]*)" to the question "([^"]*)"$/`

### Then the message "Changes saved" should pop up

A pop-up message shows at the top of the page (of a type, if one is named: success, error, warning, info or loading).

```gherkin
Then the message "Changes saved" should pop up
And the success message "Profile saved" should pop up
Then the error message "The server did not answer" should pop up
And the loading message "Saving the report" should pop up
Then the warning message "Your trial ends soon" should pop up
```

Pattern: `/^the (?:(success|error|warning|info|loading) )?message "([^"]*)" should pop up$/`

### Then the message "Changes saved" should go away by itself

A pop-up message goes away by itself (it is shown, then gone without a click; waited on for up to timeouts.page, 30 seconds by default).

```gherkin
Then the message "Changes saved" should go away by itself
And the message "Report saved" should go away by itself
Then the message "Profile saved" should go away by itself
And the message "The server did not answer" should go away by itself
Then the message "Project archived" should go away by itself
```

Pattern: `/^the message "([^"]*)" should go away by itself$/`

### Then no message should pop up

No pop-up message is shown (any more).

```gherkin
Then no message should pop up
And no message should pop up
Then no message should pop up
But no message should pop up
Then no message should pop up
```

Pattern: `/^no message should pop up$/`

### Then the notice "New comment" should pop up

A notice shows in the corner of the page, by its title (of a type, if one is named), with a text in its description if one is given.

```gherkin
Then the notice "New comment" should pop up
And the info notice "New comment" should pop up saying "Ada commented on your post."
Then the error notice "Backup failed" should pop up saying "The disk is full."
And the notice "Invitation" should pop up saying "Ben invited you"
Then the success notice "Export ready" should pop up
```

Pattern: `/^the (?:(success|error|warning|info) )?notice "([^"]*)" should pop up(?: saying "([^"]*)")?$/`

### Then the notice "New comment" should go away by itself

A notice goes away by itself, or stays until it is closed (still shown after five seconds: the time a notice that goes away by itself has at most, by default).

```gherkin
Then the notice "New comment" should go away by itself
And the notice "Backup failed" should stay until it is closed
Then the notice "Invitation" should stay until it is closed
And the notice "Export ready" should go away by itself
Then the notice "New comment" should go away by itself
```

Pattern: `/^the notice "([^"]*)" should (go away by itself|stay until it is closed)$/`

### When I close the notice "Backup failed"

Close a notice with its close button, and wait until it is gone.

```gherkin
When I close the notice "Backup failed"
And I close the notice "New comment"
When we close the notice "Invitation"
And I close the notice "Export ready"
When I close the notice "Backup failed"
```

Pattern: `/^(?:I |we )?close the notice "([^"]*)"$/`

### When I press "Accept" in the notice "Invitation"

Press a button of a notice (its actions).

```gherkin
When I press "Accept" in the notice "Invitation"
And I press "Undo" in the notice "Message deleted"
When we press "Retry" in the notice "Backup failed"
And I press "Open" in the notice "Export ready"
When I press "Accept" in the notice "Invitation"
```

Pattern: `/^(?:I |we )?press "([^"]*)" in the notice "([^"]*)"$/`
