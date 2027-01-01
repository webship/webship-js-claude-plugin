# Steps: element

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/element.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then the element "#footer" should appear after the element "#main"
- Then the text "Sign in" should appear after the text "Welcome"
- Then the text "Products" should appear after the text "Home" in the "nav.breadcrumb" element
- Then the element "a" with the attribute "href" and the value "/about" should exist
- Then the element "a" with the attribute "href" and the value containing "/about" should exist
- Then the element "a" with the attribute "href" and the value "/admin" should not exist
- Then the element "a" with the attribute "href" and the value containing "/old" should not exist
- Then the element "#header" should be at the top of the viewport
- Then the element ".hero" should be centered in the viewport
- When I click on the element "#sign-in"
- When I trigger the JS event "click" on the element "#cta"
- When I scroll to the element "#footer"
- When I hover over the element ".tooltip-trigger"
- When I focus on the element "#email"
- Then the element "#dashboard" should be displayed
- Then the element "#loading-spinner" should not be displayed
- Then the element "#hero" should be displayed within a viewport
- Then the element "#hero" should be displayed within a viewport with a top offset of 60 pixels
- Then the element "#footer" should not be displayed within a viewport with a top offset of 60 pixels
- Then the element "#footer" should not be displayed within a viewport

20 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### Then the element "#footer" should appear after the element "#main"

Assert element A is positioned vertically below element B (greater Y).

```gherkin
Then the element "#footer" should appear after the element "#main"
Then the element ".checkout" should appear after the element ".cart"
And the element "#summary" should appear after the element "#details"
Then the element "h2" should appear after the element "h1"
Then the element "[data-testid=cta]" should appear after the element ".hero"
```

Pattern: `'the element {string} should appear after the element {string}'`

### Then the text "Sign in" should appear after the text "Welcome"

Assert text A appears after text B in the visible text of the page.

```gherkin
Then the text "Sign in" should appear after the text "Welcome"
Then the text "Total" should appear after the text "Subtotal"
And the text "Footer" should appear after the text "Header"
Then the text "Privacy" should appear after the text "Terms"
Then the text "Step 3" should appear after the text "Step 2"
```

Pattern: `'the text {string} should appear after the text {string}'`

### Then the text "Products" should appear after the text "Home" in the "nav.breadcrumb" element

Assert text A appears after text B inside one element: the first place each text appears in the visible text of the first element the selector matches.

```gherkin
Then the text "Products" should appear after the text "Home" in the "nav.breadcrumb" element
Then the text "Total" should appear after the text "Subtotal" in the "#cart" element
And the text "Step 3" should appear after the text "Step 2" in the ".wizard" element
Then the text "Privacy" should appear after the text "Terms" in the "footer" element
Then the text "Reply" should appear after the text "Comment" in the "article" element
```

Pattern: `'the text {string} should appear after the text {string} in the {string} element'`

### Then the element "a" with the attribute "href" and the value "/about" should exist

Assert at least one element matching `<selector>[<attr>="<value>"]` exists.

```gherkin
Then the element "a" with the attribute "href" and the value "/about" should exist
Then the element "input" with the attribute "name" and the value "email" should exist
And the element "button" with the attribute "type" and the value "submit" should exist
Then the element "div" with the attribute "data-testid" and the value "user-list" should exist
Then the element "img" with the attribute "alt" and the value "Logo" should exist
```

Pattern: `'the element {string} with the attribute {string} and the value {string} should exist'`

### Then the element "a" with the attribute "href" and the value containing "/about" should exist

Assert at least one element with attribute value containing a substring exists.

```gherkin
Then the element "a" with the attribute "href" and the value containing "/about" should exist
Then the element "input" with the attribute "class" and the value containing "is-valid" should exist
And the element "button" with the attribute "data-testid" and the value containing "cta" should exist
Then the element "img" with the attribute "src" and the value containing ".png" should exist
Then the element "div" with the attribute "aria-label" and the value containing "card" should exist
```

Pattern: `'the element {string} with the attribute {string} and the value containing {string} should exist'`

### Then the element "a" with the attribute "href" and the value "/admin" should not exist

Assert NO element matches `<selector>[<attr>="<value>"]`.

```gherkin
Then the element "a" with the attribute "href" and the value "/admin" should not exist
Then the element "input" with the attribute "type" and the value "hidden" should not exist
And the element "button" with the attribute "disabled" and the value "true" should not exist
Then the element "div" with the attribute "data-testid" and the value "error" should not exist
Then the element "img" with the attribute "alt" and the value "" should not exist
```

Pattern: `'the element {string} with the attribute {string} and the value {string} should not exist'`

### Then the element "a" with the attribute "href" and the value containing "/old" should not exist

Assert NO element has attribute value containing a substring.

```gherkin
Then the element "a" with the attribute "href" and the value containing "/old" should not exist
Then the element "div" with the attribute "class" and the value containing "is-error" should not exist
And the element "button" with the attribute "data-testid" and the value containing "deprecated" should not exist
Then the element "img" with the attribute "src" and the value containing "tracking" should not exist
Then the element "input" with the attribute "name" and the value containing "_legacy" should not exist
```

Pattern: `'the element {string} with the attribute {string} and the value containing {string} should not exist'`

### Then the element "#header" should be at the top of the viewport

Assert an element is at the top of the viewport: the top of its box is between 0 and 100 pixels from the top of the viewport. The step looks again for up to 5 seconds (the lookup length), so an element still on its way after a smooth scroll gets there.

```gherkin
Then the element "#header" should be at the top of the viewport
Then the element "h1" should be at the top of the viewport
And the element ".sticky-nav" should be at the top of the viewport
When I scroll to the top
Then the element "[role=banner]" should be at the top of the viewport
When I click "Go to section 3"
```

Pattern: `'the element {string} should be at the top of the viewport'`

### Then the element ".hero" should be centered in the viewport

Assert an element is horizontally centered in the viewport (±10% tolerance).

```gherkin
Then the element ".hero" should be centered in the viewport
Then the element "#cta" should be centered in the viewport
And the element ".modal-dialog" should be centered in the viewport
Then the element "h1" should be centered in the viewport
Then the element ".loader" should be centered in the viewport
```

Pattern: `'the element {string} should be centered in the viewport'`

### When I click on the element "#sign-in"

Click an element addressed by CSS selector.

```gherkin
When I click on the element "#sign-in"
When I click on the element ".btn-primary"
And we click on the element "[data-testid=cta]"
When I click on the element "li.nav-item:first-child a"
When I click on the element "button[aria-label='Close']"
```

Pattern: `/^(I |we )*click on the element "([^"]*)"$/`

### When I trigger the JS event "click" on the element "#cta"

Dispatch a synthetic JavaScript event on a CSS-addressed element.

```gherkin
When I trigger the JS event "click" on the element "#cta"
When I trigger the JS event "change" on the element "#country"
And I trigger the JS event "input" on the element "#search"
When I trigger the JS event "focus" on the element "#email"
When I trigger the JS event "blur" on the element "#name"
```

Pattern: `/^(I |we )*trigger the JS event "([^"]*)" on the element "([^"]*)"$/`

### When I scroll to the element "#footer"

Scroll a CSS-addressed element into view (uses Playwright's auto-scroll).

```gherkin
When I scroll to the element "#footer"
When I scroll to the element ".pricing-table"
And we scroll to the element "[data-testid=signup-cta]"
When I scroll to the element "tbody tr:nth-child(20)"
When I scroll to the element ".testimonial:last-child"
```

Pattern: `/^(I |we )*scroll to the element "([^"]*)"$/`

### When I hover over the element ".tooltip-trigger"

Hover the mouse pointer over a CSS-addressed element.

```gherkin
When I hover over the element ".tooltip-trigger"
When I hover over the element "#user-menu"
And we hover over the element "[data-testid=avatar]"
When I hover over the element "img.preview"
When I hover over the element "li.menu-item"
```

Pattern: `/^(I |we )*hover over the element "([^"]*)"$/`

### When I focus on the element "#email"

Move keyboard focus to a CSS-addressed element.

```gherkin
When I focus on the element "#email"
When I focus on the element "input[type=search]"
And we focus on the element "[data-testid=combobox]"
When I focus on the element "textarea#message"
When I focus on the element "button.primary"
```

Pattern: `/^(I |we )*focus on the element "([^"]*)"$/`

### Then the element "#dashboard" should be displayed

Wait for a CSS-addressed element to become visible (display !== none, etc.).

```gherkin
Then the element "#dashboard" should be displayed
Then the element ".success-banner" should be displayed
And the element "[data-testid=user-list]" should be displayed
Then the element ".toast" should be displayed
When I press "Save"
```

Pattern: `'the element {string} should be displayed'`

### Then the element "#loading-spinner" should not be displayed

Assert a CSS-addressed element is hidden or absent.

```gherkin
Then the element "#loading-spinner" should not be displayed
Then the element ".error-banner" should not be displayed
And the element "[data-testid=skeleton]" should not be displayed
Then the element ".modal" should not be displayed
When I press "Submit"
```

Pattern: `'the element {string} should not be displayed'`

### Then the element "#hero" should be displayed within a viewport

Assert an element is fully inside the current viewport rectangle.

```gherkin
Then the element "#hero" should be displayed within a viewport
Then the element ".cta" should be displayed within a viewport
And the element "[data-testid=summary]" should be displayed within a viewport
Then the element "h1" should be displayed within a viewport
When I scroll to the element "#footer"
```

Pattern: `'the element {string} should be displayed within a viewport'`

### Then the element "#hero" should be displayed within a viewport with a top offset of 60 pixels

Assert an element is fully inside the viewport, allowing a top offset. Useful for sticky headers — pass the header height as the offset.

```gherkin
Then the element "#hero" should be displayed within a viewport with a top offset of 60 pixels
Then the element ".main" should be displayed within a viewport with a top offset of 80 pixels
And the element ".cta" should be displayed within a viewport with a top offset of 50 pixels
Then the element "h1" should be displayed within a viewport with a top offset of 100 pixels
Then the element "#summary" should be displayed within a viewport with a top offset of 64 pixels
```

Pattern: `'the element {string} should be displayed within a viewport with a top offset of {int} pixels'`

### Then the element "#footer" should not be displayed within a viewport with a top offset of 60 pixels

Assert an element is NOT inside the viewport (top-offset variant).

```gherkin
Then the element "#footer" should not be displayed within a viewport with a top offset of 60 pixels
Then the element ".off-screen" should not be displayed within a viewport with a top offset of 80 pixels
And the element ".pending" should not be displayed within a viewport with a top offset of 50 pixels
Then the element "#cookies-banner" should not be displayed within a viewport with a top offset of 100 pixels
Then the element ".low-priority" should not be displayed within a viewport with a top offset of 64 pixels
```

Pattern: `'the element {string} should not be displayed within a viewport with a top offset of {int} pixels'`

### Then the element "#footer" should not be displayed within a viewport

Assert an element is NOT inside the viewport rectangle.

```gherkin
Then the element "#footer" should not be displayed within a viewport
Then the element ".off-screen" should not be displayed within a viewport
And the element ".pending" should not be displayed within a viewport
Then the element "#cookies-banner" should not be displayed within a viewport
Then the element ".low-priority" should not be displayed within a viewport
```

Pattern: `'the element {string} should not be displayed within a viewport'`
