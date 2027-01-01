# @webship-js/odoo-steps

> Source: @webship-js/odoo-steps 2.2.2 (npm, MIT), https://github.com/webship/odoo-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I create a new record
- When I save the record
- When I try to save the record
- When I discard the changes
- Then the record should have unsaved changes
- When I set the "Customer" field to "Azure Interior"
- When I set the fields:
- When I check the "Can be Sold" field
- When I remove "Product" from the "Tags" field
- Then the "Customer" field should be "Azure Interior"
- Then the "Can be Sold" field should be checked
- Then I should see the "Customer" field
- Then the "Customer" field should be required
- When I click the "Confirm" button in the form
- Then I should see the "Confirm" button in the form
- Then the status should be "Sales Order"
- When I set the stage to "Proposition"
- When I open the "Order Lines" tab
- Then I should see the "Order Lines" tab
- When I add a line with "Add a product":
- Then I should see the line "Office Chair"
- Then I should see a dialog
- Then I should see "Are you sure" in the dialog
- When I click the "Ok" button in the dialog
- When I confirm the dialog
- Then I should see an access error
- Then I should see the notification "Invalid fields"
- When I close the notifications
- Then I should see the chatter
- When I log the note "Called the customer, waiting for the order"
- When I send the message "Your order is confirmed"
- Then I should see "Called the customer" in the chatter
- Given I am a logged in user with the "admin" user
- When I log in as "admin" with password "secret"
- Given I am on the login page
- Then I should see the login form
- Given I am not logged in
- Then I should see an login error
- When I log out
- Then I should be logged in
- Then I should be logged in as "admin"
- Then I should be in the web client
- Then I should be in the portal
- When I open the user menu
- Then I should see "My Profile" in the user menu
- When I choose "My Profile" in the user menu
- When I open the "CRM" app
- Then I should see the "CRM" app
- Then I should be in the "CRM" app
- When I open the "Orders > Quotations" menu
- Then I should see the "Orders" menu
- When I open the "sale.action_quotations_with_onboarding" action
- Then I should see "Quotations" in the breadcrumb
- Then the breadcrumb title should be "Quotations"
- When I go back to "Quotations" in the breadcrumb
- When I switch to the list view
- Then I should see the list view
- When I search the records for "chair"
- When I filter the records by "Won"
- When I group the records by "Salesperson"
- Then I should see the "My Pipeline" search facet
- When I remove the "My Pipeline" search facet
- When I clear the search
- Then I should see the "Azure Interior" record
- When I open the "Azure Interior" record
- Then I should see 3 records
- Then I should see no records
- When I select the "S00007" record
- When I select all records
- Then I should see 1 selected record
- When I choose "Delete" in the Actions menu
- Then I should see the "Mitchell Admin" group
- When I open the "Mitchell Admin" group
- Then the pager should read "1-15 / 15"
- When I go to the next page of records
- Then I should see the "New" column
- Then I should see the "Quote for 600 Chairs" card in the "Qualified" column
- Then the "New" column should have 2 cards
- When I drag the "Quote for 600 Chairs" card to the "Proposition" column
- Then I should be on a website page
- Then I should see the top menu
- Then I should see the footer
- Then I should be on the blog page
- Then I should be on an blog post page
- Then I should see the blog post titled "Customer Reviews"
- Then I should be on the shop page
- Then I should be on an product page
- When I open the first product in the shop
- When I search the shop for "mug"
- Then I should see shop search results for "desk"
- Then I should see the "Customizable Desk" product in the shop
- When I add the product to the cart
- Then I should see "1" item in the cart
- Then I should be on the events page
- Then I should be on the jobs page
- Then I should see job openings
- Given I am on the contact us page
- Then I should see the contact us form
- When I fill in the contact form with:
- When I submit the contact form
- Then I should see the contact form confirmation
- Then I should see a contact form error
- Then I should be able to edit the website
- When I open the website editor
- Then I should see the website editor
- Then I should see the "Text" building block
- When I save the website editor
- Then I should be on the 404 page

Odoo step definitions for webship-js (Playwright and Cucumber): sessions and the users registry, apps and menus, the search, list, kanban and form views, dialogs, notifications, the chatter, access rights and the website.

- Install: `npm install --save-dev @webship-js/odoo-steps`
- npm: https://www.npmjs.com/package/@webship-js/odoo-steps
- Source: https://github.com/webship/odoo-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions
- Load it: add `'node_modules/@webship-js/odoo-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (108)

### When I create a new record

Start a new record with the "New" button of the control panel (`.o_list_button_add`, `.o-kanban-button-new`, `.o_form_button_create`) and wait for the empty form. On a kanban view with quick creation the form opens inside the first column.

```gherkin
When I create a new record
When we create a new record
And start a new record
When I start a new record
And we start a new record
```

Pattern: `/^(I |we )*(?:create|start) a new record$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-create-a-new-record

### When I save the record

Save the record on the form view with the save button of the control panel (`.o_form_button_save`) and wait for the server. The step fails when the form refuses to save, naming the fields Odoo marks as invalid.

```gherkin
When I save the record
When we save the record
And save the form
When I save the form
And we save the form
```

Pattern: `/^(I |we )*save the (?:record|form)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-save-the-record

### When I try to save the record

Click the save button of the form view without expecting the save to succeed, for a scenario whose subject is the refusal: a missing required field, a validation rule. Assert the outcome in the steps that follow (a notification, an invalid field, a dialog).

```gherkin
When I try to save the record
When we try to save the record
And try to save the record
When I try to save the form
And we try to save the form
```

Pattern: `/^(I |we )*try to save the (?:record|form)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-try-to-save-the-record

### When I discard the changes

Discard the changes of the form view with the discard button of the control panel (`.o_form_button_cancel`). A new record that was never saved is dropped and the previous view comes back.

```gherkin
When I discard the changes
When we discard the changes
And I discard the record
When we discard the record
And we discard the changes of the record
```

Pattern: `/^(I |we )*discard the (?:record|changes(?: of the record)?)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-discard-the-changes

### Then the record should have unsaved changes

Assert the form view has, or does not have, unsaved changes: the save and discard buttons of the control panel are shown while the record differs from what the server holds (`.o_form_status_indicator_buttons`).

```gherkin
Then the record should have unsaved changes
And the record should not have unsaved changes
Then the form should have unsaved changes
But the form should have unsaved changes
Then the form should not have unsaved changes
```

Pattern: `/^the (?:record|form) should( not)* have unsaved changes$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-the-record-should-have-unsaved-changes

### When I set the "Customer" field to "Azure Interior"

Set a field of the form to a value. The field is named by its label, by the placeholder of its input or by its technical name, and filled the way a user would for its kind: typed for a text, a number or a date, chosen for a selection, a radio group or a priority, picked from the proposals for a many2one, added for a tags field (several tags separated by commas), "yes" or "no" for a checkbox. An empty value clears a text or a many2one.

```gherkin
When I set the "Customer" field to "Azure Interior"
When we set the "Expiration" field to "12/31/2030"
And I set the "Product Type" field to "Service"
When I set the "e.g. Product Pricing" field to "Office chairs for the new site"
And we set the "Tags" field to "Product, Services"
```

Pattern: `/^(I |we )*set the "([^"]*)" field to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-set-the-field-to

### When I set the fields:

Set several fields of the form from a table: the first column names the field, the second gives the value. Each row behaves like `When I set the "<field>" field to "<value>"`.

```gherkin
When I set the fields:
When we set the fields:
And set the following fields:
When I set the following fields:
And we set the following fields:
```

Pattern: `/^(I |we )*set the (?:following )?fields:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-set-the-fields

### When I check the "Can be Sold" field

Check or uncheck a checkbox field of the form, named like any other field.

```gherkin
When I check the "Can be Sold" field
When we uncheck the "Can be Purchased" field
And I check the "Is a Company" field
When I tick the "Active" field
And we untick the "Can be Sold" field
```

Pattern: `/^(I |we )*(check|uncheck|tick|untick) the "([^"]*)" field$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-check-the-field

### When I remove "Product" from the "Tags" field

Remove a tag from a tags field of the form, by its text.

```gherkin
When I remove "Product" from the "Tags" field
When we remove "Services" from the "Tags" field
And I remove "Design" from the "Tags" field
When I remove "Vendor" from the "category_id" field
And we remove "Information" from the "Tags" field
```

Pattern: `/^(I |we )*remove "([^"]*)" from the "([^"]*)" field$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-remove-from-the-field

### Then the "Customer" field should be "Azure Interior"

Assert the value a field of the form shows: the text of an input, the chosen entry of a selection, a radio group or a many2one, the tags of a tags field separated by commas, "yes" or "no" for a checkbox. With "be" the value must be exactly the text; with "show" it only has to include it.

```gherkin
Then the "Customer" field should be "Azure Interior"
And the "Product Type" field should be "Service"
Then the "Tags" field should show "Product"
And the "Customer" field should not be "Deco Addict"
Then the "Email" field should not show "example.org"
```

Pattern: `/^the "([^"]*)" field should( not)* (be|show) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-the-field-should-be

### Then the "Can be Sold" field should be checked

Assert a checkbox field of the form is, or is not, checked.

```gherkin
Then the "Can be Sold" field should be checked
And the "Can be Purchased" field should not be checked
Then the "Is a Company" field should be checked
And the "Active" field should be unchecked
Then the "Can be Sold" field should be unchecked
```

Pattern: `/^the "([^"]*)" field should( not)* be (checked|unchecked)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-the-field-should-be-checked

### Then I should see the "Customer" field

Assert the form shows, or does not show, a field. A field can be hidden for a user without the right group, or in some states of the record.

```gherkin
Then I should see the "Customer" field
And I should not see the "Margin" field
Then we should see the "Salesperson" field
And I should see the "Expected Closing" field
Then we should not see the "Cost" field
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)" field$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-the-field

### Then the "Customer" field should be required

Assert a field of the form is, or is not, required, read-only or marked as invalid, from the classes Odoo puts on the field (`o_required_modifier`, `o_readonly_modifier`, `o_field_invalid`).

```gherkin
Then the "Customer" field should be required
And the "Total" field should be read-only
Then the "Customer" field should be invalid
And the "Expiration" field should not be required
Then the "Customer" field should not be read-only
```

Pattern: `/^the "([^"]*)" field should( not)* be (required|read-only|readonly|invalid)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-the-field-should-be-required

### When I click the "Confirm" button in the form

Click a button of the form by its text: an action button of the header ("Confirm", "Send by Email"), a smart button ("Quotations") or a button in the body of the form. The step waits for the action the button starts.

```gherkin
When I click the "Confirm" button in the form
When we click the "New Quotation" button in the form
And I click the "Create Invoice" button in the form
When I click the "Won" button of the form
And we click the "Add" button of the form
```

Pattern: `/^(I |we )*click the "([^"]*)" button (?:in|of) the form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-click-the-button-in-the-form

### Then I should see the "Confirm" button in the form

Assert the form offers, or does not offer, a button with the given text. The buttons of a form depend on the state of the record and on the groups of the user.

```gherkin
Then I should see the "Confirm" button in the form
And I should not see the "Create Invoice" button in the form
Then we should see the "Send by Email" button in the form
And I should not see the "Confirm" button of the form
Then we should not see the "Cancel" button of the form
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)" button (?:in|of) the form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-the-button-in-the-form

### Then the status should be "Sales Order"

Assert the status the status bar of the form highlights (`.o_statusbar_status .o_arrow_button_current`): the state of a quotation ("Sales Order"), the stage of an opportunity ("Qualified").

```gherkin
Then the status should be "Sales Order"
And the stage should be "Qualified"
Then the record status should be "Quotation"
And the status should not be "Cancelled"
Then the record stage should not be "Won"
```

Pattern: `/^the (?:record )?(?:status|stage) should( not)* be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-the-status-should-be

### When I set the stage to "Proposition"

Change the stage of the record by clicking a stage of the status bar, the way a user moves an opportunity to "Proposition". A status bar that is read-only (the state of a quotation, changed by its buttons) refuses the click.

```gherkin
When I set the stage to "Proposition"
When we set the stage to "Qualified"
And I set the status to "Won"
When I set the record stage to "New"
And we set the record status to "In Progress"
```

Pattern: `/^(I |we )*set the (?:record )?(?:status|stage) to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-set-the-stage-to

### When I open the "Order Lines" tab

Open a tab of the form's notebook by its title (`.o_notebook_headers .nav-link`), to reach the fields it holds.

```gherkin
When I open the "Order Lines" tab
When we open the "Other Info" tab
And I open the "Sales & Purchase" tab
When I open the "Internal Notes" tab
And we open the "Extra Information" tab
```

Pattern: `/^(I |we )*open the "([^"]*)" tab$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-open-the-tab

### Then I should see the "Order Lines" tab

Assert the form offers, or does not offer, a tab with the given title.

```gherkin
Then I should see the "Order Lines" tab
And I should not see the "Accounting" tab
Then we should see the "Other Info" tab
And I should see the "Internal Notes" tab
Then we should not see the "Invoicing" tab
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)" tab$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-the-tab

### When I add a line with "Add a product":

Add a line to the list of the open tab (order lines, invoice lines) and fill its cells from a table: the first column names the column of the list, the second gives the value. The "Add a line" link of the list is named by its text, for example "Add a product".

```gherkin
When I add a line with "Add a product":
When we add a line with "Add a line":
And I add an line with "Add a product":
When I add a line with "Add a section":
And we add an line with "Add a line":
```

Pattern: `/^(I |we )*add an? line with "([^"]*)":$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-add-a-line-with

### Then I should see the line "Office Chair"

Assert a list of the form shows, or does not show, a line with the given text (the product of an order line, the label of an invoice line).

```gherkin
Then I should see the line "Office Chair"
And I should see the line "Large Cabinet"
Then we should see the line "Virtual Interior Design"
And I should not see the line "Office Lamp"
Then we should not see the line "Desk Combination"
```

Pattern: `/^(I |we )*should( not)* see the line "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-the-line

### Then I should see a dialog

Assert a dialog is, or is not, open, optionally with a title (`.modal[role="dialog"] .modal-title`): a confirmation, a wizard, an error.

```gherkin
Then I should see a dialog
And I should see the "Confirmation" dialog
Then we should see the "Cancel Sales Order" dialog
And I should not see a dialog
Then we should not see the "Access Error" dialog
```

Pattern: `/^(I |we )*should( not)* see (?:an? dialog|the "([^"]*)" dialog)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-a-dialog

### Then I should see "Are you sure" in the dialog

Assert the dialog on top shows, or does not show, a text in its body.

```gherkin
Then I should see "Are you sure" in the dialog
And I should see "You are not allowed" in the dialog
Then we should see "cancel" in the dialog
And I should not see "error" in the dialog
Then we should not see "Traceback" in the dialog
```

Pattern: `/^(I |we )*should( not)* see "([^"]*)" in the dialog$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-in-the-dialog

### When I click the "Ok" button in the dialog

Click a button of the dialog on top by its text ("Ok", "Discard", "Save & Close", the action of a wizard) and wait for what it starts.

```gherkin
When I click the "Ok" button in the dialog
When we click the "Discard" button in the dialog
And I click the "Save & Close" button in the dialog
When I click the "Cancel" button of the dialog
And we click the "Create Draft Invoice" button of the dialog
```

Pattern: `/^(I |we )*click the "([^"]*)" button (?:in|of) the dialog$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-click-the-button-in-the-dialog

### When I confirm the dialog

Confirm the dialog on top with its main button (the primary button of the footer: "Ok", "Delete", "Confirm"), or close it without confirming (its secondary button or its close button).

```gherkin
When I confirm the dialog
When we confirm the dialog
And I close the dialog
When I dismiss the dialog
And we close the dialog
```

Pattern: `/^(I |we )*(confirm|close|dismiss) the dialog$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-confirm-the-dialog

### Then I should see an access error

Assert Odoo shows, or does not show, an access error: the "Access Error" dialog (`.o_error_dialog`) the web client opens when the server refuses an operation for the current user. An optional text is looked for in the message.

```gherkin
Then I should see an access error
And I should not see an access error
Then we should see an access error
And I should see an access error "You are not allowed to access"
Then we should see an access error "Sales Order"
```

Pattern: `/^(I |we )*should( not)* see an access error(?: "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-an-access-error

### Then I should see the notification "Invalid fields"

Assert Odoo shows, or does not show, a notification with the given text: the message that appears at the top right of the web client (`.o_notification`). An optional kind checks its colour: success, warning, danger or info.

```gherkin
Then I should see the notification "Invalid fields"
And I should see the success notification "saved"
Then we should see the danger notification "Invalid fields"
And I should not see the notification "Invalid fields"
Then we should see the warning notification "Warning"
```

Pattern: `/^(I |we )*should( not)* see the (?:(success|warning|danger|info) )?notification "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-the-notification

### When I close the notifications

Close the notifications on screen with their close button, so that they do not cover a button a later step needs.

```gherkin
When I close the notifications
When we close the notifications
And I close the notification
When close the notifications
And we close the notification
```

Pattern: `/^(I |we )*close the notifications?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-close-the-notifications

### Then I should see the chatter

Assert the form shows, or does not show, the chatter: the thread of messages, notes and activities of the record (`.o-mail-Chatter`).

```gherkin
Then I should see the chatter
And I should not see the chatter
Then we should see the chatter
And I should see the chatter of the record
Then we should not see the chatter of the record
```

Pattern: `/^(I |we )*should( not)* see the chatter(?: of the record)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-the-chatter

### When I log the note "Called the customer, waiting for the order"

Log an internal note on the record with the "Log note" button of the chatter, and wait for the note to appear in the thread. A note stays internal: followers who are not internal users do not receive it.

```gherkin
When I log the note "Called the customer, waiting for the order"
When we log the note "Checked by the review"
And I log the note "Price confirmed"
When I log the internal note "Reminder sent"
And we log the internal note "Left a voice mail"
```

Pattern: `/^(I |we )*log the (?:internal )?note "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-log-the-note

### When I send the message "Your order is confirmed"

Send a message on the record with the "Send message" button of the chatter, and wait for the message to appear in the thread. A message is sent to the followers of the record: on a test site, make sure outgoing mail is not delivered to real addresses.

```gherkin
When I send the message "Your order is confirmed"
When we send the message "Thank you for your request"
And I send the message "The quotation is attached"
When I send the chatter message "We will call you back"
And we send the chatter message "Delivery is planned"
```

Pattern: `/^(I |we )*send the (?:chatter )?message "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-send-the-message

### Then I should see "Called the customer" in the chatter

Assert the chatter shows, or does not show, a text in one of its messages (`.o-mail-Message`): a note, a message, or the line Odoo logs when a tracked field changes.

```gherkin
Then I should see "Called the customer" in the chatter
And I should see "Quotation confirmed" in the chatter
Then we should see "Stage" in the chatter
And I should not see "Internal remark" in the chatter
Then we should not see "Lost" in the chatter
```

Pattern: `/^(I |we )*should( not)* see "([^"]*)" in the chatter$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-in-the-chatter

### Given I am a logged in user with the "admin" user

Log in as a user of the registry in cucumber.js (`worldParameters.users`), so no password appears in a feature file. Each handle names one account: `{ admin: { username: 'admin', password: process.env.ODOO_ADMIN_PASSWORD } }`. The step starts a new session, opens the login screen, submits the form and waits for the page the user lands on: the web client for an internal user, the portal for a portal user. A refused login fails here, with the message the login form shows.

```gherkin
Given I am a logged in user with the "admin" user
Given I am a logged in user with the username "admin"
Given we are a logged in user with "portal"
And a logged in user with the "salesperson" user
Given I am a logged in user with the username "accountant" user
```

Pattern: `/^(I am |we are )*a logged in user with( the)*( username)* "([^"]*)?"( user)*$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/given-i-am-a-logged-in-user-with-the-user

### When I log in as "admin" with password "secret"

Fill and submit the login form with the given login and password, for scenarios where the credentials are the subject (a wrong password, a disabled account). The login screen must be open already. For everything else use the users registry: `Given I am a logged in user with the "admin" user`.

```gherkin
When I log in as "admin" with password "secret"
When we log in as "demo@example.com" with password "p@ssw0rd"
And I sign in as "admin" with password "secret"
When we sign-in as "reviewer" with password "hunter2"
And log in as "portal_user" with password "letmein"
```

Pattern: `/^(I |we )*(?:log in|sign[- ]?in) as "([^"]*)?" with password "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-log-in-as-with-password

### Given I am on the login page

Navigate to the login screen at `/web/login`. The screen ships with the base "web" module, so every Odoo site has it.

```gherkin
Given I am on the login page
Given we are on the login page
Given I am on the sign in page
And on the sign-in page
Given I am on the web/login page
```

Pattern: `/^(I am |we are )*on the (?:sign[- ]?in|web\/login|login) page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/given-i-am-on-the-login-page

### Then I should see the login form

Assert the login form is, or is not, visible: the form posting to `/web/login`, with its `#login` and `#password` fields and its submit button. Each part is checked separately so a failure names the missing one.

```gherkin
Then I should see the login form
And I should see the sign in form
Then we should see the login form
And should not see the login form
Then I should see the sign-in form
```

Pattern: `/^(I |we )*should( not)* see the (?:sign[- ]?in|login) form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-the-login-form

### Given I am not logged in

End any session and land on the login screen as a visitor: cookies and web storage are cleared, `/web/login` is opened and the login form is confirmed. Use it at the start of a scenario that must run as a visitor. To log out the way a user does, use `When I log out`.

```gherkin
Given I am not logged in
Given we are not logged in
And we are not logged in
Given not logged in
But not logged in
```

Pattern: `/^(I am |we are )*not logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/given-i-am-not-logged-in

### Then I should see an login error

Assert the login screen is, or is not, showing an error, optionally with a text. Matches the `.alert-danger` message the login form renders after a wrong login or password ("Wrong login/password").

```gherkin
Then I should see an login error
And I should see a sign in error
Then we should see a login error "Wrong login/password"
And should not see a login error
Then I should see an authentication error message
```

Pattern: `/^(I |we )*should( not)* see an? (?:login|sign[- ]?in|authentication) error(?: message)?(?: "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-an-login-error

### When I log out

Log out the way a user does: open the user menu and choose "Log out" (the web client) or "Logout" (the website and the portal). The step then waits until the server reports no session.

```gherkin
When I log out
When we log out
And log out
When I sign out
And we sign out
```

Pattern: `/^(I |we )*(?:log|sign) out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-log-out

### Then I should be logged in

Assert the browser holds, or does not hold, a session, as the server reports it (`/web/session/get_session_info`). The check does not depend on the page on screen, so it works on the web client, the website and the portal alike.

```gherkin
Then I should be logged in
And we should be logged in
Then I should not be logged in
And should be logged in
Then we should not be logged in
```

Pattern: `/^(I |we )*should( not)* be logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-be-logged-in

### Then I should be logged in as "admin"

Assert the session belongs, or does not belong, to the given user. The text is compared with the login and with the name of the user, as the server reports them, so both "admin" and "Mitchell Admin" identify the administrator of the demo data.

```gherkin
Then I should be logged in as "admin"
And I should be logged in as "Mitchell Admin"
Then we should be logged in as "salesperson"
And I should not be logged in as "admin"
Then I should be logged in as "portal"
```

Pattern: `/^(I |we )*should( not)* be logged in as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-be-logged-in-as

### Then I should be in the web client

Assert the page is, or is not, the web client: the application internal users work in (`body.o_web_client` with the navigation bar `.o_main_navbar`), as opposed to the website and the portal.

```gherkin
Then I should be in the web client
And we should be in the web client
Then we should be in the backend
And I should not be in the web client
Then I should not be in the backend
```

Pattern: `/^(I |we )*should( not)* be in the (?:web client|backend)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-be-in-the-web-client

### Then I should be in the portal

Assert the page is, or is not, the portal: the "My Account" area a portal user lands on (`/my`, rendered inside `#wrap.o_portal_wrap`).

```gherkin
Then I should be in the portal
And we should be in the portal
Then we should be in the customer portal
And I should not be in the portal
Then I should not be in the customer portal
```

Pattern: `/^(I |we )*should( not)* be in the (?:customer )?portal$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-be-in-the-portal

### When I open the user menu

Open the user menu: the avatar menu at the right of the web client's navigation bar, or the menu under the user's name in the website header.

```gherkin
When I open the user menu
When we open the user menu
And open the user menu
When I open the account menu
And we open the account menu
```

Pattern: `/^(I |we )*open the (?:user|account) menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-open-the-user-menu

### Then I should see "My Profile" in the user menu

Assert the user menu offers, or does not offer, an entry. The menu is opened when it is closed.

```gherkin
Then I should see "My Profile" in the user menu
And I should see "Log out" in the user menu
Then we should see "My Account" in the user menu
And I should not see "Settings" in the user menu
Then I should not see "Documentation" in the account menu
```

Pattern: `/^(I |we )*should( not)* see "([^"]*)" in the (?:user|account) menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-in-the-user-menu

### When I choose "My Profile" in the user menu

Choose an entry of the user menu, for example "My Profile". The menu is opened when it is closed.

```gherkin
When I choose "My Profile" in the user menu
When we choose "My Account" in the user menu
And I choose "Shortcuts" in the user menu
When I choose "My Profile" in the account menu
And we choose "Log out" in the account menu
```

Pattern: `/^(I |we )*choose "([^"]*)" in the (?:user|account) menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-choose-in-the-user-menu

### When I open the "CRM" app

Open an app from the apps menu of the navigation bar, by its name, and wait for its first screen.

```gherkin
When I open the "CRM" app
When we open the "Sales" app
And I open the "Contacts" app
When I open the "Invoicing" application
And we open the "Website" application
```

Pattern: `/^(I |we )*open the "([^"]*)" app(?:lication)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-open-the-app

### Then I should see the "CRM" app

Assert the apps menu lists, or does not list, an app. An app is listed when it is installed and the user belongs to one of its groups, so this is the first check of an access-rights scenario.

```gherkin
Then I should see the "CRM" app
And I should not see the "Invoicing" app
Then we should see the "Sales" app
And I should not see the "Settings" application
Then we should not see the "Website" application
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)" app(?:lication)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-the-app

### Then I should be in the "CRM" app

Assert the app on screen is, or is not, the given one: the name the navigation bar shows next to the apps menu (`.o_menu_brand`).

```gherkin
Then I should be in the "CRM" app
And I should be in the "Sales" app
Then we should be in the "Contacts" app
And I should not be in the "Discuss" app
Then we should not be in the "Invoicing" application
```

Pattern: `/^(I |we )*should( not)* be in the "([^"]*)" app(?:lication)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-be-in-the-app

### When I open the "Orders > Quotations" menu

Open a menu of the current app, by its path in the menu bar. Levels are separated by " > ": "Orders > Quotations", "Configuration > Sales Teams".

```gherkin
When I open the "Orders > Quotations" menu
When we open the "Sales > My Pipeline" menu
And I open the "Customers > Invoices" menu
When I open the "Configuration > Contact Tags" menu
And we open the "Reporting" menu
```

Pattern: `/^(I |we )*open the "([^"]*)" menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-open-the-menu

### Then I should see the "Orders" menu

Assert the menu bar of the current app offers, or does not offer, a menu. A menu is shown when the user belongs to one of its groups. A path opens the parent menus to look inside.

```gherkin
Then I should see the "Orders" menu
And I should not see the "Configuration" menu
Then we should see the "Orders > Quotations" menu
And I should not see the "Reporting" menu
Then we should not see the "Configuration > Settings" menu
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)" menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-the-menu

### When I open the "sale.action_quotations_with_onboarding" action

Open an action by its external ID (`module.xml_id`), for example `sale.action_quotations_with_onboarding`. This is the stable way to reach a screen without depending on menu labels, and the way to check that a user without the rights is refused.

```gherkin
When I open the "sale.action_quotations_with_onboarding" action
When we open the "crm.crm_lead_action_pipeline" action
And I open the "contacts.action_contacts" action
When I open the "account.action_move_out_invoice_type" action
And we open the "base.action_res_users" action
```

Pattern: `/^(I |we )*open the "([\w.]+)" action$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-open-the-action

### Then I should see "Quotations" in the breadcrumb

Assert the breadcrumb of the control panel shows, or does not show, a text: the trail of screens the user came through and the title of the current one (`.o_breadcrumb`).

```gherkin
Then I should see "Quotations" in the breadcrumb
And I should see "Pipeline" in the breadcrumb
Then we should see "S00045" in the breadcrumb
And I should not see "Invoices" in the breadcrumb
Then we should not see "New" in the breadcrumb
```

Pattern: `/^(I |we )*should( not)* see "([^"]*)" in the breadcrumb$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-in-the-breadcrumb

### Then the breadcrumb title should be "Quotations"

Assert the title of the current screen, the last part of the breadcrumb (`.o_last_breadcrumb_item`), is or is not the given text: the name of the view, or of the record a form shows ("New" for a record not saved yet).

```gherkin
Then the breadcrumb title should be "Quotations"
And the breadcrumb title should be "Pipeline"
Then the breadcrumb title should be "New"
And the breadcrumb title should not be "New"
Then the breadcrumb title should not be "Invoices"
```

Pattern: `/^the breadcrumb title should( not)* be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-the-breadcrumb-title-should-be

### When I go back to "Quotations" in the breadcrumb

Go back through the breadcrumb: click one of the earlier screens of the trail, by its text.

```gherkin
When I go back to "Quotations" in the breadcrumb
When we go back to "Pipeline" in the breadcrumb
And I go back to "Contacts" in the breadcrumb
When I go back to "Invoices" in the breadcrumb
And we go back to "Products" in the breadcrumb
```

Pattern: `/^(I |we )*go back to "([^"]*)" in the breadcrumb$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-go-back-to-in-the-breadcrumb

### When I switch to the list view

Switch the view with the view switcher of the control panel (`.o_cp_switch_buttons`): list, kanban, calendar, pivot, graph, activity.

```gherkin
When I switch to the list view
When we switch to the kanban view
And I switch to the "pivot" view
When I switch to the graph view
And we switch to the "calendar" view
```

Pattern: `/^(I |we )*switch to the "?(list|kanban|form|calendar|pivot|graph|activity|map|gantt|cohort)"? view$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-switch-to-the-list-view

### Then I should see the list view

Assert the view on screen is, or is not, of the given type (`.o_list_view`, `.o_kanban_view`, `.o_form_view`, ...).

```gherkin
Then I should see the list view
And I should see the kanban view
Then we should see the "form" view
And I should not see the list view
Then we should not see the "kanban" view
```

Pattern: `/^(I |we )*should( not)* see the "?(list|kanban|form|calendar|pivot|graph|activity|map|gantt|cohort)"? view$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-the-list-view

### When I search the records for "chair"

Search the records on screen: type the text in the search view and press Enter, which searches the first field the view proposes (usually the name). With `in "<field>"` the proposal of that field is chosen instead ("Search Customer for: ...").

```gherkin
When I search the records for "chair"
When we search the records for "Azure"
And I search the records for "Azure Interior" in "Customer"
When I search the records for "S00007"
And we search the records for "Mitchell" in "Salesperson"
```

Pattern: `/^(I |we )*search the records for "([^"]*)"(?: in "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-search-the-records-for

### When I filter the records by "Won"

Turn a filter of the search options on or off, by its name under "Filters". The entry is a toggle: applying a filter that is on turns it off.

```gherkin
When I filter the records by "Won"
When we filter the records by "My Quotations"
And I filter the records by "Archived"
When I toggle the "My Pipeline" filter
And we toggle the "Companies" filter
```

Pattern: `/^(I |we )*(?:filter the records by "([^"]*)"|toggle the "([^"]*)" filter)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-filter-the-records-by

### When I group the records by "Salesperson"

Group the records by an entry of "Group By" in the search options. The entry is a toggle: grouping by an entry that is on removes the grouping.

```gherkin
When I group the records by "Salesperson"
When we group the records by "Stage"
And I group the records by "Customer"
When I group the records by "Country"
And we group the records by "Sales Team"
```

Pattern: `/^(I |we )*group the records by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-group-the-records-by

### Then I should see the "My Pipeline" search facet

Assert the search view shows, or does not show, a facet with the given text: the label of an active filter, grouping or search term (`.o_searchview_facet`).

```gherkin
Then I should see the "My Pipeline" search facet
And I should see the "chair" search facet
Then we should see the "Salesperson" search facet
And I should not see the "Won" search facet
Then we should not see the "Archived" search facet
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)" search facet$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-the-search-facet

### When I remove the "My Pipeline" search facet

Remove one facet of the search view, by its text, with its "Remove" button.

```gherkin
When I remove the "My Pipeline" search facet
When we remove the "chair" search facet
And I remove the "Salesperson" search facet
When I remove the "Won" search facet
And we remove the "My Quotations" search facet
```

Pattern: `/^(I |we )*remove the "([^"]*)" search facet$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-remove-the-search-facet

### When I clear the search

Clear the search view: remove every facet, including the default filter the menu applies, so that every record is listed.

```gherkin
When I clear the search
When we clear the search
And clear the search
When I clear the search view
And we clear the search view
```

Pattern: `/^(I |we )*clear the search(?: view)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-clear-the-search

### Then I should see the "Azure Interior" record

Assert a record is, or is not, on screen: a row of the list view or a card of the kanban view that shows the given text (the name or the reference of the record).

```gherkin
Then I should see the "Azure Interior" record
And I should see the "S00007" record
Then we should see the "Quote for 600 Chairs" record
And I should not see the "Deco Addict" record
Then we should not see the "S00001" record
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)" record$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-the-record

### When I open the "Azure Interior" record

Open a record from the list or the kanban view on screen, by a text it shows, and wait for its form view.

```gherkin
When I open the "Azure Interior" record
When we open the "S00007" record
And I open the "Quote for 600 Chairs" record
When I open the "Deco Addict" record
And we open the "INV/2026/00001" record
```

Pattern: `/^(I |we )*open the "([^"]*)" record$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-open-the-record

### Then I should see 3 records

Assert the number of records on screen: the rows of the list view or the cards of the kanban view, for the current page and search.

```gherkin
Then I should see 3 records
And I should see 1 record
Then we should see 15 records
And I should see 0 records
Then we should see 80 records
```

Pattern: `/^(I |we )*should see (\d+) records?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-3-records

### Then I should see no records

Assert the list or the kanban view shows no record: the "no content" message of the view is on screen (`.o_view_nocontent`) or the view has no record.

```gherkin
Then I should see no records
And I should see no record
Then we should see no records
And I should see no records at all
Then we should see no record
```

Pattern: `/^(I |we )*should see no records?(?: at all)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-no-records

### When I select the "S00007" record

Select or unselect a record of the list view with its checkbox, by a text the row shows.

```gherkin
When I select the "S00007" record
When we select the "Azure Interior" record
And I unselect the "S00007" record
When I select the "Deco Addict" record
And we unselect the "Azure Interior" record
```

Pattern: `/^(I |we )*(select|unselect) the "([^"]*)" record$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-select-the-record

### When I select all records

Select every record of the page with the checkbox of the list header.

```gherkin
When I select all records
When we select all records
And I select all the records
When select all records
And we select all the records
```

Pattern: `/^(I |we )*select all (?:the )?records$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-select-all-records

### Then I should see 1 selected record

Assert the number of selected records, as the control panel reports it ("3 selected", `.o_list_selection_box`). With 0 the selection box must be gone.

```gherkin
Then I should see 1 selected record
And I should see 3 selected records
Then we should see 15 selected records
And I should see 0 selected records
Then we should see 2 selected records
```

Pattern: `/^(I |we )*should see (\d+) selected records?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-1-selected-record

### When I choose "Delete" in the Actions menu

Choose an entry of the "Actions" menu of the control panel (the gear on a form view): "Delete", "Archive", "Duplicate", "Export". On a list view the menu is shown once at least one record is selected.

```gherkin
When I choose "Delete" in the Actions menu
When we choose "Archive" in the Actions menu
And I choose "Duplicate" in the Actions menu
When I choose "Unarchive" in the actions menu
And we choose "Export" in the actions menu
```

Pattern: `/^(I |we )*choose "([^"]*)" in the [Aa]ctions menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-choose-in-the-actions-menu

### Then I should see the "Mitchell Admin" group

Assert the list view shows, or does not show, a group with the given name: a group header row (`tr.o_group_header`) after a "Group By".

```gherkin
Then I should see the "Mitchell Admin" group
And I should see the "Sales Order" group
Then we should see the "Quotation" group
And I should not see the "Cancelled" group
Then we should not see the "Marc Demo" group
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)" group$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-the-group

### When I open the "Mitchell Admin" group

Open or close a group of a grouped list view, by its name, to show or hide its records.

```gherkin
When I open the "Mitchell Admin" group
When we open the "Sales Order" group
And I close the "Quotation" group
When I open the "Azure Interior" group
And we close the "Mitchell Admin" group
```

Pattern: `/^(I |we )*(open|close) the "([^"]*)" group$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-open-the-group

### Then the pager should read "1-15 / 15"

Assert what the pager of the control panel reads: the range of records on screen and their total, as "1-80 / 132" on a list view or "1 / 15" on a form view (`.o_pager_value`, `.o_pager_limit`).

```gherkin
Then the pager should read "1-15 / 15"
And the pager should read "1-80 / 132"
Then the pager should read "1 / 2"
And the pager should not read "1-80 / 80"
Then the pager should not read "1 / 1"
```

Pattern: `/^the pager should( not)* read "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-the-pager-should-read

### When I go to the next page of records

Go to the next or the previous page of records (on a form view: the next or the previous record) with the arrows of the pager.

```gherkin
When I go to the next page of records
When we go to the previous page of records
And I go to the next record
When I go to the previous record
And go to the next page of records
```

Pattern: `/^(I |we )*go to the (next|previous) (?:page of records|record)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-go-to-the-next-page-of-records

### Then I should see the "New" column

Assert the kanban view shows, or does not show, a column with the given title (`.o_kanban_group .o_column_title`): a stage of the pipeline, for example.

```gherkin
Then I should see the "New" column
And I should see the "Won" column
Then we should see the "Qualified" kanban column
And I should not see the "Archived" column
Then we should not see the "Lost" kanban column
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)" (?:kanban )?column$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-the-column

### Then I should see the "Quote for 600 Chairs" card in the "Qualified" column

Assert a card is, or is not, in a column of the kanban view: a card that shows the given text, inside the column with the given title.

```gherkin
Then I should see the "Quote for 600 Chairs" card in the "Qualified" column
And I should see the "Info about services" card in the "New" column
Then we should see the "Modern Open Space" card in the "Proposition" kanban column
And I should not see the "Quote for 600 Chairs" card in the "Won" column
Then we should not see the "Info about services" card in the "Qualified" column
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)" card in the "([^"]*)" (?:kanban )?column$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-the-card-in-the-column

### Then the "New" column should have 2 cards

Assert the number of cards a column of the kanban view shows.

```gherkin
Then the "New" column should have 2 cards
And the "Won" column should have 1 card
Then the "Qualified" kanban column should have 3 cards
And the "Proposition" column should have 0 cards
Then the "New" column should have 4 cards
```

Pattern: `/^the "([^"]*)" (?:kanban )?column should have (\d+) cards?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-the-column-should-have-2-cards

### When I drag the "Quote for 600 Chairs" card to the "Proposition" column

Move a card of the kanban view to another column by dragging it, the way a user moves an opportunity to another stage. The step waits for the server to save the move and for the card to be in the target column.

```gherkin
When I drag the "Quote for 600 Chairs" card to the "Proposition" column
When we drag the "Info about services" card to the "Qualified" column
And I move the "Modern Open Space" card to the "Won" column
When I drag the "Quote for 12 Tables" card to the "New" kanban column
And we move the "Global Solutions: Furnitures" card to the "Proposition" column
```

Pattern: `/^(I |we )*(?:drag|move) the "([^"]*)" card to the "([^"]*)" (?:kanban )?column$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-drag-the-card-to-the-column

### Then I should be on a website page

Assert the current page was, or was not, rendered by the Odoo Website builder: it has the `#wrapwrap` element every Odoo Website page wraps its header, main and footer in, regardless of which front-end app (Website, eCommerce, Blog, Events, Jobs, ...) rendered the page.

```gherkin
Then I should be on a website page
And we should not be on a website page
Then we should be on a website page
And should not be on a website page
Then I should not be on a website page
```

Pattern: `/^(I |we )*should( not)* be on a website page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-be-on-a-website-page

### Then I should see the top menu

Assert the Website top menu (main navigation) is, or is not, visible. Matches `#top_menu`, the `<ul>` every Odoo Website header renders its menu items into.

```gherkin
Then I should see the top menu
And I should see the main menu
Then we should see the menu
And should not see the top menu
Then I should see the main navigation menu
```

Pattern: `/^(I |we )*should( not)* see the (?:top |main )?(?:menu|navigation menu)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-the-top-menu

### Then I should see the footer

Assert the Website footer is, or is not, visible. Matches `footer#bottom`, the element every Odoo Website footer snippet renders into.

```gherkin
Then I should see the footer
And I should see the site footer
Then we should see the page footer
And should not see the footer
Then I should not see the site footer
```

Pattern: `/^(I |we )*should( not)* see the (?:site |page )?footer$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-the-footer

### Then I should be on the blog page

Assert the current page is, or is not, the Blog index/listing template. Matches `#o_wblog_index_content`, rendered by the Blog app's post-list view.

```gherkin
Then I should be on the blog page
And I should be on the blog index
Then we should be on the blog page
And should not be on the blog index
Then I should be on the blog listing page
```

Pattern: `/^(I |we )*should( not)* be on the blog (?:index|page|listing page)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-be-on-the-blog-page

### Then I should be on an blog post page

Assert the current page is, or is not, a single blog post template. Matches `#o_wblog_post_top`, the header only the single-post view renders. The blog index and the page of one blog show their newest post in a cover at the top with the same title classes (`.o_wblog_post_title`, `#o_wblog_post_name`), so those do not tell a post from a list of posts.

```gherkin
Then I should be on an blog post page
And I should be on a blog post page
Then we should be on the single blog post page
And should not be on a blog post page
Then I should not be on the single blog post page
```

Pattern: `/^(I |we )*should( not)* be on (?:an?|the) (?:single )?blog post page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-be-on-an-blog-post-page

### Then I should see the blog post titled "Customer Reviews"

Assert the blog post on screen has, or does not have, the given title. Reads `#o_wblog_post_name` in `#o_wblog_post_top`, the heading of the single-post view (the subtitle under it is not part of the title; the cover of the next post at the bottom of the page and the newest post the blog index shows at its top carry the same id and are not read), and waits for the text to be there.

```gherkin
Then I should see the blog post titled "Customer Reviews"
And I should see the blog post titled "Employee Testimonials"
Then we should see the blog post titled "Release Notes"
And should not see the blog post titled "Product Update"
Then I should see the blog post titled "Company News"
```

Pattern: `/^(I |we )*should( not)* see the blog post titled "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-the-blog-post-titled

### Then I should be on the shop page

Assert the current page is, or is not, the eCommerce shop/catalog template. Matches `#products_grid`, the container the "website_sale" module renders the product listing into.

```gherkin
Then I should be on the shop page
And I should be on the shop index
Then we should be on the shop page
And should not be on the shop index
Then I should be on the shop catalog page
```

Pattern: `/^(I |we )*should( not)* be on the shop (?:page|index|catalog page)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-be-on-the-shop-page

### Then I should be on an product page

Assert the current page is, or is not, an eCommerce product page. Matches `.o_wsale_product_page`, rendered by "website_sale" for every product detail page.

```gherkin
Then I should be on an product page
And I should be on a shop product page
Then we should be on the product detail page
And should not be on a product page
Then I should not be on the product detail page
```

Pattern: `/^(I |we )*should( not)* be on (?:an?|the) (?:shop )?product(?: detail)? page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-be-on-an-product-page

### When I open the first product in the shop

Open a product from the shop grid on screen: the first one by default, or the n-th. Reads the product link from `#products_grid` and navigates to it, so no product slug appears in the feature file.

```gherkin
When I open the first product in the shop
And I open the 4th item in the shop
When we open the 2nd product in the shop
And open the first item in the shop
When I open the 3rd product in the shop
```

Pattern: `/^(I |we )*open the (first|\d+(?:st|nd|rd|th)) (?:product|item) in the shop$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-open-the-first-product-in-the-shop

### When I search the shop for "mug"

Submit the shop's search form with the given term. Fills the `input[name="search"]` scoped to `.o_wsale_products_searchbar_form`, the shop listing's own search box, as opposed to the (hidden until toggled) search field "website_sale" also renders in the page header, and presses Enter.

```gherkin
When I search the shop for "mug"
When we search the shop for "polo shirt"
And search the shop for "t-shirt"
When we search the shop for "backpack"
And I search the shop for "notebook"
```

Pattern: `/^(I |we )*search the shop for "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-search-the-shop-for

### Then I should see shop search results for "desk"

Assert the shop search returned, or did not return, products for the given term: the URL's `search` parameter carries the term and the product grid lists at least one product (`#products_grid .oe_product`). With "not" the grid must list none.

```gherkin
Then I should see shop search results for "desk"
And I should see shop search results for "office chair"
Then we should see shop search results for "cabinet"
And I should not see shop search results for "no-such-product"
Then I should see the shop search results for "lamp"
```

Pattern: `/^(I |we )*should( not)* see (?:the )?shop search results for "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-shop-search-results-for

### Then I should see the "Customizable Desk" product in the shop

Assert the shop grid lists, or does not list, a product by its name (`#products_grid .o_wsale_products_item_title`).

```gherkin
Then I should see the "Customizable Desk" product in the shop
And I should see the "Office Chair" product in the shop
Then we should see the "Large Cabinet" product in the shop
And I should not see the "Office Lamp" product in the shop
Then we should not see the "Warranty" product in the shop
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)" product in the shop$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-the-product-in-the-shop

### When I add the product to the cart

Add the product on screen to the cart. Clicks `#add_to_cart`, the "website_sale" add-to-cart control every product page renders. When the "sale_product_configurator" module is installed (a website_sale dependency as of Odoo 17), this opens an "Added to your cart" dialog instead of updating the cart directly; the step then dismisses it through its "Continue Shopping" action, which keeps the item in the cart without leaving the product page. The dialog opens once the request answers, so the step waits for it, or for the cart badge to change, whichever comes first.

```gherkin
When I add the product to the cart
When we add this product to the cart
And add the current product to the cart
When we add the product to the cart
And I add this product to the cart
```

Pattern: `/^(I |we )*add (?:the |this )?(?:current )?product to the cart$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-add-the-product-to-the-cart

### Then I should see "1" item in the cart

Assert the cart badge shows, or does not show, the given item count. Reads `.my_cart_quantity`, the header cart-icon badge "website_sale" updates whenever the session cart changes, and waits for it to read that number. An empty cart counts as "0": the shop hides the badge (`d-none`) when the cart is empty, so a hidden badge reads 0, whatever its text.

```gherkin
Then I should see "1" item in the cart
And I should see "2" items in the cart
Then we should see "1" item in the cart
And should not see "3" items in the cart
Then I should see "0" items in the cart
```

Pattern: `/^(I |we )*should( not)* see "([^"]*)?" items? in the cart$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-item-in-the-cart

### Then I should be on the events page

Assert the current page is, or is not, the Events index/listing template. Matches `.o_wevent_index`, rendered by the Events app's event-list view.

```gherkin
Then I should be on the events page
And I should be on the event page
Then we should be on the events page
And should not be on the events index
Then I should be on the events listing page
```

Pattern: `/^(I |we )*should( not)* be on the events? (?:page|index|listing page)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-be-on-the-events-page

### Then I should be on the jobs page

Assert the current page is, or is not, the Jobs (recruitment) listing template. Matches `#jobs_grid`, rendered by the Recruitment app's public job board.

```gherkin
Then I should be on the jobs page
And I should be on the careers page
Then we should be on the jobs page
And should not be on the jobs listing page
Then I should be on the recruitment page
```

Pattern: `/^(I |we )*should( not)* be on the (?:jobs|careers|recruitment) (?:page|listing page)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-be-on-the-jobs-page

### Then I should see job openings

Assert at least one job opening link is, or none is, visible on the Jobs page. Matches links whose `href` contains `/jobs/`, the URL pattern every job posting page uses.

```gherkin
Then I should see job openings
And I should see job listings
Then we should see job openings
And should not see job listings
Then I should see job postings
```

Pattern: `/^(I |we )*should( not)* see job (?:openings|listings|postings)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-job-openings

### Given I am on the contact us page

Deprecated since 2.2.0, removed in 2.3.0: it repeats webship-js's own steps. Use `Given I am on "/contactus"` and `Then the response status code should be 200` instead.

```gherkin
Given I am on the contact us page
Given we are on the contact page
Given we are on the contact us page
And on the contact-us page
Given I am on the contact page
```

Pattern: `/^(I am |we are )*on the (?:contact[ -]?us|contact) page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/given-i-am-on-the-contact-us-page

### Then I should see the contact us form

Assert the "Contact us" form is, or is not, visible. Matches `#contactus_form`, the form the Website app renders on the contact page, or another "Form" building block in the content of the page.

```gherkin
Then I should see the contact us form
And I should see the contact form
Then we should see the contact us form
And should not see the contact form
Then I should see the "contact us" form
```

Pattern: `/^(I |we )*should( not)* see the (?:"contact us"|contact[ -]?us|contact) form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-the-contact-us-form

### When I fill in the contact form with:

Fill the contact form from a table: the first column names a field by its label ("Name", "Email", "Question"), the second gives the value.

```gherkin
When I fill in the contact form with:
When we fill in the contact form with:
And fill in the contact form with:
When I fill in the contact us form with:
And we fill in the contact us form with:
```

Pattern: `/^(I |we )*fill in the contact(?: us)? form with:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-fill-in-the-contact-form-with

### When I submit the contact form

Submit the contact form with its button (`.s_website_form_send`) and wait for the answer of the site: the confirmation, or the errors the form shows. Assert the outcome in the step that follows.

```gherkin
When I submit the contact form
When we submit the contact form
And submit the contact us form
When I send the contact form
And we send the contact us form
```

Pattern: `/^(I |we )*(?:submit|send) the contact(?: us)? form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-submit-the-contact-form

### Then I should see the contact form confirmation

Assert the site confirmed, or did not confirm, the contact form: the visitor is on the confirmation page (`/contactus-thank-you`) or the form shows its confirmation message in place (`.s_website_form_end_message`).

```gherkin
Then I should see the contact form confirmation
And we should see the contact form confirmation
Then we should see the contact us form confirmation
And I should not see the contact form confirmation
Then we should not see the contact us form confirmation
```

Pattern: `/^(I |we )*should( not)* see the contact(?: us)? form confirmation$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-the-contact-form-confirmation

### Then I should see a contact form error

Assert the contact form shows, or does not show, an error after it was submitted: the fields it refuses are marked (`.o_has_error`) and a message appears next to the button. An optional field name checks that this field is one of the refused ones.

```gherkin
Then I should see a contact form error
And I should not see a contact form error
Then we should see an contact form error
And I should see a contact form error on "Email"
Then we should see a contact us form error on "Question"
```

Pattern: `/^(I |we )*should( not)* see an? contact(?: us)? form error(?: on "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-a-contact-form-error

### Then I should be able to edit the website

Assert the current user can, or cannot, edit the website: the website preview of the web client shows the "Edit" button (`.o_edit_website_container`) to the users of the "Restricted Editor" and "Editor and Designer" groups. A visitor and a portal user are not shown the preview at all, which is a "cannot". With `on "<path>"` the check runs on that page; the front page otherwise.

```gherkin
Then I should be able to edit the website
And I should not be able to edit the website
Then we should be able to edit the website
And I should be able to edit the website on "/contactus"
Then we should not be able to edit the website on "/shop"
```

Pattern: `/^(I |we )*should( not)* be able to edit the website(?: on "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-be-able-to-edit-the-website

### When I open the website editor

Open the website editor on a page: the page is shown in the website preview of the web client, the "Edit" button is clicked and the step waits for the editor panel with its building blocks (`#oe_snippets`). With `on "<path>"` the editor opens on that page; on the front page otherwise.

```gherkin
When I open the website editor
When we open the website editor
And open the website editor
When I open the website editor on "/contactus"
And we open the website editor on "/shop"
```

Pattern: `/^(I |we )*open the website editor(?: on "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-open-the-website-editor

### Then I should see the website editor

Assert the website editor is, or is not, open: its panel with the building blocks and the "Save" and "Discard" buttons (`#oe_snippets`).

```gherkin
Then I should see the website editor
And I should not see the website editor
Then we should see the website editor
And I should see the editor of the website
Then we should not see the editor of the website
```

Pattern: `/^(I |we )*should( not)* see the (?:website editor|editor of the website)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-the-website-editor

### Then I should see the "Text" building block

Assert the website editor offers, or does not offer, a building block, by its name in the "Blocks" tab of the editor panel (`#oe_snippets .oe_snippet`).

```gherkin
Then I should see the "Text" building block
And I should see the "Banner" building block
Then we should see the "Text - Image" building block
And I should not see the "No Such Block" building block
Then we should not see the "Countdown" website building block
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)" (?:website )?building block$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-see-the-building-block

### When I save the website editor

Leave the website editor with its "Save" or its "Discard" button and wait for the editor to close. Discarding changes asks for a confirmation, which the step gives.

```gherkin
When I save the website editor
When we discard the website editor
And save the website editor
When I discard the website editor
And discard the website editor
```

Pattern: `/^(I |we )*(save|discard) the website editor$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/when-i-save-the-website-editor

### Then I should be on the 404 page

Assert the current page is, or is not, the core 404 template, by checking the page heading for "404" (rendered by `addons/http_routing`'s `http_routing.404` template on every Odoo site).

```gherkin
Then I should be on the 404 page
And I should be on the not found page
Then we should be on the 404 page
And should not be on the 404 page
Then I should land on the 404 page
```

Pattern: `/^(I |we )*should( not)* (?:be on|land on) the (?:404|not found|page not found) page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/odoo-step-definitions/then-i-should-be-on-the-404-page
