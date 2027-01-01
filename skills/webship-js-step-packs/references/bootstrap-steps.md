# @webship-js/bootstrap-steps

> Source: @webship-js/bootstrap-steps 2.0.3 (npm, MIT), https://github.com/webship/bootstrap-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I go to the next slide of the "Featured" carousel
- When I go to slide 3 of the "Featured" carousel
- Then the "Featured" carousel should show slide 1 of 3
- Then the "Featured" carousel should show "First slide label"
- Then the "Autoplay" carousel should move to the next slide by itself
- Then the list item "An active item" should be active
- Then the current page of the pagination should be "1"
- Then the "Previous" link of the pagination should be disabled
- Then the breadcrumb should read "Home > Library > Data"
- Then the "Inbox" button should show the badge "99+"
- Then the page should use the components script
- When I expand the "Accordion Item #2" panel
- Then the "Accordion Item #1" panel should be expanded
- When I expand the navigation bar
- Then the navigation bar should be collapsed
- Then the navigation bar should show its toggle button
- When I switch to the "Profile" tab
- Then the "Home" tab should be active
- Then I should see the alert "A simple primary alert"
- When I dismiss the alert "Holy guacamole!"
- Then the alert "Holy guacamole!" should be dismissible
- Then the "Draft saved" notification should hide by itself
- Then I should see a loading spinner
- When I wait for the loading spinner to disappear
- Then the "Quarter done" progress bar should be at 25%
- Then the "Upload" progress bar should reach 100%
- Then the "City" field should be shown as invalid
- Then the "City" field should show the message "Please provide a valid city."
- Then 5 fields should be shown as invalid
- When I open the "Modal title" dialog
- When I close the "Modal title" dialog
- When I press Escape in the "Modal title" dialog
- When I click outside the "Modal title" dialog
- Then the "Modal title" dialog should be shown
- Then the "Modal title" dialog should show "Woo-hoo, you're reading this text in a modal!"
- When I press "Save changes" in the "Modal title" dialog
- When I choose "Another action" from the "Dropdown button" drop-down menu
- Then "Active link" should be active in the "Item states" drop-down menu
- When I hover over the "Tooltip on top" button
- Then no tooltip should be shown
- When I wait for the transitions to finish

Cucumber step definitions for the components of any site that uses Bootstrap 5.3 (and 4.6 where the same step holds), a plugin for webship-js (Playwright and Cucumber): dialogs, side panels, drop-down menus, panels and accordions, tabs, the navigation bar, alerts, notifications, carousels, tooltips, popovers, form validation states, list groups, pagination, breadcrumbs, badges, spinners and progress bars, each step waiting on the component's own events and states, never on a fixed time.

- Install: `npm install --save-dev @webship-js/bootstrap-steps`
- npm: https://www.npmjs.com/package/@webship-js/bootstrap-steps
- Source: https://github.com/webship/bootstrap-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/bootstrap-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (41)

### When I go to the next slide of the "Featured" carousel

Go to the next or the previous slide of a carousel with its own control, and wait until the slide has ended (`slid` and no sliding class left). A carousel still sliding is let finish first. Without a name, the only carousel on the page.

```gherkin
When I go to the next slide of the "Featured" carousel
When I go to the previous slide of the "Featured" carousel
When I go to the next slide of the carousel
When I go to the next slide of the "Crossfade" carousel
When we go to the previous slide of the carousel
```

Pattern: `/^(?:I |we )?go to the (next|previous) slide of the (?:"([^"]*)" )?carousel$/`

### When I go to slide 3 of the "Featured" carousel

Go to a slide by its number (the first is 1) with the carousel's indicators, and wait until the slide has ended. Without a name, the only carousel on the page.

```gherkin
When I go to slide 3 of the "Featured" carousel
When I go to slide 1 of the "Featured" carousel
When I go to slide 2 of the carousel
When we go to slide 2 of the "Featured" carousel
When I go to slide 1 of the carousel
```

Pattern: `/^(?:I |we )?go to slide (\d+) of the (?:"([^"]*)" )?carousel$/`

### Then the "Featured" carousel should show slide 1 of 3

A carousel shows a slide (counted from 1) out of a number of slides, once it has stopped sliding. Without a name, the only carousel on the page.

```gherkin
Then the "Featured" carousel should show slide 1 of 3
Then the "Featured" carousel should show slide 2 of 3
Then the carousel should show slide 3 of 3
Then the "Crossfade" carousel should show slide 2 of 3
Then the "Autoplay" carousel should show slide 1 of 3
```

Pattern: `/^the (?:"([^"]*)" )?carousel should show slide (\d+) of (\d+)$/`

### Then the "Featured" carousel should show "First slide label"

The slide a carousel shows has a text (a part of its caption, its text or the alternative text of its image), once the carousel has stopped sliding; with "not", it does not. Without a name, the only carousel on the page.

```gherkin
Then the "Featured" carousel should show "First slide label"
Then the "Featured" carousel should show "Some representative placeholder content for the second slide."
Then the carousel should show "Third slide"
Then the "Crossfade" carousel should show "A green noon"
Then the "Featured" carousel should not show "Second slide label"
```

Pattern: `/^the (?:"([^"]*)" )?carousel should( not)? show "([^"]*)"$/`

### Then the "Autoplay" carousel should move to the next slide by itself

A carousel that plays by itself moves to its next slide without being touched: the step waits for its next `slid` event, for at most its interval (`data-bs-interval`, 5 seconds by default) and a little more, and checks it went one slide on. Without a name, the only carousel on the page. The pointer is moved off it first: a carousel pauses while the pointer is over it.

```gherkin
Then the "Autoplay" carousel should move to the next slide by itself
Then the carousel should move to the next slide by itself
And the "Autoplay" carousel should move to the next slide by itself
Then the "Featured" carousel should move to the next slide by itself
But the carousel should move to the next slide by itself
```

Pattern: `/^the (?:"([^"]*)" )?carousel should move to the next slide by itself$/`

### Then the list item "An active item" should be active

A list group item is active (`.active`, `aria-current`) or disabled (`.disabled`, `aria-disabled`, the `disabled` attribute), or not. The item is named by its text, without its badge.

```gherkin
Then the list item "An active item" should be active
Then the list item "A disabled item" should be disabled
Then the list item "A second item" should not be active
Then the list item "A second link item" should not be disabled
Then the list item "Account settings" should be active
```

Pattern: `/^the list item "([^"]*)" should( not)? be (active|disabled)$/`

### Then the current page of the pagination should be "1"

The current page of a pagination (its active item, `aria-current="page"`) or of a breadcrumb (its last, active item) is the one named. Without a name, the first pagination or breadcrumb on the page.

```gherkin
Then the current page of the pagination should be "1"
Then the current page of the "Archive pages" pagination should be "2"
Then the current page of the breadcrumb should be "Data"
Then the current page of the "Shop breadcrumb" breadcrumb should be "Garden chair"
Then the current page of the "Gallery pages" pagination should be "3"
```

Pattern: `/^the current page of the (?:"([^"]*)" )?(pagination|breadcrumb) should be "([^"]*)"$/`

### Then the "Previous" link of the pagination should be disabled

A link of a pagination is disabled (its item has the class `disabled`, or the link `aria-disabled="true"`, or it has no address), or with "not" can be followed. A link is named by its text or its aria-label ("Previous", "Next", "2"). Without a name, the first pagination on the page.

```gherkin
Then the "Previous" link of the pagination should be disabled
Then the "Next" link of the pagination should not be disabled
Then the "Next" link of the "Gallery pages" pagination should be disabled
Then the "Previous" link of the "Archive pages" pagination should not be disabled
Then the "2" link of the "Search results pages" pagination should not be disabled
```

Pattern: `/^the "([^"]*)" link of the (?:"([^"]*)" )?pagination should( not)? be disabled$/`

### Then the breadcrumb should read "Home > Library > Data"

A breadcrumb reads as a trail of items, from the first to the current page, with any of ">", "/", "›" or "»" between them in the step (the page draws its own divider with the style sheet). Without a name, the first breadcrumb on the page.

```gherkin
Then the breadcrumb should read "Home > Library > Data"
Then the "Shop breadcrumb" breadcrumb should read "Shop > Chairs > Garden chair"
Then the breadcrumb should read "Home / Library / Data"
Then the "breadcrumb" breadcrumb should read "Home › Library › Data"
Then the breadcrumb should read "Home » Library » Data"
```

Pattern: `/^the (?:"([^"]*)" )?breadcrumb should read "([^"]*)"$/`

### Then the "Inbox" button should show the badge "99+"

A button, a link, a heading, a list item or a tab shows a badge with a text (its visible text, not the words it has for screen readers only), or with "not" does not. The element is named by its own text, without the badge ("Inbox" for a button that reads "Inbox 99+").

```gherkin
Then the "Inbox" button should show the badge "99+"
Then the "Notifications" button should show the badge "4"
Then the "Example heading" heading should show the badge "New"
Then the "Inbox messages" list item should show the badge "14"
Then the "Archive" button should not show the badge "1"
```

Pattern: `/^the "([^"]*)" (button|link|heading|list item|tab) should( not)? show the badge "([^"]*)"$/`

### Then the page should use the components script

The page has loaded the script of the components (the one that opens dialogs and menus, slides carousels and fades notifications), at a version when one is named ("5.3" matches 5.3.9). When a component step finds nothing moving, this tells whether the script is there at all.

```gherkin
Then the page should use the components script
Then the page should use the components script at version "5.3"
Then the page should use the components script at version "4.6"
Then the page should use the components script at version "5"
And the page should use the components script at version "5.3.9"
```

Pattern: `/^the page should use the components script(?: at version "([^"]*)")?$/`

### When I expand the "Accordion Item #2" panel

Expand or collapse a panel: a collapse, an accordion item, any content a button or a link shows and hides. The step clicks the button or link the panel is named after when the panel is not already as wanted, then waits for `shown` / `hidden` and for its height (or width) transition to end. In an accordion, expanding an item collapses the one that was open, and the step waits for that too.

```gherkin
When I expand the "Accordion Item #2" panel
When I collapse the "Accordion Item #1" panel
When I expand the "Toggle details" panel
When I expand the "Toggle width collapse" panel
When we collapse the "Shipping address" panel
```

Pattern: `/^(?:I |we )?(expand|collapse) the "([^"]*)" panel$/`

### Then the "Accordion Item #1" panel should be expanded

A panel is expanded (all of its content shown, `shown` come and its transition over) or collapsed (hidden, `hidden` come and its transition over).

```gherkin
Then the "Accordion Item #1" panel should be expanded
Then the "Accordion Item #2" panel should be collapsed
Then the "Toggle both elements" panel should be expanded
Then the "Billing address" panel should be collapsed
Then the "Shipping address" panel should be expanded
```

Pattern: `/^the "([^"]*)" panel should be (expanded|collapsed)$/`

### When I expand the navigation bar

Expand or collapse a navigation bar with its toggle button, on a screen narrow enough for the bar to hide its links behind it, and wait until the links have finished sliding (`shown` / `hidden` and the end of `.collapsing`; a bar whose button opens a side panel waits for that panel). Without a name, the first navigation bar on the page. At a width where the bar shows its links, expanding does nothing and collapsing fails.

```gherkin
When I expand the navigation bar
When I collapse the navigation bar
When I expand the "Navbar" navigation bar
When I expand the "Offcanvas navbar" navigation bar
When we collapse the "Main" navigation bar
```

Pattern: `/^(?:I |we )?(expand|collapse) the (?:"([^"]*)" )?navigation bar$/`

### Then the navigation bar should be collapsed

A navigation bar is expanded (its links are shown: either it is wide enough to show them, or its toggle button has opened them and they have finished sliding) or collapsed (its toggle button is shown and its links are hidden). Without a name, the first navigation bar on the page.

```gherkin
Then the navigation bar should be collapsed
Then the navigation bar should be expanded
Then the "Navbar" navigation bar should be collapsed
Then the "Main" navigation bar should be expanded
Then the "Offcanvas navbar" navigation bar should be collapsed
```

Pattern: `/^the (?:"([^"]*)" )?navigation bar should be (expanded|collapsed)$/`

### Then the navigation bar should show its toggle button

A navigation bar shows its toggle button (the window is narrower than its breakpoint, so its links are behind the button), or does not (it shows its links). Without a name, the first navigation bar on the page.

```gherkin
Then the navigation bar should show its toggle button
Then the navigation bar should not show its toggle button
Then the "Navbar" navigation bar should show its toggle button
Then the "Main" navigation bar should not show its toggle button
Then the "Offcanvas navbar" navigation bar should show its toggle button
```

Pattern: `/^the (?:"([^"]*)" )?navigation bar should( not)? show its toggle button$/`

### When I switch to the "Profile" tab

Switch to a tab (a tab, a pill, an item of a list that works as tabs) by its label: click it and wait until it is active and its panel has faded in. The `shown` event of a tab comes before its panel has finished fading in, so the step waits for the panel too. A tab that is a link to another page (the tabs a server renders) is followed, and the new page is waited for.

```gherkin
When I switch to the "Profile" tab
When I switch to the "Specifications" tab
When I switch to the "Account settings" tab
When I switch to the "Contact" tab
When we switch to the "Reviews" tab
```

Pattern: `/^(?:I |we )?switch to the "([^"]*)" tab$/`

### Then the "Home" tab should be active

A tab is active (`.active`, `aria-selected`, its panel shown and done fading in) or not.

```gherkin
Then the "Home" tab should be active
Then the "Profile" tab should not be active
Then the "Disabled" tab should not be active
Then the "Overview" tab should be active
Then the "Getting started" tab should be active
```

Pattern: `/^the "([^"]*)" tab should( not)? be active$/`

### Then I should see the alert "A simple primary alert"

An alert is shown with a text (a part of it, compared without regard to letter case, white space and the kind of quote marks), of a kind when one is named: primary, secondary, success, danger (or error), warning, info, light, dark. With "not", no such alert is shown, once those being dismissed have gone. An alert the page adds after a click is waited for.

```gherkin
Then I should see the alert "A simple primary alert"
Then I should see a success alert "Well done!"
Then I should see the warning alert "Holy guacamole!"
Then I should not see the warning alert "Holy guacamole!"
Then we should see an error alert "A simple danger alert"
```

Pattern: `/^(?:I |we )?should( not)? see (?:the|an?) (?:(primary|secondary|success|danger|error|warning|info|light|dark) )?alert "([^"]*)"$/`

### When I dismiss the alert "Holy guacamole!"

Dismiss an alert with its close button, and wait until it has faded out and is removed from the page (`close` then `closed`, the alert gone).

```gherkin
When I dismiss the alert "Holy guacamole!"
When I dismiss the alert "Nice, you triggered this alert message!"
When I dismiss the alert "Our office is closed on Friday."
When we dismiss the alert "You should check in on some of those fields below."
When I dismiss the alert "Our office is closed"
```

Pattern: `/^(?:I |we )?dismiss the alert "([^"]*)"$/`

### Then the alert "Holy guacamole!" should be dismissible

An alert has a close button (`data-bs-dismiss="alert"`), or with "not" has none.

```gherkin
Then the alert "Holy guacamole!" should be dismissible
Then the alert "A simple primary alert" should not be dismissible
Then the alert "Well done!" should not be dismissible
Then the alert "Our office is closed on Friday." should be dismissible
Then the alert "Nice, you triggered this alert message!" should be dismissible
```

Pattern: `/^the alert "([^"]*)" should( not)? be dismissible$/`

### Then the "Draft saved" notification should hide by itself

A notification hides by itself after its delay: the step waits for its `hidden` event and its fade, for at most its delay (`data-bs-delay`; by default 5 seconds on version 5, half a second on version 4) and a little more. It fails at once for a notification whose automatic hiding is off (`data-bs-autohide="false"`).

```gherkin
Then the "Draft saved" notification should hide by itself
Then the "Reminder" notification should hide by itself
Then the "Settings saved" notification should hide by itself
And the "Draft saved" notification should hide by itself
But the "Reminder" notification should hide by itself
```

Pattern: `/^the "([^"]*)" notification should hide by itself$/`

### Then I should see a loading spinner

A loading spinner (`.spinner-border`, `.spinner-grow`) is shown on the page, or with "not" none is.

```gherkin
Then I should see a loading spinner
Then I should not see a loading spinner
Then we should see a loading spinner
And I should not see a loading spinner
But we should not see a loading spinner
```

Pattern: `/^(?:I |we )?should( not)? see a loading spinner$/`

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

### Then the "Quarter done" progress bar should be at 25%

A progress bar is at a value: the value it announces (`aria-valuenow` between its minimum and maximum) and the width a person sees agree, once the bar's width transition has ended. Without a name, the only progress bar on the page.

```gherkin
Then the "Quarter done" progress bar should be at 25%
Then the "Disk space" progress bar should be at 40%
Then the "Not started" progress bar should be at 0%
Then the progress bar should be at 100%
Then the "Upload" progress bar should be at 0%
```

Pattern: `/^the (?:"([^"]*)" )?progress bar should be at (\d+(?:\.\d+)?)%$/`

### Then the "Upload" progress bar should reach 100%

A progress bar reaches a value: the step waits, for at most 30 seconds, until it announces that value or more and its width, which follows with a transition, has caught up. Without a name, the only progress bar on the page.

```gherkin
Then the "Upload" progress bar should reach 100%
Then the "Upload" progress bar should reach 50%
Then the progress bar should reach 100%
And the "Upload" progress bar should reach 30%
Then the "Quarter done" progress bar should reach 25%
```

Pattern: `/^the (?:"([^"]*)" )?progress bar should reach (\d+(?:\.\d+)?)%$/`

### Then the "City" field should be shown as invalid

A field is shown as valid or invalid: a server marked it (`is-valid`, `is-invalid`), or the form was checked in the browser (`was-validated`) and the field is valid or not. The step waits for the state and for the field's transition to end.

```gherkin
Then the "City" field should be shown as invalid
Then the "First name" field should be shown as valid
Then the "Username" field should be shown as invalid
Then the "Agree to terms and conditions" field should be shown as invalid
Then the "State" field should be shown as valid
```

Pattern: `/^the "([^"]*)" field should be shown as (valid|invalid)$/`

### Then the "City" field should show the message "Please provide a valid city."

A field shows a message under it (or beside it, as a tooltip): its invalid or valid feedback, shown by the page because the field is in that state. The text is a part of the message, compared without regard to letter case and white space.

```gherkin
Then the "City" field should show the message "Please provide a valid city."
Then the "First name" field should show the message "Looks good!"
Then the "Username" field should show the feedback "Please choose a username."
Then the "Agree to terms and conditions" field should show the message "You must agree before submitting."
Then the "Zip" field should show the feedback "Please provide a valid zip."
```

Pattern: `/^the "([^"]*)" field should show the (?:message|feedback) "([^"]*)"$/`

### Then 5 fields should be shown as invalid

How many fields of the page are shown as invalid: a number, or "no". The step waits for the count.

```gherkin
Then 5 fields should be shown as invalid
Then no field should be shown as invalid
Then 1 field should be shown as invalid
Then no fields should be shown as invalid
Then 6 fields should be shown as invalid
```

Pattern: `/^(\d+|no) fields? should be shown as invalid$/`

### When I open the "Modal title" dialog

Open a dialog, a side panel or a drop-down menu, and wait until it is shown and has stopped moving: its `shown` event has come and its transition is over (a dialog fades and slides for about half a second; its `.show` class comes long before that). Without "with the ... button", the step clicks the button or link that opens it: for a dialog or a side panel, the first visible one that targets it; for a drop-down menu, the button it is named after. A component that is already shown is left as it is.

```gherkin
When I open the "Modal title" dialog
When I open the "New message to @fat" dialog with the "Open modal for @fat" button
When I open the "Offcanvas" side panel with the "Button with data-bs-target" button
When I open the "Dropdown button" drop-down menu
When we open the "Publish" dropdown menu
```

Pattern: `/^(?:I |we )?open the "([^"]*)" (dialog|side panel|drop-?down menu)(?: with the "([^"]*)" (button|link))?$/`

### When I close the "Modal title" dialog

Close a dialog, a side panel or a notification with its own close button (the × of its header first, else another button that dismisses it), or a drop-down menu with its button, and wait until it is closed and has stopped moving: `hidden`, its transition over, and for a dialog its backdrop gone. One that is already closed is left as it is.

```gherkin
When I close the "Modal title" dialog
When I close the "Offcanvas" side panel
When I close the "Sticky note" notification
When I close the "Dropdown button" drop-down menu
When we close the "Long content" dialog
```

Pattern: `/^(?:I |we )?close the "([^"]*)" (dialog|side panel|drop-?down menu|notification)$/`

### When I press Escape in the "Modal title" dialog

Press Escape with the keyboard focus in a dialog, a side panel or a drop-down menu (the step puts the focus there first when it is elsewhere, as a keyboard user's focus is), then wait for the component's answer: it closes (`hidden`), or it refuses (`hidePrevented`: a dialog whose keyboard option is off) and stops moving. Check what it did with "should be shown" or "should not be shown".

```gherkin
When I press Escape in the "Modal title" dialog
When I press Escape in the "Static backdrop" dialog
When I press Escape in the "Offcanvas" side panel
When I press Escape in the "Dropdown button" drop-down menu
When we press Escape in the "Manual close" dropdown menu
```

Pattern: `/^(?:I |we )?press Escape in the "([^"]*)" (dialog|side panel|drop-?down menu)$/`

### When I click outside the "Modal title" dialog

Click on the page outside a dialog, a side panel, a drop-down menu or a popover: on the backdrop when there is one, else on a part of the page that does nothing (never on a link, a button or a field). Then wait for the component's answer: it closes, it refuses (a static backdrop: `hidePrevented` and the dialog's short bounce) or it stays (a menu that closes only from inside, a popover that closes only from its button), and it stops moving.

```gherkin
When I click outside the "Modal title" dialog
When I click outside the "Static backdrop" dialog
When I click outside the "Offcanvas" side panel
When I click outside the "Clickable inside" drop-down menu
When we click outside the "Dismissible popover" popover
```

Pattern: `/^(?:I |we )?click outside the "([^"]*)" (dialog|side panel|drop-?down menu|popover)$/`

### Then the "Modal title" dialog should be shown

A dialog, a side panel, a drop-down menu, a notification, a tooltip or a popover is shown and has stopped moving (its `shown` event and its transition are over), or with "not" is closed and has stopped moving. A dialog, a side panel or a drop-down menu must be on the page for "not": a name that matches nothing proves nothing. A notification, a tooltip or a popover that is not on the page is not shown (they are often added when they open and removed when they close).

```gherkin
Then the "Modal title" dialog should be shown
Then the "Static backdrop" dialog should not be shown
Then the "Offcanvas" side panel should be shown
Then the "Dropdown button" drop-down menu should not be shown
Then the "Reminder" notification should be shown
Then the "Tooltip on top" tooltip should be shown
```

Pattern: `/^the "([^"]*)" (dialog|side panel|drop-?down menu|notification|tooltip|popover) should( not)? be shown$/`

### Then the "Modal title" dialog should show "Woo-hoo, you're reading this text in a modal!"

A component shows a text: a dialog, a side panel, a drop-down menu, a notification, a tooltip or a popover once it is shown, a panel once it is expanded, a tab's panel once the tab is active (the step waits for each, then for the text). With "not", the shown component does not show the text. The text is a part of what the component shows, compared without regard to letter case, white space and the kind of quote marks.

```gherkin
Then the "Modal title" dialog should show "Woo-hoo, you're reading this text in a modal!"
Then the "Reminder" notification should show "Hello, world! This is a toast message."
Then the "Accordion Item #2" panel should show "This is the second item's accordion body."
Then the "Profile" tab should show "This is some placeholder content the Profile tab's associated content."
Then the "Dropdown button" drop-down menu should not show "Separated link"
Then the "Popover title" popover should show "And here's some amazing content."
```

Pattern: `/^the "([^"]*)" (dialog|side panel|drop-?down menu|notification|tooltip|popover|panel|tab) should( not)? show "([^"]*)"$/`

### When I press "Save changes" in the "Modal title" dialog

Press a button or a link inside a dialog, a side panel, a notification or a popover, by its name, then wait until every component on the page has stopped moving: a button that closes the dialog has closed it (`hidden`, the backdrop gone), a button that opens another dialog has opened it.

```gherkin
When I press "Save changes" in the "Modal title" dialog
When I press "Open second modal" in the "Modal 1" dialog
When I press "Understood" in the "Static backdrop" dialog
When I press "Panel actions" in the "Offcanvas" side panel
When we press "Close" in the "Sticky note" notification
```

Pattern: `/^(?:I |we )?press "([^"]*)" in the "([^"]*)" (dialog|side panel|notification|popover)$/`

### When I choose "Another action" from the "Dropdown button" drop-down menu

Choose an item of a drop-down menu by its text: the menu is opened first when it is closed, the item is clicked, and the step waits until the menu has closed (when it closes on a choice) and every component has stopped moving. A link to another page is followed, and the new page is waited for.

```gherkin
When I choose "Another action" from the "Dropdown button" drop-down menu
When I choose "Medium" from the "Choose a size" drop-down menu
When I choose "Schedule" from the "Publish" drop-down menu
When I choose "Modal" from the "Overlays" drop-down menu
When we choose "Inside item" in the "Clickable inside" dropdown menu
```

Pattern: `/^(?:I |we )?choose "([^"]*)" (?:from|in) the "([^"]*)" drop-?down menu$/`

### Then "Active link" should be active in the "Item states" drop-down menu

An item of a drop-down menu is active (`.active`, `aria-current`) or disabled (`.disabled`, `aria-disabled`, the `disabled` attribute), or not. The menu does not need to be open.

```gherkin
Then "Active link" should be active in the "Item states" drop-down menu
Then "Disabled link" should be disabled in the "Item states" drop-down menu
Then "Regular link" should not be disabled in the "Item states" drop-down menu
Then "Modal" should be active in the "Overlays" drop-down menu
Then "Another link" should not be active in the "Item states" dropdown menu
```

Pattern: `/^"([^"]*)" should( not)? be (active|disabled) in the "([^"]*)" drop-?down menu$/`

### When I hover over the "Tooltip on top" button

Point at a button or a link (the way a mouse does). When it has a tooltip or a popover that opens on hover, wait until that is shown and has stopped moving (its `shown` event and its fade). A disabled button is reached through the wrapper that carries its tooltip.

```gherkin
When I hover over the "Tooltip on top" button
When I hover over the "inline links" link
When I hover over the "Disabled button" button
When I hover over the "Tooltip with HTML" button
When we hover over the "Tooltip on left" button
```

Pattern: `/^(?:I |we )?hover over the "([^"]*)" (button|link)$/`

### Then no tooltip should be shown

No tooltip, popover, notification, dialog, side panel or drop-down menu is shown on the page, once those that were closing have finished (their `hidden` event and their transition).

```gherkin
Then no tooltip should be shown
Then no popover should be shown
Then no notification should be shown
Then no dialog should be shown
Then no side panel should be shown
Then no drop-down menu should be shown
```

Pattern: `/^no (tooltip|popover|notification|dialog|side panel|drop-?down menu) should be shown$/`

### When I wait for the transitions to finish

Wait until no component on the page is moving: no dialog, side panel, panel, tab, drop-down menu, notification, tooltip, popover or carousel between its start event and its end event or in a transition, no alert being dismissed and no backdrop fading. For after a step of another kind (a webship-js click, a project's own step) that opens or closes a component.

```gherkin
When I wait for the transitions to finish
When we wait for the transitions to finish
And I wait for the transitions to finish
Given I wait for the transitions to finish
When wait for the transitions to finish
```

Pattern: `/^(?:I |we )?wait for the transitions to finish$/`
