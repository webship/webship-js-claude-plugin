# @webship-js/daisyui-steps

> Source: @webship-js/daisyui-steps 2.0.2 (npm, MIT), https://github.com/webship/daisyui-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I expand the "Compost" panel
- Then the "Compost" panel should be expanded
- Then the "Compost" panel should show "Turn the heap every two weeks."
- When I switch to the "South bed" tab
- Then the "North bed" tab should be active
- Then I should see the alert "The rain barrel is full."
- Then the "Email" field should be shown as invalid
- Then the "Email" field should show the message "This email is not valid."
- Then 1 field should be shown as invalid
- Then I should see a loading spinner
- When I wait for the loading spinner to disappear
- Then the progress bar should be at 0%
- Then the progress bar should reach 100%
- When I open the "New planting" dialog
- When I close the "New planting" dialog
- When I press Escape in the "New planting" dialog
- When I click outside the "New planting" dialog
- Then the "New planting" dialog should be shown
- Then the "New planting" dialog should show "Tulips in the north bed"
- When I press "Save planting" in the "New planting" dialog
- When I choose "Summer" from the "Season" drop-down menu
- Then "Spring" should be active in the "Season" drop-down menu
- Then no dialog should be shown
- When I switch the theme to "Dark"
- Then the theme should be "dark"

Cucumber step definitions for the components of any site that uses daisyUI 5 (and 4), a plugin for webship-js (Playwright and Cucumber): dialogs (<dialog>), side panels (the drawer), drop-down menus (<details>), panels and accordions (collapse), tabs, alerts, field states, loading spinners, progress bars and themes. daisyUI ships no JavaScript: the steps follow the native controls its components are built on and check what a person sees, never a fixed time.

- Install: `npm install --save-dev @webship-js/daisyui-steps`
- npm: https://www.npmjs.com/package/@webship-js/daisyui-steps
- Source: https://github.com/webship/daisyui-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/daisyui-step-definitions
- Load it: add `'node_modules/@webship-js/daisyui-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (25)

### When I expand the "Compost" panel

Expand or collapse a panel, named by its title, with a click where a person clicks it (on daisyUI, the invisible checkbox or radio over the title), and wait until its body is shown with its text (or has no visible area left) and stopped moving. An accordion item (a radio) cannot be collapsed by a click on itself: the step fails, saying to open another item instead. A panel already in that state is left as it is.

```gherkin
When I expand the "Compost" panel
When I collapse the "Compost" panel
When I expand the "Where are the seeds?" panel
When we expand the "When do we meet?" panel
When I expand the "compost" panel
```

Pattern: `/^(?:I |we )?(expand|collapse) the "([^"]*)" panel$/`

Docs: https://webship.co/docs/webship-js/2.0.x/daisyui-step-definitions/when-i-expand-the-panel

### Then the "Compost" panel should be expanded

A panel is expanded (its body shown, with a visible area and readable text) or collapsed (no visible area left), at rest. The same on both versions.

```gherkin
Then the "Compost" panel should be expanded
Then the "Compost" panel should be collapsed
Then the "When do we meet?" panel should be expanded
And the "Where are the seeds?" panel should be collapsed
But the "When do we meet?" panel should be collapsed
```

Pattern: `/^the "([^"]*)" panel should be (expanded|collapsed)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/daisyui-step-definitions/then-the-panel-should-be-expanded

### Then the "Compost" panel should show "Turn the heap every two weeks."

An expanded panel, or the panel of a tab, shows a text (a part of its visible text); with "not", does not (a collapsed panel and a hidden tab panel show nothing).

```gherkin
Then the "Compost" panel should show "Turn the heap every two weeks."
Then the "Compost" panel should not show "Turn the heap"
Then the "South bed" tab should show "Tomatoes and basil."
Then the "North bed" tab should not show "Tulips"
And the "When do we meet?" panel should show "first Saturday"
```

Pattern: `/^the "([^"]*)" (panel|tab) should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/daisyui-step-definitions/then-the-panel-should-show

### When I switch to the "South bed" tab

Switch to a tab, named by its label: click it (a radio input.tab, or a link or button .tab) and wait until it is the active one (checked, or tab-active) and its panel, when it has one, is shown.

```gherkin
When I switch to the "South bed" tab
When I switch to the "Herb spiral" tab
When I switch to the "North bed" tab
When we switch to the "South bed" tab
When I switch to the "south bed" tab
```

Pattern: `/^(?:I |we )?switch to the "([^"]*)" tab$/`

Docs: https://webship.co/docs/webship-js/2.0.x/daisyui-step-definitions/when-i-switch-to-the-tab

### Then the "North bed" tab should be active

A tab is active (its radio checked, or tab-active), or with "not" is not.

```gherkin
Then the "North bed" tab should be active
Then the "South bed" tab should not be active
Then the "Herb spiral" tab should be active
And the "North bed" tab should not be active
Then the "South bed" tab should be active
```

Pattern: `/^the "([^"]*)" tab should( not)? be active$/`

Docs: https://webship.co/docs/webship-js/2.0.x/daisyui-step-definitions/then-the-tab-should-be-active

### Then I should see the alert "The rain barrel is full."

An alert is shown with a text (a part of it, without regard to letter case, white space and the kind of quote marks): a daisyUI .alert, of a colour when one is named (alert-info, alert-success, alert-warning, alert-error; the step takes "danger" for error too). With "not", no such alert is shown. An alert the page adds is waited for.

```gherkin
Then I should see the alert "The rain barrel is full."
Then I should see a success alert "The rain barrel is full."
Then I should see an error alert "The greenhouse heater has stopped."
Then I should not see the warning alert "The rain barrel"
Then we should see the info alert "The next work day is on Saturday."
```

Pattern: `/^(?:I |we )?should( not)? see (?:the|an?) (?:(success|danger|error|warning|info) )?alert "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/daisyui-step-definitions/then-i-should-see-the-alert

### Then the "Email" field should be shown as invalid

A field is shown as valid or invalid: daisyUI's input-success (valid) or input-error (invalid) on its input, select or textarea (aria-invalid="true" counts as invalid). A field with neither is neither.

```gherkin
Then the "Email" field should be shown as invalid
Then the "Member" field should be shown as valid
Then the "email" field should be shown as invalid
And the "Member" field should be shown as valid
Then the "Email" field should be shown as invalid
```

Pattern: `/^the "([^"]*)" field should be shown as (valid|invalid)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/daisyui-step-definitions/then-the-field-should-be-shown-as-invalid

### Then the "Email" field should show the message "This email is not valid."

A field shows a message: the text (a part of it) of a line under it in its field (label-text-alt on 4, the label or fieldset line on 5, a validator hint).

```gherkin
Then the "Email" field should show the message "This email is not valid."
Then the "Member" field should show the message "This name is free."
Then the "Email" field should show the feedback "not valid"
And the "Member" field should show the message "free"
Then the "email" field should show the message "This email is not valid."
```

Pattern: `/^the "([^"]*)" field should show the (?:message|feedback) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/daisyui-step-definitions/then-the-field-should-show-the-message

### Then 1 field should be shown as invalid

A number of fields (or none) are shown as invalid on the page.

```gherkin
Then 1 field should be shown as invalid
Then no fields should be shown as invalid
Then 2 fields should be shown as invalid
Then no field should be shown as invalid
And 1 field should be shown as invalid
```

Pattern: `/^(\d+|no) fields? should be shown as invalid$/`

Docs: https://webship.co/docs/webship-js/2.0.x/daisyui-step-definitions/then-1-field-should-be-shown-as-invalid

### Then I should see a loading spinner

Something is loading (with "not": nothing is): a daisyUI .loading (spinner, dots, ring ...) drawn on the page. Web-first: the step waits for one to appear (with "not", for all to go), up to the pack's budget.

```gherkin
Then I should see a loading spinner
Then I should not see a loading spinner
Then we should see a loading spinner
And I should see a loading spinner
Then we should not see a loading spinner
```

Pattern: `/^(?:I |we )?should( not)? see a loading spinner$/`

Docs: https://webship.co/docs/webship-js/2.0.x/daisyui-step-definitions/then-i-should-see-a-loading-spinner

### When I wait for the loading spinner to disappear

Wait until no loading spinner is drawn, for at most 30 seconds.

```gherkin
When I wait for the loading spinner to disappear
When I wait for the loading spinners to disappear
When we wait for the loading spinner to disappear
And I wait for the loading spinner to disappear
When we wait for the loading spinners to disappear
```

Pattern: `/^(?:I |we )?wait for the loading spinners? to disappear$/`

Docs: https://webship.co/docs/webship-js/2.0.x/daisyui-step-definitions/when-i-wait-for-the-loading-spinner-to-disappear

### Then the progress bar should be at 0%

A progress bar is at a value now (its value over its max, in percent). Without a name, the first one.

```gherkin
Then the progress bar should be at 0%
Then the "Upload" progress bar should be at 100%
Then the "Upload" progress bar should be at 0%
Then the progress bar should be at 100%
Then the "upload" progress bar should be at 0%
```

Pattern: `/^the (?:"([^"]*)" )?progress bar should be at (\d+(?:\.\d+)?)%$/`

Docs: https://webship.co/docs/webship-js/2.0.x/daisyui-step-definitions/then-the-progress-bar-should-be-at-0

### Then the progress bar should reach 100%

A progress bar reaches a value (that value or more), waiting for at most 30 seconds. Without a name, the first one.

```gherkin
Then the progress bar should reach 100%
Then the "Upload" progress bar should reach 100%
Then the "Upload" progress bar should reach 60%
And the progress bar should reach 100%
Then the "upload" progress bar should reach 100%
```

Pattern: `/^the (?:"([^"]*)" )?progress bar should reach (\d+(?:\.\d+)?)%$/`

Docs: https://webship.co/docs/webship-js/2.0.x/daisyui-step-definitions/then-the-progress-bar-should-reach-100

### When I open the "New planting" dialog

Open a dialog, a side panel or a drop-down menu and wait until it is shown and has stopped moving: for a dialog, its <dialog> open and drawn; for a side panel, its drawer's checkbox checked and the panel in the window; for a drop-down menu, its <details> open and its menu drawn. Without "with the ... button", the step clicks what opens it: for a dialog, the visible button whose onclick calls its showModal(); for a side panel, the visible label for its checkbox; for a drop-down menu, its summary. One already shown is left as it is.

```gherkin
When I open the "New planting" dialog
When I open the "New planting" dialog with the "Plan a planting" button
When I open the "Garden tools" side panel
When I open the "Season" drop-down menu
When we open the "Season" dropdown menu
```

Pattern: `/^(?:I |we )?open the "([^"]*)" (dialog|side panel|drop-?down menu)(?: with the "([^"]*)" (button|link))?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/daisyui-step-definitions/when-i-open-the-dialog

### When I close the "New planting" dialog

Close a dialog with its ✕ (a button named close in its form method="dialog"), a side panel with its own close label (else its overlay, beside the panel), or a drop-down menu with its summary, and wait until it is gone and has stopped moving. One already closed is left as it is.

```gherkin
When I close the "New planting" dialog
When I close the "Garden tools" side panel
When I close the "Season" drop-down menu
When we close the "New planting" dialog
When I close the "Season" dropdown menu
```

Pattern: `/^(?:I |we )?close the "([^"]*)" (dialog|side panel|drop-?down menu)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/daisyui-step-definitions/when-i-close-the-dialog

### When I press Escape in the "New planting" dialog

Press Escape in a shown dialog, as a person does (the browser closes a <dialog> on Escape), and let the page answer. The next step says whether it closed.

```gherkin
When I press Escape in the "New planting" dialog
When I press Escape in the "Lock the shed?" dialog
When we press Escape in the "New planting" dialog
And I press Escape in the "New planting" dialog
When I press Escape in the "new planting" dialog
```

Pattern: `/^(?:I |we )?press Escape in the "([^"]*)" dialog$/`

Docs: https://webship.co/docs/webship-js/2.0.x/daisyui-step-definitions/when-i-press-escape-in-the-dialog

### When I click outside the "New planting" dialog

Click outside a shown dialog (on its backdrop, beside its box) or a shown side panel (on its overlay, beside the panel), at a point of the window the page receives, and let the page answer. A dialog with a .modal-backdrop form closes; one without stays open, and the next step says so.

```gherkin
When I click outside the "New planting" dialog
When I click outside the "Lock the shed?" dialog
When I click outside the "Garden tools" side panel
When we click outside the "New planting" dialog
When we click outside the "Garden tools" side panel
```

Pattern: `/^(?:I |we )?click outside the "([^"]*)" (dialog|side panel)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/daisyui-step-definitions/when-i-click-outside-the-dialog

### Then the "New planting" dialog should be shown

A dialog, a side panel or a drop-down menu is shown (with "not": gone), at rest: a dialog open and drawn, a side panel's checkbox checked and its panel in the window, a drop-down menu's <details> open and its menu drawn and seen (a closed <details> draws nothing, whatever its menu's style says).

```gherkin
Then the "New planting" dialog should be shown
Then the "New planting" dialog should not be shown
Then the "Garden tools" side panel should be shown
Then the "Season" drop-down menu should not be shown
Then the "Lock the shed?" dialog should be shown
```

Pattern: `/^the "([^"]*)" (dialog|side panel|drop-?down menu) should( not)? be shown$/`

Docs: https://webship.co/docs/webship-js/2.0.x/daisyui-step-definitions/then-the-dialog-should-be-shown

### Then the "New planting" dialog should show "Tulips in the north bed"

A shown dialog, side panel or drop-down menu shows a text (a part of its visible text, without regard to letter case, white space and the kind of quote marks); with "not", does not.

```gherkin
Then the "New planting" dialog should show "Tulips in the north bed"
Then the "Garden tools" side panel should show "Watering cans"
Then the "Season" drop-down menu should show "Summer"
Then the "New planting" dialog should not show "Roses"
And the "Lock the shed?" dialog should show "The shed stays open"
```

Pattern: `/^the "([^"]*)" (dialog|side panel|drop-?down menu) should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/daisyui-step-definitions/then-the-dialog-should-show

### When I press "Save planting" in the "New planting" dialog

Press a button of a shown dialog, named by its text or aria-label (a button of its form method="dialog" closes it); the next step says what happened.

```gherkin
When I press "Save planting" in the "New planting" dialog
When I press "Cancel" in the "New planting" dialog
When I press "Lock it" in the "Lock the shed?" dialog
When we press "Leave it open" in the "Lock the shed?" dialog
When I press "Close" in the "New planting" dialog
```

Pattern: `/^(?:I |we )?press "([^"]*)" in the "([^"]*)" dialog$/`

Docs: https://webship.co/docs/webship-js/2.0.x/daisyui-step-definitions/when-i-press-in-the-dialog

### When I choose "Summer" from the "Season" drop-down menu

Choose an item of a drop-down menu, named by its text: the menu is opened first when it is not shown, then the item clicked. A disabled item (menu-disabled, disabled or aria-disabled="true") is not clicked: the step fails, as a person could not choose it.

```gherkin
When I choose "Summer" from the "Season" drop-down menu
When I choose "Spring" from the "Season" drop-down menu
When we choose "Summer" in the "Season" drop-down menu
When I choose "summer" from the "Season" drop-down menu
When I choose "Spring" from the "Season" dropdown menu
```

Pattern: `/^(?:I |we )?choose "([^"]*)" (?:from|in) the "([^"]*)" drop-?down menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/daisyui-step-definitions/when-i-choose-from-the-drop-down-menu

### Then "Spring" should be active in the "Season" drop-down menu

An item of a drop-down menu is active (menu-active, or active on 4) or disabled (menu-disabled or disabled, or aria-disabled="true"); with "not", it is not. The menu need not be open.

```gherkin
Then "Spring" should be active in the "Season" drop-down menu
Then "Summer" should not be active in the "Season" drop-down menu
Then "Winter" should be disabled in the "Season" drop-down menu
Then "Summer" should not be disabled in the "Season" drop-down menu
Then "Summer" should be active in the "Season" dropdown menu
```

Pattern: `/^"([^"]*)" should( not)? be (active|disabled) in the "([^"]*)" drop-?down menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/daisyui-step-definitions/then-should-be-active-in-the-drop-down-menu

### Then no dialog should be shown

No dialog, side panel or drop-down menu is shown on the page.

```gherkin
Then no dialog should be shown
Then no side panel should be shown
Then no drop-down menu should be shown
And no dialog should be shown
Then no dropdown menu should be shown
```

Pattern: `/^no (dialog|side panel|drop-?down menu) should be shown$/`

Docs: https://webship.co/docs/webship-js/2.0.x/daisyui-step-definitions/then-no-dialog-should-be-shown

### When I switch the theme to "Dark"

Switch the page's theme with its own theme controller, named by its label or its value ("Dark", "garden" ...), and wait until the theme is applied: the controller checked, the page's colours changed from what they were (its background), and the colours done moving. Fails when the page has no theme controller for that theme, or when the colours do not change.

```gherkin
When I switch the theme to "Dark"
When I switch the theme to "Light"
When I switch the theme to "Garden"
When we switch the theme to "dark"
And I switch the theme to "Light"
```

Pattern: `/^(?:I |we )?switch the theme to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/daisyui-step-definitions/when-i-switch-the-theme-to

### Then the theme should be "dark"

The page is drawn in a theme: the value of its checked theme controller, else its data-theme, is the one named, and the colours a person sees agree: a light theme ("light", "cupcake", "garden" ...) on a light background, a dark one ("dark", "night", "dracula" ...) on a dark background, as the theme's own color-scheme says.

```gherkin
Then the theme should be "dark"
Then the theme should be "light"
Then the theme should be "garden"
And the theme should be "dark"
Then the theme should be "Dark"
```

Pattern: `/^the theme should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/daisyui-step-definitions/then-the-theme-should-be
