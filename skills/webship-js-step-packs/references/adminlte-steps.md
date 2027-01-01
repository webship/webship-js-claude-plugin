# @webship-js/adminlte-steps

> Source: @webship-js/adminlte-steps 2.0.2 (npm, MIT), https://github.com/webship/adminlte-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I collapse the "Sales" card
- Then the "Sales" card should be collapsed
- Then the "Rainfall" card should be shown
- Then the "Sales" card should show "1,284 orders"
- When I open the contacts of the "Team chat" chat
- Then the contacts of the "Team chat" chat should be shown
- When I collapse the sidebar
- Then the sidebar should be expanded
- When I enter full screen
- Then the page should be in full screen
- When I switch the dashboard's color mode to "Dark"
- Then the dashboard's color mode should be "dark"
- Then the page should use the dashboard theme
- When I expand the "Reports" sidebar menu item
- Then the "Reports" sidebar menu item should be expanded
- Then the "Cards" sidebar menu item should be active

Cucumber step definitions for the components AdminLTE adds to Bootstrap, for any dashboard built on AdminLTE 4 (and 3.2 where the same step holds), a plugin for webship-js (Playwright and Cucumber): the sidebar and its toggle, the tree menu of the sidebar, a card's tools (collapse, maximize, remove), a chat's contacts pane, full screen and the color mode, each step waiting on the component's own classes, events and the end of its movement. Load it beside @webship-js/bootstrap-steps for the Bootstrap components inside the dashboard.

- Install: `npm install --save-dev @webship-js/adminlte-steps`
- npm: https://www.npmjs.com/package/@webship-js/adminlte-steps
- Source: https://github.com/webship/adminlte-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/adminlte-step-definitions
- Load it: add `'node_modules/@webship-js/adminlte-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (16)

### When I collapse the "Sales" card

Collapse, expand, maximize, restore or remove a card, named by its title, with its own tool in its header (the collapse, maximize or remove button AdminLTE's card widget answers to), and wait until the card has got there and stopped moving. What a person sees is the same on both versions: collapsed, only the card's header is shown; expanded, its body too; maximized, the card fills the window; restored, it is back in its place; removed, it is gone from view (AdminLTE 4 takes it off the page, 3.2 hides it). A card already in that state is left as it is; a card without that tool fails, saying so.

```gherkin
When I collapse the "Sales" card
When I expand the "Visitors" card
When I maximize the "Sales" card
When I restore the "Sales" card
When we remove the "Rainfall" card
```

Pattern: `/^(?:I |we )?(collapse|expand|maximize|restore|remove) the "([^"]*)" card$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adminlte-step-definitions/when-i-collapse-the-card

### Then the "Sales" card should be collapsed

A card, named by its title, is collapsed (only its header shown), expanded (its body shown) or maximized (filling the window), at rest. The same on both versions.

```gherkin
Then the "Sales" card should be collapsed
Then the "Sales" card should be expanded
Then the "Sales" card should be maximized
And the "Visitors" card should be collapsed
But the "Wind" card should be expanded
```

Pattern: `/^the "([^"]*)" card should be (collapsed|expanded|maximized)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adminlte-step-definitions/then-the-card-should-be-collapsed

### Then the "Rainfall" card should be shown

A card, named by its title, is shown, or with "not" is gone from view: taken off the page (AdminLTE 4's removal) or hidden (3.2's), at rest. A card that is not on the page at all is "not shown" too.

```gherkin
Then the "Rainfall" card should be shown
Then the "Rainfall" card should not be shown
Then the "Sales" card should be shown
And the "Wind" card should not be shown
But the "Notes" card should be shown
```

Pattern: `/^the "([^"]*)" card should( not)? be shown$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adminlte-step-definitions/then-the-card-should-be-shown

### Then the "Sales" card should show "1,284 orders"

A card, named by its title, shows a text (a part of its visible text, compared without regard to letter case, white space and the kind of quote marks), or with "not" does not: a collapsed card shows only its header.

```gherkin
Then the "Sales" card should show "1,284 orders"
Then the "Sales" card should not show "1,284 orders"
Then the "Rainfall" card should show "31 mm"
And the "Visitors" card should not show "9,310"
Then the "Team chat" card should show "The tide gauge is back online."
```

Pattern: `/^the "([^"]*)" card should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adminlte-step-definitions/then-the-card-should-show

### When I open the contacts of the "Team chat" chat

Open or close the contacts of a chat (AdminLTE's direct chat), named by its card's title, with its contacts button (data-lte-toggle="chat-pane" on 4, data-widget="chat-pane-toggle" on 3.2), and wait until the contacts pane has slid over the messages (or away) and stopped. The same on both versions.

```gherkin
When I open the contacts of the "Team chat" chat
When I close the contacts of the "Team chat" chat
When we open the contacts of the "Team chat" chat
When we close the contacts of the "Team chat" chat
When I open the contacts of the "team chat" chat
```

Pattern: `/^(?:I |we )?(open|close) the contacts of the "([^"]*)" chat$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adminlte-step-definitions/when-i-open-the-contacts-of-the-chat

### Then the contacts of the "Team chat" chat should be shown

The contacts of a chat (AdminLTE's direct chat), named by its card's title, are shown (the pane over the messages) or hidden, at rest. The same on both versions.

```gherkin
Then the contacts of the "Team chat" chat should be shown
Then the contacts of the "Team chat" chat should be hidden
And the contacts of the "Team chat" chat should be shown
But the contacts of the "Team chat" chat should be hidden
Then the contacts of the "team chat" chat should be hidden
```

Pattern: `/^the contacts of the "([^"]*)" chat should be (shown|hidden)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adminlte-step-definitions/then-the-contacts-of-the-chat-should-be-shown

### When I collapse the sidebar

Collapse or expand the sidebar with its toggle (the button of the top bar that AdminLTE's push menu answers to) and wait until it has slid to the end. On a narrow screen, where the open sidebar covers its toggle, it is collapsed the way a person does: with a click beside it, on the overlay over the page. On both versions a person sees the same: expanded, the sidebar at its full width with the labels of its menu; collapsed, the sidebar out of the window (AdminLTE 4, and 3.2 on a narrow screen) or reduced to its strip of icons (3.2 on a wide screen). A sidebar already in that state is left as it is.

```gherkin
When I collapse the sidebar
When I expand the sidebar
When we collapse the sidebar
When we expand the sidebar
And I expand the sidebar
```

Pattern: `/^(?:I |we )?(collapse|expand) the sidebar$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adminlte-step-definitions/when-i-collapse-the-sidebar

### Then the sidebar should be expanded

The sidebar is expanded (drawn at its full width inside the window, the labels of its menu shown) or collapsed (out of the window, or reduced to 3.2's strip of icons), and has stopped moving. The same on both versions; a narrow window starts with the sidebar collapsed.

```gherkin
Then the sidebar should be expanded
Then the sidebar should be collapsed
And the sidebar should be collapsed
But the sidebar should be expanded
Then the sidebar should be collapsed
```

Pattern: `/^the sidebar should be (expanded|collapsed)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adminlte-step-definitions/then-the-sidebar-should-be-expanded

### When I enter full screen

Enter or leave full screen with the page's own toggle (the button of the top bar AdminLTE's full screen plugin answers to), and wait until the browser is (or is no longer) in full screen. The same on both versions.

```gherkin
When I enter full screen
When I leave full screen
When we enter full screen
When we leave full screen
And I leave full screen
```

Pattern: `/^(?:I |we )?(enter|leave) full screen$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adminlte-step-definitions/when-i-enter-full-screen

### Then the page should be in full screen

The page is in full screen (with "not": it is not), waiting for the browser to get there.

```gherkin
Then the page should be in full screen
Then the page should not be in full screen
And the page should be in full screen
And the page should not be in full screen
But the page should not be in full screen
```

Pattern: `/^the page should( not)? be in full screen$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adminlte-step-definitions/then-the-page-should-be-in-full-screen

### When I switch the dashboard's color mode to "Dark"

AdminLTE 4 only (3.2 has no color mode switcher, and the step fails there with a hint, never passes quietly). Switch the color mode with the page's own switcher: the button whose label (or value) is the mode, "Light", "Dark" or "Auto", opened from its drop-down menu first when it is hidden there; then wait until the mode is applied (its button pressed, and for light or dark, the page drawn in it: data-bs-theme on the page) and the page's colours have finished moving to it (they change with a transition).

```gherkin
When I switch the dashboard's color mode to "Dark"
When I switch the dashboard's color mode to "Light"
When I switch the dashboard's color mode to "Auto"
When we switch the dashboard's color mode to "dark"
And I switch the dashboard's color mode to "Light"
```

Pattern: `/^(?:I |we )?switch the dashboard's color mode to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adminlte-step-definitions/when-i-switch-the-dashboard-s-color-mode-to

### Then the dashboard's color mode should be "dark"

AdminLTE 4 only (3.2 has no color modes: the step fails there with a hint). The page is drawn in a color mode, "light" or "dark" (data-bs-theme on the page, as AdminLTE 4's color mode module resolves it, "auto" included).

```gherkin
Then the dashboard's color mode should be "dark"
Then the dashboard's color mode should be "light"
And the dashboard's color mode should be "dark"
Then the dashboard's color mode should be "Dark"
But the dashboard's color mode should be "light"
```

Pattern: `/^the dashboard's color mode should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adminlte-step-definitions/then-the-dashboard-s-color-mode-should-be

### Then the page should use the dashboard theme

The page loads AdminLTE's style sheet, read from the address of each `<link rel="stylesheet">` the page has (the file the browser loads): the one whose banner names AdminLTE. With a version ("4", "4.10" or "4.10.4"), the banner's version starts with it. Fails with a hint when the page loads a style sheet that looks like AdminLTE's (its address says "adminlte") but whose banner a build stripped, since the version cannot be read then.

```gherkin
Then the page should use the dashboard theme
Then the page should use the dashboard theme at version "4"
Then the page should use the dashboard theme at version "4.10.4"
Then the page should use the dashboard theme at version "3.2"
And the page should use the dashboard theme at version "3.2.0"
```

Pattern: `/^the page should use the dashboard theme(?: at version "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adminlte-step-definitions/then-the-page-should-use-the-dashboard-theme

### When I expand the "Reports" sidebar menu item

Expand or collapse an item of the sidebar's tree menu, named by its label, with a click on it, and wait until its submenu has slid open (shown, the item marked open) or shut (hidden), and stopped. The same on both versions; on AdminLTE 4 the item's link also says aria-expanded "true" or "false", and the step waits for it. An item already in that state is left as it is; an item without a submenu fails, saying so.

```gherkin
When I expand the "Reports" sidebar menu item
When I collapse the "Reports" sidebar menu item
When I expand the "Settings" sidebar menu item
When we collapse the "Settings" sidebar menu item
When I expand the "reports" sidebar menu item
```

Pattern: `/^(?:I |we )?(expand|collapse) the "([^"]*)" sidebar menu item$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adminlte-step-definitions/when-i-expand-the-sidebar-menu-item

### Then the "Reports" sidebar menu item should be expanded

An item of the sidebar's tree menu is expanded (its submenu shown) or collapsed (its submenu hidden), at rest. The same on both versions; on AdminLTE 4, whose links carry aria-expanded, it must agree with what is drawn (3.2 sets no ARIA there, and only what is drawn decides).

```gherkin
Then the "Reports" sidebar menu item should be expanded
Then the "Reports" sidebar menu item should be collapsed
Then the "Settings" sidebar menu item should be collapsed
And the "Settings" sidebar menu item should be expanded
But the "Reports" sidebar menu item should be collapsed
```

Pattern: `/^the "([^"]*)" sidebar menu item should be (expanded|collapsed)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adminlte-step-definitions/then-the-sidebar-menu-item-should-be-expanded

### Then the "Cards" sidebar menu item should be active

An item of the sidebar's tree menu is active (its link has the class active: the page it leads to, or the item whose submenu holds it), or with "not" is not. The same on both versions.

```gherkin
Then the "Cards" sidebar menu item should be active
Then the "Dashboard" sidebar menu item should not be active
Then the "Reports" sidebar menu item should be active
And the "Dashboard" sidebar menu item should be active
But the "Components" sidebar menu item should not be active
```

Pattern: `/^the "([^"]*)" sidebar menu item should( not)? be active$/`

Docs: https://webship.co/docs/webship-js/2.0.x/adminlte-step-definitions/then-the-sidebar-menu-item-should-be-active
