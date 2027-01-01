# Steps: web-first

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/web-first.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then "#dashboard" should be visible
- Then "#loading-spinner" should not be visible
- Then "#hero" should be in the viewport
- Then "#footer" should not be in the viewport
- Then ".product-card" should have a count of 12
- Then "h1" should have text "Welcome"
- Then "h1" should contain text "Welcome"
- Then "#email" should have value "alice@example.com"
- Then "#tab-1" should have attribute "aria-selected" with value "true"
- Then "#tab-1" should have class "is-active"
- When I click the "Sign in" button
- Then the "Save changes" button should be visible

12 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### Then "#dashboard" should be visible

Auto-retrying state assertion. Polls the live page until the matcher passes or the budget elapses. Default budget: the lookup length (5 s by default).

```gherkin
Then "#dashboard" should be visible
Then ".success-banner" should be visible within 10 seconds
And "[data-testid=signup-cta]" should be focused
Then "button.submit" should be enabled
Then "input#email" should be editable
```

Pattern: `/^"([^"]*)" should be (visible|hidden|attached|focused|enabled|disabled|editable)(?: within (\d+) seconds?)?$/`

### Then "#loading-spinner" should not be visible

Auto-retrying negated state assertion.

```gherkin
Then "#loading-spinner" should not be visible
Then ".error" should not be visible within 5 seconds
And "button.submit" should not be disabled
Then "input#email" should not be editable
Then "[data-testid=password]" should not be focused
```

Pattern: `/^"([^"]*)" should not be (visible|hidden|attached|focused|enabled|disabled|editable)(?: within (\d+) seconds?)?$/`

### Then "#hero" should be in the viewport

Assert an element's bounding box overlaps the visible viewport rectangle.

```gherkin
Then "#hero" should be in the viewport
Then "[data-testid=cta]" should be in the viewport within 3 seconds
When I scroll to the element "#footer"
Then "h1" should be in the viewport
Then ".banner" should be in the viewport
```

Pattern: `/^"([^"]*)" should be in the viewport(?: within (\d+) seconds?)?$/`

### Then "#footer" should not be in the viewport

Assert an element is OUTSIDE the visible viewport rectangle.

```gherkin
Then "#footer" should not be in the viewport
Then "[data-testid=hidden]" should not be in the viewport within 3 seconds
And ".off-screen" should not be in the viewport
Then "section.below-fold" should not be in the viewport
When I scroll to the top
```

Pattern: `/^"([^"]*)" should not be in the viewport(?: within (\d+) seconds?)?$/`

### Then ".product-card" should have a count of 12

Assert exactly N elements match a selector (auto-retry).

```gherkin
Then ".product-card" should have a count of 12
Then ".error" should have a count of 0 within 5 seconds
And "tr" should have a count of 21
Then "[data-testid=item]" should have a count of 5
Then ".feed-item" should have a count of 25 within 10 seconds
```

Pattern: `/^"([^"]*)" should have a count of (\d+)(?: within (\d+) seconds?)?$/`

### Then "h1" should have text "Welcome"

Assert an element's textContent equals an expected string (trimmed).

```gherkin
Then "h1" should have text "Welcome"
Then ".badge" should have text "12" within 3 seconds
And ".total" should have text "$99.00"
Then "[data-testid=subtitle]" should have text "Premium"
Then ".alert" should have text "Saved"
```

Pattern: `/^"([^"]*)" should have text "([^"]*)"(?: within (\d+) seconds?)?$/`

### Then "h1" should contain text "Welcome"

Assert an element's textContent contains an expected substring. Runs of whitespace are collapsed to one space and trimmed on both sides first, so markup that wraps a line still matches. Use `should have text` for the exact match.

```gherkin
Then "h1" should contain text "Welcome"
Then ".badge" should contain text "unread" within 3 seconds
And ".total" should contain text "$99"
Then "[data-testid=subtitle]" should contain text "Premium"
Then ".alert" should contain text "Saved"
```

Pattern: `/^"([^"]*)" should contain text "([^"]*)"(?: within (\d+) seconds?)?$/`

### Then "#email" should have value "alice@example.com"

Assert an input's `value` property equals an expected string.

```gherkin
Then "#email" should have value "alice@example.com"
Then "input[name=q]" should have value "laptops"
And "[data-testid=phone]" should have value "0790000000"
Then "#bio" should have value "" within 3 seconds
Then "select#country" should have value "JO"
```

Pattern: `/^"([^"]*)" should have value "([^"]*)"(?: within (\d+) seconds?)?$/`

### Then "#tab-1" should have attribute "aria-selected" with value "true"

Assert an element's attribute equals an expected value.

```gherkin
Then "#tab-1" should have attribute "aria-selected" with value "true"
Then "[data-testid=cta]" should have attribute "data-state" with value "open"
And "img.logo" should have attribute "alt" with value "Webship.co"
Then "a.signup" should have attribute "href" with value "/signup"
Then "input#email" should have attribute "type" with value "email"
```

Pattern: `/^"([^"]*)" should have attribute "([^"]*)" with value "([^"]*)"(?: within (\d+) seconds?)?$/`

### Then "#tab-1" should have class "is-active"

Assert an element's `class` attribute contains a class token.

```gherkin
Then "#tab-1" should have class "is-active"
Then ".modal" should have class "show" within 3 seconds
And ".dropdown" should have class "open"
Then "tr.row-1" should have class "selected"
Then "[data-testid=card]" should have class "highlighted"
```

Pattern: `/^"([^"]*)" should have class "([^"]*)"(?: within (\d+) seconds?)?$/`

### When I click the "Sign in" button

Click an element by its accessible role + name (Playwright `getByRole`).

```gherkin
When I click the "Sign in" button
When I click the "Profile" link
And we click the "Notifications" tab
When I click the "Subscribe" checkbox
When I click the "Premium" radio
```

Pattern: `/^(I |we )*click the "([^"]*)" (button|link|tab|menuitem|checkbox|radio|option)$/`

### Then the "Save changes" button should be visible

Assert a role-addressed element is visible, or not (auto-retry).

```gherkin
Then the "Save changes" button should be visible
Then the "Profile" link should be visible within 5 seconds
And the "Privacy" tab should be visible
Then the "I agree" checkbox should be visible
Then the "Premium" radio should be visible
Then the "Next" link should not be visible
```

Pattern: `/^the "([^"]*)" (button|link|tab|menuitem|checkbox|radio|option) should (not )?be visible(?: within (\d+) seconds?)?$/`
