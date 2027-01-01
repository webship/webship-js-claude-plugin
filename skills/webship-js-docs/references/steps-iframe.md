# Steps: iframe

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/iframe.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I switch to iframe "iframe.payment"
- When I switch to iframe with locator "iframe.payment"
- When I switch to the root document
- When I switch to the iframe with title "Payment"
- When I switch to the iframe with name "payment"
- When I click "Confirm" inside the iframe
- When I click "submit-btn" by attr inside the iframe
- When I fill in "card_number" with "4242 4242 4242 4242" inside the iframe
- Then I should see "Payment received" inside the iframe
- Then I should not see "Error" inside the iframe

10 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### When I switch to iframe "iframe.payment"

Switch the active scope to an iframe addressed by CSS selector.

```gherkin
When I switch to iframe "iframe.payment"
When I switch to the iframe "#stripe-frame"
And we switch to iframe "iframe[name=widget]"
When I switch to iframe ".captcha-frame"
When I switch to the iframe "iframe[src*=embed]"
```

Pattern: `/^(I |we )*switch to (the )?iframe "([^"]*)"$/`

### When I switch to iframe with locator "iframe.payment"

Switch the active scope to an iframe by Playwright frame-locator string.

```gherkin
When I switch to iframe with locator "iframe.payment"
When I switch to iframe with locator "#stripe-frame"
And I switch to iframe with locator "iframe[name=widget]"
When I switch to iframe with locator ".captcha-frame"
When I switch to iframe with locator "iframe[src*=embed]"
```

Pattern: `/^(I |we )*switch to iframe with locator "([^"]*)"$/`

### When I switch to the root document

Return the active scope to the top document (clear the iframe scope).

```gherkin
When I switch to the root document
When I switch to iframe ".captcha"
And we switch to the root document
When I switch to iframe "#payment"
When I switch to the root document
```

Pattern: `/^(I |we )*switch to the root document$/`

### When I switch to the iframe with title "Payment"

Switch the active scope to an iframe by its `title` attribute.

```gherkin
When I switch to the iframe with title "Payment"
When I switch to the iframe with title "Captcha"
And we switch to the iframe with title "Widget"
When I switch to the iframe with title "Embedded video"
When I switch to the iframe with title "Stripe checkout"
```

Pattern: `/^(I |we )*switch to the iframe with title "([^"]*)"$/`

### When I switch to the iframe with name "payment"

Switch the active scope to an iframe by its `name` attribute.

```gherkin
When I switch to the iframe with name "payment"
When I switch to the iframe with name "captcha"
And we switch to the iframe with name "widget"
When I switch to the iframe with name "embed"
When I switch to the iframe with name "stripe"
```

Pattern: `/^(I |we )*switch to the iframe with name "([^"]*)"$/`

### When I click "Confirm" inside the iframe

Click visible text inside the active iframe.

```gherkin
When I click "Confirm" inside the iframe
When I click "Cancel" inside the iframe
And we click "Continue" inside the iframe
When I click "OK" inside the iframe
When I click "Close" inside the iframe
```

Pattern: `/^(I |we )*click "([^"]*)" inside the iframe$/`

### When I click "submit-btn" by attr inside the iframe

Click an attribute-addressed element inside the active iframe.

```gherkin
When I click "submit-btn" by attr inside the iframe
When I click "cancel" by attr inside the iframe
And we click "continue" by attr inside the iframe
When I click "close" by attr inside the iframe
When I click "primary-cta" by attr inside the iframe
```

Pattern: `/^(I |we )*click "([^"]*)" by attr inside the iframe$/`

### When I fill in "card_number" with "4242 4242 4242 4242" inside the iframe

Fill a field inside the active iframe, found by the exact text of its label, by its placeholder, by its name or by its id, like the fill step of the page. A field that is not found within 5 seconds (the lookup length), or that is hidden, disabled or read-only, fails the step with what is wrong.

```gherkin
When I fill in "card_number" with "4242 4242 4242 4242" inside the iframe
When I fill in "cvv" with "123" inside the iframe
And we fill in "exp_date" with "12/30" inside the iframe
When I fill in "email" with "alice@example.com" inside the iframe
When I fill in "name" with "Alice" inside the iframe
When I fill in "Coupon code" with "SAVE10" inside the iframe
```

Pattern: `/^(I |we )*fill in "([^"]*)" with "([^"]*)" inside the iframe$/`

### Then I should see "Payment received" inside the iframe

Assert a text is inside the active iframe. The iframe's text is read the way `I should see` reads the page: letter case ignored, white space collapsed, a text inside an element as well as its whole text, the text of hidden elements included. Waits up to 5 seconds (the lookup length) for the text to come.

```gherkin
Then I should see "Payment received" inside the iframe
Then I should see "Welcome" inside the iframe
And I should see "Confirmed" inside the iframe
Then I should see "Email verified" inside the iframe
Then I should see "Subscribed" inside the iframe
```

Pattern: `/^I should see "([^"]*)" inside the iframe$/`

### Then I should not see "Error" inside the iframe

Assert a text is NOT inside the active iframe, read as `I should see "…" inside the iframe` reads it. Waits up to 5 seconds (the lookup length) for the text to go.

```gherkin
Then I should not see "Error" inside the iframe
Then I should not see "Declined" inside the iframe
And I should not see "Loading" inside the iframe
Then I should not see "Pending" inside the iframe
Then I should not see "Try again" inside the iframe
```

Pattern: `/^I should not see "([^"]*)" inside the iframe$/`
