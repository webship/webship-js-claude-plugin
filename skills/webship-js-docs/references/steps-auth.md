# Steps: auth

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/auth.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

3 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### When I save the auth state to "tests/auth/admin.json"

Save the current browser context's cookies + localStorage to a JSON file.

```gherkin
When I save the auth state to "tests/auth/admin.json"
Given I am on "/login"
When I save the auth state to "tests/auth/editor.json"
When we save the auth state to "tests/auth/customer.json"
When I save the auth state to "/tmp/admin-state.json"
```

Pattern: `/^(I |we )*save the auth state to "([^"]*)"$/`

### Given I restore the auth state from "tests/auth/admin.json"

Restore cookies + localStorage from a previously saved JSON file.

```gherkin
Given I restore the auth state from "tests/auth/admin.json"
Given I restore the auth state from "tests/auth/editor.json"
Given I restore the auth state from "tests/auth/customer.json"
Given we restore the auth state from "tests/auth/admin.json"
Given I restore the auth state from "tests/auth/admin.json"
```

Pattern: `/^(I |we )*restore the auth state from "([^"]*)"$/`

### Given I clear the auth state

Clear cookies and localStorage / sessionStorage for the current context.

```gherkin
Given I clear the auth state
Given I restore the auth state from "tests/auth/admin.json"
Given we clear the auth state
When I press "Logout"
Given I clear the auth state
```

Pattern: `/^(I |we )*clear the auth state$/`
