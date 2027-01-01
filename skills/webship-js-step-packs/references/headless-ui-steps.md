# @webship-js/headless-ui-steps

> Source: @webship-js/headless-ui-steps 2.0.2 (npm, MIT), https://github.com/webship/headless-ui-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I expand the "Trigger" panel
- Then the "Trigger" panel should be expanded
- When I switch to the "Billing" tab
- Then the "Billing" tab should be active
- Then the "Company" tab should be disabled
- Then the "Full name" field should be shown as invalid
- Then the "Full name" field should show the message "Enter your full name."
- Then 2 fields should be shown as invalid
- When I choose "Devon Webb" in the "Assigned to" select list
- Then the "Assigned to" select list should show "Devon Webb"
- Then the "Assigned to" select list should offer "Devon Webb"
- When I type "wa" in the "Assigned to" search list and choose "Wade Cooper"
- When I type "wa" in the "Assigned to" search list
- Then the "Assigned to" search list should offer "Wade Cooper"
- Then the "Assigned to" search list should show "Wade Cooper"
- When I turn on the "Enable notifications" switch
- Then the "Enable notifications" switch should be turned on
- When I choose "Private to Project Members" in the "Privacy setting" radio group
- Then "Private to Project Members" should be chosen in the "Privacy setting" radio group
- When I open the "Options" drop-down menu
- When I close the "Deactivate account" dialog
- When I press Escape in the "Deactivate account" dialog
- When I click outside the "Deactivate account" dialog
- Then the "Deactivate account" dialog should be shown
- Then no dialog should be shown
- Then the "Deactivate account" dialog should show "This will permanently deactivate your account"
- When I press "Deactivate" in the "Deactivate account" dialog
- When I choose "Account settings" from the "Options" drop-down menu
- Then "Account settings" should be active in the "Options" drop-down menu
- When I wait for the transitions to finish

Cucumber step definitions for sites and apps built with Headless UI (Tailwind Labs' unstyled, accessible components for React and Vue): menus, select and search lists, dialogs, popovers, panels, tabs, switches, radio groups and fields, each waiting on the component's own state and the end of its transitions, never a fixed time. For webship-js.

- Install: `npm install --save-dev @webship-js/headless-ui-steps`
- npm: https://www.npmjs.com/package/@webship-js/headless-ui-steps
- Source: https://github.com/webship/headless-ui-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/headless-ui-step-definitions
- Load it: add `'node_modules/@webship-js/headless-ui-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (30)

### When I expand the "Trigger" panel

Expand or collapse a panel: its button is clicked when the panel is not already so, and the step waits until the panel is shown and still, or gone.

```gherkin
When I expand the "Trigger" panel
And I collapse the "Trigger" panel
When we expand the "What is your refund policy?" panel
And we collapse the "What is your refund policy?" panel
When I expand the "Do you offer technical support?" panel
```

Pattern: `/^(?:I |we )?(expand|collapse) the "([^"]*)" panel$/`

Docs: https://webship.co/docs/webship-js/2.0.x/headless-ui-step-definitions/when-i-expand-the-panel

### Then the "Trigger" panel should be expanded

A panel is expanded (its button's aria-expanded, its content shown and still) or collapsed (its content gone).

```gherkin
Then the "Trigger" panel should be expanded
And the "Trigger" panel should be collapsed
Then the "What is your refund policy?" panel should be expanded
And the "What is your refund policy?" panel should be collapsed
Then the "Do you offer technical support?" panel should be collapsed
```

Pattern: `/^the "([^"]*)" panel should be (expanded|collapsed)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/headless-ui-step-definitions/then-the-panel-should-be-expanded

### When I switch to the "Billing" tab

Switch to a tab: it is clicked, and the step waits until it is selected and its tabpanel shown. A disabled tab cannot be chosen, and the step says so.

```gherkin
When I switch to the "Billing" tab
And I switch to the "My Account" tab
When we switch to the "Team Members" tab
And we switch to the "Recent" tab
When I switch to the "Popular" tab
```

Pattern: `/^(?:I |we )?switch to the "([^"]*)" tab$/`

Docs: https://webship.co/docs/webship-js/2.0.x/headless-ui-step-definitions/when-i-switch-to-the-tab

### Then the "Billing" tab should be active

A tab is active (aria-selected, its tabpanel shown), or it is not.

```gherkin
Then the "Billing" tab should be active
And the "My Account" tab should not be active
Then the "Team Members" tab should be active
And the "Recent" tab should not be active
Then the "Popular" tab should be active
```

Pattern: `/^the "([^"]*)" tab should( not)? be active$/`

Docs: https://webship.co/docs/webship-js/2.0.x/headless-ui-step-definitions/then-the-tab-should-be-active

### Then the "Company" tab should be disabled

A tab is disabled (it cannot be chosen: disabled, the "disabled" state), or it is not.

```gherkin
Then the "Company" tab should be disabled
And the "Billing" tab should not be disabled
Then the "My Account" tab should not be disabled
And the "Team Members" tab should not be disabled
Then the "Archived" tab should be disabled
```

Pattern: `/^the "([^"]*)" tab should( not)? be disabled$/`

Docs: https://webship.co/docs/webship-js/2.0.x/headless-ui-step-definitions/then-the-tab-should-be-disabled

### Then the "Full name" field should be shown as invalid

A field is shown as valid or as invalid: Headless UI's `invalid` sets aria-invalid and data-invalid on it.

```gherkin
Then the "Full name" field should be shown as invalid
And the "Country" field should be shown as invalid
Then the "Full name" field should be shown as valid
And the "Delivery notes" field should be shown as invalid
Then the "Delivery notes" field should be shown as valid
```

Pattern: `/^the "([^"]*)" field should be shown as (valid|invalid)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/headless-ui-step-definitions/then-the-field-should-be-shown-as-invalid

### Then the "Full name" field should show the message "Enter your full name."

A field shows a message: one of the texts it points at with aria-describedby (a Description of its Field).

```gherkin
Then the "Full name" field should show the message "Enter your full name."
And the "Country" field should show the message "Choose the country we ship to."
Then the "Full name" field should show the message "Use your real name so the courier can find you."
And the "Delivery notes" field should show the feedback "At least 10 characters: a gate code, a floor, a time."
Then the "Full name" field should show the feedback "Enter your full name."
```

Pattern: `/^the "([^"]*)" field should show the (?:message|feedback) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/headless-ui-step-definitions/then-the-field-should-show-the-message

### Then 2 fields should be shown as invalid

How many fields of the page are shown as invalid (aria-invalid or data-invalid), counting the visible ones.

```gherkin
Then 2 fields should be shown as invalid
And no fields should be shown as invalid
Then 1 field should be shown as invalid
And 3 fields should be shown as invalid
Then no field should be shown as invalid
```

Pattern: `/^(\d+|no) fields? should be shown as invalid$/`

Docs: https://webship.co/docs/webship-js/2.0.x/headless-ui-step-definitions/then-2-fields-should-be-shown-as-invalid

### When I choose "Devon Webb" in the "Assigned to" select list

Choose an option of a select list: open it, click the option, wait until its options are gone and it shows the choice.

```gherkin
When I choose "Devon Webb" in the "Assigned to" select list
And we choose "Arlene Mccoy" in the "Assigned to" select list
When I choose "Tom Cook" in the "Assigned to" select list
And I choose "Wade Cooper" in the "Assigned to" select list
When we choose "Tanya Fox" in the "Assigned to" select list
```

Pattern: `/^(?:I |we )?choose "([^"]*)" in the "([^"]*)" select list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/headless-ui-step-definitions/when-i-choose-in-the-select-list

### Then the "Assigned to" select list should show "Devon Webb"

A select list shows an option: the text of its button.

```gherkin
Then the "Assigned to" select list should show "Devon Webb"
And the "Assigned to" select list should show "Arlene Mccoy"
Then the "Assigned to" select list should show "Tom Cook"
And the "Assigned to" select list should show "Wade Cooper"
Then the "Assigned to" select list should show "Tanya Fox"
```

Pattern: `/^the "([^"]*)" select list should show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/headless-ui-step-definitions/then-the-select-list-should-show

### Then the "Assigned to" select list should offer "Devon Webb"

A select list offers an option, or does not: it is opened, its options read, and it is closed again.

```gherkin
Then the "Assigned to" select list should offer "Devon Webb"
And the "Assigned to" select list should not offer "Nobody"
Then the "Assigned to" select list should offer "Tom Cook"
And the "Assigned to" select list should not offer "Somebody else"
Then the "Assigned to" select list should offer "Wade Cooper"
```

Pattern: `/^the "([^"]*)" select list should( not)? offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/headless-ui-step-definitions/then-the-select-list-should-offer

### When I type "wa" in the "Assigned to" search list and choose "Wade Cooper"

Type in a search list, wait for its options, choose one, and wait until they are gone and the list shows the choice.

```gherkin
When I type "wa" in the "Assigned to" search list and choose "Wade Cooper"
And we type "Tom" in the "Assigned to" search list and choose "Tom Cook"
When I type "jor" in the "Country" search list and choose "Jordan"
And I type "dev" in the "Assigned to" search list and choose "Devon Webb"
When we type "can" in the "Country" search list and choose "Canada"
```

Pattern: `/^(?:I |we )?type "([^"]*)" in the "([^"]*)" search list and choose "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/headless-ui-step-definitions/when-i-type-in-the-search-list-and-choose

### When I type "wa" in the "Assigned to" search list

Type in a search list, and wait until it has answered: its options shown for what was typed, or none.

```gherkin
When I type "wa" in the "Assigned to" search list
And we type "Tom" in the "Assigned to" search list
When I type "jor" in the "Country" search list
And I type "zz" in the "Assigned to" search list
When we type "can" in the "Country" search list
```

Pattern: `/^(?:I |we )?type "([^"]*)" in the "([^"]*)" search list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/headless-ui-step-definitions/when-i-type-in-the-search-list

### Then the "Assigned to" search list should offer "Wade Cooper"

A search list offers an option for what was typed in it, or does not.

```gherkin
Then the "Assigned to" search list should offer "Wade Cooper"
And the "Assigned to" search list should not offer "Tom Cook"
Then the "Country" search list should offer "Jordan"
And the "Country" search list should not offer "Atlantis"
Then the "Assigned to" search list should offer "Devon Webb"
```

Pattern: `/^the "([^"]*)" search list should( not)? offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/headless-ui-step-definitions/then-the-search-list-should-offer

### Then the "Assigned to" search list should show "Wade Cooper"

A search list shows a text in its field.

```gherkin
Then the "Assigned to" search list should show "Wade Cooper"
And the "Country" search list should show "Jordan"
Then the "Assigned to" search list should show "Tom Cook"
And the "Country" search list should show "Canada"
Then the "Assigned to" search list should show "Devon Webb"
```

Pattern: `/^the "([^"]*)" search list should show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/headless-ui-step-definitions/then-the-search-list-should-show

### When I turn on the "Enable notifications" switch

Turn a switch on or off: it is clicked when it is not already so, and the step waits until it says so (aria-checked).

```gherkin
When I turn on the "Enable notifications" switch
And I turn off the "Enable notifications" switch
When we turn on the "Apple" switch
And we turn off the "Banana" switch
When I turn on the "Banana" switch
```

Pattern: `/^(?:I |we )?turn (on|off) the "([^"]*)" switch$/`

Docs: https://webship.co/docs/webship-js/2.0.x/headless-ui-step-definitions/when-i-turn-on-the-switch

### Then the "Enable notifications" switch should be turned on

A switch is on or off (aria-checked).

```gherkin
Then the "Enable notifications" switch should be turned on
And the "Enable notifications" switch should be turned off
Then the "Apple" switch should be turned on
And the "Banana" switch should be turned off
Then the "Banana" switch should be turned on
```

Pattern: `/^the "([^"]*)" switch should be turned (on|off)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/headless-ui-step-definitions/then-the-switch-should-be-turned-on

### When I choose "Private to Project Members" in the "Privacy setting" radio group

Choose one of a radio group's choices, and wait until it is the chosen one (aria-checked).

```gherkin
When I choose "Private to Project Members" in the "Privacy setting" radio group
And we choose "Public access" in the "Privacy setting" radio group
When I choose "Private to you" in the "Privacy setting" radio group
And I choose "Large" in the "Size" radio group
When we choose "Small" in the "Size" radio group
```

Pattern: `/^(?:I |we )?choose "([^"]*)" in the "([^"]*)" radio group$/`

Docs: https://webship.co/docs/webship-js/2.0.x/headless-ui-step-definitions/when-i-choose-in-the-radio-group

### Then "Private to Project Members" should be chosen in the "Privacy setting" radio group

A choice of a radio group is the chosen one, or is not (aria-checked).

```gherkin
Then "Private to Project Members" should be chosen in the "Privacy setting" radio group
And "Public access" should not be chosen in the "Privacy setting" radio group
Then "Private to you" should be chosen in the "Privacy setting" radio group
And "Large" should not be chosen in the "Size" radio group
Then "Small" should be chosen in the "Size" radio group
```

Pattern: `/^"([^"]*)" should( not)? be chosen in the "([^"]*)" radio group$/`

Docs: https://webship.co/docs/webship-js/2.0.x/headless-ui-step-definitions/then-should-be-chosen-in-the-radio-group

### When I open the "Options" drop-down menu

Open a dialog, a side panel, a drop-down menu or a popover by pressing the button (or link) that opens it, then wait until it is shown and still. With no button named, the button is the one of the component's name (a menu's or a popover's button). A menu or a popover is then known by the name the scenario gives it.

```gherkin
When I open the "Options" drop-down menu
And I open the "Deactivate account" dialog with the "Toggle!" button
When I open the "Solutions" popover
And we open the "Account" drop-down menu with the "Options" button
When I open the "Settings" side panel with the "Open settings" button
```

Pattern: `/^(?:I |we )?open the "([^"]*)" (dialog|side panel|drop-?down menu|popover)(?: with the "([^"]*)" (button|link))?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/headless-ui-step-definitions/when-i-open-the-drop-down-menu

### When I close the "Deactivate account" dialog

Close a dialog, a side panel, a drop-down menu or a popover: its own close button when it has one, else Escape; then wait until it is gone.

```gherkin
When I close the "Deactivate account" dialog
And I close the "Options" drop-down menu
When we close the "Solutions" popover
And I close the "Settings" side panel
When I close the "Payment successful" dialog
```

Pattern: `/^(?:I |we )?close the "([^"]*)" (dialog|side panel|drop-?down menu|popover)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/headless-ui-step-definitions/when-i-close-the-dialog

### When I press Escape in the "Deactivate account" dialog

Press Escape in a dialog, a side panel, a drop-down menu or a popover, then wait for its answer: it closes.

```gherkin
When I press Escape in the "Deactivate account" dialog
And I press Escape in the "Options" drop-down menu
When we press Escape in the "Solutions" popover
And I press Escape in the "Settings" side panel
When I press Escape in the "Account" drop-down menu
```

Pattern: `/^(?:I |we )?press Escape in the "([^"]*)" (dialog|side panel|drop-?down menu|popover)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/headless-ui-step-definitions/when-i-press-escape-in-the-dialog

### When I click outside the "Deactivate account" dialog

Click outside a dialog, a side panel, a drop-down menu or a popover (a corner of the window), then wait for its answer: it closes.

```gherkin
When I click outside the "Deactivate account" dialog
And I click outside the "Options" drop-down menu
When we click outside the "Solutions" popover
And I click outside the "Settings" side panel
When I click outside the "Account" drop-down menu
```

Pattern: `/^(?:I |we )?click outside the "([^"]*)" (dialog|side panel|drop-?down menu|popover)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/headless-ui-step-definitions/when-i-click-outside-the-dialog

### Then the "Deactivate account" dialog should be shown

A dialog, a side panel, a drop-down menu or a popover is shown (its role and name, full opacity, no transition running in it), or it is not (gone).

```gherkin
Then the "Deactivate account" dialog should be shown
And the "Options" drop-down menu should not be shown
Then the "Solutions" popover should be shown
And the "Settings" side panel should not be shown
Then the "Payment successful" dialog should not be shown
```

Pattern: `/^the "([^"]*)" (dialog|side panel|drop-?down menu|popover) should( not)? be shown$/`

Docs: https://webship.co/docs/webship-js/2.0.x/headless-ui-step-definitions/then-the-dialog-should-be-shown

### Then no dialog should be shown

No dialog, side panel, drop-down menu or popover is shown.

```gherkin
Then no dialog should be shown
And no drop-down menu should be shown
Then no popover should be shown
And no side panel should be shown
Then no dropdown menu should be shown
```

Pattern: `/^no (dialog|side panel|drop-?down menu|popover) should be shown$/`

Docs: https://webship.co/docs/webship-js/2.0.x/headless-ui-step-definitions/then-no-dialog-should-be-shown

### Then the "Deactivate account" dialog should show "This will permanently deactivate your account"

A dialog, a side panel, a drop-down menu, a popover, a panel or a tab shows a text, or a button or a link of that name (or does not).

```gherkin
Then the "Deactivate account" dialog should show "This will permanently deactivate your account"
And the "Options" drop-down menu should show "Account settings"
Then the "Solutions" popover should show "Insights"
And the "Trigger" panel should show "Content"
Then the "Team Members" tab should not show "Billing history"
```

Pattern: `/^the "([^"]*)" (dialog|side panel|drop-?down menu|popover|panel|tab) should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/headless-ui-step-definitions/then-the-dialog-should-show

### When I press "Deactivate" in the "Deactivate account" dialog

Press a button or a link in a dialog, a side panel or a popover, then wait for the component's answer: still shown, or gone.

```gherkin
When I press "Deactivate" in the "Deactivate account" dialog
And I press "Cancel" in the "Deactivate account" dialog
When we press "Insights" in the "Solutions" popover
And I press "Save" in the "Settings" side panel
When I press "Got it, thanks!" in the "Payment successful" dialog
```

Pattern: `/^(?:I |we )?press "([^"]*)" in the "([^"]*)" (dialog|side panel|popover)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/headless-ui-step-definitions/when-i-press-in-the-dialog

### When I choose "Account settings" from the "Options" drop-down menu

Choose an item of a drop-down menu: open the menu when it is closed, click the item, wait until the menu is gone. An item that runs window.alert is answered by webship-js's own dialog steps, given before this one.

```gherkin
When I choose "Account settings" from the "Options" drop-down menu
And I choose "Sign out" in the "Options" drop-down menu
When we choose "Support" from the "Account" dropdown menu
And I choose "License" from the "Options" drop-down menu
When I choose "Duplicate" from the "Edit" drop-down menu
```

Pattern: `/^(?:I |we )?choose "([^"]*)" (?:from|in) the "([^"]*)" drop-?down menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/headless-ui-step-definitions/when-i-choose-from-the-drop-down-menu

### Then "Account settings" should be active in the "Options" drop-down menu

An item of an open drop-down menu is active (the one the keyboard is on: aria-activedescendant, the "active" state) or disabled (aria-disabled, the "disabled" state), or it is not.

```gherkin
Then "Account settings" should be active in the "Options" drop-down menu
And "New feature (soon)" should be disabled in the "Options" drop-down menu
Then "Support" should not be active in the "Options" drop-down menu
And "Sign out" should not be disabled in the "Options" drop-down menu
Then "License" should not be active in the "Account" dropdown menu
```

Pattern: `/^"([^"]*)" should( not)? be (active|disabled) in the "([^"]*)" drop-?down menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/headless-ui-step-definitions/then-should-be-active-in-the-drop-down-menu

### When I wait for the transitions to finish

Wait until no transition runs in the page: for a step of webship-js's own (I press …) whose next step reads what it opened or closed.

```gherkin
When I wait for the transitions to finish
And I wait for the transitions to finish
When we wait for the transitions to finish
And we wait for the transitions to finish
Then I wait for the transitions to finish
```

Pattern: `/^(?:I |we )?wait for the transitions to finish$/`

Docs: https://webship.co/docs/webship-js/2.0.x/headless-ui-step-definitions/when-i-wait-for-the-transitions-to-finish
