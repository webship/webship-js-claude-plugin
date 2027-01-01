# @webship-js/filament-steps

> Source: @webship-js/filament-steps 2.0.3 (npm, MIT), https://github.com/webship/filament-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I run the "Replicate" action of the page
- Then the page should offer the "Replicate" action
- When I run the "New address" action of the "Addresses" list
- When I run the "Ship" action on the "WS-TEST-0001" row
- Then the "WS-TEST-0001" row should offer the "Process" action
- Then the "Send email" modal should be open
- When I confirm the modal
- When I press "Ship & notify customer" in the modal footer
- When I close the open modal
- Then the modal should ask "Are you sure you would like to do this?"
- When I set "Name" to "Webship test lamp"
- When I set these fields:
- Then "Name" should be set to "Webship test lamp"
- Then the "Slug" field should be read only
- Then the form should show the field "Salary"
- When I upload "test-panel-photo.jpg" to the "Images" field
- Then the "Images" field should hold the file "test-panel-photo.jpg"
- When I remove the file "test-panel-photo.jpg" from the "Images" field
- When I add a row to "Order items"
- When I add the "Milestone" block to "Plan"
- Then "Order items" should have 2 rows
- Then the rows of "Plan" should be "Milestone" and "Task group"
- When I set "Quantity" to "2" in row 1 of "Order items"
- Then "Quantity" should be set to "2" in row 1 of "Order items"
- When I move row 2 of "Plan" up
- When I remove row 2 of "Plan"
- When I add the property "badge" with the value "blue" to "Metadata"
- Then "Metadata" should hold the property "badge" with the value "blue"
- When I remove the property "badge" from "Metadata"
- When I open the "Employment" tab
- Then the "Employment" tab should be open
- When I go to the next step of the wizard
- Then the wizard should be on the "Order Details" step
- When I save the form
- When I create the record
- When I delete the record
- Given there is no "Webship form task" in the "Tasks" list
- When I search the panel for "Webship Test"
- Then the global search should find "Webship Test Kettle"
- Then the global search should show the group "products"
- When I open "Webship Test Kettle" from the global search
- When I open the notifications drawer
- When I close the notifications drawer
- Then the notifications drawer should list "New order"
- When I mark all notifications as read
- Then the notifications button should show 1 unread
- When I switch the admin theme to "dark"
- Then the admin theme should be "dark"
- When I switch the current tenant to "Webship Second Team"
- Then the current tenant should be "Webship Team"
- Then the tenant menu should offer "Webship Second Team"
- Given I am on the "Products" list
- When I open "Shop Dashboard" from the sidebar
- Then the sidebar should list "Products"
- Then the "Orders" item of the sidebar should show a badge
- Then the sidebar should show "Products" as the current page
- When I collapse the "Shop" group of the sidebar
- Then the "Shop" group of the sidebar should be collapsed
- Then the page heading should be "Products"
- Then the breadcrumbs should read "Products › List"
- Then I should be on the "Products" list
- When I open "Webship Test Kettle" from the list
- When I create a new record from the list
- When I open the "Edit" page of the record
- Then the "View" page of the record should be the current one
- Then the list should count 3 records
- Then the list should show "Webship Test Kettle"
- Then the list should have 10 rows
- Then the "Webship Test Kettle" row should show "Webship Brand Alpha" in the "Brand" column
- Then the first row of the list should be "Webship Test Teapot"
- Then the list should be empty
- When I search the list for "Webship Test"
- When I clear the search of the list
- When I sort the list by "Price"
- Then the list should be sorted by "Price" in ascending order
- When I choose "Only deleted records" in the "Deleted records" filter
- Then the "Deleted records" filter should be set to "Only deleted records"
- Then the list should have the filter "Only deleted records"
- When I remove the filter "Only deleted records"
- When I clear all filters
- When I choose the "Processing" tab of the list
- Then the "Processing" tab of the list should be chosen
- When I hide the "SKU" column
- Then the list should have the column "SKU"
- When I go to page 2 of the list
- Then the list should be on page 2
- When I show 25 records per page
- When I select "Webship Test Kettle" in the list
- Then the selection should read "1 record selected"
- When I run the bulk action "Delete selected"
- Then the bulk actions should offer "Delete selected"
- When I group the list by "Order date"
- Then the list should show the group "Processing"
- When I turn reordering of the list on
- When I move "Webship Brand Beta" above "Webship Brand Alpha" in the list
- Then "Webship Brand Beta" should come before "Webship Brand Alpha" in the list
- Then the stat "Revenue / Customer" should show a value
- Then the page should show the widget "Customer Growth"
- Then the "Customer Growth" chart should be drawn
- Then the "Flagged Orders" widget should list 5 records
- Then the "Title" entry should read "Webship test post"

Cucumber step definitions for admin panels built on a Laravel app, a plugin for webship-js (Playwright and Cucumber): the panel's navigation, its pages and breadcrumbs, the dashboard widgets (stats, charts, tables), the tables of its resources (search, sorting, filters and their indicators, columns, pages, grouping, reordering, row and bulk actions with their confirmations), the forms (every kind of field, repeaters, builder blocks, tabs, wizard steps, validation errors), relation managers and view pages, modals and slide-overs, notifications, global search, the user menu and its theme, and tenancy. It brings @webship-js/laravel-steps along for the login, the password reset through the mail and the framework's pages.

- Install: `npm install --save-dev @webship-js/filament-steps`
- npm: https://www.npmjs.com/package/@webship-js/filament-steps
- Source: https://github.com/webship/filament-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions
- Load it: add `'node_modules/@webship-js/filament-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (101)

### When I run the "Replicate" action of the page

Run an action at the top of the page (beside its heading), directly or from its menu of actions. A link opens its page; an action that asks for a confirmation or a form opens its modal (assert it, fill it, confirm it with the next steps).

```gherkin
When I run the "Replicate" action of the page
When I run the "Edit" action of the page
And we run the "Restore" action of the page
When I run the "Export" action of the page
When I run the "Import" action of the page
```

Pattern: `/^(I |we )*run the "([^"]*)" action of the page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-run-the-action-of-the-page

### Then the page should offer the "Replicate" action

Assert that the page offers an action at its top (directly or in its menu of actions), or does not.

```gherkin
Then the page should offer the "Replicate" action
Then the page should not offer the "Restore" action
And the page should offer the "Delete" action
Then the page should offer the "Export" action
But the page should not offer the "Force delete" action
```

Pattern: `/^the page should( not)* offer the "([^"]*)" action$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-page-should-offer-the-action

### When I run the "New address" action of the "Addresses" list

Run an action of a table itself (at the top of the list, or of a relation manager's list): "New address", "Attach", "Export". An action with a form opens its modal.

```gherkin
When I run the "New address" action of the "Addresses" list
When I run the "Export" action of the list
And we run the "Attach" action of the "Products" list
When I run the "Import" action of the list
When I run the "New comment" action of the "Comments" list
```

Pattern: `/^(I |we )*run the "([^"]*)" action of the (?:"([^"]*)" )?list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-run-the-action-of-the-list

### When I run the "Ship" action on the "WS-TEST-0001" row

Run an action of a row of the list (the row that shows a text): a button or link of the row, or an item of its menu of actions. An action that asks for a confirmation or a form opens its modal or slide-over.

```gherkin
When I run the "Ship" action on the "WS-TEST-0001" row
When I run the "Send email" action on the "Wendy Webship" row
And we run the "Process" action on the "WS-TEST-0001" row
When I run the "Delete" action on the "Webship Test Kettle" row
When I run the "Edit" action on the "Webship note about the harbour" row of the "Addresses" list
```

Pattern: `/^(I |we )*run the "([^"]*)" action on the "([^"]*)" row(?: of the "([^"]*)" list)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-run-the-action-on-the-row

### Then the "WS-TEST-0001" row should offer the "Process" action

Assert that a row of the list offers an action (directly or in its menu of actions), or does not: actions that show only for records in a state.

```gherkin
Then the "WS-TEST-0001" row should offer the "Process" action
Then the "WS-TEST-0001" row should not offer the "Deliver" action
And the "Wendy Webship" row should offer the "Send email" action
Then the "WS-TEST-0001" row should offer the "Ship" action
But the "WS-TEST-0001" row should not offer the "Ship" action
```

Pattern: `/^the "([^"]*)" row should( not)* offer the "([^"]*)" action$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-row-should-offer-the-action

### Then the "Send email" modal should be open

Assert that a modal (or a slide-over) with a heading is open, and its transition finished; or that no modal (or none with that heading) is open.

```gherkin
Then the "Send email" modal should be open
Then the "Ship" slide-over should be open
And the "Delete" modal should be closed
Then no modal should be open
Then the "Ship" slide-over should be closed
```

Pattern: `/^(?:the "([^"]*)" (modal|slide-over) should be (open|closed)|no modal should be open)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-modal-should-be-open

### When I confirm the modal

Confirm or cancel the open modal: its primary button (the action's own name, "Confirm", "Submit"), or "Cancel"; then wait for it to close and for the action's answer. A refused form keeps the modal open, with its errors.

```gherkin
When I confirm the modal
When I cancel the modal
And we confirm the modal
When we cancel the modal
Then I confirm the modal
```

Pattern: `/^(I |we )*(confirm|cancel) the modal$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-confirm-the-modal

### When I press "Ship & notify customer" in the modal footer

Press a button in the footer of the open modal by its text (an extra action, such as "Ship & notify customer"), and wait for the answer.

```gherkin
When I press "Ship & notify customer" in the modal footer
When I press "Send" in the modal footer
And we press "Submit" in the modal footer
When I press "Cancel" in the modal footer
When I press "Delete" in the modal footer
```

Pattern: `/^(I |we )*press "([^"]*)" in the modal footer$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-press-in-the-modal-footer

### When I close the open modal

Close the open modal with its "Close" button (the cross at its top), as a person does, and wait for it to be gone.

```gherkin
When I close the open modal
When we close the open modal
And I close the open modal
Then I close the open modal
When I close the open modal
```

Pattern: `/^(I |we )*close the open modal$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-close-the-open-modal

### Then the modal should ask "Are you sure you would like to do this?"

Assert the description (the text under the heading) of the open modal: a confirmation's question.

```gherkin
Then the modal should ask "Are you sure you would like to do this?"
Then the modal should ask "Are you sure you want to delete this?"
And the modal should ask "Are you sure you would like to do this?"
Then the modal should ask "This will put the project on hold."
And the modal should ask "Are you sure you would like to do this?"
```

Pattern: `/^the modal should ask "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-modal-should-ask

### When I set "Name" to "Webship test lamp"

Set a field of the form (or of the open modal) to a value, by its label, the way a person does for its kind: type a text, a number or a date (2026-12-01), pick an option of a list (searching for it when the list searches the server), turn a switch "on" or "off", check a checkbox ("checked", "unchecked"), check the options of a list of checkboxes ("PHP, Laravel"), choose a radio or toggle button, write a rich or Markdown text, add tags ("a, b").

```gherkin
When I set "Name" to "Webship test lamp"
When I set "Visibility" to "off"
And I set "Brand" to "Webship Brand Alpha"
When I set "Labels" to "Bug, Feature"
And we set "Due date" to "2026-12-01"
```

Pattern: `/^(I |we )*set "([^"]*)" to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-set-to

### When I set these fields:

Set several fields of the form, one per row of a table: the label, then the value.

```gherkin
When I set these fields:
When we set these fields:
And I set these fields:
Given I set these fields:
Then I set these fields:
```

Pattern: `/^(I |we )*set these fields:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-set-these-fields

### Then "Name" should be set to "Webship test lamp"

Assert what a field of the form holds, as a person reads it: the text, the chosen option (or options, separated by commas), "on" or "off" for a switch, "checked" or "unchecked" for a checkbox, the checked options of a list, the text of a rich editor, the tags.

```gherkin
Then "Name" should be set to "Webship test lamp"
Then "Visibility" should be set to "off"
And "Brand" should be set to "Webship Brand Alpha"
Then "Labels" should be set to "Bug, Feature"
And "Due date" should be set to "2026-12-01"
```

Pattern: `/^"([^"]*)" should be set to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-should-be-set-to

### Then the "Slug" field should be read only

Assert that a field of the form cannot be changed (disabled or read only), or that it can.

```gherkin
Then the "Slug" field should be read only
Then the "Name" field should not be read only
And the "Number" field should be read only
Then the "To" field should be read only
And the "Title" field should not be read only
```

Pattern: `/^the "([^"]*)" field should( not)* be read only$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-field-should-be-read-only

### Then the form should show the field "Salary"

Assert that the form shows a field (by its label), or does not: a form shows and hides fields as its other fields change.

```gherkin
Then the form should show the field "Salary"
Then the form should not show the field "Hourly rate"
And the form should show the field "Hourly rate"
Then the form should not show the field "Salary"
And the form should show the field "Metadata"
```

Pattern: `/^the form should( not)* show the field "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-form-should-show-the-field

### When I upload "test-panel-photo.jpg" to the "Images" field

Upload a file to an upload field, as a person picks it, and wait for the upload to finish (or to be refused: assert it with the next step). The file is named by its path, or found in tests/assets/ (of the project, then of this pack).

```gherkin
When I upload "test-panel-photo.jpg" to the "Images" field
When I upload "test-panel-image.png" to the "Images" field
And we upload "test-panel-photo.jpg" to the "Attachments" field
When I upload "tests/assets/test-panel-photo.jpg" to the "Images" field
When I upload "test-panel-photo.jpg" to the "Receipt" field
```

Pattern: `/^(I |we )*upload "([^"]*)" to the "([^"]*)" field$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-upload-to-the-field

### Then the "Images" field should hold the file "test-panel-photo.jpg"

Assert that an upload field holds a file whose upload finished, or that it refused the file with a message (the type or the size it takes).

```gherkin
Then the "Images" field should hold the file "test-panel-photo.jpg"
Then the "Images" field should refuse the file "test-panel-image.png" with "File of invalid type"
And the "Attachments" field should hold the file "test-panel-photo.jpg"
Then the "Images" field should not hold the file "test-panel-photo.jpg"
And the "Receipt" field should hold the file "test-panel-photo.jpg"
```

Pattern: `/^the "([^"]*)" field should( not)* (hold|refuse) the file "([^"]*)"(?: with "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-field-should-hold-the-file

### When I remove the file "test-panel-photo.jpg" from the "Images" field

Remove a file from an upload field, with its "Remove" button.

```gherkin
When I remove the file "test-panel-photo.jpg" from the "Images" field
When I remove the file "test-panel-image.png" from the "Images" field
And we remove the file "test-panel-photo.jpg" from the "Attachments" field
When I remove the file "test-panel-photo.jpg" from the "Receipt" field
Then I remove the file "test-panel-image.png" from the "Images" field
```

Pattern: `/^(I |we )*remove the file "([^"]*)" from the "([^"]*)" field$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-remove-the-file-from-the-field

### When I add a row to "Order items"

Add a row to a repeater with its "Add" button, at the end.

```gherkin
When I add a row to "Order items"
When we add a row to "Items"
And I add a row to "Line items"
When I add a row to "Expense lines"
When I add a row to "Order items"
```

Pattern: `/^(I |we )*add a row to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-add-a-row-to

### When I add the "Milestone" block to "Plan"

Add a block to a builder: its "Add" button, then the block by its name in the list it opens.

```gherkin
When I add the "Milestone" block to "Plan"
When we add the "Task group" block to "Plan"
And I add the "Checkpoint" block to "Plan"
When I add the "Milestone" block to "Content"
When I add the "Checkpoint" block to "Plan"
```

Pattern: `/^(I |we )*add the "([^"]*)" block to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-add-the-block-to

### Then "Order items" should have 2 rows

Assert the number of rows (items, blocks) of a repeater or a builder.

```gherkin
Then "Order items" should have 2 rows
Then "Plan" should have 3 rows
And "Items" should have 1 row
Then "Expense lines" should have 2 rows
Then "Plan" should have 0 rows
```

Pattern: `/^"([^"]*)" should have (\d+) rows?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-should-have-2-rows

### Then the rows of "Plan" should be "Milestone" and "Task group"

Assert the rows of a builder (or the labels of a repeater's items), in order.

```gherkin
Then the rows of "Plan" should be "Milestone" and "Task group"
Then the rows of "Plan" should be "Milestone", "Task group" and "Checkpoint"
And the rows of "Plan" should be "Checkpoint"
Then the rows of "Content" should be "Milestone" and "Checkpoint"
Then the rows of "Plan" should be "Task group" and "Milestone"
```

Pattern: `/^the rows of "([^"]*)" should be ((?:"[^"]*"(?:, | and )?)+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-rows-of-should-be-and

### When I set "Quantity" to "2" in row 1 of "Order items"

Set a field inside a row of a repeater or a builder (1-based, top down).

```gherkin
When I set "Quantity" to "2" in row 1 of "Order items"
When I set "Product" to "Webship Test Kettle" in row 1 of "Order items"
And we set "Title" to "First milestone" in row 2 of "Plan"
When I set "Amount" to "12.50" in row 1 of "Expense lines"
When I set "Unit price" to "25" in row 1 of "Order items"
```

Pattern: `/^(I |we )*set "([^"]*)" to "([^"]*)" in row (\d+) of "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-set-to-in-row-1-of

### Then "Quantity" should be set to "2" in row 1 of "Order items"

Assert a field inside a row of a repeater or a builder.

```gherkin
Then "Quantity" should be set to "2" in row 1 of "Order items"
Then "Product" should be set to "Webship Test Kettle" in row 1 of "Order items"
And "Title" should be set to "First milestone" in row 2 of "Plan"
Then "Amount" should be set to "12.50" in row 1 of "Expense lines"
Then "Unit price" should be set to "25.00" in row 1 of "Order items"
```

Pattern: `/^"([^"]*)" should be set to "([^"]*)" in row (\d+) of "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-should-be-set-to-in-row-1-of

### When I move row 2 of "Plan" up

Move a row of a repeater or a builder up or down with its buttons.

```gherkin
When I move row 2 of "Plan" up
When I move row 1 of "Plan" down
And we move row 2 of "Order items" up
When I move row 1 of "Order items" down
When I move row 3 of "Plan" up
```

Pattern: `/^(I |we )*move row (\d+) of "([^"]*)" (up|down)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-move-row-2-of-up

### When I remove row 2 of "Plan"

Remove a row of a repeater or a builder with its delete button (and the confirmation the field may ask for).

```gherkin
When I remove row 2 of "Plan"
When I remove row 1 of "Order items"
And we remove row 3 of "Plan"
When I remove row 2 of "Order items"
When I remove row 1 of "Expense lines"
```

Pattern: `/^(I |we )*remove row (\d+) of "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-remove-row-2-of

### When I add the property "badge" with the value "blue" to "Metadata"

Add a property to a key-value field ("Add row"), with its key and value.

```gherkin
When I add the property "badge" with the value "blue" to "Metadata"
When we add the property "floor" with the value "3" to "Metadata"
And I add the property "desk" with the value "A12" to "Metadata"
When I add the property "badge" with the value "red" to "Metadata"
When I add the property "team" with the value "Webship" to "Metadata"
```

Pattern: `/^(I |we )*add the property "([^"]*)" with the value "([^"]*)" to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-add-the-property-with-the-value-to

### Then "Metadata" should hold the property "badge" with the value "blue"

Assert that a key-value field holds a property with a value, or does not hold the property.

```gherkin
Then "Metadata" should hold the property "badge" with the value "blue"
Then "Metadata" should not hold the property "badge"
And "Metadata" should hold the property "floor" with the value "3"
Then "Metadata" should hold the property "desk" with the value "A12"
But "Metadata" should not hold the property "floor"
```

Pattern: `/^"([^"]*)" should( not)* hold the property "([^"]*)"(?: with the value "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-should-hold-the-property-with-the-value

### When I remove the property "badge" from "Metadata"

Remove a property from a key-value field, with the delete button of its row.

```gherkin
When I remove the property "badge" from "Metadata"
When we remove the property "floor" from "Metadata"
And I remove the property "desk" from "Metadata"
When I remove the property "team" from "Metadata"
Then I remove the property "badge" from "Metadata"
```

Pattern: `/^(I |we )*remove the property "([^"]*)" from "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-remove-the-property-from

### When I open the "Employment" tab

Open a tab of the form (its fields show, the others hide).

```gherkin
When I open the "Employment" tab
When we open the "Documents & Metadata" tab
And I open the "Personal" tab
When I open the "Plan" tab
When I open the "Details" tab
```

Pattern: `/^(I |we )*open the "([^"]*)" tab$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-open-the-tab

### Then the "Employment" tab should be open

Assert which tab of the form is open.

```gherkin
Then the "Employment" tab should be open
Then the "Personal" tab should be open
And the "Documents & Metadata" tab should be open
Then the "Plan" tab should be open
Then the "Details" tab should be open
```

Pattern: `/^the "([^"]*)" tab should be open$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-tab-should-be-open

### When I go to the next step of the wizard

Go to the next step of the wizard ("Next"; the step's fields are checked first, and a refused step stays on screen with its errors), or back to the previous one.

```gherkin
When I go to the next step of the wizard
When I go back to the previous step of the wizard
And we go to the next step of the wizard
When we go back to the previous step of the wizard
Then I go to the next step of the wizard
```

Pattern: `/^(I |we )*go (to the next|back to the previous) step of the wizard$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-go-to-the-next-step-of-the-wizard

### Then the wizard should be on the "Order Details" step

Assert the step of the wizard on screen (by its label, its number left out).

```gherkin
Then the wizard should be on the "Order Details" step
Then the wizard should be on the "Order Items" step
And the wizard should be on the "Order Details" step
Then the wizard should be on the "Expense Details" step
Then the wizard should be on the "Line Items" step
```

Pattern: `/^the wizard should be on the "([^"]*)" step$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-wizard-should-be-on-the-step

### When I save the form

Save the form on screen ("Save changes", "Save"), and wait for the answer: the page at rest, with its notification or the errors under its fields.

```gherkin
When I save the form
When we save the form
And I save the form
Then I save the form
Given I save the form
```

Pattern: `/^(I |we )*save the form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-save-the-form

### When I create the record

Create the record of the form on screen ("Create"), or create it and start another one ("Create & create another"); the panel then opens the record's page, or empties the form.

```gherkin
When I create the record
When I create the record and start another
And we create the record
When we create the record and start another
Then I create the record
```

Pattern: `/^(I |we )*create the record( and start another)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-create-the-record

### When I delete the record

Delete the record of the page with the "Delete" action at its top, and its confirmation; the panel goes back to the list.

```gherkin
When I delete the record
When we delete the record
And I delete the record
Then I delete the record
When I delete the record
```

Pattern: `/^(I |we )*delete the record$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-delete-the-record

### Given there is no "Webship form task" in the "Tasks" list

Make sure a resource has no record by a name (a leftover of a run that was stopped half way), the way a person removes it: the list, its deleted records too when it keeps them, the record's page, and its "Force delete" (or "Delete") action with the confirmation. A record that is not there changes nothing.

```gherkin
Given there is no "Webship form task" in the "Tasks" list
Given there is no "Webship Form Employee" in the "Employees" list
And there is no "Webship duplicate kettle" in the "Products" list
Given there is no "Webship note written by the suite" in the "Notes" list
Given there is no "Webship Brand Gamma" in the "Brands" list
```

Pattern: `/^there is no "([^"]*)" in the "([^"]*)" list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/given-there-is-no-in-the-list

### When I search the panel for "Webship Test"

Search the whole panel with its global search field, as a person types it, and wait for the results of exactly that text (the results say which text they answer).

```gherkin
When I search the panel for "Webship Test"
When we search the panel for "WS-TEST-0001"
And I search the panel for "Wendy"
When I search the panel for "no record has this name"
When I search the panel for "Webship note"
```

Pattern: `/^(I |we )*search the panel for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-search-the-panel-for

### Then the global search should find "Webship Test Kettle"

Assert that the global search found a record (a result's title), or did not; or that it found nothing at all.

```gherkin
Then the global search should find "Webship Test Kettle"
Then the global search should not find "Webship Brand Alpha"
And the global search should find "WS-TEST-0001"
Then the global search should find nothing
And the global search should find "Webship note about the harbour"
```

Pattern: `/^the global search should( not)* find (?:"([^"]*)"|(nothing))$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-global-search-should-find

### Then the global search should show the group "products"

Assert that the results of the global search have a group (the resource they come from, as the panel writes it).

```gherkin
Then the global search should show the group "products"
Then the global search should show the group "orders"
And the global search should not show the group "customers"
Then the global search should show the group "notes"
And the global search should show the group "products"
```

Pattern: `/^the global search should( not)* show the group "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-global-search-should-show-the-group

### When I open "Webship Test Kettle" from the global search

Open a result of the global search (its page).

```gherkin
When I open "Webship Test Kettle" from the global search
When we open "WS-TEST-0001" from the global search
And I open "Wendy Webship" from the global search
When I open "Webship note about the harbour" from the global search
When I open "Webship Test Teapot" from the global search
```

Pattern: `/^(I |we )*open "([^"]*)" from the global search$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-open-from-the-global-search

### When I open the notifications drawer

Open the drawer of the notifications the panel keeps for the account, and wait for it to slide in.

```gherkin
When I open the notifications drawer
When we open the notifications drawer
And I open the notifications drawer
Then I open the notifications drawer
Given I open the notifications drawer
```

Pattern: `/^(I |we )*open the notifications drawer$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-open-the-notifications-drawer

### When I close the notifications drawer

Close the notifications drawer (its close button), and wait for it to slide out; a drawer that is closed already stays so.

```gherkin
When I close the notifications drawer
When we close the notifications drawer
And I close the notifications drawer
Then I close the notifications drawer
Given I close the notifications drawer
```

Pattern: `/^(I |we )*close the notifications drawer$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-close-the-notifications-drawer

### Then the notifications drawer should list "New order"

Assert that the notifications drawer lists a notification (by its title, or its body), or is empty.

```gherkin
Then the notifications drawer should list "New order"
Then the notifications drawer should be empty
And the notifications drawer should not list "New order"
Then the notifications drawer should list "New comment"
And the notifications drawer should be empty
```

Pattern: `/^the notifications drawer should(?:( not)* list "([^"]*)"| (be empty))$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-notifications-drawer-should-list

### When I mark all notifications as read

Mark every notification of the drawer as read, or clear the drawer (its actions at the top), and wait for the answer.

```gherkin
When I mark all notifications as read
When I clear the notifications drawer
And we mark all notifications as read
And we clear the notifications drawer
Then I clear the notifications drawer
```

Pattern: `/^(I |we )*(mark all notifications as read|clear the notifications drawer)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-mark-all-notifications-as-read

### Then the notifications button should show 1 unread

Assert the number of unread notifications the panel shows on its notifications button.

```gherkin
Then the notifications button should show 1 unread
Then the notifications button should show 0 unread
And the notifications button should show 2 unread
Then the notifications button should show 1 unread
And the notifications button should show 0 unread
```

Pattern: `/^the notifications button should show (\d+) unread$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-notifications-button-should-show-1-unread

### When I switch the admin theme to "dark"

Switch the theme of the panel with the theme buttons of the user menu (light, dark, or the system's).

```gherkin
When I switch the admin theme to "dark"
When I switch the admin theme to "light"
And we switch the admin theme to "system"
When I switch the admin theme to "dark"
Then I switch the admin theme to "system"
```

Pattern: `/^(I |we )*switch the admin theme to "(light|dark|system)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-switch-the-admin-theme-to

### Then the admin theme should be "dark"

Assert the theme chosen in the user menu (light, dark, system), and for light and dark that the page is drawn in it.

```gherkin
Then the admin theme should be "dark"
Then the admin theme should be "light"
And the admin theme should be "system"
Then the admin theme should be "dark"
And the admin theme should be "light"
```

Pattern: `/^the admin theme should be "(light|dark|system)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-admin-theme-should-be

### When I switch the current tenant to "Webship Second Team"

Switch the current tenant (the team, the company) with the tenant menu at the top of the sidebar; the panel opens the same page in that tenant.

```gherkin
When I switch the current tenant to "Webship Second Team"
When I switch the current tenant to "Webship Team"
And we switch the current tenant to "Webship Second Team"
When we switch the current tenant to "Webship Team"
Then I switch the current tenant to "Webship Team"
```

Pattern: `/^(I |we )*switch the current tenant to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-switch-the-current-tenant-to

### Then the current tenant should be "Webship Team"

Assert the current tenant, as the tenant menu at the top of the sidebar names it.

```gherkin
Then the current tenant should be "Webship Team"
Then the current tenant should be "Webship Second Team"
And the current tenant should be "Webship Team"
Then the current tenant should be "Webship Second Team"
And the current tenant should be "Webship Team"
```

Pattern: `/^the current tenant should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-current-tenant-should-be

### Then the tenant menu should offer "Webship Second Team"

Assert that the tenant menu offers a tenant to switch to (or an item such as "New team"), or does not.

```gherkin
Then the tenant menu should offer "Webship Second Team"
Then the tenant menu should offer "New team"
And the tenant menu should not offer "Webship Team"
Then the tenant menu should offer "Webship Team"
But the tenant menu should not offer "Webship Second Team"
```

Pattern: `/^the tenant menu should( not)* offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-tenant-menu-should-offer

### Given I am on the "Products" list

Open the list of a resource (or any page of the panel) from its item in the sidebar, as a person does: from the page on screen when it shows the sidebar, else from the panel's home. A collapsed group is opened first.

```gherkin
Given I am on the "Products" list
Given we are on the "Orders" list
And I am on the "Brands" list
Given I am on the "Employees" list
Given I am on the "Notes" list
```

Pattern: `/^(I am |we are )*on the "([^"]*)" list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/given-i-am-on-the-list

### When I open "Shop Dashboard" from the sidebar

Open a page of the panel from its item in the sidebar: a dashboard, a settings page, the list of a resource.

```gherkin
When I open "Shop Dashboard" from the sidebar
When we open "Products" from the sidebar
And I open "HR Dashboard" from the sidebar
When I open "Welcome" from the sidebar
When I open "Dashboard" from the sidebar
```

Pattern: `/^(I |we )*open "([^"]*)" from the sidebar$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-open-from-the-sidebar

### Then the sidebar should list "Products"

Assert that the sidebar lists, or does not list, an item (by its label, its badge left out): what the signed-in account may open.

```gherkin
Then the sidebar should list "Products"
Then the sidebar should not list "Users"
And the sidebar should list "Shop Dashboard"
Then the sidebar should list "Notes"
But the sidebar should not list "Settings"
```

Pattern: `/^the sidebar should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-sidebar-should-list

### Then the "Orders" item of the sidebar should show a badge

Assert the badge of a sidebar item: any badge, or the one it reads.

```gherkin
Then the "Orders" item of the sidebar should show a badge
Then the "Products" item of the sidebar should show the badge "9"
And the "Customers" item of the sidebar should not show a badge
Then the "Leave Requests" item of the sidebar should show a badge
And the "Expenses" item of the sidebar should show the badge "69"
```

Pattern: `/^the "([^"]*)" item of the sidebar should( not)* show (?:a badge|the badge "([^"]*)")$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-item-of-the-sidebar-should-show-a-badge

### Then the sidebar should show "Products" as the current page

Assert which sidebar item is the page on screen (the item the panel marks as current).

```gherkin
Then the sidebar should show "Products" as the current page
Then the sidebar should not show "Orders" as the current page
And the sidebar should show "Welcome" as the current page
Then the sidebar should show "Notes" as the current page
And the sidebar should show "Brands" as the current page
```

Pattern: `/^the sidebar should( not)* show "([^"]*)" as the current page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-sidebar-should-show-as-the-current-page

### When I collapse the "Shop" group of the sidebar

Collapse or expand a group of the sidebar, with the button of its label.

```gherkin
When I collapse the "Shop" group of the sidebar
When I expand the "Shop" group of the sidebar
And we collapse the "HR" group of the sidebar
When I expand the "Blog" group of the sidebar
And I collapse the "Projects" group of the sidebar
```

Pattern: `/^(I |we )*(collapse|expand) the "([^"]*)" group of the sidebar$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-collapse-the-group-of-the-sidebar

### Then the "Shop" group of the sidebar should be collapsed

Assert that a group of the sidebar is collapsed (its items hidden) or expanded.

```gherkin
Then the "Shop" group of the sidebar should be collapsed
Then the "Shop" group of the sidebar should be expanded
And the "HR" group of the sidebar should be expanded
Then the "Blog" group of the sidebar should be collapsed
And the "Projects" group of the sidebar should be expanded
```

Pattern: `/^the "([^"]*)" group of the sidebar should be (collapsed|expanded)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-group-of-the-sidebar-should-be-collapsed

### Then the page heading should be "Products"

Assert the heading of the page on screen.

```gherkin
Then the page heading should be "Products"
Then the page heading should be "Create Product"
And the page heading should be "Edit Webship Test Kettle"
Then the page heading should be "Manage Webship test post Comments"
And the page heading should be "Notes"
```

Pattern: `/^the page heading should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-page-heading-should-be

### Then the breadcrumbs should read "Products › List"

Assert the breadcrumbs of the page, from the first to the page on screen, separated by "›" (or ">").

```gherkin
Then the breadcrumbs should read "Products › List"
Then the breadcrumbs should read "Products › Create"
And the breadcrumbs should read "Orders › WS-TEST-0001 › Edit"
Then the breadcrumbs should read "Notes > List"
And the breadcrumbs should read "Employees › Create"
```

Pattern: `/^the breadcrumbs should read "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-breadcrumbs-should-read

### Then I should be on the "Products" list

Assert that the page on screen is the list of a resource: the heading is its name and the sidebar marks it as the current page.

```gherkin
Then I should be on the "Products" list
Then we should be on the "Orders" list
And I should be on the "Brands" list
Then I should be on the "Notes" list
And I should be on the "Tasks" list
```

Pattern: `/^(I |we )*should be on the "([^"]*)" list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-i-should-be-on-the-list

### When I open "Webship Test Kettle" from the list

Open a record from the list, as a person does: the link of its row (the page that edits or shows it).

```gherkin
When I open "Webship Test Kettle" from the list
When we open "WS-TEST-0001" from the list
And I open "Wendy Webship" from the list
When I open "Webship note about the harbour" from the list
When I open "Webship Brand Alpha" from the list
```

Pattern: `/^(I |we )*open "([^"]*)" from the list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-open-from-the-list

### When I create a new record from the list

Open the page (or the modal) that makes a new record, from the button at the top of the list ("New product").

```gherkin
When I create a new record from the list
When we create a new record from the list
And I create a new record from the list
When I create a new record from the list
Then I create a new record from the list
```

Pattern: `/^(I |we )*create a new record from the list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-create-a-new-record-from-the-list

### When I open the "Edit" page of the record

Open a page of the record's sub-navigation (the tabs or the list above the record: "View", "Edit", a page of its related records).

```gherkin
When I open the "Edit" page of the record
When I open the "Comments" page of the record
And we open the "View" page of the record
When I open the "Edit" page of the record
When we open the "Comments" page of the record
```

Pattern: `/^(I |we )*open the "([^"]*)" page of the record$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-open-the-page-of-the-record

### Then the "View" page of the record should be the current one

Assert which page of the record's sub-navigation is on screen.

```gherkin
Then the "View" page of the record should be the current one
Then the "Edit" page of the record should be the current one
And the "Comments" page of the record should be the current one
Then the "View" page of the record should be the current one
And the "Edit" page of the record should be the current one
```

Pattern: `/^the "([^"]*)" page of the record should be the current one$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-page-of-the-record-should-be-the-current-one

### Then the list should count 3 records

Assert the number of records the list counts in all its pages, as its footer writes it ("Showing 1 to 10 of 60 results"). The noun is free: records, products, orders.

```gherkin
Then the list should count 3 records
Then the list should count 3 products
And the list should count 1 order
Then the "Addresses" list should count 1 record
Then the list should count 0 records
```

Pattern: `/^the (?:"([^"]*)" )?list should count (\d+) ([a-z][a-z ]*)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-list-should-count-3-records

### Then the list should show "Webship Test Kettle"

Assert that the list shows a record on the page on screen (a cell that reads the text), or does not.

```gherkin
Then the list should show "Webship Test Kettle"
Then the list should not show "Webship Test Lantern"
And the "Addresses" list should show "Webship test street 1"
Then the list should show "WS-TEST-0001"
But the list should not show "Webship Test Teapot"
```

Pattern: `/^the (?:"([^"]*)" )?list should( not)* show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-list-should-show

### Then the list should have 10 rows

Assert the number of rows the list shows on the page on screen.

```gherkin
Then the list should have 10 rows
Then the list should have 3 rows
And the list should have 25 rows
Then the "Addresses" list should have 1 row
Then the list should have 1 row
```

Pattern: `/^the (?:"([^"]*)" )?list should have (\d+) rows?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-list-should-have-10-rows

### Then the "Webship Test Kettle" row should show "Webship Brand Alpha" in the "Brand" column

Assert the cell of a row (the row that shows a text) in a column (by its heading).

```gherkin
Then the "Webship Test Kettle" row should show "Webship Brand Alpha" in the "Brand" column
Then the "Webship Test Kettle" row should show "$25.00" in the "Price" column
And the "WS-TEST-0001" row should show "Wendy Webship" in the "Customer" column
Then the "Webship Test Teapot" row should show "WS-TEAPOT-001" in the "SKU" column
And the "Webship note about the market" row should show "Webship note about the market" in the "Title" column
```

Pattern: `/^the "([^"]*)" row should show "([^"]*)" in the "([^"]*)" column$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-row-should-show-in-the-column

### Then the first row of the list should be "Webship Test Teapot"

Assert the record of the first row of the list (a cell that reads the text).

```gherkin
Then the first row of the list should be "Webship Test Teapot"
Then the first row of the list should be "Webship Test Lantern"
And the first row of the list should be "WS-TEST-0001"
Then the first row of the list should be "Webship note about the harbour"
And the first row of the list should be "Webship Brand Alpha"
```

Pattern: `/^the first row of the list should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-first-row-of-the-list-should-be

### Then the list should be empty

Assert that the list has no record, and shows its empty state.

```gherkin
Then the list should be empty
Then the "Addresses" list should be empty
And the list should be empty
Then the "Comments" list should be empty
But the list should be empty
```

Pattern: `/^the (?:"([^"]*)" )?list should be empty$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-list-should-be-empty

### When I search the list for "Webship Test"

Search the list with its search field, as a person types it, and wait for the table to show the answer. The search is kept in the address of the page.

```gherkin
When I search the list for "Webship Test"
When we search the list for "WS-TEST-0001"
And I search the list for "kettle"
When I search the "Addresses" list for "Webship"
When I search the list for "no record has this name"
```

Pattern: `/^(I |we )*search the (?:"([^"]*)" )?list for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-search-the-list-for

### When I clear the search of the list

Empty the search field of the list.

```gherkin
When I clear the search of the list
When we clear the search of the list
And I clear the search of the list
When I clear the search of the "Addresses" list
Then I clear the search of the list
```

Pattern: `/^(I |we )*clear the search of the (?:"([^"]*)" )?list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-clear-the-search-of-the-list

### When I sort the list by "Price"

Sort the list by a column with its heading, as a person clicks it (once for ascending, again for descending).

```gherkin
When I sort the list by "Price"
When I sort the list by "Price" in descending order
And I sort the list by "Name"
When I sort the list by "Order date" in ascending order
When we sort the list by "Title" in descending order
```

Pattern: `/^(I |we )*sort the list by "([^"]*)"(?: in (ascending|descending) order)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-sort-the-list-by

### Then the list should be sorted by "Price" in ascending order

Assert that the list is sorted by a column, in an order: the heading says so (aria-sort), and the cells of the page on screen follow it.

```gherkin
Then the list should be sorted by "Price" in ascending order
Then the list should be sorted by "Price" in descending order
And the list should be sorted by "Name" in ascending order
Then the list should be sorted by "Order date" in descending order
And the list should be sorted by "Title" in ascending order
```

Pattern: `/^the list should be sorted by "([^"]*)" in (ascending|descending) order$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-list-should-be-sorted-by-in-ascending-order

### When I choose "Only deleted records" in the "Deleted records" filter

Filter the list: open its filters, set a filter's field to a value (a choice, a date, a text, on or off), apply them and wait for the table.

```gherkin
When I choose "Only deleted records" in the "Deleted records" filter
When I choose "Webship Brand Alpha" in the "Brand" filter
And I choose "2026-01-01" in the "Created from" filter
When I choose "Yes" in the "Is published" filter
When we choose "Without deleted records" in the "Deleted records" filter
```

Pattern: `/^(I |we )*choose "([^"]*)" in the "([^"]*)" filter$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-choose-in-the-filter

### Then the "Deleted records" filter should be set to "Only deleted records"

Assert the value of a filter's field (the filters are opened to read it, and closed again).

```gherkin
Then the "Deleted records" filter should be set to "Only deleted records"
Then the "Brand" filter should be set to "Webship Brand Alpha"
And the "Created from" filter should be set to "2026-01-01"
Then the "Deleted records" filter should be set to "Without deleted records"
And the "Is published" filter should be set to "Yes"
```

Pattern: `/^the "([^"]*)" filter should be set to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-filter-should-be-set-to

### Then the list should have the filter "Only deleted records"

Assert that the list shows the indicator of an active filter (the badge above the rows), or does not.

```gherkin
Then the list should have the filter "Only deleted records"
Then the list should not have the filter "Only deleted records"
And the list should have the filter "Brand: Webship Brand Alpha"
Then the list should have the filter "Created from Jan 1, 2026"
But the list should not have the filter "Brand: Webship Brand Alpha"
```

Pattern: `/^the list should( not)* have the filter "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-list-should-have-the-filter

### When I remove the filter "Only deleted records"

Remove an active filter with the button of its indicator.

```gherkin
When I remove the filter "Only deleted records"
When we remove the filter "Brand: Webship Brand Alpha"
And I remove the filter "Only deleted records"
When I remove the filter "Created from Jan 1, 2026"
Then I remove the filter "Only deleted records"
```

Pattern: `/^(I |we )*remove the filter "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-remove-the-filter

### When I clear all filters

Remove every active filter of the list ("Remove all filters"), or reset the filters when the list has none active.

```gherkin
When I clear all filters
When we clear all filters
And I clear all filters
Then I clear all filters
Given I clear all filters
```

Pattern: `/^(I |we )*clear all filters$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-clear-all-filters

### When I choose the "Processing" tab of the list

Choose a tab above the list ("All", "Processing"), which filters its rows.

```gherkin
When I choose the "Processing" tab of the list
When we choose the "All" tab of the list
And I choose the "New" tab of the list
When I choose the "Delivered" tab of the list
When I choose the "Cancelled" tab of the list
```

Pattern: `/^(I |we )*choose the "([^"]*)" tab of the list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-choose-the-tab-of-the-list

### Then the "Processing" tab of the list should be chosen

Assert which tab of the list is chosen, and the count it shows.

```gherkin
Then the "Processing" tab of the list should be chosen
Then the "All" tab of the list should be chosen
And the "New" tab of the list should show a count
Then the "Delivered" tab of the list should show a count
And the "All" tab of the list should show a count
```

Pattern: `/^the "([^"]*)" tab of the list should (be chosen|show a count)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-tab-of-the-list-should-be-chosen

### When I hide the "SKU" column

Show or hide a column of the list with the column manager (its checkbox, then "Apply columns" where the manager has it).

```gherkin
When I hide the "SKU" column
When I show the "SKU" column
And we hide the "Quantity" column
When I show the "Created at" column
When I hide the "Brand" column
```

Pattern: `/^(I |we )*(show|hide) the "([^"]*)" column$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-hide-the-column

### Then the list should have the column "SKU"

Assert that the list shows, or does not show, a column (by its heading).

```gherkin
Then the list should have the column "SKU"
Then the list should not have the column "SKU"
And the list should have the column "Price"
Then the list should have the column "Created at"
But the list should not have the column "Quantity"
```

Pattern: `/^the list should( not)* have the column "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-list-should-have-the-column

### When I go to page 2 of the list

Go to a page of the list with its pagination.

```gherkin
When I go to page 2 of the list
When we go to page 3 of the list
And I go to page 1 of the list
When I go to page 2 of the "Addresses" list
When I go to page 6 of the list
```

Pattern: `/^(I |we )*go to page (\d+) of the (?:"([^"]*)" )?list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-go-to-page-2-of-the-list

### Then the list should be on page 2

Assert the page of the list on screen, or how many pages it has.

```gherkin
Then the list should be on page 2
Then the list should have 6 pages
And the list should be on page 1
Then the "Addresses" list should be on page 1
Then the list should have 1 page
```

Pattern: `/^the (?:"([^"]*)" )?list should (be on page|have) (\d+)(?: pages?)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-list-should-be-on-page-2

### When I show 25 records per page

Show a number of records per page, with the "Per page" choice below the table. The noun is free.

```gherkin
When I show 25 records per page
When I show 5 products per page
And we show 50 orders per page
When I show 10 records per page
When I show 5 notes per page
```

Pattern: `/^(I |we )*show (\d+) [a-z]+ per page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-show-25-records-per-page

### When I select "Webship Test Kettle" in the list

Select a record of the list with the checkbox of its row, or the records of the page on screen with the checkbox of the heading.

```gherkin
When I select "Webship Test Kettle" in the list
When I select all records on the page
And we select "Webship Test Teapot" in the list
When I select all products on the page
When I select "Webship note about the library" in the list
```

Pattern: `/^(I |we )*select (?:"([^"]*)" in the list|all [a-z]+ on the page)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-select-in-the-list

### Then the selection should read "1 record selected"

Assert what the selection of the list reads ("2 records selected").

```gherkin
Then the selection should read "1 record selected"
Then the selection should read "3 records selected"
And the selection should read "2 records selected"
Then the selection should read "10 records selected"
Then the selection should read "1 record selected"
```

Pattern: `/^the selection should read "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-selection-should-read

### When I run the bulk action "Delete selected"

Run a bulk action on the selected records (from the "Bulk actions" menu, or its own button). An action that asks for a confirmation opens its modal: confirm it with the next step.

```gherkin
When I run the bulk action "Delete selected"
When I run the bulk action "Toggle visibility"
And we run the bulk action "Delete selected"
When I run the bulk action "Export selected"
When I run the bulk action "Toggle visibility"
```

Pattern: `/^(I |we )*run the bulk action "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-run-the-bulk-action

### Then the bulk actions should offer "Delete selected"

Assert that the bulk actions of the list offer an action, or do not.

```gherkin
Then the bulk actions should offer "Delete selected"
Then the bulk actions should not offer "Force delete selected"
And the bulk actions should offer "Toggle visibility"
Then the bulk actions should offer "Export selected"
But the bulk actions should not offer "Restore selected"
```

Pattern: `/^the bulk actions should( not)* offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-bulk-actions-should-offer

### When I group the list by "Order date"

Group the rows of the list by one of its groupings ("Group by"), or stop grouping them.

```gherkin
When I group the list by "Order date"
When I stop grouping the list
And we group the list by "Status"
When I group the list by "Customer"
Then I stop grouping the list
```

Pattern: `/^(I |we )*(?:group the list by "([^"]*)"|stop grouping the list)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-group-the-list-by

### Then the list should show the group "Processing"

Assert that the grouped list shows a group (its heading), or how many it shows on the page.

```gherkin
Then the list should show the group "Processing"
Then the list should show 3 groups
And the list should not show the group "Cancelled"
Then the list should show the group "Webship Brand Alpha"
Then the list should show 1 group
```

Pattern: `/^the list should( not)* show (?:the group "([^"]*)"|(\d+) groups?)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-list-should-show-the-group

### When I turn reordering of the list on

Turn the reordering of the list on or off (its "Reorder records" button): while it is on, the rows can be moved and the list shows them in their order.

```gherkin
When I turn reordering of the list on
When I turn reordering of the list off
And we turn reordering of the list on
Then I turn reordering of the list off
Given I turn reordering of the list on
```

Pattern: `/^(I |we )*turn reordering of the list (on|off)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-turn-reordering-of-the-list-on

### When I move "Webship Brand Beta" above "Webship Brand Alpha" in the list

Move a row of the list above or below another one, by its drag handle, as a person drags it (reordering on), and wait for the new order to be saved.

```gherkin
When I move "Webship Brand Beta" above "Webship Brand Alpha" in the list
When I move "Webship Brand Beta" below "Webship Brand Alpha" in the list
And we move "Webship Brand Alpha" above "Webship Brand Beta" in the list
When I move "Webship note about the market" above "Webship note about the harbour" in the list
When I move "Webship Brand Alpha" below "Webship Brand Beta" in the list
```

Pattern: `/^(I |we )*move "([^"]*)" (above|below) "([^"]*)" in the list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/when-i-move-above-in-the-list

### Then "Webship Brand Beta" should come before "Webship Brand Alpha" in the list

Assert that one record comes before another in the list.

```gherkin
Then "Webship Brand Beta" should come before "Webship Brand Alpha" in the list
Then "Webship Brand Alpha" should come before "Webship Brand Beta" in the list
And "Webship Test Teapot" should come before "Webship Test Kettle" in the list
Then "Webship note about the harbour" should come before "Webship note about the market" in the list
And "Webship Test Kettle" should come before "Webship Test Lantern" in the list
```

Pattern: `/^"([^"]*)" should come before "([^"]*)" in the list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-should-come-before-in-the-list

### Then the stat "Revenue / Customer" should show a value

Assert that a stat of the page's widgets shows a value, or reads one exactly ("21.4%", "$1,009.90"), or that its description reads a text.

```gherkin
Then the stat "Revenue / Customer" should show a value
Then the stat "Avg Items / Order" should read "3.1"
And the stat "Cancellation Rate" should show a value
Then the stat "Total products" should read "63"
And the stat "Repeat Customer Rate" should show a value
```

Pattern: `/^the stat "([^"]*)" should (?:show a value|read "([^"]*)")$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-stat-should-show-a-value

### Then the page should show the widget "Customer Growth"

Assert that the page shows a widget by its heading (a chart, a table), or does not.

```gherkin
Then the page should show the widget "Customer Growth"
Then the page should show the widget "Flagged Orders"
And the page should not show the widget "Customer Growth"
Then the page should show the widget "Orders Year-over-Year"
And the page should show the widget "Top Products by Revenue"
```

Pattern: `/^the page should( not)* show the widget "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-page-should-show-the-widget

### Then the "Customer Growth" chart should be drawn

Assert that a chart widget (by its heading) has drawn its chart: its canvas holds a drawing.

```gherkin
Then the "Customer Growth" chart should be drawn
Then the "Orders Year-over-Year" chart should be drawn
And the "Top Products by Revenue" chart should be drawn
Then the "Customer Segments" chart should be drawn
And the "Order Value Distribution" chart should be drawn
```

Pattern: `/^the "([^"]*)" chart should be drawn$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-chart-should-be-drawn

### Then the "Flagged Orders" widget should list 5 records

Assert the number of rows a table widget (by its heading) shows, or that it lists a record.

```gherkin
Then the "Flagged Orders" widget should list 5 records
Then the "Flagged Orders" widget should list "WS-TEST-0001"
And the "Latest Orders" widget should list 10 records
Then the "Latest Orders" widget should list "Wendy Webship"
And the "Flagged Orders" widget should list 0 records
```

Pattern: `/^the "([^"]*)" widget should list (?:(\d+) records?|"([^"]*)")$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-widget-should-list-5-records

### Then the "Title" entry should read "Webship test post"

Assert an entry of the view page (an infolist): the value under a label, as the page writes it (a date, a badge, money, a text).

```gherkin
Then the "Title" entry should read "Webship test post"
Then the "Status" entry should read "Published"
And the "Customer" entry should read "Wendy Webship"
Then the "Total" entry should read "$80.00"
And the "Author" entry should read "Ada Administrator"
```

Pattern: `/^the "([^"]*)" entry should read "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/filament-step-definitions/then-the-entry-should-read
