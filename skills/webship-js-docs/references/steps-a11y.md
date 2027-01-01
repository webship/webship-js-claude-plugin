# Steps: a11y

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/a11y.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then every image should have an alt attribute
- Then every form field should have an accessible label
- Then the page should have a main landmark
- Then the page should have a navigation landmark
- Then the page should have exactly one h1
- Then the focused element should match "#email"
- Then the focused element should be labeled "Email"
- Then the page should declare a language
- Then the page language should be "en"
- Then the heading hierarchy should be valid
- Then the page should have a skip link
- Then every button should have an accessible name
- Then every link should have an accessible name
- Then no element should have a positive tabindex
- Then every ARIA reference should resolve
- Then every ARIA role should be valid
- Then required fields should be consistently marked
- Then the page should have a title
- Then user zoom should be allowed
- Then the page should pass an accessibility audit
- Then the page should have no critical accessibility violations
- Then the page should have no accessibility violations
- Then the element "main" should not violate the accessibility rule "color-contrast"
- Then the element "main" should pass an accessibility audit
- Then the page should pass an accessibility audit excluding "iframe.payment"
- Then the page should not violate the accessibility rule "color-contrast"
- Then I print accessibility violations
- Then the page should pass the accessibility rules "image-alt, label"
- Then the page should pass the full accessibility check
- Then I print the full accessibility check

30 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### Then every image should have an alt attribute

Assert every <img> on the page has an `alt` attribute.

```gherkin
Then every image should have an alt attribute
And every image should have an alt attribute
Given I am on "/photos"
When I scroll to the bottom
When I follow "Gallery"
```

Pattern: `/^every image should have an alt attribute$/`

### Then every form field should have an accessible label

Assert every form input/select/textarea has an accessible name.

```gherkin
Then every form field should have an accessible label
Given I am on "/register"
When I press "Open settings"
And every form field should have an accessible label
Then the page should have a main landmark
```

Pattern: `/^every form field should have an accessible label$/`

### Then the page should have a main landmark

Assert the page has a primary `<main>` (or `[role="main"]`) landmark.

```gherkin
Then the page should have a main landmark
Given I am on "/about"
When I follow "Pricing"
And the page should have a main landmark
Then the page should have a navigation landmark
```

Pattern: `/^the page should have a main landmark$/`

### Then the page should have a navigation landmark

Assert the page has at least one navigation landmark.

```gherkin
Then the page should have a navigation landmark
Given I am on the homepage
Given I am on "/admin"
And the page should have a navigation landmark
Then the page should have exactly one h1
```

Pattern: `/^the page should have a navigation landmark$/`

### Then the page should have exactly one h1

Assert the page has exactly one `<h1>`.

```gherkin
Then the page should have exactly one h1
Given I am on the homepage
When I follow "About"
And the page should have exactly one h1
Then the page should have a main landmark
```

Pattern: `/^the page should have exactly one h1$/`

### Then the focused element should match "#email"

Assert the currently focused element matches a CSS selector.

```gherkin
Then the focused element should match "#email"
When I press the key "Tab"
When I press the key "Tab"
When I focus on the element "#search"
When I follow "Skip to main content"
```

Pattern: `/^the focused element should match "([^"]*)"$/`

### Then the focused element should be labeled "Email"

Assert the currently focused element's accessible name contains text.

```gherkin
Then the focused element should be labeled "Email"
When I press the key "Tab"
When I press the key "Tab"
When I press the key "Tab"
When I focus on the element "#agree"
```

Pattern: `/^the focused element should be labeled "([^"]*)"$/`

### Then the page should declare a language

Assert the document has a `lang` attribute on `<html>`.

```gherkin
Then the page should declare a language
Given I am on the homepage
When I follow "About"
And the page should declare a language
Then the page should have a main landmark
```

Pattern: `/^the page should declare a language$/`

### Then the page language should be "en"

Assert the document `lang` equals an expected value.

```gherkin
Then the page language should be "en"
Given I am on the homepage
When I follow "Français"
When I follow "العربية"
And the page language should be "en-US"
```

Pattern: `/^the page language should be "([^"]*)"$/`

### Then the heading hierarchy should be valid

Assert headings appear in non-skipping order (h1 → h2 → h3 — never h1 → h3). Required by WCAG 1.3.1 / 2.4.6 for screen-reader navigation.

```gherkin
Then the heading hierarchy should be valid
Given I am on the homepage
When I follow "About"
And the heading hierarchy should be valid
Then the page should have exactly one h1
```

Pattern: `/^the heading hierarchy should be valid$/`

### Then the page should have a skip link

Assert the page exposes a skip-link as the first focusable element. WCAG 2.4.1 requires a mechanism to bypass repeated content blocks.

```gherkin
Then the page should have a skip link
Given I am on the homepage
When I press the key "Tab"
Then the page should have a skip link
When I follow "About"
```

Pattern: `/^the page should have a skip link$/`

### Then every button should have an accessible name

Assert every <button> / role="button" has an accessible name (visible text, aria-label, or aria-labelledby).

```gherkin
Then every button should have an accessible name
Given I am on the homepage
When I am on "/checkout"
And every button should have an accessible name
Then every button should have an accessible name
```

Pattern: `/^every button should have an accessible name$/`

### Then every link should have an accessible name

Assert every <a> has an accessible name.

```gherkin
Then every link should have an accessible name
Given I am on the homepage
When I am on "/blog"
And every link should have an accessible name
Then every button should have an accessible name
```

Pattern: `/^every link should have an accessible name$/`

### Then no element should have a positive tabindex

Assert NO interactive element uses a positive `tabindex`. Positive values break natural focus order — WCAG 2.4.3 violation in practice.

```gherkin
Then no element should have a positive tabindex
Given I am on the homepage
When I am on "/form"
And no element should have a positive tabindex
Then no element should have a positive tabindex
```

Pattern: `/^no element should have a positive tabindex$/`

### Then every ARIA reference should resolve

Assert every `aria-labelledby` / `aria-describedby` / `aria-controls` / `aria-owns` references an existing element id.

```gherkin
Then every ARIA reference should resolve
Given I am on the homepage
When I am on "/dashboard"
And every ARIA reference should resolve
Then every ARIA reference should resolve
```

Pattern: `/^every ARIA reference should resolve$/`

### Then every ARIA role should be valid

Assert no element uses an invalid ARIA role. Reference: WAI-ARIA 1.2.

```gherkin
Then every ARIA role should be valid
Given I am on the homepage
When I am on "/dashboard"
And every ARIA role should be valid
Then every ARIA role should be valid
```

Pattern: `/^every ARIA role should be valid$/`

### Then required fields should be consistently marked

Assert every form field exposing `aria-required="true"` is also marked with the native `required` attribute (or vice versa). Mismatch confuses assistive tech.

```gherkin
Then required fields should be consistently marked
Given I am on "/signup"
When I am on "/checkout"
And required fields should be consistently marked
Then every form field should have an accessible label
```

Pattern: `/^required fields should be consistently marked$/`

### Then the page should have a title

Assert the document has a non-empty `<title>`. WCAG 2.4.2.

```gherkin
Then the page should have a title
Given I am on the homepage
When I am on "/about"
And the page should have a title
Then the page should have a title
```

Pattern: `/^the page should have a title$/`

### Then user zoom should be allowed

Assert the viewport meta tag does not disable user-scaling (`user-scalable=no`, or a `maximum-scale` below 2). WCAG 1.4.4 / 1.4.10.

```gherkin
Then user zoom should be allowed
Given I am on the homepage
When I am on "/article"
And user zoom should be allowed
Then user zoom should be allowed
```

Pattern: `/^user zoom should be allowed$/`

### Then the page should pass an accessibility audit

Run an axe-core audit and assert ZERO violations across the supplied WCAG level. Defaults to AA — the level mandated by most accessibility laws.

```gherkin
Then the page should pass an accessibility audit
Then the page should pass an accessibility audit at level "A"
Then the page should pass an accessibility audit at level "AA"
And the page should pass an accessibility audit at level "AAA"
When I am on "/dashboard"
```

Pattern: `/^the page should pass an accessibility audit(?: at level "(A|AA|AAA)")?$/`

### Then the page should have no critical accessibility violations

Assert NO axe violations at the given impact or worse. Levels, lowest first: `minor`, `moderate`, `serious`, `critical`. `serious` also fails on a critical violation, and `minor` on any violation.

```gherkin
Then the page should have no critical accessibility violations
Then the page should have no serious accessibility violations
And the page should have no moderate accessibility violations
When I am on "/checkout"
Then the page should have no critical accessibility violations
```

Pattern: `/^the page should have no (critical|serious|moderate|minor) accessibility violations$/`

### Then the page should have no accessibility violations

Assert axe finds no violations at all, whatever their impact.

```gherkin
Then the page should have no accessibility violations
Given I am on the homepage
When I follow "Pricing"
And the page should have no accessibility violations
Then the page should have no accessibility violations
```

Pattern: `/^the page should have no accessibility violations$/`

### Then the element "main" should not violate the accessibility rule "color-contrast"

Assert a specific axe rule does not fire inside one subtree. Use when a rule is clean in your own component but not yet across the whole page.

```gherkin
Then the element "main" should not violate the accessibility rule "color-contrast"
Then the element "#checkout" should not violate the accessibility rule "label"
And the element ".card" should not violate the accessibility rule "heading-order"
Then the element "footer" should not violate the accessibility rule "link-name"
Then the element "[data-testid=nav]" should not violate the accessibility rule "landmark-unique"
```

Pattern: `/^the element "([^"]*)" should not violate the accessibility rule "([^"]*)"$/`

### Then the element "main" should pass an accessibility audit

Audit ONLY the subtree under a CSS selector. Use when third-party widgets are known-bad and you only want to gate your own components.

```gherkin
Then the element "main" should pass an accessibility audit
Then the element "#checkout-form" should pass an accessibility audit
And the element ".product-card" should pass an accessibility audit
Then the element "#dashboard-widget" should pass an accessibility audit
Then the element "[data-testid=signup]" should pass an accessibility audit
```

Pattern: `/^the element "([^"]*)" should pass an accessibility audit$/`

### Then the page should pass an accessibility audit excluding "iframe.payment"

Audit the page but EXCLUDE the subtree under a CSS selector. Skip known-bad embedded content (third-party iframes, legacy widgets, ads).

```gherkin
Then the page should pass an accessibility audit excluding "iframe.payment"
Then the page should pass an accessibility audit excluding "#chat-widget"
And the page should pass an accessibility audit excluding ".legacy-banner"
Then the page should pass an accessibility audit excluding "[data-third-party]"
Then the page should pass an accessibility audit excluding ".ads"
```

Pattern: `/^the page should pass an accessibility audit excluding "([^"]*)"$/`

### Then the page should not violate the accessibility rule "color-contrast"

Assert a specific axe rule does not fire. Use for fine-grained gates — e.g. ensure color-contrast is fixed even if other rules still red.

```gherkin
Then the page should not violate the accessibility rule "color-contrast"
Then the page should not violate the accessibility rule "image-alt"
And the page should not violate the accessibility rule "label"
Then the page should not violate the accessibility rule "link-name"
Then the page should not violate the accessibility rule "heading-order"
```

Pattern: `/^the page should not violate the accessibility rule "([^"]*)"$/`

### Then I print accessibility violations

Print every axe violation to stdout (debug aid), and attach the same text to the step, so the JSON report and the HTML report show it too.

```gherkin
Then I print accessibility violations
When I am on "/checkout"
And we print accessibility violations
Then I print accessibility violations
When I follow "Pricing"
```

Pattern: `/^(I |we )*print accessibility violations$/`

### Then the page should pass the accessibility rules "image-alt, label"

Assert axe finds zero violations of an exact list of rules. Use for smoke-test gating: pin the small list of rules you absolutely require to pass, run them on every page.

```gherkin
Then the page should pass the accessibility rules "image-alt, label"
Then the page should pass the accessibility rules "color-contrast"
And the page should pass the accessibility rules "button-name, link-name"
Then the page should pass the accessibility rules "landmark-one-main, region"
Then the page should pass the accessibility rules "aria-valid-attr, aria-valid-attr-value"
```

Pattern: `/^the page should pass the accessibility rules "([^"]*)"$/`

### Then the page should pass the full accessibility check

Run the whole accessibility check on the current page in one step: an axe audit at the given level (AA by default), plus every structural check in this file. A finding axe already named is not repeated. Reports every failure at once rather than stopping at the first.

```gherkin
Then the page should pass the full accessibility check
Then the page should pass the full accessibility check at level "AA"
And the page should pass the full accessibility check at level "A"
When I go to "/news"
Given I am an anonymous user
```

Pattern: `/^the page should pass the full accessibility check(?: at level "(A|AA|AAA)")?$/`

### Then I print the full accessibility check

The same whole-page check, reported rather than asserted. Use it to see where a page stands before deciding what to gate on. The report goes to stdout and is attached to the step, so the JSON report and the HTML report show it too.

```gherkin
Then I print the full accessibility check
When I go to "/about-us"
And we print the full accessibility check
Given I am an anonymous user
Then I print the full accessibility check
```

Pattern: `/^(?:I |we )*print the full accessibility check$/`
