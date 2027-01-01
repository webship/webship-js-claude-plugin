# Steps: dialog

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/dialog.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given I will accept the next dialog
- Given I will dismiss the next dialog
- Given I will accept the next dialog with "alice@example.com"
- Then the last dialog message should be "Are you sure?"
- Then the last dialog message should contain "Are you sure"
- Then the last dialog type should be "confirm"
- Given I accept all confirmation dialogs
- Given I do not accept any confirmation dialogs

8 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### Given I will accept the next dialog

Auto-accept the next native browser dialog (alert / confirm / prompt).

```gherkin
Given I will accept the next dialog
Given we will accept the next dialog
Given I will accept the next dialog
Given I will accept the next dialog
Given I will accept the next dialog
```

Pattern: `/^(I |we )*will accept the next dialog$/`

### Given I will dismiss the next dialog

Auto-dismiss the next native browser dialog.

```gherkin
Given I will dismiss the next dialog
Given we will dismiss the next dialog
Given I will dismiss the next dialog
Given I will dismiss the next dialog
Given I will dismiss the next dialog
```

Pattern: `/^(I |we )*will dismiss the next dialog$/`

### Given I will accept the next dialog with "alice@example.com"

Auto-accept the next prompt with the supplied text input.

```gherkin
Given I will accept the next dialog with "alice@example.com"
Given I will accept the next dialog with "Yes"
Given we will accept the next dialog with "Bug report"
Given I will accept the next dialog with "12345"
Given I will accept the next dialog with "https://example.com"
```

Pattern: `/^(I |we )*will accept the next dialog with "([^"]*)"$/`

### Then the last dialog message should be "Are you sure?"

Assert the most recently captured dialog message equals an expected value.

```gherkin
Then the last dialog message should be "Are you sure?"
Then the last dialog message should be "Delete this item?"
And the last dialog message should be "Leave site?"
Then the last dialog message should be "Save changes?"
When I press "Reset"
```

Pattern: `/^the last dialog message should be "([^"]*)"$/`

### Then the last dialog message should contain "Are you sure"

Assert the most recently captured dialog message contains an expected substring.

```gherkin
Then the last dialog message should contain "Are you sure"
Then the last dialog message should contain "delete"
And the last dialog message should contain "leave"
Then the last dialog message should contain "save"
When I click "Cancel order"
```

Pattern: `/^the last dialog message should contain "([^"]*)"$/`

### Then the last dialog type should be "confirm"

Assert the most recently captured dialog type matches one of `alert`, `confirm`, `prompt`, or `beforeunload`.

```gherkin
Then the last dialog type should be "confirm"
Then the last dialog type should be "alert"
And the last dialog type should be "prompt"
Then the last dialog type should be "beforeunload"
When I press "Reset password"
```

Pattern: `/^the last dialog type should be "([^"]*)"$/`

### Given I accept all confirmation dialogs

Auto-accept EVERY native browser dialog raised in this scenario.

```gherkin
Given I accept all confirmation dialogs
Given we accept all confirmation dialogs
And I accept all confirmation dialogs
Given I accept all confirmation dialogs
Given I accept all confirmation dialogs
```

Pattern: `/^(I |we )*accept all confirmation dialogs$/`

### Given I do not accept any confirmation dialogs

Auto-dismiss EVERY native browser dialog raised in this scenario.

```gherkin
Given I do not accept any confirmation dialogs
Given we do not accept any confirmation dialogs
And I do not accept any confirmation dialogs
Given I do not accept any confirmation dialogs
Given I do not accept any confirmation dialogs
```

Pattern: `/^(I |we )*do not accept any confirmation dialogs$/`
