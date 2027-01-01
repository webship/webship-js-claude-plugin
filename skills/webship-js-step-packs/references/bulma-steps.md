# @webship-js/bulma-steps

> Source: @webship-js/bulma-steps 2.0.2 (npm, MIT), https://github.com/webship/bulma-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then the current page of the pagination should be "1"
- Then the "Previous" link of the pagination should be disabled
- Then the breadcrumb should read "Station > Notes > Winter"
- Then the page should use the style sheet
- When I expand the navigation bar
- Then the navigation bar should be collapsed
- Then the navigation bar should show its toggle button
- When I switch to the "Weather" tab
- Then the "Tides" tab should be active
- Then I should see the alert "The tide gauge is back online."
- When I dismiss the alert "The tide gauge is back online."
- Then the alert "The tide gauge is back online." should be dismissible
- Then I should see a loading spinner
- When I wait for the loading spinner to disappear
- Then the progress bar should be at 0%
- Then the progress bar should reach 100%
- Then the "Email" field should be shown as invalid
- Then the "Email" field should show the message "This email is not valid."
- Then 1 field should be shown as invalid
- Then the "Survey report" file field should show the file name "winter-survey.pdf"
- When I open the "New note" dialog
- When I close the "New note" dialog
- When I press Escape in the "New note" dialog
- When I click outside the "New note" dialog
- Then the "New note" dialog should be shown
- Then the "New note" dialog should show "Write down what you saw today."
- When I press "Save note" in the "New note" dialog
- When I choose "Neap" from the "Tide" drop-down menu
- Then "Spring" should be active in the "Tide" drop-down menu
- When I hover over the "Birds (on hover)" button
- Then no dialog should be shown

Cucumber step definitions for the components of any site that uses Bulma 1.0 (and 0.9), a plugin for webship-js (Playwright and Cucumber): dialogs (modals), drop-down menus, the navigation bar and its burger, tabs, notifications and messages, form field states, the file input, pagination, breadcrumbs, loading buttons and progress bars. Bulma ships no JavaScript: the steps read the classes and ARIA the page's own script sets, never a fixed time.

- Install: `npm install --save-dev @webship-js/bulma-steps`
- npm: https://www.npmjs.com/package/@webship-js/bulma-steps
- Source: https://github.com/webship/bulma-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/bulma-step-definitions
- Load it: add `'node_modules/@webship-js/bulma-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (31)

### Then the current page of the pagination should be "1"

The current page of a pagination (its link with `is-current`, or `aria-current="page"`) or of a breadcrumb (its item with `is-active`) is the one named. Without a name, the first pagination or breadcrumb on the page.

```gherkin
Then the current page of the pagination should be "1"
Then the current page of the "Notes pages" pagination should be "1"
Then the current page of the breadcrumb should be "Winter"
Then the current page of the "Where you are" breadcrumb should be "Winter"
Then the current page of the "Notes pages" pagination should be "Page 1"
```

Pattern: `/^the current page of the (?:"([^"]*)" )?(pagination|breadcrumb) should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bulma-step-definitions/then-the-current-page-of-the-pagination-should-be

### Then the "Previous" link of the pagination should be disabled

A link of a pagination is disabled (Bulma's `is-disabled`, the attribute `disabled`, or `aria-disabled="true"`), or with "not" can be followed. A link is named by its text or its aria-label ("Previous", "Next page", "2"); the start of a name is enough. Without a name, the first pagination on the page.

```gherkin
Then the "Previous" link of the pagination should be disabled
Then the "Next" link of the pagination should not be disabled
Then the "Previous" link of the "Notes pages" pagination should be disabled
Then the "Next page" link of the "Notes pages" pagination should not be disabled
Then the "2" link of the "Notes pages" pagination should not be disabled
```

Pattern: `/^the "([^"]*)" link of the (?:"([^"]*)" )?pagination should( not)? be disabled$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bulma-step-definitions/then-the-link-of-the-pagination-should-be-disabled

### Then the breadcrumb should read "Station > Notes > Winter"

A breadcrumb reads as a trail of items, from the first to the current page, with any of ">", "/", "›" or "»" between them in the step (Bulma draws its own divider with the style sheet). Without a name, the first breadcrumb on the page.

```gherkin
Then the breadcrumb should read "Station > Notes > Winter"
Then the "Where you are" breadcrumb should read "Station > Notes > Winter"
Then the breadcrumb should read "Station / Notes / Winter"
Then the "Where you are" breadcrumb should read "Station › Notes › Winter"
Then the breadcrumb should read "Station » Notes » Winter"
```

Pattern: `/^the (?:"([^"]*)" )?breadcrumb should read "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bulma-step-definitions/then-the-breadcrumb-should-read

### Then the page should use the style sheet

The page loads Bulma's style sheet, read from the address of each `<link rel="stylesheet">` the page has (the file the browser loads, not a copy of it): the one whose banner names bulma.io. With a version ("1.0" or "1.0.4"), the banner's version starts with it. Fails with a hint when the page loads a style sheet that looks like Bulma (its address says "bulma") but whose banner was stripped by a build, since the version cannot be read then.

```gherkin
Then the page should use the style sheet
Then the page should use the style sheet at version "1.0"
Then the page should use the style sheet at version "1.0.4"
Then the page should use the style sheet at version "0.9"
And the page should use the style sheet at version "0.9.4"
```

Pattern: `/^the page should use the style sheet(?: at version "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bulma-step-definitions/then-the-page-should-use-the-style-sheet

### When I expand the navigation bar

Expand or collapse a navigation bar with its burger (its toggle button, shown at a narrow width) and wait until its menu is shown or hidden, with the burger's `is-active` and `aria-expanded` in step. A bar already in that state is left as it is. At a wide width the burger is hidden and the menu always shown: the step fails, saying so. Without a name, the first navigation bar.

```gherkin
When I expand the navigation bar
When I collapse the navigation bar
When I expand the "Station tools" navigation bar
When we collapse the "Station tools" navigation bar
When I expand the "Main navigation" navigation bar
```

Pattern: `/^(?:I |we )?(expand|collapse) the (?:"([^"]*)" )?navigation bar$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bulma-step-definitions/when-i-expand-the-navigation-bar

### Then the navigation bar should be collapsed

A navigation bar is expanded (its menu shown) or collapsed (its menu hidden behind the burger). When the burger is shown and carries `aria-expanded`, it must agree: a menu shown under a burger that says "false" is neither. Without a name, the first navigation bar.

```gherkin
Then the navigation bar should be collapsed
Then the navigation bar should be expanded
Then the "Station tools" navigation bar should be collapsed
Then the "Station tools" navigation bar should be expanded
Then the "Main navigation" navigation bar should be expanded
```

Pattern: `/^the (?:"([^"]*)" )?navigation bar should be (expanded|collapsed)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bulma-step-definitions/then-the-navigation-bar-should-be-collapsed

### Then the navigation bar should show its toggle button

A navigation bar shows its toggle button (Bulma's burger, below 1024 pixels), or with "not" does not (a wide window). Without a name, the first navigation bar.

```gherkin
Then the navigation bar should show its toggle button
Then the navigation bar should not show its toggle button
Then the "Station tools" navigation bar should show its toggle button
Then the "Station tools" navigation bar should not show its toggle button
Then the "Main navigation" navigation bar should show its toggle button
```

Pattern: `/^the (?:"([^"]*)" )?navigation bar should( not)? show its toggle button$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bulma-step-definitions/then-the-navigation-bar-should-show-its-toggle-button

### When I switch to the "Weather" tab

Switch to a tab, named by its label: click its link and wait until its item has `is-active` (and its link `aria-selected="true"` when it carries the attribute) and its panel, when it names one, is shown.

```gherkin
When I switch to the "Weather" tab
When I switch to the "Birds" tab
When I switch to the "Tides" tab
When we switch to the "Weather" tab
When I switch to the "birds" tab
```

Pattern: `/^(?:I |we )?switch to the "([^"]*)" tab$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bulma-step-definitions/when-i-switch-to-the-tab

### Then the "Tides" tab should be active

A tab is active (its item has `is-active`, and its link `aria-selected="true"` when it carries the attribute), or with "not" is not.

```gherkin
Then the "Tides" tab should be active
Then the "Weather" tab should not be active
Then the "Birds" tab should be active
Then the "Tides" tab should not be active
Then the "Weather" tab should be active
```

Pattern: `/^the "([^"]*)" tab should( not)? be active$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bulma-step-definitions/then-the-tab-should-be-active

### Then I should see the alert "The tide gauge is back online."

An alert is shown with a text (a part of it, compared without regard to letter case, white space and the kind of quote marks): a Bulma notification or message, of a colour when one is named (its class is-<colour>: primary, link, info, success, warning, danger or error, dark, light, white, black). With "not", no such alert is shown. An alert the page adds after a click is waited for.

```gherkin
Then I should see the alert "The tide gauge is back online."
Then I should see a success alert "The tide gauge is back online."
Then I should see the warning alert "A gale is expected tonight"
Then I should not see the success alert "The tide gauge"
Then we should see an error alert "The anemometer has stopped."
```

Pattern: `/^(?:I |we )?should( not)? see (?:the|an?) (?:(primary|link|success|danger|error|warning|info|light|dark|white|black) )?alert "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bulma-step-definitions/then-i-should-see-the-alert

### When I dismiss the alert "The tide gauge is back online."

Dismiss an alert with its delete button (the `.delete` of a notification, or of a message's header) and wait until it is gone from the page or no longer drawn.

```gherkin
When I dismiss the alert "The tide gauge is back online."
When I dismiss the alert "Storm warning"
When I dismiss the alert "The anemometer has stopped."
When we dismiss the alert "A gale is expected tonight"
When I dismiss the alert "The tide gauge"
```

Pattern: `/^(?:I |we )?dismiss the alert "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bulma-step-definitions/when-i-dismiss-the-alert

### Then the alert "The tide gauge is back online." should be dismissible

An alert has a delete button (a `.delete` in the notification, or in the message's header), or with "not" has none.

```gherkin
Then the alert "The tide gauge is back online." should be dismissible
Then the alert "The next survey is on Monday." should not be dismissible
Then the alert "Storm warning" should be dismissible
Then the alert "The anemometer has stopped." should be dismissible
Then the alert "The next survey" should not be dismissible
```

Pattern: `/^the alert "([^"]*)" should( not)? be dismissible$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bulma-step-definitions/then-the-alert-should-be-dismissible

### Then I should see a loading spinner

Something is loading (with "not": nothing is): a button, a control or a select with Bulma's `is-loading`, or a `.loader`, drawn on the page. Web-first: the step waits for one to appear (with "not", for all of them to go), up to the pack's budget (`minWaitTime.page`, at least 10 seconds), never for a fixed time. A loading state shorter than the settle webship-js's own click allows the page (it waits for the page's pending timeouts) can be over before this step looks: a page's real work lasts longer than that.

```gherkin
Then I should see a loading spinner
Then I should not see a loading spinner
Then we should see a loading spinner
And I should see a loading spinner
Then we should not see a loading spinner
```

Pattern: `/^(?:I |we )?should( not)? see a loading spinner$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bulma-step-definitions/then-i-should-see-a-loading-spinner

### When I wait for the loading spinner to disappear

Wait until no loading spinner is drawn (no `is-loading`, no `.loader`), for at most 30 seconds.

```gherkin
When I wait for the loading spinner to disappear
When I wait for the loading spinners to disappear
When we wait for the loading spinner to disappear
And I wait for the loading spinner to disappear
When we wait for the loading spinners to disappear
```

Pattern: `/^(?:I |we )?wait for the loading spinners? to disappear$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bulma-step-definitions/when-i-wait-for-the-loading-spinner-to-disappear

### Then the progress bar should be at 0%

A progress bar is at a value now (its value over its max, in percent): a `<progress>`, Bulma's `.progress`. Without a name, the first one.

```gherkin
Then the progress bar should be at 0%
Then the "Upload" progress bar should be at 100%
Then the "Upload" progress bar should be at 0%
Then the progress bar should be at 100%
Then the "upload" progress bar should be at 0%
```

Pattern: `/^the (?:"([^"]*)" )?progress bar should be at (\d+(?:\.\d+)?)%$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bulma-step-definitions/then-the-progress-bar-should-be-at-0

### Then the progress bar should reach 100%

A progress bar reaches a value (that value or more), waiting for at most 30 seconds (an upload that fills it step by step). Without a name, the first one.

```gherkin
Then the progress bar should reach 100%
Then the "Upload" progress bar should reach 100%
Then the "Upload" progress bar should reach 60%
And the progress bar should reach 100%
Then the "upload" progress bar should reach 100%
```

Pattern: `/^the (?:"([^"]*)" )?progress bar should reach (\d+(?:\.\d+)?)%$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bulma-step-definitions/then-the-progress-bar-should-reach-100

### Then the "Email" field should be shown as invalid

A field is shown as valid or invalid: Bulma's `is-success` or `is-danger` on its input, textarea or the `.select` around its select. A field with neither is neither valid nor invalid. Waits for the state (a page that checks a field as it is typed in).

```gherkin
Then the "Email" field should be shown as invalid
Then the "Observer" field should be shown as valid
Then the "email" field should be shown as invalid
And the "Observer" field should be shown as valid
Then the "Email" field should be shown as invalid
```

Pattern: `/^the "([^"]*)" field should be shown as (valid|invalid)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bulma-step-definitions/then-the-field-should-be-shown-as-invalid

### Then the "Email" field should show the message "This email is not valid."

A field shows a message: the text (a part of it) of a `.help` line in its `.field`.

```gherkin
Then the "Email" field should show the message "This email is not valid."
Then the "Observer" field should show the message "This name is free."
Then the "Email" field should show the feedback "not valid"
And the "Observer" field should show the message "free"
Then the "email" field should show the message "This email is not valid."
```

Pattern: `/^the "([^"]*)" field should show the (?:message|feedback) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bulma-step-definitions/then-the-field-should-show-the-message

### Then 1 field should be shown as invalid

A number of fields (or none) are shown as invalid on the page: inputs, textareas and selects with `is-danger`.

```gherkin
Then 1 field should be shown as invalid
Then no fields should be shown as invalid
Then 2 fields should be shown as invalid
Then no field should be shown as invalid
And 1 field should be shown as invalid
```

Pattern: `/^(\d+|no) fields? should be shown as invalid$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bulma-step-definitions/then-1-field-should-be-shown-as-invalid

### Then the "Survey report" file field should show the file name "winter-survey.pdf"

A file input shows the name of the chosen file: the text of the `.file-name` of a Bulma `.file`, named by its call to action (the text of its `.file-label`) or its input's label. Bulma shows the name only when the page's own script writes it there; choose the file first with webship-js's own upload step.

```gherkin
Then the "Survey report" file field should show the file name "winter-survey.pdf"
Then the "Survey report" file field should show the file name "No file chosen"
And the "Survey report" file field should show the file name "winter-survey.pdf"
Then the "survey report" file field should show the file name "winter-survey.pdf"
Then the "report" file field should show the file name "winter-survey.pdf"
```

Pattern: `/^the "([^"]*)" file field should show the file name "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bulma-step-definitions/then-the-file-field-should-show-the-file-name

### When I open the "New note" dialog

Open a dialog or a drop-down menu and wait until it is shown: for a dialog, `is-active` on its `.modal` and the dialog drawn; for a menu, its `.dropdown-menu` drawn and its button's `aria-expanded="true"` when the button has the attribute. Without "with the ... button", the step clicks what opens it: for a dialog, the first visible button or link whose `data-target` (or `aria-controls`, or `#address`) names it; for a drop-down menu, the button it is named after. A component that is already shown is left as it is.

```gherkin
When I open the "New note" dialog
When I open the "New note" dialog with the "Write a note" button
When I open the "Tide" drop-down menu
When we open the "Close the gate?" dialog
When I open the "Tide" dropdown menu
```

Pattern: `/^(?:I |we )?open the "([^"]*)" (dialog|drop-?down menu)(?: with the "([^"]*)" (button|link))?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bulma-step-definitions/when-i-open-the-dialog

### When I close the "New note" dialog

Close a dialog with its own × (the `.delete` of its card's head, or its `.modal-close`), or a drop-down menu with its button, and wait until it is closed. One that is already closed is left as it is. A dialog with no × is closed with one of its buttons: When I press "..." in the "..." dialog.

```gherkin
When I close the "New note" dialog
When I close the "The station map" dialog
When I close the "Tide" drop-down menu
When we close the "New note" dialog
When I close the "Tide" dropdown menu
```

Pattern: `/^(?:I |we )?close the "([^"]*)" (dialog|drop-?down menu)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bulma-step-definitions/when-i-close-the-dialog

### When I press Escape in the "New note" dialog

Press Escape as a person does, with the keyboard focus where it is (Bulma's documented script listens for Escape on the whole page and moves no focus into a dialog), and let the page answer. The step does not decide whether the component should close: the next step says so (a dialog the page keeps open stays open).

```gherkin
When I press Escape in the "New note" dialog
When I press Escape in the "Close the gate?" dialog
When I press Escape in the "Tide" drop-down menu
When we press Escape in the "The station map" dialog
When I press Escape in the "Tide" dropdown menu
```

Pattern: `/^(?:I |we )?press Escape in the "([^"]*)" (dialog|drop-?down menu)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bulma-step-definitions/when-i-press-escape-in-the-dialog

### When I click outside the "New note" dialog

Click the page outside a dialog (on its background, beside its card) or outside a drop-down menu, at a point of the window the page itself receives, and let the page answer. The next step says whether the component closed (a dialog the page keeps open stays open).

```gherkin
When I click outside the "New note" dialog
When I click outside the "Close the gate?" dialog
When I click outside the "Tide" drop-down menu
When we click outside the "The station map" dialog
When I click outside the "Tide" dropdown menu
```

Pattern: `/^(?:I |we )?click outside the "([^"]*)" (dialog|drop-?down menu)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bulma-step-definitions/when-i-click-outside-the-dialog

### Then the "New note" dialog should be shown

A dialog or a drop-down menu is shown (with "not": closed). A dialog is shown when its `.modal` has `is-active` and is drawn; a menu when its `.dropdown-menu` is drawn and its button, when it carries `aria-expanded`, says "true" (a menu shown with `aria-expanded="false"` is not shown: a screen reader would announce it closed). Waits for the state.

```gherkin
Then the "New note" dialog should be shown
Then the "New note" dialog should not be shown
Then the "Tide" drop-down menu should be shown
Then the "Tide" drop-down menu should not be shown
Then the "Close the gate?" dialog should be shown
```

Pattern: `/^the "([^"]*)" (dialog|drop-?down menu) should( not)? be shown$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bulma-step-definitions/then-the-dialog-should-be-shown

### Then the "New note" dialog should show "Write down what you saw today."

A shown dialog or drop-down menu, or the panel of a tab, shows a text (a part of its visible text, compared without regard to letter case, white space and the kind of quote marks); with "not", does not.

```gherkin
Then the "New note" dialog should show "Write down what you saw today."
Then the "The station map" dialog should show "the jetty"
Then the "Tide" drop-down menu should show "Slack water"
Then the "Weather" tab should show "Forty knots from the south-west."
Then the "Tides" tab should not show "Forty knots"
```

Pattern: `/^the "([^"]*)" (dialog|drop-?down menu|tab) should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bulma-step-definitions/then-the-dialog-should-show

### When I press "Save note" in the "New note" dialog

Press a button (or a link) of a shown dialog, named by its text or aria-label: a button of its card's foot, say. The page answers as it does (Bulma's documented script closes the dialog on the buttons of its card's foot); the next step says what happened.

```gherkin
When I press "Save note" in the "New note" dialog
When I press "Cancel" in the "New note" dialog
When I press "Close it" in the "Close the gate?" dialog
When we press "Leave it open" in the "Close the gate?" dialog
When I press "close" in the "The station map" dialog
```

Pattern: `/^(?:I |we )?press "([^"]*)" in the "([^"]*)" dialog$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bulma-step-definitions/when-i-press-in-the-dialog

### When I choose "Neap" from the "Tide" drop-down menu

Choose an item of a drop-down menu, named by its text: the menu is opened first when it is not shown (with its button; a menu with `is-hoverable` by hovering over it), then the item clicked. A disabled item (`is-disabled`, `disabled` or `aria-disabled="true"`) is not clicked: the step fails, as a person could not choose it.

```gherkin
When I choose "Neap" from the "Tide" drop-down menu
When I choose "Slack water" from the "Tide" drop-down menu
When I choose "Curlew" from the "Birds (on hover)" drop-down menu
When we choose "Spring" in the "Tide" drop-down menu
When I choose "Swifts" from the "Birds" dropdown menu
```

Pattern: `/^(?:I |we )?choose "([^"]*)" (?:from|in) the "([^"]*)" drop-?down menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bulma-step-definitions/when-i-choose-from-the-drop-down-menu

### Then "Spring" should be active in the "Tide" drop-down menu

An item of a drop-down menu is active (`is-active`) or disabled (`is-disabled`, `disabled`, `aria-disabled="true"`); with "not", it is not. The menu need not be open.

```gherkin
Then "Spring" should be active in the "Tide" drop-down menu
Then "Neap" should not be active in the "Tide" drop-down menu
Then "King tide" should be disabled in the "Tide" drop-down menu
Then "Neap" should not be disabled in the "Tide" drop-down menu
Then "Neap" should be active in the "Tide" dropdown menu
```

Pattern: `/^"([^"]*)" should( not)? be (active|disabled) in the "([^"]*)" drop-?down menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bulma-step-definitions/then-should-be-active-in-the-drop-down-menu

### When I hover over the "Birds (on hover)" button

Move the pointer over a button or a link, named by its text or aria-label, and let the page answer: a drop-down menu with `is-hoverable`, or a menu of the navigation bar, opens on hover.

```gherkin
When I hover over the "Birds (on hover)" button
When I hover over the "Birds" link
When we hover over the "Tide" button
When I hover over the "Tide tables" link
When I hover over the "Birds (on hover)" link
```

Pattern: `/^(?:I |we )?hover over the "([^"]*)" (button|link)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bulma-step-definitions/when-i-hover-over-the-button

### Then no dialog should be shown

No dialog (no `.modal` with `is-active` drawn) or no drop-down menu is shown on the page.

```gherkin
Then no dialog should be shown
Then no drop-down menu should be shown
And no dialog should be shown
Then no dropdown menu should be shown
But no dialog should be shown
```

Pattern: `/^no (dialog|drop-?down menu) should be shown$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bulma-step-definitions/then-no-dialog-should-be-shown
