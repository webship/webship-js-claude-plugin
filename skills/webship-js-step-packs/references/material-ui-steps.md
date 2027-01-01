# @webship-js/material-ui-steps

> Source: @webship-js/material-ui-steps 2.0.2 (npm, MIT), https://github.com/webship/material-ui-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I expand the "Accordion 1" panel
- Then the "Accordion 1" panel should be expanded
- When I switch to the "Item Two" tab
- Then the "Item Two" tab should be active
- When I expand the "Blog" item of the "pages" tree
- Then the "Blog" item of the "pages" tree should be expanded
- Then the "pages" tree should show "Announcements"
- Then the "Payment details" step should be the current one
- Then the "Shipping address" step should be done
- Then I should see a notification "Note archived"
- Then the "Employee deleted successfully." notification should hide by itself
- Then I should see an alert "This Alert displays the default close icon."
- When I dismiss the alert "This Alert displays the default close icon."
- Then the alert "This Alert displays the default close icon." should be dismissible
- Then I should see a loading spinner
- When I wait for the loading spinner to disappear
- Then the progress bar should be at 10%
- Then the progress bar should reach 50%
- Then the "Open notifications" button should show the badge "4"
- Then the current page of the pagination should be "2"
- Then the "Go to previous page" link of the pagination should be disabled
- Then the breadcrumb should read "MUI > Core > Breadcrumbs"
- Then the "Email" field should be shown as invalid
- Then the "Email" field should show the message "Please enter a valid email address."
- Then 2 fields should be shown as invalid
- When I choose "Twenty" in the "Age" select list
- Then the "Age" select list should show "Twenty"
- Then the "Age" select list should offer "Thirty"
- When I type "God" in the "Movie" search list and choose "The Godfather"
- Then the "Movie" search list should offer "The Godfather: Part II"
- Then the "Movie" search list should show "The Godfather"
- When I open the "Use Google's location service?" dialog with the "Open alert dialog" button
- When I close the "Use Google's location service?" dialog
- When I press Escape in the "Reset password" dialog
- When I click outside the "Use Google's location service?" dialog
- Then the "Reset password" dialog should be shown
- Then no dialog should be shown
- Then the "Reset password" dialog should show "Enter your account's email address"
- When I press "Agree" in the "Use Google's location service?" dialog
- When I choose "My account" from the "Dashboard" drop-down menu
- Then "Dark" should be active in the "Color mode" drop-down menu
- When I hover over the "Delete" button
- When I wait for the transitions to finish
- Then the "Employees" table should show 3 rows
- Then the "Employees" table should have a row "Edward Perry"
- Then the row "Edward Perry" of the "Employees" table should show "Finance"
- When I press "Delete" in the row "Edward Perry" of the "Employees" table
- When I sort the "Employees" table by "Name"
- Then the "Employees" table should be sorted by "Name" ascending

Cucumber step definitions for sites and apps built with Material UI (MUI's React components), for webship-js: dialogs, side panels and drop-down menus opened, answered and closed; select lists and search lists; panels, tabs and trees; notifications, alerts, hints, the loading spinner and progress bars; fields shown as valid or invalid with their messages; steps, pagination, breadcrumbs and badges; and the rows of tables (Data Grid and Table). Each step waits on the component's own state and the end of its transitions, never for a fixed time. No step phrase names the framework.

- Install: `npm install --save-dev @webship-js/material-ui-steps`
- npm: https://www.npmjs.com/package/@webship-js/material-ui-steps
- Source: https://github.com/webship/material-ui-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions
- Load it: add `'node_modules/@webship-js/material-ui-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (49)

### When I expand the "Accordion 1" panel

Expand or collapse a panel (an accordion item) by its summary, and wait until it has opened or closed.

```gherkin
When I expand the "Accordion 1" panel
And we collapse the "Accordion 1" panel
When I expand the "How do I contact customer support if I have a question or issue?" panel
And we expand the "Accordion 2" panel
When I collapse the "Accordion 2" panel
```

Pattern: `/^(?:I |we )?(expand|collapse) the "([^"]*)" panel$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/when-i-expand-the-panel

### Then the "Accordion 1" panel should be expanded

A panel is expanded or collapsed.

```gherkin
Then the "Accordion 1" panel should be expanded
And the "Accordion 2" panel should be collapsed
Then the "Accordion 1" panel should be collapsed
And the "Accordion 2" panel should be expanded
Then the "How do I contact customer support if I have a question or issue?" panel should be expanded
```

Pattern: `/^the "([^"]*)" panel should be (expanded|collapsed)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/then-the-panel-should-be-expanded

### When I switch to the "Item Two" tab

Switch to a tab and wait until it is the selected one and its content is shown.

```gherkin
When I switch to the "Item Two" tab
And we switch to the "Item Three" tab
When I switch to the "Item One" tab
And I switch to the "Identity" tab
When we switch to the "Address" tab
```

Pattern: `/^(?:I |we )?switch to the "([^"]*)" tab$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/when-i-switch-to-the-tab

### Then the "Item Two" tab should be active

A tab is the selected one, or not.

```gherkin
Then the "Item Two" tab should be active
And the "Item One" tab should not be active
Then the "Item Three" tab should be active
And the "Item Two" tab should not be active
Then the "Identity" tab should be active
```

Pattern: `/^the "([^"]*)" tab should( not)? be active$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/then-the-tab-should-be-active

### When I expand the "Blog" item of the "pages" tree

Expand or collapse an item of a tree, and wait until it has opened or closed.

```gherkin
When I expand the "Blog" item of the "pages" tree
And we collapse the "Website" item of the tree
When I expand the "Store" item of the "pages" tree
And I collapse the "Blog" item of the "pages" tree
When we expand the "Blog" item of the tree
```

Pattern: `/^(?:I |we )?(expand|collapse) the "([^"]*)" item of the (?:"([^"]*)" )?tree$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/when-i-expand-the-item-of-the-tree

### Then the "Blog" item of the "pages" tree should be expanded

An item of a tree is expanded or collapsed.

```gherkin
Then the "Blog" item of the "pages" tree should be expanded
And the "Store" item of the tree should be collapsed
Then the "Website" item of the "pages" tree should be expanded
And the "Blog" item of the tree should be collapsed
Then the "Store" item of the "pages" tree should be expanded
```

Pattern: `/^the "([^"]*)" item of the (?:"([^"]*)" )?tree should be (expanded|collapsed)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/then-the-item-of-the-tree-should-be-expanded

### Then the "pages" tree should show "Announcements"

Whether a tree shows an item (an item inside a collapsed one is not shown).

```gherkin
Then the "pages" tree should show "Announcements"
And the tree should not show "Announcements"
Then the "pages" tree should show "Home"
And the "pages" tree should not show "Announcements"
Then the tree should show "Pricing"
```

Pattern: `/^the (?:"([^"]*)" )?tree should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/then-the-tree-should-show

### Then the "Payment details" step should be the current one

The current step of a Stepper (Material UI marks it with the class Mui-active: a Stepper has no ARIA for it).

```gherkin
Then the "Payment details" step should be the current one
And the "Shipping address" step should not be the current one
Then the "Shipping address" step should be the current one
And the "Review your order" step should be the current one
Then the "Create an ad" step should not be the current one
```

Pattern: `/^the "([^"]*)" step should( not)? be the current one$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/then-the-step-should-be-the-current-one

### Then the "Shipping address" step should be done

A step of a Stepper is done, or not (Material UI marks it with the class Mui-completed).

```gherkin
Then the "Shipping address" step should be done
And the "Review your order" step should not be done
Then the "Payment details" step should be done
And the "Payment details" step should not be done
Then the "Select campaign settings" step should be done
```

Pattern: `/^the "([^"]*)" step should( not)? be done$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/then-the-step-should-be-done

### Then I should see a notification "Note archived"

A notification (a Snackbar) is shown with this text, of a kind or any.

```gherkin
Then I should see a notification "Note archived"
Then I should see a success notification "Employee deleted successfully."
And we should not see an error notification "Failed to delete employee"
Then I should see a success notification "Employee created successfully."
But we should not see a notification "Note archived"
```

Pattern: `/^(?:I |we )?should( not)? see an? (?:(primary|success|danger|error|warning) )?notification "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/then-i-should-see-a-notification

### Then the "Employee deleted successfully." notification should hide by itself

A notification hides by itself (a Snackbar told how long it stays): waited for until it is gone.

```gherkin
Then the "Employee deleted successfully." notification should hide by itself
And the "Note archived" notification should hide by itself
Then the "Employee created successfully." notification should hide by itself
And the "Element updated" notification should hide by itself
Then the "Element deleted" notification should hide by itself
```

Pattern: `/^the "([^"]*)" notification should hide by itself$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/then-the-notification-should-hide-by-itself

### Then I should see an alert "This Alert displays the default close icon."

An alert (outside a notification) is shown with this text, of a kind or any.

```gherkin
Then I should see an alert "This Alert displays the default close icon."
Then we should see the success alert "This is a success Alert."
And I should not see an alert "Something went wrong"
Then I should see an alert "This Alert uses a Button component for its action."
But I should not see the alert "This Alert displays the default close icon."
```

Pattern: `/^(?:I |we )?should( not)? see (?:the|an?) (?:(primary|success|danger|error|warning) )?alert "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/then-i-should-see-an-alert

### When I dismiss the alert "This Alert displays the default close icon."

Dismiss an alert with its close button, and wait until it is gone.

```gherkin
When I dismiss the alert "This Alert displays the default close icon."
And we dismiss the alert "Saved"
When I dismiss the alert "Settings saved"
And I dismiss the alert "Welcome back"
When we dismiss the alert "This Alert displays the default close icon."
```

Pattern: `/^(?:I |we )?dismiss the alert "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/when-i-dismiss-the-alert

### Then the alert "This Alert displays the default close icon." should be dismissible

An alert is dismissible (it has its close button), or not.

```gherkin
Then the alert "This Alert displays the default close icon." should be dismissible
And the alert "This Alert uses a Button component for its action." should not be dismissible
Then the alert "Settings saved" should be dismissible
And the alert "Payment failed" should not be dismissible
Then the alert "Welcome back" should be dismissible
```

Pattern: `/^the alert "([^"]*)" should( not)? be dismissible$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/then-the-alert-should-be-dismissible

### Then I should see a loading spinner

A loading spinner is shown, or none is.

```gherkin
Then I should see a loading spinner
And we should not see a loading spinner
Then I should not see a loading spinner
But we should see a loading spinner
And I should see a loading spinner
```

Pattern: `/^(?:I |we )?should( not)? see a loading spinner$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/then-i-should-see-a-loading-spinner

### When I wait for the loading spinner to disappear

Wait until the loading spinners are gone.

```gherkin
When I wait for the loading spinner to disappear
And we wait for the loading spinners to disappear
When I wait for the loading spinners to disappear
Then we wait for the loading spinner to disappear
Given I wait for the loading spinners to disappear
```

Pattern: `/^(?:I |we )?wait for the loading spinners? to disappear$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/when-i-wait-for-the-loading-spinner-to-disappear

### Then the progress bar should be at 10%

A progress bar is at a value now (its aria-valuenow, in percent of its range).

```gherkin
Then the progress bar should be at 10%
And the "Upload" progress bar should be at 100%
Then the progress bar should be at 0%
And the "Upload" progress bar should be at 50%
Then the progress bar should be at 12.5%
```

Pattern: `/^the (?:"([^"]*)" )?progress bar should be at (\d+(?:\.\d+)?)%$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/then-the-progress-bar-should-be-at-10

### Then the progress bar should reach 50%

A progress bar reaches a value: waited for until it is there or past it.

```gherkin
Then the progress bar should reach 50%
And the "Upload" progress bar should reach 100%
Then the progress bar should reach 100%
And the "Upload" progress bar should reach 30%
Then the progress bar should reach 70%
```

Pattern: `/^the (?:"([^"]*)" )?progress bar should reach (\d+(?:\.\d+)?)%$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/then-the-progress-bar-should-reach-50

### Then the "Open notifications" button should show the badge "4"

The badge a button, link, heading, menu item or tab shows (Material UI's Badge around it), or none.

```gherkin
Then the "Open notifications" button should show the badge "4"
And the "Inbox" menu item should not show the badge "2"
Then the "Inbox" menu item should show the badge "2"
And the "Orders" link should show the badge "5"
Then the "Messages" tab should not show the badge "1"
```

Pattern: `/^the "([^"]*)" (button|link|heading|menu item|tab) should( not)? show the badge "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/then-the-button-should-show-the-badge

### Then the current page of the pagination should be "2"

The current page of a pagination (the item Material UI marks with aria-current), or of a breadcrumb (its last item, or the one marked so).

```gherkin
Then the current page of the pagination should be "2"
And the current page of the breadcrumb should be "Breadcrumbs"
Then the current page of the "pagination navigation" pagination should be "1"
Then the current page of the pagination should be "1"
And the current page of the breadcrumb should be "Core"
```

Pattern: `/^the current page of the (?:"([^"]*)" )?(pagination|breadcrumb) should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/then-the-current-page-of-the-pagination-should-be

### Then the "Go to previous page" link of the pagination should be disabled

A link (or button) of a pagination is disabled, or not: named the way the pagination names it ("Go to next page").

```gherkin
Then the "Go to previous page" link of the pagination should be disabled
And the "Go to next page" link of the pagination should not be disabled
Then the "Go to next page" link of the pagination should be disabled
And the "Go to page 2" link of the "pagination navigation" pagination should not be disabled
Then the "Go to previous page" link of the "pagination navigation" pagination should not be disabled
```

Pattern: `/^the "([^"]*)" link of the (?:"([^"]*)" )?pagination should( not)? be disabled$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/then-the-link-of-the-pagination-should-be-disabled

### Then the breadcrumb should read "MUI > Core > Breadcrumbs"

What a breadcrumb trail reads, its items in order, separated by ">" or "/".

```gherkin
Then the breadcrumb should read "MUI > Core > Breadcrumbs"
And the "breadcrumb" breadcrumb should read "Dashboard / Home"
Then the breadcrumb should read "MUI / Core / Breadcrumbs"
And the breadcrumb should read "Employees > New"
Then the "breadcrumb" breadcrumb should read "MUI > Core > Breadcrumbs"
```

Pattern: `/^the (?:"([^"]*)" )?breadcrumb should read "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/then-the-breadcrumb-should-read

### Then the "Email" field should be shown as invalid

A field is shown as valid or as invalid: aria-invalid, which Material UI sets on a field in error.

```gherkin
Then the "Email" field should be shown as invalid
And the "Password" field should be shown as valid
Then the "Password" field should be shown as invalid
And the "Email" field should be shown as valid
Then the "First name" field should be shown as valid
```

Pattern: `/^the "([^"]*)" field should be shown as (valid|invalid)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/then-the-field-should-be-shown-as-invalid

### Then the "Email" field should show the message "Please enter a valid email address."

The message a field shows: the text it points at with aria-describedby (Material UI's helper text).

```gherkin
Then the "Email" field should show the message "Please enter a valid email address."
And the "Password" field should show the feedback "Password must be at least 6 characters long."
Then the "Full name" field should show the message "Name is required."
And the "Email" field should show the feedback "Please enter a valid email address."
Then the "Age" field should show the message "Age must be at least 18."
```

Pattern: `/^the "([^"]*)" field should show the (?:message|feedback) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/then-the-field-should-show-the-message

### Then 2 fields should be shown as invalid

How many fields of the page are shown as invalid.

```gherkin
Then 2 fields should be shown as invalid
Then no fields should be shown as invalid
And 1 field should be shown as invalid
Then 3 fields should be shown as invalid
But no fields should be shown as invalid
```

Pattern: `/^(\d+|no) fields? should be shown as invalid$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/then-2-fields-should-be-shown-as-invalid

### When I choose "Twenty" in the "Age" select list

Choose an option of a select list: opened, the option clicked, then waited for until the list is closed and gone and the select list shows the choice.

```gherkin
When I choose "Twenty" in the "Age" select list
And we choose "Dark" in the "Color mode" select list
When I choose "Thirty" in the "Age" select list
And I choose "Development" in the "Department" select list
When we choose "Ten" in the "Age" select list
```

Pattern: `/^(?:I |we )?choose "([^"]*)" in the "([^"]*)" select list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/when-i-choose-in-the-select-list

### Then the "Age" select list should show "Twenty"

The option a select list shows.

```gherkin
Then the "Age" select list should show "Twenty"
And the "Color mode" select list should show "Dark"
Then the "Department" select list should show "Finance"
And the "Rows per page" select list should show "10"
Then the "Age" select list should show "Thirty"
```

Pattern: `/^the "([^"]*)" select list should show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/then-the-select-list-should-show

### Then the "Age" select list should offer "Thirty"

Whether a select list offers an option: the list is opened, read, and closed again with Escape.

```gherkin
Then the "Age" select list should offer "Thirty"
And the "Age" select list should not offer "Forty"
Then the "Color mode" select list should offer "Dark"
And the "Department" select list should offer "Market"
Then the "Color mode" select list should not offer "Purple"
```

Pattern: `/^the "([^"]*)" select list should( not)? offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/then-the-select-list-should-offer

### When I type "God" in the "Movie" search list and choose "The Godfather"

Type in a search list, then choose one of the options it offers: the option clicked, then waited for until the list of options is gone and the search list shows the choice.

```gherkin
When I type "God" in the "Movie" search list and choose "The Godfather"
And we type "Ital" in the "Country" search list and choose "Italy"
When I type "Dark" in the "Movie" search list and choose "The Dark Knight"
And I type "Schind" in the "Movie" search list and choose "Schindler's List"
When we type "Pul" in the "Movie" search list and choose "Pulp Fiction"
```

Pattern: `/^(?:I |we )?type "([^"]*)" in the "([^"]*)" search list and choose "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/when-i-type-in-the-search-list-and-choose

### Then the "Movie" search list should offer "The Godfather: Part II"

Whether a search list offers an option for what was typed in it (its list of options, open now).

```gherkin
Then the "Movie" search list should offer "The Godfather: Part II"
And the "Movie" search list should not offer "Pulp Fiction"
Then the "Movie" search list should offer "The Godfather"
And the "Movie" search list should not offer "The Dark Knight"
Then the "Customer" search list should offer "Josephine Drake"
```

Pattern: `/^the "([^"]*)" search list should( not)? offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/then-the-search-list-should-offer

### Then the "Movie" search list should show "The Godfather"

The option a search list shows (the text of its field).

```gherkin
Then the "Movie" search list should show "The Godfather"
And the "Country" search list should show "Italy"
Then the "Movie" search list should show "Pulp Fiction"
And the "Customer" search list should show "Josephine Drake"
Then the "Movie" search list should show "The Dark Knight"
```

Pattern: `/^the "([^"]*)" search list should show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/then-the-search-list-should-show

### When I open the "Use Google's location service?" dialog with the "Open alert dialog" button

Open a dialog, a side panel or a drop-down menu with the button (or link) that opens it, and wait until it is shown and has stopped moving. Without "with the … button", the button is named like the component. A side panel or a menu with no name of its own takes the name the step gives it.

```gherkin
When I open the "Use Google's location service?" dialog with the "Open alert dialog" button
When I open the "Mailboxes" side panel with the "Open drawer" button
When I open the "Dashboard" drop-down menu
And we open the "Reset password" dialog with the "Forgot your password?" button
When I open the "Account" dropdown menu with the "Account settings" link
```

Pattern: `/^(?:I |we )?open the "([^"]*)" (dialog|side panel|drop-?down menu)(?: with the "([^"]*)" (button|link))?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/when-i-open-the-dialog-with-the-button

### When I close the "Use Google's location service?" dialog

Close a dialog, a side panel, a drop-down menu or a notification the way a person does: its own close button (named "Close"), else Escape; then wait until it is gone.

```gherkin
When I close the "Use Google's location service?" dialog
And I close the "Mailboxes" side panel
When we close the "Dashboard" drop-down menu
When I close the "Note archived" notification
Then we close the "Delete employee?" dialog
```

Pattern: `/^(?:I |we )?close the "([^"]*)" (dialog|side panel|drop-?down menu|notification)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/when-i-close-the-dialog

### When I press Escape in the "Reset password" dialog

Press Escape in an open dialog, side panel or drop-down menu, and wait for its answer: closed and gone, or still open (one told not to close with Escape) and still.

```gherkin
When I press Escape in the "Reset password" dialog
And we press Escape in the "Mailboxes" side panel
When I press Escape in the "Dashboard" drop-down menu
When we press Escape in the "Delete employee?" dialog
And I press Escape in the "Color mode" dropdown menu
```

Pattern: `/^(?:I |we )?press Escape in the "([^"]*)" (dialog|side panel|drop-?down menu)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/when-i-press-escape-in-the-dialog

### When I click outside the "Use Google's location service?" dialog

Click outside an open dialog, side panel or drop-down menu (on its backdrop, away from it), and wait for its answer.

```gherkin
When I click outside the "Use Google's location service?" dialog
And we click outside the "Mailboxes" side panel
When I click outside the "Dashboard" drop-down menu
When we click outside the "Reset password" dialog
And I click outside the "Account" dropdown menu
```

Pattern: `/^(?:I |we )?click outside the "([^"]*)" (dialog|side panel|drop-?down menu)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/when-i-click-outside-the-dialog

### Then the "Reset password" dialog should be shown

A dialog, side panel, drop-down menu, notification or tooltip is shown (visible, at full opacity, no longer moving) or not (removed, or hidden and still).

```gherkin
Then the "Reset password" dialog should be shown
Then the "Use Google's location service?" dialog should not be shown
And the "Mailboxes" side panel should be shown
Then the "Dashboard" drop-down menu should not be shown
Then the "Employee deleted successfully." notification should be shown
And the "Delete" tooltip should be shown
```

Pattern: `/^the "([^"]*)" (dialog|side panel|drop-?down menu|notification|tooltip) should( not)? be shown$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/then-the-dialog-should-be-shown

### Then no dialog should be shown

No dialog, side panel, drop-down menu, notification or tooltip is shown.

```gherkin
Then no dialog should be shown
And no side panel should be shown
Then no drop-down menu should be shown
Then no notification should be shown
Then no tooltip should be shown
```

Pattern: `/^no (tooltip|notification|dialog|side panel|drop-?down menu) should be shown$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/then-no-dialog-should-be-shown

### Then the "Reset password" dialog should show "Enter your account's email address"

What an open component shows: its text, or a button, link, field or heading named so. A panel and a tab show what their own region holds (see the panel and tab steps).

```gherkin
Then the "Reset password" dialog should show "Enter your account's email address"
And the "Mailboxes" side panel should show "Starred"
Then the "Dashboard" drop-down menu should show "My account"
Then the "Note archived" notification should show "UNDO"
And the "Delete" tooltip should not show "Remove"
Then the "Accordion 1" panel should show "Lorem ipsum"
```

Pattern: `/^the "([^"]*)" (dialog|side panel|drop-?down menu|notification|tooltip|panel|tab) should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/then-the-dialog-should-show

### When I press "Agree" in the "Use Google's location service?" dialog

Press a button (or a link) in an open dialog, side panel or notification, then wait for the component's answer: closed and gone, or still open and still.

```gherkin
When I press "Agree" in the "Use Google's location service?" dialog
And we press "Delete" in the "Delete employee?" dialog
When I press "Inbox" in the "Mailboxes" side panel
When I press "UNDO" in the "Note archived" notification
And I press "Continue" in the "Reset password" dialog
```

Pattern: `/^(?:I |we )?press "([^"]*)" in the "([^"]*)" (dialog|side panel|notification)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/when-i-press-in-the-dialog

### When I choose "My account" from the "Dashboard" drop-down menu

Choose an item of a drop-down menu: opened with its button first when it is not open, then the item clicked, and the menu waited for until it is closed and gone.

```gherkin
When I choose "My account" from the "Dashboard" drop-down menu
And we choose "Logout" in the "Dashboard" dropdown menu
When I choose "Dark" from the "Color mode" drop-down menu
And we choose "Logout" from the "Profile" dropdown menu
When we choose "Profile" in the "Dashboard" drop-down menu
```

Pattern: `/^(?:I |we )?choose "([^"]*)" (?:from|in) the "([^"]*)" drop-?down menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/when-i-choose-from-the-drop-down-menu

### Then "Dark" should be active in the "Color mode" drop-down menu

An item of a drop-down menu is the active (selected) one, or disabled.

```gherkin
Then "Dark" should be active in the "Color mode" drop-down menu
And "Logout" should not be disabled in the "Dashboard" drop-down menu
Then "System" should not be active in the "Color mode" drop-down menu
And "Profile" should be disabled in the "Dashboard" dropdown menu
Then "My account" should not be disabled in the "Dashboard" drop-down menu
```

Pattern: `/^"([^"]*)" should( not)? be (active|disabled) in the "([^"]*)" drop-?down menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/then-should-be-active-in-the-drop-down-menu

### When I hover over the "Delete" button

Move the pointer over a button or a link, the way a hint (a tooltip) is shown: the next step can check it.

```gherkin
When I hover over the "Delete" button
And we hover over the "Profile" link
When we hover over the "Open notifications" button
And I hover over the "Help" link
When I hover over the "Refresh" button
```

Pattern: `/^(?:I |we )?hover over the "([^"]*)" (button|link)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/when-i-hover-over-the-button

### When I wait for the transitions to finish

Wait until no component of the page is moving: every CSS transition has ended (a spinner's endless one does not count). For a step of webship-js that follows a change Material UI animates.

```gherkin
When I wait for the transitions to finish
And we wait for the transitions to finish
Then I wait for the transitions to finish
Given I wait for the transitions to finish
But we wait for the transitions to finish
```

Pattern: `/^(?:I |we )?wait for the transitions to finish$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/when-i-wait-for-the-transitions-to-finish

### Then the "Employees" table should show 3 rows

How many rows a table shows (its rows that hold no column header).

```gherkin
Then the "Employees" table should show 3 rows
And the table should show 1 row
Then the "Employees" table should show no rows
Then the "Employees" table should show 2 rows
And the "Customers" table should show 25 rows
```

Pattern: `/^the (?:"([^"]*)" )?table should show (\d+|no) rows?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/then-the-table-should-show-3-rows

### Then the "Employees" table should have a row "Edward Perry"

A table has a row showing a text, or none.

```gherkin
Then the "Employees" table should have a row "Edward Perry"
And the table should not have a row "Edward Perry"
Then the "Employees" table should not have a row "Edward Perry"
And the "Customers" table should have a row "Josephine Drake"
Then the table should have a row "Homepage Overview"
```

Pattern: `/^the (?:"([^"]*)" )?table should( not)? have a row "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/then-the-table-should-have-a-row

### Then the row "Edward Perry" of the "Employees" table should show "Finance"

What a row of a table shows in one of its cells.

```gherkin
Then the row "Edward Perry" of the "Employees" table should show "Finance"
And the row "Josephine Drake" of the table should not show "Finance"
Then the row "Cody Phillips" of the "Employees" table should show "Development"
And the row "Homepage Overview" of the table should show "Online"
Then the row "Edward Perry" of the "Employees" table should not show "Market"
```

Pattern: `/^the row "([^"]*)" of the (?:"([^"]*)" )?table should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/then-the-row-of-the-table-should-show

### When I press "Delete" in the row "Edward Perry" of the "Employees" table

Press a button (or a link) of a row, by its name (a row's action, "Edit" or "Delete", named by its aria-label).

```gherkin
When I press "Delete" in the row "Edward Perry" of the "Employees" table
And we press "Edit" in the row "Josephine Drake" of the table
When I press "Edit" in the row "Cody Phillips" of the "Employees" table
And we press "Delete" in the row "Josephine Drake" of the table
When I press "Show" in the row "Homepage Overview" of the table
```

Pattern: `/^(?:I |we )?press "([^"]*)" in the row "([^"]*)" of the (?:"([^"]*)" )?table$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/when-i-press-in-the-row-of-the-table

### When I sort the "Employees" table by "Name"

Sort a table by a column, ascending or descending (ascending without a word): its header clicked until its aria-sort says so.

```gherkin
When I sort the "Employees" table by "Name"
And we sort the table by "Age" descending
When I sort the "Employees" table by "Age" ascending
And I sort the "Employees" table by "Name" descending
When we sort the table by "Users"
```

Pattern: `/^(?:I |we )?sort the (?:"([^"]*)" )?table by "([^"]*)"(?: (ascending|descending))?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/when-i-sort-the-table-by

### Then the "Employees" table should be sorted by "Name" ascending

The column a table is sorted by, and in which order (its header's aria-sort).

```gherkin
Then the "Employees" table should be sorted by "Name" ascending
And the table should be sorted by "Age" descending
Then the "Employees" table should be sorted by "Age" descending
And the table should be sorted by "Users" ascending
Then the "Customers" table should be sorted by "Last seen" descending
```

Pattern: `/^the (?:"([^"]*)" )?table should be sorted by "([^"]*)" (ascending|descending)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/material-ui-step-definitions/then-the-table-should-be-sorted-by-ascending
