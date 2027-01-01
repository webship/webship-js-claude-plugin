# @webship-js/flutter-steps

> Source: @webship-js/flutter-steps 2.0.3 (npm, MIT), https://github.com/webship/flutter-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given the app's accessibility tree is on
- When I wait for the app to settle
- Then the app should be on "/validation"
- Then the app should run as WebAssembly
- Then the app should announce "Added to favorites."
- When I tap "Increment"
- When I tap the "Back" button
- When I tap the button in the "Item 5" row
- When I tap the element identified as "favorite-5"
- When I check the "I agree to the terms of service." checkbox
- Then the app should show the "Increment" button
- Then the app's "Elevated" button should be disabled
- Then the app's button in the "Item 5" row should be enabled
- Then the app's "I agree to the terms of service." checkbox should be checked
- Then the app's "Components" tab should be selected
- Then the app should show the "Your story" dialog
- Then the app should show no dialog
- When I tap "Done" in the "Your story" dialog
- Then the app's "Your story" dialog should show "The quick developer saw a time"
- When I dismiss the "Your story" dialog
- When I scroll the app until I see "Item 25"
- Then the app should have no unnamed buttons
- Then the app should show "You have pushed the button this many times: 1"
- When I enter "quick" in the app's "Enter an adjective" field
- When I clear the app's "Enter a noun" field
- Then the app's "Enter a noun" field should contain "fox"
- Then the app's "Enter a noun" field should be empty
- Then the app's "Enter a noun" field should be shown as invalid
- Then the app's "Enter a noun" field should show the message "Not a valid noun."

Cucumber step definitions for Flutter web apps, a plugin for webship-js (Playwright and Cucumber): a built app tested as a person gets it in a browser, through the accessibility tree Flutter builds for screen readers (roles, names and the identifiers the app gives its widgets), with real pointer and keyboard input, each step waiting on the app's own frames, never on a fixed time; a widget left out of that tree is reported as an accessibility finding of the app.

- Install: `npm install --save-dev @webship-js/flutter-steps`
- npm: https://www.npmjs.com/package/@webship-js/flutter-steps
- Source: https://github.com/webship/flutter-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/flutter-step-definitions
- Load it: add `'node_modules/@webship-js/flutter-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (29)

### Given the app's accessibility tree is on

The app's accessibility tree is on: the step waits for the app to load, clicks its "Enable accessibility" button as assistive technology does (nothing when the app turned the tree on itself), and waits until the tree holds the app's elements and the app has settled.

```gherkin
Given the app's accessibility tree is on
When I turn on the app's accessibility tree
And the app's accessibility tree is on
When we turn on the app's accessibility tree
Given the app's accessibility tree is on
```

Pattern: `/^(?:the app's accessibility tree is on|(?:I |we )?turn on the app's accessibility tree)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flutter-step-definitions/given-the-app-s-accessibility-tree-is-on

### When I wait for the app to settle

Wait until the app has settled: no frame scheduled and nothing changed in its tree for two frames, at least one frame after the last input. Every step of the pack waits so already; this is for the steps of other packs in between.

```gherkin
When I wait for the app to settle
And I wait for the app to settle
When we wait for the app to settle
Then I wait for the app to settle
When I wait for the app to settle
```

Pattern: `/^(?:I |we )?wait for the app to settle$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flutter-step-definitions/when-i-wait-for-the-app-to-settle

### Then the app should be on "/validation"

The app is on a route: the path of its address after the `#` of a hash address (`#/validation`), or below the app's base for a path address. The step waits for it.

```gherkin
Then the app should be on "/validation"
Then the app should be on "/"
And the app should be on "/favorites"
Then the app should be on "/sign_in_http"
Then the app should be on "/books/popular"
```

Pattern: `/^the app should be on "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flutter-step-definitions/then-the-app-should-be-on

### Then the app should run as WebAssembly

How the app was built: its code compiled to WebAssembly (the faster build, where the browser has what it needs) or to JavaScript (every other build, and the fallback of a WebAssembly build).

```gherkin
Then the app should run as WebAssembly
Then the app should run as JavaScript
And the app should run as WebAssembly
And the app should run as JavaScript
Then the app should run as WebAssembly
```

Pattern: `/^the app should run as (WebAssembly|JavaScript)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flutter-step-definitions/then-the-app-should-run-as-webassembly

### Then the app should announce "Added to favorites."

The app announces a message to screen readers (a polite or an assertive announcement, or a live region of its tree): a part of it, without regard to case and spaces. Announcements are recorded as they come, so a message announced after the last action and gone already counts; one from before that action does not.

```gherkin
Then the app should announce "Added to favorites."
Then the app should announce "Removed from favorites."
And the app should announce "Saved"
Then the app should announce "Item 5 added"
Then the app should announce "added to favorites"
```

Pattern: `/^the app should announce "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flutter-step-definitions/then-the-app-should-announce

### When I tap "Increment"

Tap a control of the app by its name: a button, a link, a tab, a checkbox, a radio button, a switch or a menu item. The step waits for it, scrolls it into view, taps it with a real pointer and waits until the app has settled.

```gherkin
When I tap "Increment"
When I tap "Validation"
And I tap "Favorites"
When we tap "Submit"
When I tap "Sign in with HTTP"
```

Pattern: `/^(?:I |we )?tap "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flutter-step-definitions/when-i-tap

### When I tap the "Back" button

Tap a control of a kind, by its name: when two controls share a name ("Elevated" is a button and a tab), the kind says which.

```gherkin
When I tap the "Back" button
When I tap the "Color" tab
When I tap the "I agree to the terms of service." checkbox
And we tap the "Favorites" button
When I tap the "Typography" tab
```

Pattern: `/^(?:I |we )?tap the "([^"]*)" (button|link|tab|checkbox|radio button|switch|menu item)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flutter-step-definitions/when-i-tap-the-button

### When I tap the button in the "Item 5" row

Tap the control of a kind that sits in a named row, group, item or region: the way to reach a control that has no name of its own (an icon button without a label), or one whose name repeats in every row. There must be one control of that kind there.

```gherkin
When I tap the button in the "Item 5" row
When I tap the button in the "Item 0" row
And I tap the checkbox in the "Settings" group
When we tap the button in the "Share" item
When I tap the switch in the "Notifications" region
```

Pattern: `/^(?:I |we )?tap the (button|link|checkbox|radio button|switch|menu item) in the "([^"]*)" (row|group|item|region)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flutter-step-definitions/when-i-tap-the-button-in-the-row

### When I tap the element identified as "favorite-5"

Tap the element the app gives an identifier (its widget's `Semantics(identifier: ...)`): the hook a developer adds for tests, kept in a release build.

```gherkin
When I tap the element identified as "favorite-5"
When I tap the element identified as "increment"
And I tap the element identified as "submit"
When we tap the element identified as "story-done"
When I tap the element identified as "favorites-tab"
```

Pattern: `/^(?:I |we )?tap the element identified as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flutter-step-definitions/when-i-tap-the-element-identified-as

### When I check the "I agree to the terms of service." checkbox

Check or uncheck a checkbox of the app: it is tapped only when it is not in that state already, and the step waits for the new state. (A switch or a radio button is tapped with "I tap the "..." switch", and its state read with "the app's "..." switch should be on".)

```gherkin
When I check the "I agree to the terms of service." checkbox
When I uncheck the "I agree to the terms of service." checkbox
And I check the "Remember me" checkbox
When we uncheck the "Remember me" checkbox
When I check the "I agree" checkbox
```

Pattern: `/^(?:I |we )?(check|uncheck) the "([^"]*)" checkbox$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flutter-step-definitions/when-i-check-the-checkbox

### Then the app should show the "Increment" button

The app shows a control, a heading or an image of a kind, by its name (or does not show it): in its accessibility tree, with a box on the page. The step waits for it.

```gherkin
Then the app should show the "Increment" button
Then the app should show the "Flutter Demo Home Page" heading
Then the app should not show the "Back" button
Then the app should show the "Enter a noun" text field
And the app should show the "Components" tab
```

Pattern: `/^the app should( not)? show the "([^"]*)" (button|link|heading|tab|checkbox|radio button|switch|text field|image|menu item|slider)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flutter-step-definitions/then-the-app-should-show-the-button

### Then the app's "Elevated" button should be disabled

A control of the app is enabled or disabled (`aria-disabled`). The step waits for the state. When the app shows several controls of that kind with that name (a gallery that shows each button enabled and disabled), the step passes when one of them is in that state; to say which one, name the row, group, region or dialog it sits in (the next step).

```gherkin
Then the app's "Elevated" button should be disabled
Then the app's "Submit" button should be enabled
And the app's "Filled" button should be enabled
Then the app's "Enter a noun" text field should be enabled
Then the app's "Outlined" button should be disabled
```

Pattern: `/^the app's "([^"]*)" (button|link|tab|checkbox|radio button|switch|text field|menu item|slider) should be (enabled|disabled)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flutter-step-definitions/then-the-app-s-button-should-be-disabled

### Then the app's button in the "Item 5" row should be enabled

A control of the app in a named row, group, item, region or dialog is enabled or disabled: the way to say which one when its name repeats, or to reach one that has no name of its own (then it is the only control of its kind there). There must be one such control there. The step waits for the state.

```gherkin
Then the app's button in the "Item 5" row should be enabled
Then the app's "Done" button in the "Your story" dialog should be enabled
And the app's "Okay" button in the "What is a dialog?" dialog should be enabled
Then the app's "Save" button in the "Profile" region should be disabled
Then the app's checkbox in the "Item 3" row should be enabled
```

Pattern: `/^the app's (?:"([^"]*)" )?(button|link|tab|checkbox|radio button|switch|text field|menu item|slider) in the "([^"]*)" (row|group|item|region|dialog) should be (enabled|disabled)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flutter-step-definitions/then-the-app-s-button-in-the-row-should-be-enabled

### Then the app's "I agree to the terms of service." checkbox should be checked

A checkbox, a radio button or a switch of the app is checked (on), or not (`aria-checked`). The step waits for the state.

```gherkin
Then the app's "I agree to the terms of service." checkbox should be checked
Then the app's "I agree to the terms of service." checkbox should not be checked
Then the app's "Dark mode" switch should be on
Then the app's "Dark mode" switch should not be on
And the app's "Express delivery" radio button should be checked
```

Pattern: `/^the app's "([^"]*)" (checkbox|radio button|switch) should( not)? be (checked|on)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flutter-step-definitions/then-the-app-s-checkbox-should-be-checked

### Then the app's "Components" tab should be selected

A tab of the app is selected (`aria-selected`), or not. The step waits for the state.

```gherkin
Then the app's "Components" tab should be selected
Then the app's "Color" tab should not be selected
And the app's "Typography" tab should be selected
Then the app's "Elevation" tab should not be selected
Then the app's "Color" tab should be selected
```

Pattern: `/^the app's "([^"]*)" tab should( not)? be selected$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flutter-step-definitions/then-the-app-s-tab-should-be-selected

### Then the app should show the "Your story" dialog

The app shows a dialog titled so (or does not show it). The step waits for it to open, or to go.

```gherkin
Then the app should show the "Your story" dialog
Then the app should not show the "Your story" dialog
Then the app should show the "What is a dialog?" dialog
And the app should show the "Full-screen dialog" dialog
Then the app should not show the "What is a dialog?" dialog
```

Pattern: `/^the app should( not)? show the "([^"]*)" dialog$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flutter-step-definitions/then-the-app-should-show-the-dialog

### Then the app should show no dialog

The app shows no dialog. The step waits for every dialog to go.

```gherkin
Then the app should show no dialog
And the app should show no dialog
Then the app should show no dialog
And the app should show no dialog
Then the app should show no dialog
```

Pattern: `/^the app should show no dialog$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flutter-step-definitions/then-the-app-should-show-no-dialog

### When I tap "Done" in the "Your story" dialog

Tap a control of a dialog of the app, by its name: the step waits for the dialog, taps the control in it with a real pointer, and waits until the app has settled (a dialog that closes goes after an animation).

```gherkin
When I tap "Done" in the "Your story" dialog
When I tap "Okay" in the "What is a dialog?" dialog
And I tap "Dismiss" in the "What is a dialog?" dialog
When we tap "Close" in the "Full-screen dialog" dialog
When I tap "Done" in the "Your story" dialog
```

Pattern: `/^(?:I |we )?tap "([^"]*)" in the "([^"]*)" dialog$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flutter-step-definitions/when-i-tap-in-the-dialog

### Then the app's "Your story" dialog should show "The quick developer saw a time"

A dialog of the app shows a text: a part of it, without regard to case and spaces. The step waits for it.

```gherkin
Then the app's "Your story" dialog should show "The quick developer saw a time"
Then the app's "What is a dialog?" dialog should show "critical information"
And the app's "Your story" dialog should show "quick"
Then the app's "Full-screen dialog" dialog should show "Close"
Then the app's "What is a dialog?" dialog should show "prompt for a decision"
```

Pattern: `/^the app's "([^"]*)" dialog should show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flutter-step-definitions/then-the-app-s-dialog-should-show

### When I dismiss the "Your story" dialog

Dismiss a dialog of the app with Escape, pressed with the keyboard focus in it as a keyboard user's is; the step waits for it to go. A dialog that must be answered stays: the step says so.

```gherkin
When I dismiss the "Your story" dialog
When I dismiss the "What is a dialog?" dialog
And I dismiss the "Full-screen dialog" dialog
When we dismiss the "Your story" dialog
When I dismiss the "What is a dialog?" dialog
```

Pattern: `/^(?:I |we )?dismiss the "([^"]*)" dialog$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flutter-step-definitions/when-i-dismiss-the-dialog

### When I scroll the app until I see "Item 25"

Scroll the app with the mouse wheel until a text (its start), or a control of a kind by its name, shows inside the screen: each scrolling area in turn, the largest first, down to its end, then up to its start. What is already on the screen needs no scrolling.

```gherkin
When I scroll the app until I see "Item 25"
When I scroll the app until I see the "Option 2" radio button
And I scroll the app until I see "Show dialog"
When we scroll the app until I see "Item 49"
When I scroll the app until I see the "Show dialog" button
```

Pattern: `/^(?:I |we )?scroll the app until I see (?:the "([^"]*)" (button|link|heading|tab|checkbox|radio button|switch|text field|image|menu item|slider)|"([^"]*)")$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flutter-step-definitions/when-i-scroll-the-app-until-i-see

### Then the app should have no unnamed buttons

The app has no button (or no control of any kind) without a name: a control a screen reader can only call "button". The step lists each one with the place a person would read it by (the named row, group, region or dialog it sits in): an accessibility finding about the app.

```gherkin
Then the app should have no unnamed buttons
Then the app should have no unnamed controls
And the app should have no unnamed buttons
And the app should have no unnamed controls
Then the app should have no unnamed buttons
```

Pattern: `/^the app should have no unnamed (buttons|controls)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flutter-step-definitions/then-the-app-should-have-no-unnamed-buttons

### Then the app should show "You have pushed the button this many times: 1"

The app shows a text (or does not show it), anywhere in its accessibility tree: a part of a text, without regard to case and spaces. The step waits for it.

```gherkin
Then the app should show "You have pushed the button this many times: 1"
Then the app should not show "Item 99"
And the app should show "Please enter a noun."
Then the app should show "The quick developer saw a time"
Then the app should not show "Please enter an adjective."
```

Pattern: `/^the app should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flutter-step-definitions/then-the-app-should-show

### When I enter "quick" in the app's "Enter an adjective" field

Enter a text in a field of the app: `enter` puts the whole text in at once (as a paste does), `type` presses its keys one after another (as a person types). The field is tapped first, so it takes the focus as it would from a person.

```gherkin
When I enter "quick" in the app's "Enter an adjective" field
When I type "fox" in the app's "Enter a noun" field
And I enter "reader@example.com" in the app's "Email" field
When we type "time" in the app's "Enter a noun" field
When I enter "dD.123123ddd" in the app's "Password" field
```

Pattern: `/^(?:I |we )?(enter|type) "([^"]*)" in the app's "([^"]*)" field$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flutter-step-definitions/when-i-enter-in-the-app-s-field

### When I clear the app's "Enter a noun" field

Empty a text field of the app.

```gherkin
When I clear the app's "Enter a noun" field
When I clear the app's "Enter an adjective" field
And I clear the app's "Email" field
When we clear the app's "Search" field
When I clear the app's "Password" field
```

Pattern: `/^(?:I |we )?clear the app's "([^"]*)" field$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flutter-step-definitions/when-i-clear-the-app-s-field

### Then the app's "Enter a noun" field should contain "fox"

A text field of the app holds a text (a part of it, without regard to case), or nothing. The step waits for it.

```gherkin
Then the app's "Enter a noun" field should contain "fox"
Then the app's "Enter an adjective" field should contain "quick"
And the app's "Email" field should contain "reader@example.com"
Then the app's "Enter a noun" field should contain "time"
Then the app's "Search" field should contain "Item"
```

Pattern: `/^the app's "([^"]*)" field should contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flutter-step-definitions/then-the-app-s-field-should-contain

### Then the app's "Enter a noun" field should be empty

A text field of the app is empty. The step waits for it.

```gherkin
Then the app's "Enter a noun" field should be empty
Then the app's "Enter an adjective" field should be empty
And the app's "Email" field should be empty
Then the app's "Search" field should be empty
Then the app's "Password" field should be empty
```

Pattern: `/^the app's "([^"]*)" field should be empty$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flutter-step-definitions/then-the-app-s-field-should-be-empty

### Then the app's "Enter a noun" field should be shown as invalid

A field of the app is shown as invalid (`aria-invalid`, after the form was checked) or as valid. The step waits for the state.

```gherkin
Then the app's "Enter a noun" field should be shown as invalid
Then the app's "Enter an adjective" field should be shown as valid
And the app's "I agree to the terms of service." field should be shown as invalid
Then the app's "Email" field should be shown as invalid
Then the app's "Enter a noun" field should be shown as valid
```

Pattern: `/^the app's "([^"]*)" field should be shown as (valid|invalid)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flutter-step-definitions/then-the-app-s-field-should-be-shown-as-invalid

### Then the app's "Enter a noun" field should show the message "Not a valid noun."

A field of the app shows a message: the text that follows it in its form (or joins its name), a part of it, without regard to case. The step waits for it.

```gherkin
Then the app's "Enter a noun" field should show the message "Not a valid noun."
Then the app's "Enter an adjective" field should show the message "Please enter an adjective."
And the app's "I agree to the terms of service." field should show the message "You must agree"
Then the app's "Email" field should show the message "Enter a valid email address."
Then the app's "Enter a noun" field should show the message "Please enter a noun."
```

Pattern: `/^the app's "([^"]*)" field should show the message "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flutter-step-definitions/then-the-app-s-field-should-show-the-message
