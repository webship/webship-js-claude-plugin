# @webship-js/adminjs-steps

> Source: @webship-js/adminjs-steps 2.0.1 (npm, MIT), https://github.com/webship/adminjs-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I open the dashboard
- Then the "Books" card should show "12"
- Given I open the "Books" list
- When I open "Books" from the sidebar
- Then I should see the notice "Successfully created a new record"
- When I close the notice "Successfully created a new record"
- Then the admin should ask "Do you really want to remove this item?"
- When I confirm the action
- When I search the list for "tide"
- When I filter the list by "Status" with "Draft"
- When I reset the filters
- When I sort the list by "Title"
- Then the list should be sorted by "Title" ascending
- Then the list should have a row with:
- Then the list should count 12 records
- Then the list should show 10 rows
- When I go to page 2 of the list
- When I open the row "Salt and Iron"
- When I choose the "Edit" action of the row "Salt and Iron"
- When I select the row "Webship Test Book"
- Then the selection should count 1 row
- When I delete the selected rows
- When I open the new "Books" form
- When I enter "Webship Test Book" in the "Title" field
- When I choose "Basil Fernwood" in the "Author" field
- Then the "Title" field should hold "Webship Test Book"
- When I save the record
- Then the "Title" field should show the error "Another record already has this title."
- Then the record should show "Salt and Iron" as the "Title"
- When I run the "Publish" action
- Then the page should offer the "Publish" action
- Given there is no "Books" record "Webship Test Book"
- Given I log in as "administrator"
- Given I am logged in as "administrator"
- When I try to log in with the email "administrator@example.com" and the password "wrong-password"
- When I try to log in as "administrator" with a wrong password
- Then the login should be refused with "Wrong email and/or password"
- When I log out
- Then I should be logged in as "administrator"

Cucumber step definitions for admin panels made with the Node.js admin panel AdminJS, a pack for webship-js (Playwright and Cucumber): the login page and the account menu, the sidebar, resource lists (search, filters, sort, pagination, row selection and bulk delete), creating, editing, showing and deleting a record, reference pickers, custom record actions with their confirmation, the dashboard and the notices, all waited on through the admin's own signals. What a scenario makes is removed at its end.

- Install: `npm install --save-dev @webship-js/adminjs-steps`
- npm: https://www.npmjs.com/package/@webship-js/adminjs-steps
- Source: https://github.com/webship/adminjs-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/adminjs-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (39)

### When I open the dashboard

Open the dashboard (the home page of the admin) and wait until it has drawn what it holds.

```gherkin
When I open the dashboard
Given I open the dashboard
And we open the dashboard
When open the dashboard
Then I open the dashboard
```

Pattern: `/^(?:I |we )*open the dashboard$/`

### Then the "Books" card should show "12"

A card of the dashboard (a part of it under a heading) shows a text, or does not. The dashboard is the app's own: the step reads the box around the heading, whatever the dashboard draws in it.

```gherkin
Then the "Books" card should show "12"
Then the "Draft books" card should show "3"
And the "Authors" card should not show "0"
Then "Categories" card should show "3"
Then the "Published books" card should show "Open published books"
```

Pattern: `/^(?:the )*"([^"]*)" card should( not)* show "([^"]*)"$/`

### Given I open the "Books" list

Open a resource's list by the name the menu shows it with ("Books"). The admin's own pages list its resources; the step goes to the list's address and waits for its rows.

```gherkin
Given I open the "Books" list
When I open the "Authors" list
And we open the "Categories" list
When open the "Books" list
Given I open the "Authors" list
```

Pattern: `/^(?:I |we )*open the "([^"]*)" list$/`

### When I open "Books" from the sidebar

Open a page from the sidebar, the way a person does: show the sidebar when the window is too narrow for it, open the group the link is in, then follow the link.

```gherkin
When I open "Books" from the sidebar
When I open "Authors" from the sidebar
And we open "Categories" from the sidebar
When open "Books" from the sidebar
Given I open "Authors" from the sidebar
```

Pattern: `/^(?:I |we )*open "([^"]*)" from the sidebar$/`

### Then I should see the notice "Successfully created a new record"

The admin shows a notice: its text (a part of it, letter case included), and its kind when the step names one (success, error, info). "not" holds when no notice with that text shows.

```gherkin
Then I should see the notice "Successfully created a new record"
Then I should see the success notice "The book was published."
And we should see the error notice "There are validation errors"
Then I should not see the notice "Successfully deleted given record"
Then should see the success notice "Successfully updated given record"
```

Pattern: `/^(?:I |we )*should( not)* see the (?:(success|error|info) )?notice "([^"]*)"$/`

### When I close the notice "Successfully created a new record"

Close a notice with its close button, then wait until it has gone.

```gherkin
When I close the notice "Successfully created a new record"
And we close the notice "The book was published."
When close the notice "There are validation errors"
When I close the notice "Successfully updated"
Then I close the notice "Successfully deleted given record"
```

Pattern: `/^(?:I |we )*close the notice "([^"]*)"$/`

### Then the admin should ask "Do you really want to remove this item?"

The admin asks to confirm an action with a question (a part of it, letter case included).

```gherkin
Then the admin should ask "Do you really want to remove this item?"
Then the admin should ask "Publish this book?"
And the admin should ask "Take this book back to draft?"
Then admin should ask "Readers will see it at once."
Then the admin should ask "remove this item"
```

Pattern: `/^(?:the )*admin should ask "([^"]*)"$/`

### When I confirm the action

Answer the confirmation the admin asks before an action: confirm it (the action runs) or cancel it (nothing changes). The step waits until the confirmation has gone.

```gherkin
When I confirm the action
When I cancel the action
And we confirm the action
When confirm the action
Then I cancel the action
```

Pattern: `/^(?:I |we )*(confirm|cancel) the action$/`

### When I search the list for "tide"

Search the list for a text: the list's filter on the field its records are named by (a book's title), a part of the text, any letter case.

```gherkin
When I search the list for "tide"
When I search the list for "Harbours"
And we search the list for "The"
When search the list for "letters"
When I search the list for "Webship Test"
```

Pattern: `/^(?:I |we )*search the list for "([^"]*)"$/`

### When I filter the list by "Status" with "Draft"

Filter the list by a field: a part of a text for a text field, an option for a list (a reference to another record, a list of values), a number for a number field. Filters given one after the other add up.

```gherkin
When I filter the list by "Status" with "Draft"
When I filter the list by "Author" with "Basil Fernwood"
And we filter the list by "Category" with "Science"
When filter the list by "Title" with "tide"
When I filter the list by "Pages" with "132"
```

Pattern: `/^(?:I |we )*filter the list by "([^"]*)" with "([^"]*)"$/`

### When I reset the filters

Take every filter off the list (the "Reset" button of the filters).

```gherkin
When I reset the filters
And we reset the filters
When reset the filters
Then I reset the filters
Given I reset the filters
```

Pattern: `/^(?:I |we )*reset the filters$/`

### When I sort the list by "Title"

Sort the list by a column, by its header: ascending or descending (ascending when the step says neither). The step presses the header until the list is in that order.

```gherkin
When I sort the list by "Title"
When I sort the list by "Pages" descending
And we sort the list by "Title" ascending
When sort the list by "Id" descending
When I sort the list by "Status" ascending
```

Pattern: `/^(?:I |we )*sort the list by "([^"]*)"(?: (ascending|descending))?$/`

### Then the list should be sorted by "Title" ascending

The list is sorted by a column, in an order: the header shows the sort mark and the rows of the page read in that order (numbers as numbers, texts by letter).

```gherkin
Then the list should be sorted by "Title" ascending
Then the list should be sorted by "Pages" descending
And the list should be sorted by "Id" ascending
Then list should be sorted by "Title" descending
Then the list should be sorted by "Status" ascending
```

Pattern: `/^(?:the )*list should be sorted by "([^"]*)" (ascending|descending)$/`

### Then the list should have a row with:

The list shows (or does not show) a row whose cells hold these values, one column header and its value a line. Only the columns the table names are compared; a cell matches when it reads the value whole, white space collapsed.

```gherkin
Then the list should have a row with:
Then the list should not have a row with:
And the list should have a row with:
Then list should have a row with:
Then the list should have a row with:
```

Pattern: `/^(?:the )*list should( not)* have a row with:$/`

### Then the list should count 12 records

The list counts a number of records (the number beside its heading: all the records the filters keep, on every page).

```gherkin
Then the list should count 12 records
Then the list should count 1 record
And the list should count 3 records
Then list should count 0 records
Then the list should count 4 records
```

Pattern: `/^(?:the )*list should count (\d+) records?$/`

### Then the list should show 10 rows

The page of the list shows a number of rows (one page of the records).

```gherkin
Then the list should show 10 rows
Then the list should show 2 rows
And the list should show 1 row
Then list should show 0 rows
Then the list should show 3 rows
```

Pattern: `/^(?:the )*list should show (\d+) rows?$/`

### When I go to page 2 of the list

Go to a page of the list with its page buttons, and wait for its rows.

```gherkin
When I go to page 2 of the list
When I go to page 1 of the list
And we go to page 2 of the list
When go to page 1 of the list
When I go to page 3 of the list
```

Pattern: `/^(?:I |we )*go to page (\d+) of the list$/`

### When I open the row "Salt and Iron"

Open a record from the list by its row (a cell of it, whole): the record's page shows.

```gherkin
When I open the row "Salt and Iron"
When I open the row "Basil Fernwood"
And we open the row "Fiction"
When open the row "Webship Test Book"
When I open the row "A Map of Tides"
```

Pattern: `/^(?:I |we )*open the row "([^"]*)"$/`

### When I choose the "Edit" action of the row "Salt and Iron"

Run an action of a row from its menu of actions (Show, Edit, Delete, or an action of the resource's own). The menu opens when the pointer is over its button, as for a person.

```gherkin
When I choose the "Edit" action of the row "Salt and Iron"
When I choose the "Publish" action of the row "Webship Test Book"
And we choose the "Delete" action of the row "Webship Test Book"
When choose the "Show" action of the row "Small Stars"
When I choose the "Unpublish" action of the row "Webship Test Book"
```

Pattern: `/^(?:I |we )*choose the "([^"]*)" action of the row "([^"]*)"$/`

### When I select the row "Webship Test Book"

Select a row of the list by a cell of it (whole), or every row of the page, with the check box a person sees.

```gherkin
When I select the row "Webship Test Book"
When I select all the rows
And we select the row "Webship Test Second Book"
When select the row "Salt and Iron"
When I select all the rows
```

Pattern: `/^(?:I |we )*select (?:the row "([^"]*)"|all the rows)$/`

### Then the selection should count 1 row

The list counts a number of selected rows (the line over the table: "Selected (2)").

```gherkin
Then the selection should count 1 row
Then the selection should count 2 rows
And the selection should count 10 rows
Then selection should count 1 row
Then the selection should count 3 rows
```

Pattern: `/^(?:the )*selection should count (\d+) rows?$/`

### When I delete the selected rows

Delete the selected rows all at once: "Delete all" over the table, then the button of the page that lists them ("Confirm the removal of 2 records"). The list shows again, with the admin's notice.

```gherkin
When I delete the selected rows
And we delete the selected rows
When delete the selected rows
Then I delete the selected rows
When I delete the selected rows
```

Pattern: `/^(?:I |we )*delete the selected rows$/`

### When I open the new "Books" form

Open the form of a new record of a resource, by the name the menu shows it with.

```gherkin
When I open the new "Books" form
When I open the new "Authors" form
And we open the new "Categories" form
When open the new "Books" form
Given I open the new "Books" form
```

Pattern: `/^(?:I |we )*open the new "([^"]*)" form$/`

### When I enter "Webship Test Book" in the "Title" field

Enter a text into a field of the form, by its label (a text box or a text area). "" empties it.

```gherkin
When I enter "Webship Test Book" in the "Title" field
When I enter "150" in the "Pages" field
And we enter "A short summary." in the "Summary" field
When enter "" in the "Pages" field
When I enter "Webship Test Author" in the "Name" field
```

Pattern: `/^(?:I |we )*enter "([^"]*)" in the "([^"]*)" field$/`

### When I choose "Basil Fernwood" in the "Author" field

Pick an option of a list field, by its label: a reference to another record (the list loads the records that match what is typed) or a list of values. The option is named as the list shows it.

```gherkin
When I choose "Basil Fernwood" in the "Author" field
When I choose "Science" in the "Category" field
And we choose "Draft" in the "Status" field
When choose "Published" in the "Status" field
When I choose "Ada Brightwater" in the "Author" field
```

Pattern: `/^(?:I |we )*choose "([^"]*)" in the "([^"]*)" field$/`

### Then the "Title" field should hold "Webship Test Book"

A field of the form holds a value (the text of a box, the option chosen in a list), or does not.

```gherkin
Then the "Title" field should hold "Webship Test Book"
Then the "Author" field should hold "Basil Fernwood"
And the "Status" field should hold "Draft"
Then "Pages" field should not hold "0"
Then the "Category" field should hold ""
```

Pattern: `/^(?:the )*"([^"]*)" field should( not)* hold "([^"]*)"$/`

### When I save the record

Save the form ("Save"), then wait for what the admin says: a notice, and the errors under the fields when it refuses.

```gherkin
When I save the record
And we save the record
When save the record
Then I save the record
When I save the record
```

Pattern: `/^(?:I |we )*save the record$/`

### Then the "Title" field should show the error "Another record already has this title."

A field of the form shows an error under it (a part of it, letter case included), or shows none.

```gherkin
Then the "Title" field should show the error "Another record already has this title."
Then the "Author" field should show the error "Author is required."
And the "Pages" field should show the error "Pages must be 1 or more."
Then the "Title" field should not show an error
Then "Status" field should show the error "Status is required."
```

Pattern: `/^(?:the )*"([^"]*)" field should (?:(not) show an error|show the error "([^"]*)")$/`

### Then the record should show "Salt and Iron" as the "Title"

The page of a record shows a field with a value (the text beside its label, whole; a reference reads as the name of the record it points to), or does not.

```gherkin
Then the record should show "Salt and Iron" as the "Title"
Then the record should show "Basil Fernwood" as the "Author"
And the record should show "Published" as the "Status"
Then record should not show "Draft" as the "Status"
Then the record should show "150" as the "Pages"
```

Pattern: `/^(?:the )*record should( not)* show "([^"]*)" as the "([^"]*)"$/`

### When I run the "Publish" action

Run an action the page of a record (or a list) offers in its header: Edit, Delete, or an action of the resource's own. An action that asks first leaves its question open for the next step (I confirm the action).

```gherkin
When I run the "Publish" action
When I run the "Delete" action
And we run the "Edit" action
When run the "Unpublish" action
When I run the "Create new" action
```

Pattern: `/^(?:I |we )*run the "([^"]*)" action$/`

### Then the page should offer the "Publish" action

The page offers an action in its header, or does not (an action the account may not run, or one that does not fit the record, such as Publish on a published book).

```gherkin
Then the page should offer the "Publish" action
Then the page should not offer the "Delete" action
And the page should offer the "Unpublish" action
Then page should not offer the "Publish" action
Then the page should offer the "Edit" action
```

Pattern: `/^(?:the )*page should( not)* offer the "([^"]*)" action$/`

### Given there is no "Books" record "Webship Test Book"

Remove, through the admin's own API and the session of the signed-in account, the records of a resource that are named exactly so (by the field its records are named by): the clean-up of a scenario that makes records, before it starts and after a run that stopped half way. Nothing happens when there is none.

```gherkin
Given there is no "Books" record "Webship Test Book"
Given there is no "Authors" record "Webship Test Author"
And there is no "Categories" record "Webship Test Category"
Given there is no "Books" record "Webship Test Second Book"
Then there is no "Books" record "Webship Test Book"
```

Pattern: `/^there is no "([^"]*)" record "([^"]*)"$/`

### Given I log in as "administrator"

Sign in through the sign-in form as an account of worldParameters.users, by its handle, and prove the session from the account box at the top of the page (it shows the account's email).

```gherkin
Given I log in as "administrator"
When I log in as "editor"
And we log in as "administrator"
Given log in as "editor"
When I log in as "administrator"
```

Pattern: `/^(?:I |we )*log in as "([^"]*)"$/`

### Given I am logged in as "administrator"

A session of an account of worldParameters.users: the session the account opened earlier in the run when the admin still knows it, else a new sign-in through the form. Either way the account box proves it.

```gherkin
Given I am logged in as "administrator"
Given I am logged in as "editor"
And we are logged in as "administrator"
Given am logged in as "editor"
Given I am logged in as "administrator"
```

Pattern: `/^(?:I |we )*(?:am|are) logged in as "([^"]*)"$/`

### When I try to log in with the email "administrator@example.com" and the password "wrong-password"

Try to sign in with an email and a password a scenario gives (for the refusals): the step only fills and sends the form; the next step says what the page should show. "a wrong password" sends the email of an account of worldParameters.users with a password that is not its own.

```gherkin
When I try to log in with the email "administrator@example.com" and the password "wrong-password"
When I try to log in with the email "nobody@example.com" and the password "Not-the-password-1"
And we try to log in with the email "editor@example.com" and the password "123"
When try to log in with the email "editor@example.com" and the password "not-it"
When I try to log in with the email "someone@example.org" and the password "secret"
```

Pattern: `/^(?:I |we )*try to log in with the email "([^"]*)" and the password "([^"]*)"$/`

### When I try to log in as "administrator" with a wrong password

Try to sign in as an account of worldParameters.users with a password that is not its own.

```gherkin
When I try to log in as "administrator" with a wrong password
When I try to log in as "editor" with a wrong password
And we try to log in as "administrator" with a wrong password
When try to log in as "editor" with a wrong password
Given I try to log in as "administrator" with a wrong password
```

Pattern: `/^(?:I |we )*try to log in as "([^"]*)" with a wrong password$/`

### Then the login should be refused with "Wrong email and/or password"

The sign-in page refused the sign-in with a message ("Wrong email and/or password"), and no session is open.

```gherkin
Then the login should be refused with "Wrong email and/or password"
And the login should be refused with "Wrong email and/or password"
Then login should be refused with "Wrong email"
Then the login should be refused with "and/or password"
Then the login should be refused with "Wrong email and/or password"
```

Pattern: `/^(?:the )*login should be refused with "([^"]*)"$/`

### When I log out

Sign out through the account menu at the top of the page ("Log out"), then prove the session ended: the sign-in form shows.

```gherkin
When I log out
And we log out
When log out
Then I log out
And I log out
```

Pattern: `/^(?:I |we )*log out$/`

### Then I should be logged in as "administrator"

Who is signed in, from the account box at the top of the page: any account, or the account of a handle. "not" holds when the page shows the sign-in form.

```gherkin
Then I should be logged in as "administrator"
Then I should not be logged in
And we should be logged in as "editor"
Then I should be logged in
Then I should not be logged in as "editor"
```

Pattern: `/^(?:I |we )*should( not)* be logged in(?: as "([^"]*)")?$/`
