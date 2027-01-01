# Steps: wait

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/wait.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I wait for 1 second
- When I wait for 1 second for AJAX to finish
- When I wait 1 second
- When I wait max of 1 second
- When I wait 1 minute
- When I wait max of 1 minute
- When I wait until the page is loaded
- When I wait for AJAX to finish
- When I wait for the modal to appear
- When I wait for "#dashboard" to appear
- When I wait for "#loading-spinner" to disappear
- When I wait for the text "Dashboard" to appear
- When I wait for the text "Loading…" to disappear
- When I wait until the URL contains "/dashboard"
- When I wait until the page title is "Dashboard - MyApp"
- When I wait until 5 elements match ".product-card"
- When I wait until at least 3 elements match ".item"
- When I wait until the network is idle
- When I wait until the page is interactive
- When I wait until pending timers settle
- Then eventually I should see "Done"

21 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### When I wait for 1 second

Wait UP TO N seconds for the page to settle. Returns early on idle.

```gherkin
When I wait for 1 second
When I wait for 5 seconds
And I wait for 3 seconds
When we wait for 2 seconds
And we wait for 10 seconds
When I press "Save"
```

Pattern: `/^(I |we )*wait for (\d+) seconds?$/`

### When I wait for 1 second for AJAX to finish

Wait UP TO N seconds for the page (and AJAX) to settle. Returns early.

```gherkin
When I wait for 1 second for AJAX to finish
When I wait for 3 seconds for AJAX to finish
And I wait for 5 seconds for AJAX to finish
When we wait for 2 seconds for AJAX to finish
When I press "Search"
```

Pattern: `/^(I |we )*wait for (\d+) seconds? for AJAX to finish$/`

### When I wait 1 second

Wait UP TO a number of seconds for the page to settle. A number with no unit is read as seconds.

```gherkin
When I wait 1 second
When I wait 5 seconds
When we wait 3s
And wait 2s
And wait 2 seconds
When we wait 1 second
```

Pattern: `/^(I |we )*wait (\d+)( second| seconds|s)?$/`

### When I wait max of 1 second

Wait UP TO a maximum number of seconds for the page to settle. A number with no unit is read as seconds.

```gherkin
When I wait max of 1 second
When I wait max of 5 seconds
When we wait max of 3s
And wait max of 2s
And wait max of 2 seconds
When we wait max of 1 second
```

Pattern: `/^(I |we )*wait max of (\d+)( second| seconds|s)?$/`

### When I wait 1 minute

Wait UP TO a number of minutes for the page to settle. The unit is required: a number with no unit is read as seconds.

```gherkin
When I wait 1 minute
When I wait 10 minutes
When we wait 1m
And wait 2m
And wait 2 minutes
```

Pattern: `/^(I |we )*wait (\d+)( minute| minutes|m)$/`

### When I wait max of 1 minute

Wait UP TO a maximum number of minutes for the page to settle. The unit is required: a number with no unit is read as seconds.

```gherkin
When I wait max of 1 minute
When I wait max of 10 minutes
When we wait max of 1m
And wait max of 2m
And wait max of 2 minutes
```

Pattern: `/^(I |we )*wait max of (\d+)( minute| minutes|m)$/`

### When I wait until the page is loaded

Wait until the page is loaded.

```gherkin
When I wait until the page is loaded
When we wait until the page is loaded
When wait until page loaded
And I wait until the page is loaded
When we wait until page is loaded
```

Pattern: `/^(I |we )*wait until( the)* page( is)* loaded*$/`

### When I wait for AJAX to finish

Wait for active XHR/fetch requests to complete. "AJAX" may be written in any letter case.

```gherkin
When I wait for AJAX to finish
And I wait for AJAX to finish
When we wait for AJAX to finish
And wait for AJAX to finish
When I wait for ajax to finish
```

Pattern: `/^(I |we )*wait for (?:AJAX|ajax|Ajax) to finish$/`

### When I wait for the modal to appear

Wait for a modal dialog to appear or disappear.

```gherkin
When I wait for the modal to appear
When I wait for the modal to disappear
When we wait for modal to appear
And I wait for the modal dialog to disappear
When we wait for the modal dialog to appear
```

Pattern: `/^(I |we )*wait for( the)* modal( dialog)* to (appear|disappear)$/`

### When I wait for "#dashboard" to appear

Wait until a CSS selector becomes visible. Returns the moment the matching element is on screen (display !== 'none', visibility !== 'hidden', has a non-zero box). This is the canonical "wait until X appears" probe.

```gherkin
When I wait for "#dashboard" to appear
When I wait for ".success-banner" to appear
And I wait for "[data-testid=user-list]" to appear
When we wait for ".modal.show" to appear
When I press "Save"
```

Pattern: `/^(I |we )*wait for "([^"]*)" to appear$/`

### When I wait for "#loading-spinner" to disappear

Wait until a CSS selector becomes hidden (display:none, visibility:hidden, detached, or zero-size).

```gherkin
When I wait for "#loading-spinner" to disappear
When I wait for ".overlay" to disappear
And I wait for ".modal.show" to disappear
When we wait for "[data-testid=skeleton]" to disappear
When I press "Submit"
```

Pattern: `/^(I |we )*wait for "([^"]*)" to disappear$/`

### When I wait for the text "Dashboard" to appear

Wait until visible text appears anywhere on the page.

```gherkin
When I wait for the text "Dashboard" to appear
When I wait for the text "Loading complete" to appear
And I wait for text "Welcome" to appear
When we wait for the text "Order #1234" to appear
When I press "Submit"
```

Pattern: `/^(I |we )*wait for( the)* text "([^"]*)" to appear$/`

### When I wait for the text "Loading…" to disappear

Wait until visible text is gone from the page.

```gherkin
When I wait for the text "Loading…" to disappear
When I wait for the text "Saving" to disappear
And I wait for text "Pending" to disappear
When we wait for the text "Connecting" to disappear
When I press "Submit"
```

Pattern: `/^(I |we )*wait for( the)* text "([^"]*)" to disappear$/`

### When I wait until the URL contains "/dashboard"

Wait until the current URL contains a fragment.

```gherkin
When I wait until the URL contains "/dashboard"
When I wait until the URL contains "?step=2"
And I wait until the URL contains "#confirmation"
When we wait until the URL contains "/orders/"
When I follow "Sign in"
```

Pattern: `/^(I |we )*wait until( the)* URL contains "([^"]*)"$/`

### When I wait until the page title is "Dashboard - MyApp"

Wait until `document.title` equals (`is`) or contains the given value.

```gherkin
When I wait until the page title is "Dashboard - MyApp"
When I wait until the page title contains "Dashboard"
And I wait until the page title contains "(3 unread)"
When we wait until the page title is "Order Placed"
When I follow "Inbox"
```

Pattern: `/^(I |we )*wait until( the)* page title (is|contains) "([^"]*)"$/`

### When I wait until 5 elements match ".product-card"

Wait until exactly N elements match a CSS selector.

```gherkin
When I wait until 5 elements match ".product-card"
When I wait until 0 elements match ".loading-skeleton"
And I wait until 1 element matches ".active-row"
When we wait until 10 elements match "tr.user"
When I press "Load more"
```

Pattern: `/^(I |we )*wait until (\d+) elements? match(?:es)? "([^"]*)"$/`

### When I wait until at least 3 elements match ".item"

Wait until at least N elements match a CSS selector.

```gherkin
When I wait until at least 3 elements match ".item"
When I wait until at least 1 element matches ".notification"
And I wait until at least 10 elements match ".feed-item"
When we wait until at least 5 elements match "tr"
When I scroll to the bottom
```

Pattern: `/^(I |we )*wait until at least (\d+) elements? match(?:es)? "([^"]*)"$/`

### When I wait until the network is idle

Wait until the network goes quiet (full smart settle, for the step length: `worldParameters.timeouts.step`, 10 s by default).

```gherkin
When I wait until the network is idle
And I wait until requests are complete
When we wait until network goes quiet
When I press "Search"
When I press "Refresh"
```

Pattern: `/^(I |we )*wait until (the network is idle|requests are complete|network goes quiet)$/`

### When I wait until the page is interactive

Wait until the page is interactive (DOMContentLoaded + body attached).

```gherkin
When I wait until the page is interactive
Given I am on "/heavy-page"
And I wait until the page is interactive
When we wait until the page is interactive
Given I am on "/spa"
```

Pattern: `/^(I |we )*wait until( the)* page is interactive$/`

### When I wait until pending timers settle

Wait until every tracked `setTimeout` callback due within the step's 10 seconds has fired. A timer due later (an hourly update check, a session timeout) is not waited for: it would only use up the budget.

```gherkin
When I wait until pending timers settle
When I press "Close"
And I wait until pending timers settle
When we wait until pending timers settle
When I press "Toast"
```

Pattern: `/^(I |we )*wait until pending timers settle$/`

### Then eventually I should see "Done"

Text assertion that waits longer: `I should see` with a budget of its own, the step length (`worldParameters.timeouts.step`, 10 seconds by default) unless the step says "within N seconds".

```gherkin
Then eventually I should see "Done"
Then eventually I should see "Loaded" within 5 seconds
And eventually we should see "Saved"
Then eventually I should see "Order Confirmed" within 30 seconds
When I press "Submit"
```

Pattern: `/^eventually (I |we )*should see "([^"]*)"(?: within (\d+) seconds?)?$/`
