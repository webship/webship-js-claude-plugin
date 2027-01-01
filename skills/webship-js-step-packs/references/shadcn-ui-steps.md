# @webship-js/shadcn-ui-steps

> Source: @webship-js/shadcn-ui-steps 2.0.1 (npm, MIT), https://github.com/webship/shadcn-ui-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I tick the "Accept terms and conditions" checkbox
- Then the "Send me the newsletter" checkbox should be ticked
- When I set the "Airplane Mode" switch to on
- Then the "Airplane Mode" switch should be set to on
- Then the "Locked option" checkbox should be disabled
- When I pick "Compact" in the "Density" radio group
- Then "Comfortable" should be picked in the "Density" radio group
- When I show the "Password" tab
- Then the "Account" tab should be the open tab
- Then the "Account" tab panel should say "Make changes to your account here."
- When I open the "Is it accessible?" accordion item
- Then the "Is it accessible?" accordion item should be open
- Then the "Is it accessible?" accordion item should say "It adheres to the WAI-ARIA design pattern."
- Then the "Username" field should be flagged as invalid
- Then the "Username" field should report "Username must be at least 2 characters."
- Then the "Username" field should have the hint "This is your public display name."
- Then the "Create account" form should show 4 errors
- When I pick "Banana" in the "Fruit" picker
- Then the "Fruit" picker should show "Banana"
- Then the "Fruit" picker should offer "Blueberry"
- When I search "lon" in the "City" combobox
- Then the "City" combobox should suggest "London"
- Then the "City" combobox should say "No city found."
- When I open the menu of the "My account" button
- When I choose "Profile" in the menu of the "My account" button
- Then the menu of the "My account" button should list "Billing"
- Then "API" should be disabled in the menu of the "My account" button
- When I close the menu of the "My account" button
- When I open the command palette
- When I search for "bil" in the command palette
- Then the command palette should list "Calendar"
- Then the command palette should say "No results found."
- Then "Calculator" should be disabled in the command palette
- When I run "Billing" from the command palette
- Then the command palette should be on screen
- When I open the "Edit profile" modal
- When I close the "Edit profile" modal
- When I press Escape in the "Edit profile" modal
- When I click outside the "Settings" sheet
- Then the "Edit profile" modal should be on screen
- Then the "Edit profile" modal should say "Make changes to your profile here."
- When I press the "Save changes" button in the "Edit profile" modal
- Then the "Are you absolutely sure?" modal should ask for a confirmation
- Then the focus should be inside the "Edit profile" modal
- Then the focus should be back on the "Edit profile" button
- When I open the popover of the "Dimensions" button
- Then the popover of the "Dimensions" button should be on screen
- Then the popover of the "Dimensions" button should say "Set the dimensions for the layer."
- When I show the tooltip of the "Add to library" button
- When I move the pointer away from the "Add to library" button
- Then the tooltip of the "Add to library" button should read "Saves the item to your library"
- Then no modal should be on screen
- Then the toast "Event has been created" should be on screen
- Then the "Event has been created" toast should say "Sunday, December 03, 2023 at 9:00 AM"
- Then the "The upload failed" toast should be marked as an error
- When I press "Undo" in the "Event has been created" toast
- Then the "The upload failed" toast should go away by itself
- When I wait for the animations to finish

Cucumber step definitions for apps built with shadcn/ui on its Radix base: modals and sheets, action menus, pickers, comboboxes and the command palette, tabs, accordion items, popovers, tooltips, toasts, checkboxes, switches, radio options and form errors, found by their roles and labels and waiting on the components' own state and the end of their animations, never a fixed time. For webship-js.

- Install: `npm install --save-dev @webship-js/shadcn-ui-steps`
- npm: https://www.npmjs.com/package/@webship-js/shadcn-ui-steps
- Source: https://github.com/webship/shadcn-ui-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/shadcn-ui-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (58)

### When I tick the "Accept terms and conditions" checkbox

Tick or untick a checkbox (nothing happens when it already is), and wait until its state says so.

```gherkin
When I tick the "Accept terms and conditions" checkbox
And I untick the "Send me the newsletter" checkbox
When we tick the "Send me the newsletter" checkbox
And we untick the "Accept terms and conditions" checkbox
When I tick the "Send me the newsletter" checkbox
```

Pattern: `/^(?:I |we )?(tick|untick) the "([^"]*)" checkbox$/`

### Then the "Send me the newsletter" checkbox should be ticked

Check that a checkbox is ticked, or not.

```gherkin
Then the "Send me the newsletter" checkbox should be ticked
And the "Accept terms and conditions" checkbox should not be ticked
Then the "Locked option" checkbox should not be ticked
And the "Send me the newsletter" checkbox should not be ticked
Then the "Accept terms and conditions" checkbox should be ticked
```

Pattern: `/^the "([^"]*)" checkbox should( not)? be ticked$/`

### When I set the "Airplane Mode" switch to on

Turn a switch on or off (nothing happens when it already is), and wait until its state says so.

```gherkin
When I set the "Airplane Mode" switch to on
And I set the "Airplane Mode" switch to off
When we set the "Airplane Mode" switch to on
And we set the "Airplane Mode" switch to off
When I set the "Airplane Mode" switch to on
```

Pattern: `/^(?:I |we )?set the "([^"]*)" switch to (on|off)$/`

### Then the "Airplane Mode" switch should be set to on

Check that a switch is on or off.

```gherkin
Then the "Airplane Mode" switch should be set to on
And the "Airplane Mode" switch should be set to off
Then the "Airplane Mode" switch should be set to off
And the "Airplane Mode" switch should be set to on
Then the "Airplane Mode" switch should be set to off
```

Pattern: `/^the "([^"]*)" switch should be set to (on|off)$/`

### Then the "Locked option" checkbox should be disabled

Check that a checkbox or a switch is disabled (it cannot be changed), or not.

```gherkin
Then the "Locked option" checkbox should be disabled
And the "Send me the newsletter" checkbox should not be disabled
Then the "Airplane Mode" switch should not be disabled
And the "Locked option" checkbox should be disabled
Then the "Accept terms and conditions" checkbox should not be disabled
```

Pattern: `/^the "([^"]*)" (checkbox|switch) should( not)? be disabled$/`

### When I pick "Compact" in the "Density" radio group

Pick a radio of a radio group, and wait until it is the checked one.

```gherkin
When I pick "Compact" in the "Density" radio group
And we pick "Default" in the "Density" radio group
When I pick "Comfortable" in the "Density" radio group
And I pick "Compact" in the "Density" radio group
When we pick "Comfortable" in the "Density" radio group
```

Pattern: `/^(?:I |we )?pick "([^"]*)" in the "([^"]*)" radio group$/`

### Then "Comfortable" should be picked in the "Density" radio group

Check which radio of a radio group is picked.

```gherkin
Then "Comfortable" should be picked in the "Density" radio group
And "Compact" should not be picked in the "Density" radio group
Then "Compact" should be picked in the "Density" radio group
And "Default" should not be picked in the "Density" radio group
Then "Default" should be picked in the "Density" radio group
```

Pattern: `/^"([^"]*)" should( not)? be picked in the "([^"]*)" radio group$/`

### When I show the "Password" tab

Show a tab by pressing it, and wait until it is the open tab (selected) and its panel is shown.

```gherkin
When I show the "Password" tab
And we show the "Account" tab
When I show the "Password" tab
And I show the "Account" tab
When we show the "Password" tab
```

Pattern: `/^(?:I |we )?show the "([^"]*)" tab$/`

### Then the "Account" tab should be the open tab

Check the state of a tab: the open tab (selected: its panel is the one shown), or available (not disabled: it can be shown).

```gherkin
Then the "Account" tab should be the open tab
And the "Password" tab should not be the open tab
Then the "Team" tab should not be available
And the "Password" tab should be available
Then the "Password" tab should be the open tab
```

Pattern: `/^the "([^"]*)" tab should( not)? be (the open tab|available)$/`

### Then the "Account" tab panel should say "Make changes to your account here."

Check the text of the panel of a tab (the tab must be selected: only its panel is shown).

```gherkin
Then the "Account" tab panel should say "Make changes to your account here."
And the "Password" tab panel should say "Change your password here."
Then the "Account" tab panel should not say "Current password"
And the "Password" tab panel should not say "Display name"
Then the "Password" tab panel should say "Current password"
```

Pattern: `/^the "([^"]*)" tab panel should( not)? say "([^"]*)"$/`

### When I open the "Is it accessible?" accordion item

Open or close an accordion item by pressing its button, and wait until its content is shown, or closed and gone.

```gherkin
When I open the "Is it accessible?" accordion item
And I close the "Is it accessible?" accordion item
When we open the "Is it styled?" accordion item
And we close the "Is it styled?" accordion item
When I open the "Is it animated?" accordion item
```

Pattern: `/^(?:I |we )?(open|close) the "([^"]*)" accordion item$/`

### Then the "Is it accessible?" accordion item should be open

Check that an accordion item is open (its content shown) or closed.

```gherkin
Then the "Is it accessible?" accordion item should be open
And the "Is it styled?" accordion item should be closed
Then the "Is it animated?" accordion item should be closed
And the "Is it styled?" accordion item should be open
Then the "Is it accessible?" accordion item should be closed
```

Pattern: `/^the "([^"]*)" accordion item should be (open|closed)$/`

### Then the "Is it accessible?" accordion item should say "It adheres to the WAI-ARIA design pattern."

Check the text of an open accordion item.

```gherkin
Then the "Is it accessible?" accordion item should say "It adheres to the WAI-ARIA design pattern."
And the "Is it styled?" accordion item should say "default styles"
Then the "Is it accessible?" accordion item should not say "animated"
And the "Is it animated?" accordion item should say "animated by default"
Then the "Is it styled?" accordion item should not say "WAI-ARIA"
```

Pattern: `/^the "([^"]*)" accordion item should( not)? say "([^"]*)"$/`

### Then the "Username" field should be flagged as invalid

Check that a field is flagged as invalid (aria-invalid, or data-invalid on its field group), or not. The step waits for the form's own check, which runs when the form is sent and again as the field changes.

```gherkin
Then the "Username" field should be flagged as invalid
And the "Email" field should not be flagged as invalid
Then the "Role" field should be flagged as invalid
And the "Accept terms and conditions" field should be flagged as invalid
Then the "Bio" field should not be flagged as invalid
```

Pattern: `/^the "([^"]*)" field should( not)? be flagged as invalid$/`

### Then the "Username" field should report "Username must be at least 2 characters."

Check the error a field reports (in its field group, or the text it names as its error), or that it shows none.

```gherkin
Then the "Username" field should report "Username must be at least 2 characters."
And the "Email" field should report "Enter a valid email address."
Then the "Role" field should report "Choose a role."
And the "Accept terms and conditions" field should report "You must accept the terms."
Then the "Username" field should report no error
```

Pattern: `/^the "([^"]*)" field should report (?:"([^"]*)"|no error)$/`

### Then the "Username" field should have the hint "This is your public display name."

Check the hint of a field: the description it names with aria-describedby.

```gherkin
Then the "Username" field should have the hint "This is your public display name."
And the "Username" field should have the hint "public display name"
Then the "Username" field should have the hint "This is your public display name"
And the "Username" field should have the hint "display name"
Then the "Username" field should have the hint "public"
```

Pattern: `/^the "([^"]*)" field should have the hint "([^"]*)"$/`

### Then the "Create account" form should show 4 errors

Count the errors a form shows (named by its label, aria-label or aria-labelledby).

```gherkin
Then the "Create account" form should show 4 errors
And the "Create account" form should show no errors
Then the "Create account" form should show 1 error
And the "Create account" form should show 3 errors
Then the "Create account" form should show no error
```

Pattern: `/^the "([^"]*)" form should show (\d+|no) errors?$/`

### When I pick "Banana" in the "Fruit" picker

Pick an option of a picker: open it, choose the option, and wait until the picker closed and shows it.

```gherkin
When I pick "Banana" in the "Fruit" picker
And we pick "Tester" in the "Role" picker
When I pick "Pineapple" in the "Fruit" picker
And I pick "Designer" in the "Role" picker
When I pick "Apple" in the "Fruit" picker
```

Pattern: `/^(?:I |we )?pick "([^"]*)" in the "([^"]*)" picker$/`

### Then the "Fruit" picker should show "Banana"

Check what a picker or a combobox shows: the option chosen, or its placeholder when none is.

```gherkin
Then the "Fruit" picker should show "Banana"
And the "Fruit" picker should show "Select a fruit"
Then the "City" combobox should show "London"
And the "City" combobox should show "Select a city..."
Then the "Role" picker should show "Tester"
```

Pattern: `/^the "([^"]*)" (picker|combobox) should show "([^"]*)"$/`

### Then the "Fruit" picker should offer "Blueberry"

Check the options a picker offers (an option that is disabled is not offered): it opens the picker, reads it and closes it again.

```gherkin
Then the "Fruit" picker should offer "Blueberry"
And the "Fruit" picker should not offer "Grapes"
Then the "Fruit" picker should not offer "Mango"
And the "Role" picker should offer "Developer"
Then the "Role" picker should not offer "Manager"
```

Pattern: `/^the "([^"]*)" picker should( not)? offer "([^"]*)"$/`

### When I search "lon" in the "City" combobox

Type in the search field of a combobox (it opens the combobox first): its list shows only the suggestions that match. With "and pick", choose one of them; the combobox closes and shows it.

```gherkin
When I search "lon" in the "City" combobox
And I search "lon" in the "City" combobox and pick "London"
When we search "zzz" in the "City" combobox
And I search "tok" in the "City" combobox and pick "Tokyo"
When I search "a" in the "City" combobox
```

Pattern: `/^(?:I |we )?search "([^"]*)" in the "([^"]*)" combobox(?: and pick "([^"]*)")?$/`

### Then the "City" combobox should suggest "London"

Check the suggestions of the open combobox for what is typed in it.

```gherkin
Then the "City" combobox should suggest "London"
And the "City" combobox should not suggest "Tokyo"
Then the "City" combobox should suggest "Lisbon"
And the "City" combobox should not suggest "Paris"
Then the "City" combobox should suggest "Amman"
```

Pattern: `/^the "([^"]*)" combobox should( not)? suggest "([^"]*)"$/`

### Then the "City" combobox should say "No city found."

Check the text the open combobox shows, as its message when nothing matches.

```gherkin
Then the "City" combobox should say "No city found."
And the "City" combobox should say "No city found"
Then the "City" combobox should say "No city"
And the "City" combobox should say "No city found."
Then the "City" combobox should say "found"
```

Pattern: `/^the "([^"]*)" combobox should say "([^"]*)"$/`

### When I open the menu of the "My account" button

Open the menu of a button by pressing it, then wait until the menu is open and still.

```gherkin
When I open the menu of the "My account" button
And we open the menu of the "View options" button
When I open the menu of the "My account" button
And I open the menu of the "View options" button
When we open the menu of the "My account" button
```

Pattern: `/^(?:I |we )?open the menu of the "([^"]*)" button$/`

### When I choose "Profile" in the menu of the "My account" button

Choose an item of the menu of a button (it opens the menu first when it is closed); "A > B" goes through the sub-menu A. Choosing an item closes the menu: the step waits until it is gone.

```gherkin
When I choose "Profile" in the menu of the "My account" button
And I choose "Invite users > Email" in the menu of the "My account" button
When we choose "Activity Bar" in the menu of the "View options" button
And I choose "Top" in the menu of the "View options" button
When I choose "Log out" in the menu of the "My account" button
```

Pattern: `/^(?:I |we )?choose "([^"]*)" in the menu of the "([^"]*)" button$/`

### Then the menu of the "My account" button should list "Billing"

Check the items of the menu of a button (it opens the menu first when it is closed); "A > B" looks in the sub-menu A.

```gherkin
Then the menu of the "My account" button should list "Billing"
And the menu of the "My account" button should list "Invite users > Message"
Then the menu of the "My account" button should not list "Team"
And the menu of the "View options" button should list "Status Bar"
Then the menu of the "View options" button should not list "Sidebar"
```

Pattern: `/^the menu of the "([^"]*)" button should( not)? list "([^"]*)"$/`

### Then "API" should be disabled in the menu of the "My account" button

Check the state of an item of the menu of a button: disabled, or checked (a checkbox item ticked, the chosen radio item). It opens the menu first when it is closed.

```gherkin
Then "API" should be disabled in the menu of the "My account" button
And "Billing" should not be disabled in the menu of the "My account" button
Then "Status Bar" should be checked in the menu of the "View options" button
And "Activity Bar" should not be checked in the menu of the "View options" button
Then "Bottom" should be checked in the menu of the "View options" button
```

Pattern: `/^"([^"]*)" should( not)? be (disabled|checked) in the menu of the "([^"]*)" button$/`

### When I close the menu of the "My account" button

Close the menu of a button with Escape, and wait until it is gone.

```gherkin
When I close the menu of the "My account" button
And we close the menu of the "View options" button
When I close the menu of the "My account" button
And I close the menu of the "View options" button
When we close the menu of the "My account" button
```

Pattern: `/^(?:I |we )?close the menu of the "([^"]*)" button$/`

### When I open the command palette

Open the command palette with its button, or with keys (Control+K when none are named), and wait until it is open and its search field has the focus.

```gherkin
When I open the command palette
And I open the command palette with the "Open command menu" button
When we open the command palette with the keys "Control+K"
And I open the command palette with the keys "Meta+K"
When I open the command palette with the "Open command menu" button
```

Pattern: `/^(?:I |we )?open the command palette(?: with the "([^"]*)" button| with the keys "([^"]*)")?$/`

### When I search for "bil" in the command palette

Type in the search field of the open command palette: its list shows only the commands that match.

```gherkin
When I search for "bil" in the command palette
And we search for "Calendar" in the command palette
When I search for "zzz" in the command palette
And I search for "set" in the command palette
When I search for "emoji" in the command palette
```

Pattern: `/^(?:I |we )?search for "([^"]*)" in the command palette$/`

### Then the command palette should list "Calendar"

Check the commands the open command palette lists: one of them, or one under a group heading.

```gherkin
Then the command palette should list "Calendar"
And the command palette should not list "Profile"
Then the command palette should list "Billing" under "Settings"
And the command palette should list "Search Emoji" under "Suggestions"
Then the command palette should not list "Calendar" under "Settings"
```

Pattern: `/^the command palette should( not)? list "([^"]*)"(?: under "([^"]*)")?$/`

### Then the command palette should say "No results found."

Check the text the open command palette shows, as its message when nothing matches.

```gherkin
Then the command palette should say "No results found."
And the command palette should say "No results"
Then the command palette should say "No results found."
And the command palette should say "Suggestions"
Then the command palette should say "Settings"
```

Pattern: `/^the command palette should say "([^"]*)"$/`

### Then "Calculator" should be disabled in the command palette

Check that a command of the open command palette is disabled (it cannot be run), or not.

```gherkin
Then "Calculator" should be disabled in the command palette
And "Calendar" should not be disabled in the command palette
Then "Calculator" should be disabled in the command palette
And "Billing" should not be disabled in the command palette
Then "Profile" should not be disabled in the command palette
```

Pattern: `/^"([^"]*)" should( not)? be disabled in the command palette$/`

### When I run "Billing" from the command palette

Run a command of the open command palette by choosing it; the palette closes and the step waits until it is gone.

```gherkin
When I run "Billing" from the command palette
And we run "Calendar" from the command palette
When I run "Settings" from the command palette
And I run "Search Emoji" from the command palette
When I run "Profile" from the command palette
```

Pattern: `/^(?:I |we )?run "([^"]*)" from the command palette$/`

### Then the command palette should be on screen

Check that the command palette is open, or not.

```gherkin
Then the command palette should be on screen
And the command palette should not be on screen
Then the command palette should be on screen
And the command palette should not be on screen
Then the command palette should be on screen
```

Pattern: `/^the command palette should( not)? be on screen$/`

### When I open the "Edit profile" modal

Open a modal or a sheet by pressing the button that opens it, then wait until it is open and still. With no button named, the button has the modal's name.

```gherkin
When I open the "Edit profile" modal
And I open the "Are you absolutely sure?" modal with the "Delete account" button
When I open the "Settings" sheet with the "Open settings" button
And we open the "Edit profile" modal with the "Edit profile" button
When I open the "Settings" sheet with the "Open settings" button
```

Pattern: `/^(?:I |we )?open the "([^"]*)" (modal|sheet)(?: with the "([^"]*)" button)?$/`

### When I close the "Edit profile" modal

Close a modal or a sheet with its own close button ("Close", or "Cancel" when it has no close button), then wait until it is gone. A modal with neither is closed with Escape.

```gherkin
When I close the "Edit profile" modal
And I close the "Settings" sheet
When we close the "Are you absolutely sure?" modal
And I close the "Edit profile" modal
When I close the "Settings" sheet
```

Pattern: `/^(?:I |we )?close the "([^"]*)" (modal|sheet)$/`

### When I press Escape in the "Edit profile" modal

Press Escape in a modal or a sheet, then wait for its answer: it closes.

```gherkin
When I press Escape in the "Edit profile" modal
And I press Escape in the "Settings" sheet
When we press Escape in the "Are you absolutely sure?" modal
And I press Escape in the "Command Palette" modal
When I press Escape in the "Edit profile" modal
```

Pattern: `/^(?:I |we )?press Escape in the "([^"]*)" (modal|sheet)$/`

### When I click outside the "Settings" sheet

Click outside a modal or a sheet (in the top-left corner of the window, on its overlay). A modal that asks for a confirmation stays open: the next step says what is expected.

```gherkin
When I click outside the "Settings" sheet
And I click outside the "Edit profile" modal
When we click outside the "Are you absolutely sure?" modal
And I click outside the "Settings" sheet
When I click outside the "Edit profile" modal
```

Pattern: `/^(?:I |we )?click outside the "([^"]*)" (modal|sheet)$/`

### Then the "Edit profile" modal should be on screen

Check that a modal or a sheet is open (shown, and its animation ended), or not open (closed and gone).

```gherkin
Then the "Edit profile" modal should be on screen
And the "Settings" sheet should not be on screen
Then the "Are you absolutely sure?" modal should be on screen
And the "Edit profile" modal should not be on screen
Then the "Command Palette" modal should be on screen
```

Pattern: `/^the "([^"]*)" (modal|sheet) should( not)? be on screen$/`

### Then the "Edit profile" modal should say "Make changes to your profile here."

Check the text an open modal or sheet shows (in any case; any run of spaces reads as one).

```gherkin
Then the "Edit profile" modal should say "Make changes to your profile here."
And the "Are you absolutely sure?" modal should say "This action cannot be undone."
Then the "Settings" sheet should say "Change the settings of your workspace here."
And the "Edit profile" modal should not say "Delete"
Then the "Settings" sheet should not say "Billing"
```

Pattern: `/^the "([^"]*)" (modal|sheet) should( not)? say "([^"]*)"$/`

### When I press the "Save changes" button in the "Edit profile" modal

Press a button of an open modal or sheet (named by its text, or its aria-label).

```gherkin
When I press the "Save changes" button in the "Edit profile" modal
And I press the "Continue" button in the "Are you absolutely sure?" modal
When I press the "Cancel" button in the "Are you absolutely sure?" modal
And we press the "Save settings" button in the "Settings" sheet
When I press the "Cancel" button in the "Edit profile" modal
```

Pattern: `/^(?:I |we )?press the "([^"]*)" button in the "([^"]*)" (modal|sheet)$/`

### Then the "Are you absolutely sure?" modal should ask for a confirmation

Check that a modal asks for a confirmation (its role is alertdialog: a click outside does not close it), or not.

```gherkin
Then the "Are you absolutely sure?" modal should ask for a confirmation
And the "Edit profile" modal should not ask for a confirmation
Then the "Are you absolutely sure?" modal should ask for a confirmation
And the "Settings" sheet should not ask for a confirmation
Then the "Command Palette" modal should not ask for a confirmation
```

Pattern: `/^the "([^"]*)" (modal|sheet) should( not)? ask for a confirmation$/`

### Then the focus should be inside the "Edit profile" modal

Check that the focus is inside an open modal or sheet (a modal keeps the focus in it).

```gherkin
Then the focus should be inside the "Edit profile" modal
And the focus should be inside the "Settings" sheet
Then the focus should be inside the "Are you absolutely sure?" modal
And the focus should be inside the "Command Palette" modal
Then the focus should be inside the "Edit profile" modal
```

Pattern: `/^the focus should be inside the "([^"]*)" (modal|sheet)$/`

### Then the focus should be back on the "Edit profile" button

Check that the focus is back on a button: the one that opened a modal, a sheet or a popover, once it closed.

```gherkin
Then the focus should be back on the "Edit profile" button
And the focus should be back on the "Dimensions" button
Then the focus should be back on the "Open settings" button
And the focus should be back on the "Delete account" button
Then the focus should be back on the "Edit profile" button
```

Pattern: `/^the focus should be back on the "([^"]*)" button$/`

### When I open the popover of the "Dimensions" button

Open the popover of a button by pressing it, then wait until the popover is open and still.

```gherkin
When I open the popover of the "Dimensions" button
And we open the popover of the "Dimensions" button
When I open the popover of the "Dimensions" button
And I open the popover of the "Dimensions" button
When we open the popover of the "Dimensions" button
```

Pattern: `/^(?:I |we )?open the popover of the "([^"]*)" button$/`

### Then the popover of the "Dimensions" button should be on screen

Check that the popover of a button is open, or not.

```gherkin
Then the popover of the "Dimensions" button should be on screen
And the popover of the "Dimensions" button should not be on screen
Then the popover of the "Dimensions" button should be on screen
And the popover of the "Dimensions" button should not be on screen
Then the popover of the "Dimensions" button should be on screen
```

Pattern: `/^the popover of the "([^"]*)" button should( not)? be on screen$/`

### Then the popover of the "Dimensions" button should say "Set the dimensions for the layer."

Check the text the open popover of a button shows.

```gherkin
Then the popover of the "Dimensions" button should say "Set the dimensions for the layer."
And the popover of the "Dimensions" button should not say "Depth"
Then the popover of the "Dimensions" button should say "Set the dimensions"
And the popover of the "Dimensions" button should not say "Weight"
Then the popover of the "Dimensions" button should say "the layer"
```

Pattern: `/^the popover of the "([^"]*)" button should( not)? say "([^"]*)"$/`

### When I show the tooltip of the "Add to library" button

Rest the pointer on a button until its tooltip opens (and its animation ends).

```gherkin
When I show the tooltip of the "Add to library" button
And we show the tooltip of the "Add to library" button
When I show the tooltip of the "Add to library" button
And I show the tooltip of the "Add to library" button
When we show the tooltip of the "Add to library" button
```

Pattern: `/^(?:I |we )?show the tooltip of the "([^"]*)" button$/`

### When I move the pointer away from the "Add to library" button

Move the pointer away from a button (to the top-left corner of the window): its tooltip closes.

```gherkin
When I move the pointer away from the "Add to library" button
And we move the pointer away from the "Add to library" button
When I move the pointer away from the "Add to library" button
And I move the pointer away from the "Add to library" button
When we move the pointer away from the "Add to library" button
```

Pattern: `/^(?:I |we )?move the pointer away from the "([^"]*)" button$/`

### Then the tooltip of the "Add to library" button should read "Saves the item to your library"

Check the text of the open tooltip of a button.

```gherkin
Then the tooltip of the "Add to library" button should read "Saves the item to your library"
And the tooltip of the "Add to library" button should read "Saves the item"
Then the tooltip of the "Add to library" button should read "your library"
And the tooltip of the "Add to library" button should read "Saves the item to your library"
Then the tooltip of the "Add to library" button should read "Saves"
```

Pattern: `/^the tooltip of the "([^"]*)" button should read "([^"]*)"$/`

### Then no modal should be on screen

Check that no modal, sheet, popover, menu, tooltip or toast is open: each one there is closed and gone (or the budget of the wait ran out).

```gherkin
Then no modal should be on screen
And no sheet should be on screen
Then no popover should be on screen
And no menu should be on screen
Then no tooltip should be on screen
And no toast should be on screen
```

Pattern: `/^no (modal|sheet|popover|menu|tooltip|toast) should be on screen$/`

### Then the toast "Event has been created" should be on screen

Check that a toast is shown (its title, or a text of it), or that none with that text is.

```gherkin
Then the toast "Event has been created" should be on screen
And the toast "Account deleted" should be on screen
Then the toast "Event has been created" should not be on screen
And the toast "Profile saved" should be on screen
Then the toast "Account created" should be on screen
```

Pattern: `/^the toast "([^"]*)" should( not)? be on screen$/`

### Then the "Event has been created" toast should say "Sunday, December 03, 2023 at 9:00 AM"

Check the text of a toast that is shown: its description, or any text in it.

```gherkin
Then the "Event has been created" toast should say "Sunday, December 03, 2023 at 9:00 AM"
And the "Account created" toast should say "Welcome, tester."
Then the "Event has been created" toast should not say "Monday"
And the "Account created" toast should not say "Goodbye"
Then the "Event has been created" toast should say "Sunday"
```

Pattern: `/^the "([^"]*)" toast should( not)? say "([^"]*)"$/`

### Then the "The upload failed" toast should be marked as an error

Check the type of a toast that is shown.

```gherkin
Then the "The upload failed" toast should be marked as an error
And the "Profile saved" toast should be marked as a success
Then the "Event has been created" toast should not be marked as an error
And the "The upload failed" toast should not be marked as a success
Then the "Profile saved" toast should not be marked as a warning
```

Pattern: `/^the "([^"]*)" toast should( not)? be marked as an? (error|success|warning|info)$/`

### When I press "Undo" in the "Event has been created" toast

Press a button of a toast that is shown (its action, or its close button); the toast closes and the step waits until it is gone.

```gherkin
When I press "Undo" in the "Event has been created" toast
And we press "Undo" in the "Event has been created" toast
When I press "Undo" in the "Event has been created" toast
And I press "Undo" in the "Event has been created" toast
When we press "Undo" in the "Event has been created" toast
```

Pattern: `/^(?:I |we )?press "([^"]*)" in the "([^"]*)" toast$/`

### Then the "The upload failed" toast should go away by itself

Wait for a toast that is shown to close by itself (its time runs out), within the budget of the wait.

```gherkin
Then the "The upload failed" toast should go away by itself
And the "Profile saved" toast should go away by itself
Then the "Account deleted" toast should go away by itself
And the "Event has been created" toast should go away by itself
Then the "Account created" toast should go away by itself
```

Pattern: `/^the "([^"]*)" toast should go away by itself$/`

### When I wait for the animations to finish

Wait until no animation is running in the page: after a press of webship-js's own, before reading a component that opens or closes with an animation.

```gherkin
When I wait for the animations to finish
And we wait for the animations to finish
When I wait for the animations to finish
And I wait for the animations to finish
When we wait for the animations to finish
```

Pattern: `/^(?:I |we )?wait for the animations to finish$/`
