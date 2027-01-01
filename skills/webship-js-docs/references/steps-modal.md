# Steps: modal

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/modal.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then I should see a modal
- Then I should see a modal with title "Confirm Action"
- Then I should see a "confirmation-modal" modal
- Then I should see "Are you sure?" in the modal
- Then the modal should contain "Welcome modal text"
- Then the modal should not contain "Goodbye"
- When I click "Confirm" in the modal
- When I click on "#close-btn" in the modal
- When I close the modal

9 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### Then I should see a modal

Assert that a modal dialog is visible or not visible on the page.

```gherkin
Then I should see a modal
Then I should see the modal
Then we should see a modal dialog
Then I should not see a modal
Then I should not see the modal dialog
```

Pattern: `/^(I |we )*should( not)* see (a |the )*modal( dialog)*$/`

### Then I should see a modal with title "Confirm Action"

Assert that a modal dialog with a given title is visible or not visible. Only an open modal counts, and the step waits for the lookup length of the configuration for it to show, or to close.

```gherkin
Then I should see a modal with title "Confirm Action"
Then I should see the modal with title "Welcome"
Then we should see a modal with title "Welcome Message"
Then I should not see a modal with title "Error"
Then I should not see the modal with title "Validation Error"
```

Pattern: `/^(I |we )*should( not)* see (a |the )*modal with title "([^"]*)?"$/`

### Then I should see a "confirmation-modal" modal

Assert that a specific modal by id/class/data-modal is visible or not.

```gherkin
Then I should see a "confirmation-modal" modal
Then I should see the "#delete-modal" modal
Then we should see a "settings-modal" modal
Then I should not see a "error-modal" modal
Then I should not see the "#success-modal" modal
```

Pattern: `/^(I |we )*should( not)* see (a |the )*"([^"]*)?" modal$/`

### Then I should see "Are you sure?" in the modal

Assert that the open modal contains or does not contain specific text. Only a visible modal is read (closed dialogs kept in the page are not), and the step waits for the lookup length of the configuration (`worldParameters.timeouts.lookup`) for the text to show, or to go.

```gherkin
Then I should see "Are you sure?" in the modal
Then I should see "Delete this item" in the modal
Then we should see "Confirmation required" in the modal dialog
Then I should not see "Error occurred" in the modal
Then we should not see "Loading" in the modal dialog
```

Pattern: `/^(I |we )*should( not)* see "([^"]*)?" in( the)* modal( dialog)*$/`

### Then the modal should contain "Welcome modal text"

Assert that the modal contains the given text (alternate phrasing).

```gherkin
Then the modal should contain "Welcome modal text"
Then the modal should contain "Are you sure"
And the modal should contain "Order #1234"
When I press "Show details"
Given I am on "/dashboard"
```

Pattern: `'the modal should contain {string}'`

### Then the modal should not contain "Goodbye"

Assert that the modal does NOT contain the given text.

```gherkin
Then the modal should not contain "Goodbye"
Then the modal should not contain "Error"
And the modal should not contain "Payment failed"
When I close the modal
When I press "Refresh"
```

Pattern: `'the modal should not contain {string}'`

### When I click "Confirm" in the modal

Click a button or link inside a modal dialog by its visible text.

```gherkin
When I click "Confirm" in the modal
When I click "Cancel" in the modal dialog
When we click "OK" button in the modal
And I click "Close" in the modal
When we click "Save changes" in the modal dialog
```

Pattern: `/^(I |we )*click "([^"]*)?"( button)* in( the)* modal( dialog)*$/`

### When I click on "#close-btn" in the modal

Click a CSS-selector-addressed element inside the active modal.

```gherkin
When I click on "#close-btn" in the modal
When I click on ".confirm-delete" in the modal
And I click on "[data-testid=accept]" in the modal
When I click on "button[aria-label=Close]" in the modal
When I press "Open settings"
```

Pattern: `/^(I |we )*click on "([^"]*)" in the modal$/`

### When I close the modal

Close or dismiss a modal dialog (uses close button, or Escape fallback). When no modal is open within 5 seconds (the lookup length), the step fails with "No modal is open".

```gherkin
When I close the modal
When I dismiss the modal dialog
When we close the modal
And I dismiss the modal
When we dismiss the modal dialog
```

Pattern: `/^(I |we )*(close|dismiss)( the)* modal( dialog)*$/`
