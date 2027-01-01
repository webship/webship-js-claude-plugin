# @webship-js/uikit-steps

> Source: @webship-js/uikit-steps 2.0.3 (npm, MIT), https://github.com/webship/uikit-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then "Overview" should be active in the menu
- Then the current page of the pagination should be "1"
- Then the "Previous" link of the pagination should be disabled
- Then the breadcrumb should read "Home > Products > Notebooks"
- Then the "Messages" button should show the badge "5"
- Then the "Section menu" should stick to the top of the window
- When I filter the "Colours" list by "Red"
- Then the "Colours" filtered list should show "Notebook"
- Then the "Colours" filtered list should show 2 items
- Then the page should use the components script
- When I expand the "Returns" panel
- Then the "Shipping" panel should be expanded
- When I expand the navigation bar
- Then the navigation bar should be collapsed
- Then the navigation bar should show its toggle button
- When I switch to the "Security" tab
- Then the "Profile" tab should be active
- Then I should see the alert "A new version of the guide is out."
- When I dismiss the alert "Your profile was updated."
- Then the alert "Your profile was updated." should be dismissible
- Then I should see a success notification "The settings were saved."
- Then the "The settings were saved." notification should hide by itself
- Then I should see a loading spinner
- When I wait for the loading spinner to disappear
- Then the "Upload" progress bar should be at 0%
- Then the "Upload" progress bar should reach 100%
- Then the "Email" field should be shown as invalid
- Then the "Email" field should show the message "Type an address like name@example.com."
- Then 3 fields should be shown as invalid
- When I open the "Newsletter" dialog
- When I close the "Newsletter" dialog
- When I press Escape in the "Newsletter" dialog
- When I click outside the "Newsletter" dialog
- Then the "Newsletter" dialog should be shown
- Then the "Newsletter" dialog should show "Get the news of the month in your mailbox"
- When I press "Subscribe" in the "Newsletter" dialog
- When I choose "Oldest first" from the "Sort by" drop-down menu
- Then "Profile" should be active in the "Account" drop-down menu
- When I hover over the "Save the draft" button
- Then no tooltip should be shown
- When I wait for the transitions to finish
- When I go to the next slide of the "Gallery" slideshow
- When I go to slide 3 of the "Gallery" slideshow
- Then the "Gallery" slideshow should show slide 1 of 3
- Then the "Gallery" slideshow should show "The harbour at dawn"
- Then the "Highlights" slideshow should move to the next slide by itself
- When I open the lightbox from the "The market on Saturday" picture
- When I go to the next picture of the lightbox
- Then the lightbox should show picture 2 of 4
- Then the lightbox should show "The market on Saturday"
- When I close the lightbox
- Then the lightbox should be shown

Cucumber step definitions for the components of any site built on UIkit 3, a plugin for webship-js (Playwright and Cucumber): dialogs, side panels, drop-down menus and drops, accordions and toggled blocks, tabs and switchers, the navigation bar with its toggle on a narrow screen, alerts, notifications, tooltips, slideshows, sliders, the lightbox, sticky elements, filters, form states, pagination, breadcrumbs, badges, spinners and progress bars, each step waiting on the component's own events and states, never on a fixed time.

- Install: `npm install --save-dev @webship-js/uikit-steps`
- npm: https://www.npmjs.com/package/@webship-js/uikit-steps
- Source: https://github.com/webship/uikit-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions
- Load it: add `'node_modules/@webship-js/uikit-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (52)

### Then "Overview" should be active in the menu

An item of a menu (a nav list, a subnav, the links of a navigation bar, a section menu that marks the section on the screen) is active (`uk-active`, `aria-current`) or disabled (`uk-disabled`, `aria-disabled`), or not. The item is named by its text, without its badge. A section menu follows the scroll: the step waits for it.

```gherkin
Then "Overview" should be active in the menu
Then "Archive" should be disabled in the menu
Then "Reports" should not be active in the menu
Then "Pricing" should be active in the menu
Then "Reports" should not be disabled in the menu
```

Pattern: `/^"([^"]*)" should( not)? be (active|disabled) in the menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-should-be-active-in-the-menu

### Then the current page of the pagination should be "1"

The current page of a pagination (its active item, `aria-current="page"`) or of a breadcrumb (its last item, or the one with `aria-current="page"`) is the one named. Without a name, the first pagination or breadcrumb on the page.

```gherkin
Then the current page of the pagination should be "1"
Then the current page of the "Results pages" pagination should be "1"
Then the current page of the breadcrumb should be "Notebooks"
Then the current page of the "Breadcrumb" breadcrumb should be "Notebooks"
Then the current page of the "Results pages" pagination should be "1"
```

Pattern: `/^the current page of the (?:"([^"]*)" )?(pagination|breadcrumb) should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-the-current-page-of-the-pagination-should-be

### Then the "Previous" link of the pagination should be disabled

A link of a pagination is disabled (its item has the class `uk-disabled`, or the link `aria-disabled="true"`, or it has no address), or with "not" can be followed. A link is named by its text or its aria-label ("Previous", "Next", "2"). Without a name, the first pagination on the page.

```gherkin
Then the "Previous" link of the pagination should be disabled
Then the "Next" link of the pagination should not be disabled
Then the "2" link of the "Results pages" pagination should not be disabled
Then the "Previous" link of the "Results pages" pagination should be disabled
Then the "3" link of the pagination should not be disabled
```

Pattern: `/^the "([^"]*)" link of the (?:"([^"]*)" )?pagination should( not)? be disabled$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-the-link-of-the-pagination-should-be-disabled

### Then the breadcrumb should read "Home > Products > Notebooks"

A breadcrumb reads as a trail of items, from the first to the current page, with any of ">", "/", "›" or "»" between them in the step (the page draws its own divider with the style sheet). Without a name, the first breadcrumb on the page.

```gherkin
Then the breadcrumb should read "Home > Products > Notebooks"
Then the "Breadcrumb" breadcrumb should read "Home > Products > Notebooks"
Then the breadcrumb should read "Home / Products / Notebooks"
Then the breadcrumb should read "Home › Products › Notebooks"
Then the breadcrumb should read "Home » Products » Notebooks"
```

Pattern: `/^the (?:"([^"]*)" )?breadcrumb should read "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-the-breadcrumb-should-read

### Then the "Messages" button should show the badge "5"

A button, a link, a heading, a menu item or a tab shows a badge or a label with a text, or with "not" does not. The element is named by its own text, without the badge ("Messages" for a button that reads "Messages 5").

```gherkin
Then the "Messages" button should show the badge "5"
Then the "Messages" link should show the badge "5"
Then the "Reports" menu item should show the badge "3"
Then the "Overview" menu item should not show the badge "3"
Then the "Messages" button should not show the badge "6"
```

Pattern: `/^the "([^"]*)" (button|link|heading|menu item|tab) should( not)? show the badge "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-the-button-should-show-the-badge

### Then the "Section menu" should stick to the top of the window

An element that sticks to the top of the window once the page scrolls past it (a section menu, a header) is stuck there (`uk-sticky-fixed`), or with "not" is in its place in the page. It is named by its aria-label, the aria-label of the nav in it, its heading or its id. The step waits for the scroll to settle.

```gherkin
Then the "Section menu" should stick to the top of the window
Then the "Section menu" should not stick to the top of the window
And the "Section menu" should stick to the top of the window
But the "Section menu" should not stick to the top of the window
Then the "#section-menu" should stick to the top of the window
```

Pattern: `/^the "([^"]*)" should( not)? stick to the top of the window$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-the-should-stick-to-the-top-of-the-window

### When I filter the "Colours" list by "Red"

Narrow a list with one of its filter's choices, by its text ("All" shows every item again): click it and wait until the list has finished moving (`afterFilter`, its items done fading).

```gherkin
When I filter the "Colours" list by "Red"
When I filter the "Colours" list by "Blue"
When I filter the "Colours" list by "All"
When we filter the "Colours" list by "Green"
When I filter by "Red"
```

Pattern: `/^(?:I |we )?filter (?:the "([^"]*)" list )?by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/when-i-filter-the-list-by

### Then the "Colours" filtered list should show "Notebook"

A list with a filter shows an item (a part of its text), or with "not" hides it, once the filter has stopped moving. Without a name, the only such list on the page.

```gherkin
Then the "Colours" filtered list should show "Notebook"
Then the "Colours" filtered list should not show "Pen"
Then the "Colours" filtered list should show "Pencil case"
Then the filtered list should not show "Ruler"
Then the "Colours" filtered list should show "Ruler"
```

Pattern: `/^the (?:"([^"]*)" )?filtered list should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-the-filtered-list-should-show

### Then the "Colours" filtered list should show 2 items

A list with a filter shows a number of items, once the filter has stopped moving. Without a name, the only such list on the page.

```gherkin
Then the "Colours" filtered list should show 2 items
Then the "Colours" filtered list should show 5 items
Then the "Colours" filtered list should show 1 item
Then the filtered list should show 2 items
And the "Colours" filtered list should show 5 items
```

Pattern: `/^the (?:"([^"]*)" )?filtered list should show (\d+) items?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-the-filtered-list-should-show-2-items

### Then the page should use the components script

The page has loaded the script of the components (the one that opens dialogs and menus, slides slideshows and fades notifications), at a version when one is named ("3.25" matches 3.25.31). When a component step finds nothing moving, this tells whether the script is there at all.

```gherkin
Then the page should use the components script
Then the page should use the components script at version "3"
Then the page should use the components script at version "3.25"
Then the page should use the components script at version "3.25.31"
And the page should use the components script
```

Pattern: `/^the page should use the components script(?: at version "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-the-page-should-use-the-components-script

### When I expand the "Returns" panel

Expand or collapse a panel: an item of an accordion, any block a toggle button shows and hides. The step clicks the title (or the button) the panel is named after when the panel is not already as wanted, then waits for `shown` / `hidden` and for its height transition or its animation to end. In an accordion that keeps one item open, expanding an item collapses the one that was open, and the step waits for that too.

```gherkin
When I expand the "Returns" panel
When I collapse the "Shipping" panel
When I expand the "More details" panel
When I expand the "Privacy" panel
When we collapse the "Payment" panel
```

Pattern: `/^(?:I |we )?(expand|collapse) the "([^"]*)" panel$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/when-i-expand-the-panel

### Then the "Shipping" panel should be expanded

A panel is expanded (its content shown, `shown` come and its transition over) or collapsed (hidden, `hidden` come and its transition over).

```gherkin
Then the "Shipping" panel should be expanded
Then the "Returns" panel should be collapsed
Then the "More details" panel should be expanded
Then the "Language" panel should be collapsed
Then the "Payment" panel should be collapsed
```

Pattern: `/^the "([^"]*)" panel should be (expanded|collapsed)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-the-panel-should-be-expanded

### When I expand the navigation bar

Expand or collapse a navigation bar with its toggle button, on a screen narrow enough for the bar to hide its links behind it, and wait until its links are shown and have stopped moving (the side panel or the dialog the button opens, or the block it shows: `shown` / `hidden` and the end of their transitions). Links in a side panel close with the panel's close button, which covers the toggle button. Without a name, the first navigation bar on the page. At a width where the bar shows its links, expanding does nothing and collapsing fails.

```gherkin
When I expand the navigation bar
When I collapse the navigation bar
When I expand the "Shop" navigation bar
When I collapse the "Shop" navigation bar
When we expand the "Main" navigation bar
```

Pattern: `/^(?:I |we )?(expand|collapse) the (?:"([^"]*)" )?navigation bar$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/when-i-expand-the-navigation-bar

### Then the navigation bar should be collapsed

A navigation bar is expanded (its links are shown: either it is wide enough to show them, or its toggle button has opened them and they have stopped moving) or collapsed (its toggle button is shown and its links are hidden). Without a name, the first navigation bar on the page.

```gherkin
Then the navigation bar should be collapsed
Then the navigation bar should be expanded
Then the "Shop" navigation bar should be collapsed
Then the "Main" navigation bar should be expanded
Then the "Help center" navigation bar should be expanded
```

Pattern: `/^the (?:"([^"]*)" )?navigation bar should be (expanded|collapsed)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-the-navigation-bar-should-be-collapsed

### Then the navigation bar should show its toggle button

A navigation bar shows its toggle button (the window is narrower than the width it hides its links at, so its links are behind the button), or does not (it shows its links). Without a name, the first navigation bar on the page.

```gherkin
Then the navigation bar should show its toggle button
Then the navigation bar should not show its toggle button
Then the "Shop" navigation bar should show its toggle button
Then the "Main" navigation bar should not show its toggle button
Then the "Help center" navigation bar should not show its toggle button
```

Pattern: `/^the (?:"([^"]*)" )?navigation bar should( not)? show its toggle button$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-the-navigation-bar-should-show-its-toggle-button

### When I switch to the "Security" tab

Switch to a tab (an item of a tab bar or of a switcher's navigation) by its label: click it and wait until it is active and its content has faded in. A tab that is a link to another page (the tabs a server renders) is followed, and the new page is waited for.

```gherkin
When I switch to the "Security" tab
When I switch to the "Week" tab
When I switch to the "Notifications" tab
When I switch to the "Month" tab
When we switch to the "Profile" tab
```

Pattern: `/^(?:I |we )?switch to the "([^"]*)" tab$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/when-i-switch-to-the-tab

### Then the "Profile" tab should be active

A tab is active (`uk-active`, its content shown and done fading in) or not.

```gherkin
Then the "Profile" tab should be active
Then the "Security" tab should not be active
Then the "Billing" tab should not be active
Then the "Day" tab should be active
Then the "Week" tab should be active
```

Pattern: `/^the "([^"]*)" tab should( not)? be active$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-the-tab-should-be-active

### Then I should see the alert "A new version of the guide is out."

An alert is shown with a text (a part of it, compared without regard to letter case, white space and the kind of quote marks), of a kind when one is named: primary, success, warning, danger (or error). With "not", no such alert is shown, once those being dismissed have gone. An alert the page adds after a click is waited for.

```gherkin
Then I should see the alert "A new version of the guide is out."
Then I should see a success alert "Your profile was updated."
Then I should see the warning alert "Your subscription ends in three days."
Then I should not see the success alert "Your profile was updated."
Then we should see an error alert "The payment was refused."
```

Pattern: `/^(?:I |we )?should( not)? see (?:the|an?) (?:(primary|success|danger|error|warning) )?alert "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-i-should-see-the-alert

### When I dismiss the alert "Your profile was updated."

Dismiss an alert with its close button, and wait until it has faded out and is removed from the page (`hide` then `hidden`, the alert gone).

```gherkin
When I dismiss the alert "Your profile was updated."
When I dismiss the alert "A new version of the guide is out."
When I dismiss the alert "Your subscription ends in three days."
When we dismiss the alert "Your profile was updated."
When I dismiss the alert "Your subscription ends"
```

Pattern: `/^(?:I |we )?dismiss the alert "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/when-i-dismiss-the-alert

### Then the alert "Your profile was updated." should be dismissible

An alert has a close button (`uk-alert-close`), or with "not" has none.

```gherkin
Then the alert "Your profile was updated." should be dismissible
Then the alert "The payment was refused." should not be dismissible
Then the alert "A new version of the guide is out." should be dismissible
Then the alert "Your subscription ends in three days." should be dismissible
Then the alert "Check the card number." should not be dismissible
```

Pattern: `/^the alert "([^"]*)" should( not)? be dismissible$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-the-alert-should-be-dismissible

### Then I should see a success notification "The settings were saved."

A notification is shown with a text (a part of it, compared the way an alert's is), of a kind when one is named: primary, success, warning, danger (or error). With "not", no such notification is shown, once those hiding have gone. A notification the page shows after a click is waited for, and one that is still fading in.

```gherkin
Then I should see a success notification "The settings were saved."
Then I should see a notification "A new version is ready to install."
Then I should see an error notification "The report could not be sent."
Then I should not see a notification "The settings were saved."
Then we should see a primary notification "A new version is ready"
```

Pattern: `/^(?:I |we )?should( not)? see an? (?:(primary|success|danger|error|warning) )?notification "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-i-should-see-a-success-notification

### Then the "The settings were saved." notification should hide by itself

A notification hides by itself after its delay: the step waits until it has faded out and left the page, for at most its delay (the `timeout` it was shown with; 5 seconds by default) and a little more. It fails at once for a notification that stays until it is closed (a timeout of 0).

```gherkin
Then the "The settings were saved." notification should hide by itself
Then the "The report could not be sent." notification should hide by itself
And the "The settings were saved." notification should hide by itself
Then the "The settings were" notification should hide by itself
But the "The report could not be sent." notification should hide by itself
```

Pattern: `/^the "([^"]*)" notification should hide by itself$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-the-notification-should-hide-by-itself

### Then I should see a loading spinner

A loading spinner (`uk-spinner`) is shown on the page, or with "not" none is.

```gherkin
Then I should see a loading spinner
Then I should not see a loading spinner
Then we should see a loading spinner
And I should not see a loading spinner
But we should not see a loading spinner
```

Pattern: `/^(?:I |we )?should( not)? see a loading spinner$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-i-should-see-a-loading-spinner

### When I wait for the loading spinner to disappear

Wait until no loading spinner is shown on the page, for at most 30 seconds: the page has finished what it was loading.

```gherkin
When I wait for the loading spinner to disappear
When I wait for the loading spinners to disappear
When we wait for the loading spinner to disappear
And I wait for the loading spinners to disappear
Given we wait for the loading spinners to disappear
```

Pattern: `/^(?:I |we )?wait for the loading spinners? to disappear$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/when-i-wait-for-the-loading-spinner-to-disappear

### Then the "Upload" progress bar should be at 0%

A progress bar is at a value: the value of a progress element against its maximum (or `aria-valuenow` between its minimum and maximum for a bar of the page's own). Without a name, the only progress bar on the page.

```gherkin
Then the "Upload" progress bar should be at 0%
Then the "Upload" progress bar should be at 100%
Then the progress bar should be at 0%
Then the progress bar should be at 100%
And the "Upload" progress bar should be at 0%
```

Pattern: `/^the (?:"([^"]*)" )?progress bar should be at (\d+(?:\.\d+)?)%$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-the-progress-bar-should-be-at-0

### Then the "Upload" progress bar should reach 100%

A progress bar reaches a value: the step waits, for at most 30 seconds, until it is at that value or more. Without a name, the only progress bar on the page.

```gherkin
Then the "Upload" progress bar should reach 100%
Then the "Upload" progress bar should reach 50%
Then the progress bar should reach 100%
And the "Upload" progress bar should reach 30%
Then the "Upload" progress bar should reach 10%
```

Pattern: `/^the (?:"([^"]*)" )?progress bar should reach (\d+(?:\.\d+)?)%$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-the-progress-bar-should-reach-100

### Then the "Email" field should be shown as invalid

A field is shown as valid or invalid: the page or the server marked it (`uk-form-success`, `uk-form-danger`, or `aria-invalid="true"` for invalid). The step waits for the state and for the field's transition to end.

```gherkin
Then the "Email" field should be shown as invalid
Then the "Name" field should be shown as valid
Then the "Plan" field should be shown as invalid
Then the "Email" field should be shown as valid
Then the "Plan" field should be shown as valid
```

Pattern: `/^the "([^"]*)" field should be shown as (valid|invalid)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-the-field-should-be-shown-as-invalid

### Then the "Email" field should show the message "Type an address like name@example.com."

A field shows a message: the text it points at (aria-describedby, aria-errormessage), or a text of its block that the page shows for it (often with `uk-text-danger`). The text is a part of the message, compared without regard to letter case and white space.

```gherkin
Then the "Email" field should show the message "Type an address like name@example.com."
Then the "Email" field should show the feedback "Type an address like"
Then the "Email" field should show the message "name@example.com"
And the "Email" field should show the message "Type an address"
Then the "Email" field should show the feedback "like name@example.com."
```

Pattern: `/^the "([^"]*)" field should show the (?:message|feedback) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-the-field-should-show-the-message

### Then 3 fields should be shown as invalid

How many fields of the page are shown as invalid: a number, or "no". The step waits for the count.

```gherkin
Then 3 fields should be shown as invalid
Then no field should be shown as invalid
Then 1 field should be shown as invalid
Then no fields should be shown as invalid
Then 2 fields should be shown as invalid
```

Pattern: `/^(\d+|no) fields? should be shown as invalid$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-3-fields-should-be-shown-as-invalid

### When I open the "Newsletter" dialog

Open a dialog, a side panel or a drop-down menu (or a drop), and wait until it is shown and has stopped moving: its `shown` event has come, the classes it carries while it moves are gone and its transitions are over (a side panel that reveals the page sends `shown` before the page has moved). Without "with the ... button", the step clicks the button or link that opens it: for a dialog or a side panel, the first visible one that targets it; for a drop-down menu, the button it is named after (a menu that opens under the pointer opens when the pointer rests on it, and is not clicked: a click would close it again). A component that is already shown is left as it is.

```gherkin
When I open the "Newsletter" dialog
When I open the "Terms of use" dialog with the "Read the terms" button
When I open the "Cart" side panel with the "Open the cart" button
When I open the "Account" drop-down menu
When we open the "Delivery details" dropdown menu
```

Pattern: `/^(?:I |we )?open the "([^"]*)" (dialog|side panel|drop-?down menu)(?: with the "([^"]*)" (button|link))?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/when-i-open-the-dialog

### When I close the "Newsletter" dialog

Close a dialog, a side panel or a notification with its own close button (the × first, else another button that closes it), or a drop-down menu with its button, and wait until it is closed and has stopped moving: `hidden`, its transition over, and for a notification until it has left the page. The close button of a notification shows only under the pointer: the step points at the notification first. One that is already closed is left as it is.

```gherkin
When I close the "Newsletter" dialog
When I close the "Menu" side panel
When I close the "A new version is ready to install." notification
When I close the "Account" drop-down menu
When we close the "Terms of use" dialog
```

Pattern: `/^(?:I |we )?close the "([^"]*)" (dialog|side panel|drop-?down menu|notification)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/when-i-close-the-dialog

### When I press Escape in the "Newsletter" dialog

Press Escape with the keyboard focus in a dialog, a side panel or a drop-down menu (the step puts the focus there first when it is elsewhere, as a keyboard user's focus is), then wait for the component's answer: it closes (`hidden`), or it stays (a dialog set not to close with Escape) and stops moving. Check what it did with "should be shown" or "should not be shown".

```gherkin
When I press Escape in the "Newsletter" dialog
When I press Escape in the "Upload in progress" dialog
When I press Escape in the "Cart" side panel
When I press Escape in the "Account" drop-down menu
When we press Escape in the "Help" side panel
```

Pattern: `/^(?:I |we )?press Escape in the "([^"]*)" (dialog|side panel|drop-?down menu)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/when-i-press-escape-in-the-dialog

### When I click outside the "Newsletter" dialog

Click on the page outside a dialog, a side panel or a drop-down menu: on the overlay when there is one, else on a part of the page that does nothing (never on a link, a button or a field). Then wait for the component's answer: it closes, or it stays (a dialog set not to close with a click outside), and it stops moving.

```gherkin
When I click outside the "Newsletter" dialog
When I click outside the "Upload in progress" dialog
When I click outside the "Cart" side panel
When I click outside the "Account" drop-down menu
When we click outside the "Delivery details" dropdown menu
```

Pattern: `/^(?:I |we )?click outside the "([^"]*)" (dialog|side panel|drop-?down menu)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/when-i-click-outside-the-dialog

### Then the "Newsletter" dialog should be shown

A dialog, a side panel, a drop-down menu, a notification or a tooltip is shown and has stopped moving (its `shown` event, its classes and its transition are over), or with "not" is closed and has stopped moving. A dialog, a side panel or a drop-down menu must be on the page for "not": a name that matches nothing proves nothing. A notification or a tooltip that is not on the page is not shown (the framework adds them when they open and removes them when they close).

```gherkin
Then the "Newsletter" dialog should be shown
Then the "Upload in progress" dialog should not be shown
Then the "Help" side panel should be shown
Then the "Account" drop-down menu should not be shown
Then the "The settings were saved." notification should be shown
Then the "Saves the draft without publishing it" tooltip should be shown
```

Pattern: `/^the "([^"]*)" (dialog|side panel|drop-?down menu|notification|tooltip) should( not)? be shown$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-the-dialog-should-be-shown

### Then the "Newsletter" dialog should show "Get the news of the month in your mailbox"

A component shows a text: a dialog, a side panel, a drop-down menu, a notification or a tooltip once it is shown, a panel once it is expanded, a tab's content once the tab is active (the step waits for each, then for the text). With "not", the shown component does not show the text. The text is a part of what the component shows, compared without regard to letter case, white space and the kind of quote marks.

```gherkin
Then the "Newsletter" dialog should show "Get the news of the month in your mailbox"
Then the "Cart" side panel should show "2 items: a notebook and a pen."
Then the "Returns" panel should show "Send an item back within thirty days for a full refund."
Then the "Security" tab should show "Your password and the devices that are signed in."
Then the "Account" drop-down menu should not show "Delete the account"
Then the "Delivery details" drop-down menu should show "Orders placed before noon leave the warehouse the same day."
```

Pattern: `/^the "([^"]*)" (dialog|side panel|drop-?down menu|notification|tooltip|panel|tab) should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-the-dialog-should-show

### When I press "Subscribe" in the "Newsletter" dialog

Press a button or a link inside a dialog, a side panel or a notification, by its name, then wait until every component on the page has stopped moving: a button that closes the dialog has closed it (`hidden`), a button that opens another one has opened it.

```gherkin
When I press "Subscribe" in the "Newsletter" dialog
When I press "Accept" in the "Terms of use" dialog
When I press "Ok" in the "Delete the file report.pdf?" dialog
When I press "Check out" in the "Cart" side panel
When we press "Apply" in the "Filters" side panel
```

Pattern: `/^(?:I |we )?press "([^"]*)" in the "([^"]*)" (dialog|side panel|notification)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/when-i-press-in-the-dialog

### When I choose "Oldest first" from the "Sort by" drop-down menu

Choose an item of a drop-down menu by its text: the menu is opened first when it is closed, the item is clicked, and the step waits until every component has stopped moving (a menu closes on a choice only when the page closes it). A link to another page is followed, and the new page is waited for.

```gherkin
When I choose "Oldest first" from the "Sort by" drop-down menu
When I choose "Settings" from the "Account" drop-down menu
When I choose "Copy the link" from the "Share" drop-down menu
When I choose "Modal" from the "Overlays" drop-down menu
When we choose "Price" in the "Sort by" dropdown menu
```

Pattern: `/^(?:I |we )?choose "([^"]*)" (?:from|in) the "([^"]*)" drop-?down menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/when-i-choose-from-the-drop-down-menu

### Then "Profile" should be active in the "Account" drop-down menu

An item of a drop-down menu is active (`uk-active`, `aria-current`) or disabled (`uk-disabled`, `aria-disabled`, the `disabled` attribute), or not. The menu does not need to be open.

```gherkin
Then "Profile" should be active in the "Account" drop-down menu
Then "Billing" should be disabled in the "Account" drop-down menu
Then "Settings" should not be disabled in the "Account" drop-down menu
Then "Sign out" should not be active in the "Account" drop-down menu
Then "Price" should not be active in the "Sort by" dropdown menu
```

Pattern: `/^"([^"]*)" should( not)? be (active|disabled) in the "([^"]*)" drop-?down menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-should-be-active-in-the-drop-down-menu

### When I hover over the "Save the draft" button

Point at a button or a link (the way a mouse does). When it has a tooltip, or opens a drop-down menu on hover, wait until that is shown and has stopped moving (its `shown` event and its animation).

```gherkin
When I hover over the "Save the draft" button
When I hover over the "Read the guide" link
When I hover over the "Preview" button
When I hover over the "Share" button
When we hover over the "Save the draft" button
```

Pattern: `/^(?:I |we )?hover over the "([^"]*)" (button|link)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/when-i-hover-over-the-button

### Then no tooltip should be shown

No tooltip, notification, dialog, side panel or drop-down menu is shown on the page, once those that were closing have finished (their `hidden` event and their transition).

```gherkin
Then no tooltip should be shown
Then no notification should be shown
Then no dialog should be shown
Then no side panel should be shown
Then no drop-down menu should be shown
```

Pattern: `/^no (tooltip|notification|dialog|side panel|drop-?down menu) should be shown$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-no-tooltip-should-be-shown

### When I wait for the transitions to finish

Wait until no component on the page is moving: no dialog, side panel, panel, tab, drop-down menu, notification, tooltip, slideshow, slider or lightbox between its start event and its end event or in a transition, no alert being dismissed, no filter running and no page being pushed by a side panel. For after a step of another kind (a webship-js click, a project's own step) that opens or closes a component.

```gherkin
When I wait for the transitions to finish
When we wait for the transitions to finish
And I wait for the transitions to finish
Given I wait for the transitions to finish
When wait for the transitions to finish
```

Pattern: `/^(?:I |we )?wait for the transitions to finish$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/when-i-wait-for-the-transitions-to-finish

### When I go to the next slide of the "Gallery" slideshow

Go to the next or the previous slide of a slideshow or a slider with its own arrow, and wait until the move has ended (`itemshown` and no moving class left). One still moving is let finish first. Without a name, the only one on the page.

```gherkin
When I go to the next slide of the "Gallery" slideshow
When I go to the previous slide of the "Gallery" slideshow
When I go to the next slide of the "Products" slider
When I go to the next slide of the slider
When we go to the previous slide of the "Gallery" carousel
```

Pattern: `/^(?:I |we )?go to the (next|previous) slide of the (?:"([^"]*)" )?(slideshow|slider|carousel)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/when-i-go-to-the-next-slide-of-the-slideshow

### When I go to slide 3 of the "Gallery" slideshow

Go to a slide by its number (the first is 1) with the dots or the numbers of its navigation, and wait until the move has ended. Without a name, the only one on the page.

```gherkin
When I go to slide 3 of the "Gallery" slideshow
When I go to slide 1 of the "Gallery" slideshow
When I go to slide 2 of the "Highlights" slideshow
When I go to slide 3 of the "Products" slider
When we go to slide 2 of the "Gallery" carousel
```

Pattern: `/^(?:I |we )?go to slide (\d+) of the (?:"([^"]*)" )?(slideshow|slider|carousel)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/when-i-go-to-slide-3-of-the-slideshow

### Then the "Gallery" slideshow should show slide 1 of 3

A slideshow or a slider shows a slide (counted from 1) out of a number of slides, once it has stopped moving: for a slideshow the slide on the screen, for a slider the first one on the screen. Without a name, the only one on the page.

```gherkin
Then the "Gallery" slideshow should show slide 1 of 3
Then the "Gallery" slideshow should show slide 2 of 3
Then the "Products" slider should show slide 2 of 6
Then the "Highlights" slideshow should show slide 1 of 2
Then the slider should show slide 1 of 6
```

Pattern: `/^the (?:"([^"]*)" )?(slideshow|slider|carousel) should show slide (\d+) of (\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-the-slideshow-should-show-slide-1-of-3

### Then the "Gallery" slideshow should show "The harbour at dawn"

A slideshow or a slider shows a text on the screen (a part of the text or the alternative text of the pictures of the slides on the screen), once it has stopped moving; with "not", it does not. Without a name, the only one on the page.

```gherkin
Then the "Gallery" slideshow should show "The harbour at dawn"
Then the "Gallery" slideshow should show "The market on Saturday"
Then the "Products" slider should show "Ruler"
Then the "Products" slider should not show "Stapler"
Then the "Highlights" slideshow should show "Free shipping this week"
```

Pattern: `/^the (?:"([^"]*)" )?(slideshow|slider|carousel) should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-the-slideshow-should-show

### Then the "Highlights" slideshow should move to the next slide by itself

A slideshow or a slider that plays by itself moves to its next slide without being touched: the step waits for its next move, for at most its interval (`autoplay-interval`, 7 seconds by default) and a little more, and checks it went one slide on. Without a name, the only one on the page. The pointer is moved off it first: it pauses while the pointer is over it.

```gherkin
Then the "Highlights" slideshow should move to the next slide by itself
And the "Highlights" slideshow should move to the next slide by itself
Then the "Highlights" carousel should move to the next slide by itself
But the "Highlights" slideshow should move to the next slide by itself
Then the "Highlights" slideshow should move to the next slide by itself
```

Pattern: `/^the (?:"([^"]*)" )?(slideshow|slider|carousel) should move to the next slide by itself$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-the-slideshow-should-move-to-the-next-slide-by-itself

### When I open the lightbox from the "The market on Saturday" picture

Open the lightbox from a picture or a link of a gallery, named by its caption, the alternative text of its picture or its text, and wait until the lightbox is open and its picture has stopped moving (`itemshown`: the lightbox sends `shown` while its picture still slides in).

```gherkin
When I open the lightbox from the "The market on Saturday" picture
When I open the lightbox from the "The harbour at dawn" picture
When I open the lightbox from the "The old bridge" link
When we open the lightbox from the "The garden in spring" picture
When I open the lightbox from the "The old bridge" picture
```

Pattern: `/^(?:I |we )?open the lightbox from the "([^"]*)" (picture|link)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/when-i-open-the-lightbox-from-the-picture

### When I go to the next picture of the lightbox

Go to the next or the previous picture of the open lightbox with its own arrow, and wait until the picture has stopped moving.

```gherkin
When I go to the next picture of the lightbox
When I go to the previous picture of the lightbox
When we go to the next picture of the lightbox
And I go to the next picture of the lightbox
When I go to the previous picture of the lightbox
```

Pattern: `/^(?:I |we )?go to the (next|previous) picture of the lightbox$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/when-i-go-to-the-next-picture-of-the-lightbox

### Then the lightbox should show picture 2 of 4

The open lightbox shows a picture (counted from 1) out of a number, once it has stopped moving.

```gherkin
Then the lightbox should show picture 2 of 4
Then the lightbox should show picture 3 of 4
Then the lightbox should show picture 1 of 4
And the lightbox should show picture 4 of 4
Then the lightbox should show picture 2 of 4
```

Pattern: `/^the lightbox should show picture (\d+) of (\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-the-lightbox-should-show-picture-2-of-4

### Then the lightbox should show "The market on Saturday"

The open lightbox shows a text (a part of its caption, or the alternative text of its picture), once its picture has stopped moving; with "not", it does not.

```gherkin
Then the lightbox should show "The market on Saturday"
Then the lightbox should show "The old bridge"
Then the lightbox should not show "The harbour at dawn"
And the lightbox should show "The garden in spring"
Then the lightbox should show "The harbour"
```

Pattern: `/^the lightbox should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-the-lightbox-should-show

### When I close the lightbox

Close the open lightbox with its close button, and wait until it has left the page.

```gherkin
When I close the lightbox
When we close the lightbox
And I close the lightbox
Then I close the lightbox
When I close the lightbox
```

Pattern: `/^(?:I |we )?close the lightbox$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/when-i-close-the-lightbox

### Then the lightbox should be shown

The lightbox is open with its picture done moving, or with "not" it is closed (it has left the page).

```gherkin
Then the lightbox should be shown
Then the lightbox should not be shown
And the lightbox should be shown
But the lightbox should not be shown
Then the lightbox should be shown
```

Pattern: `/^the lightbox should( not)? be shown$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uikit-step-definitions/then-the-lightbox-should-be-shown
