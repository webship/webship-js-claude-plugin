# Steps: javascript

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/javascript.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

5 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### Then there should be no JavaScript errors

Assert that no JavaScript errors have been collected so far: uncaught errors and console.error. A console warning is not an error, even when warnings are captured.

```gherkin
Then there should be no JavaScript errors
And there should be no JavaScript errors
But there should be no JavaScript errors
Then there should be no JavaScript errors
Then there should be no JavaScript errors
```

Pattern: `/^there should be no JavaScript errors$/`

### Then there should be no JavaScript warnings

Assert that no JavaScript console warnings were collected. Requires 'warning' to be in the captured console levels (see worldParameters or WEBSHIP_JS_ERROR_LEVELS). The warnings are left out of the auto-report at scenario end; errors are still reported there.

```gherkin
Then there should be no JavaScript warnings
And there should be no JavaScript warnings
But there should be no JavaScript warnings
Then there should be no JavaScript warnings
Then there should be no JavaScript warnings
```

Pattern: `/^there should be no JavaScript warnings$/`

### Then JavaScript errors should not match "TypeError"

Assert that no collected JavaScript error message matches a regular expression. Useful when some noise is unavoidable but a specific bug pattern must never appear. A console message is read with the address it came from too ("<text> @ <address>"), so a pattern can name a resource. Like the other two checks, it handles the errors it read: the end-of-scenario report, in "fail" mode too, does not fail the scenario on the noise the step tolerated.

```gherkin
Then JavaScript errors should not match "TypeError"
Then JavaScript errors should not match "is not a function"
And JavaScript errors should not match "Cannot read property"
Then JavaScript errors should not match "ReferenceError: .* is not defined"
Then JavaScript errors should not match "Uncaught"
Then JavaScript errors should not match "@ https?://[^/]+/api/"
```

Pattern: `/^JavaScript errors should not match "([^"]*)"$/`

### When I clear the recorded JavaScript errors

Forget the JavaScript errors and warnings collected so far: the scenario starts over from here. Use it after a step that logs an error on purpose (a failure the scenario provokes and checks), so the checks that follow, and the report at the end of the scenario in every mode, read only what comes after it. A check made before it ("there should be no JavaScript errors", "JavaScript errors should not match") no longer covers what comes after: the end-of-scenario report reads it again.

```gherkin
When I clear the recorded JavaScript errors
Then ".error-banner" should be visible within 3 seconds
And we clear the recorded JavaScript errors
Given I am on "/checkout"
When I clear the recorded JavaScript errors
```

Pattern: `/^(I |we )*clear the recorded JavaScript errors$/`

### Then print JavaScript errors

Print the JavaScript errors collected so far. Diagnostic only — never asserts, never fails. Useful inside a scenario being debugged.

```gherkin
Then print JavaScript errors
And print JavaScript errors
But print JavaScript errors
Then print JavaScript errors
Then print JavaScript errors
```

Pattern: `/^print JavaScript errors$/`
