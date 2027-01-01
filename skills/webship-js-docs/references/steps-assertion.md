# Steps: assertion

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/assertion.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then I should see "Welcome"
- Then I should see text matching "^T\w+"
- Then I should see "Active" in the "John Smith" row
- Then I should see a "Username" element
- Then I should see a "uname" element by its "id" attr
- Then I should see "John Smith" in the "Username" element
- Then I should see "John Smith" in the "uname" element by its "id" attr
- Then I should see text matching "\d{4}" in the "#year" element
- Then the "body" element should contain "color:white;"
- Then I should see 3 "li" elements
- Then the "Login" link should contain "/log-in"
- Then the "#about-us-id" link should contain "about" by attr
- Then the response should contain "Welcome visitor"
- Then the response status code should be 200
- Then there should be no broken images
- Then there should be no broken images in "#gallery"

16 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### Then I should see "Welcome"

Assert that a text is, or is not, on the page.

```gherkin
Then I should see "Welcome"
Then we should see "Your accounts for the group is public"
Then I should not see "Access denied"
Then we should not see "Edit layout"
When I press "Save"
```

Pattern: `/^(I |we )*should( not)* see "([^"]*)?"$/`

### Then I should see text matching "^T\w+"

Assert that page contains or does not contain text matching a regex pattern.

```gherkin
Then I should see text matching "^T\w+"
Then I should not see text matching "^O\w+"
And we should see text matching "\d{4}"
Then I should see text matching "[0-9]+ items?"
Then we should not see text matching "Error [0-9]{3}"
```

Pattern: `/^(I |we )*should( not)* see text matching "([^"]*)?"$/`

### Then I should see "Active" in the "John Smith" row

Assert text is or is not visible inside a table row identified by text.

```gherkin
Then I should see "Active" in the "John Smith" row
Then I should see "In Stock" in the "Product A" row
Then we should see "Processing" in the "Order #12345" row
And I should see "Admin" in the "john.smith@example.com" row
Then I should not see "Admin" in the "Jane Doe" row
Then I should not see "Out of Stock" in the "Product A" row
```

Pattern: `/^(I |we )*should( not)* see "([^"]*)?" in( the)* "([^"]*)?" row$/`

### Then I should see a "Username" element

Assert that an element is, or is not, visible on the page. The element is named by its exact visible text; a `<label for="...">` stands for the control it labels. The text is not a CSS selector: for a selector use `"<selector>" should be visible` or `"<selector>" should not be visible`.

```gherkin
Then I should see a "Username" element
Then I should not see a "Username" element
And we should see an "Email" element
Then I should not see an "Email" element
And we should not see a "Promo banner" element
```

Pattern: `/^(I |we )*should( not)* see (a|an) "([^"]*)?" element$/`

### Then I should see a "uname" element by its "id" attr

Assert that an element, identified by attribute, exists (or does not) on the page.

```gherkin
Then I should see a "uname" element by its "id" attr
Then I should see a "pwordcss" element by attr
Then I should not see an "emailId" element by its "id" attr
And I should not see a "countryCss" element by attr
Then we should see a "search-box" element by its "data-testid" attribute
```

Pattern: `/^(I |we )*should( not)* see (a|an) "([^"]*)?" element by( its)*(?: "([^"]*)?")* (attribute|attr)$/`

### Then I should see "John Smith" in the "Username" element

Assert that an element contains or does not contain text. The element is named by the exact text of its label, or by a CSS selector.

```gherkin
Then I should see "John Smith" in the "Username" element
Then I should not see "Joe Smith" in the "Username" element
And we should see "1234" in the "Password" element
Then I should see "About Us" in the "h1" element
Then we should not see "Error" in the "#status" element
```

Pattern: `/^(I |we )*should( not)* see "([^"]*)?" in( the)* "([^"]*)?" element$/`

### Then I should see "John Smith" in the "uname" element by its "id" attr

Assert that an element (found by its attribute) contains or does not contain text.

```gherkin
Then I should see "John Smith" in the "uname" element by its "id" attr
Then I should see "1234" in the "pwordcss" element by attr
Then I should not see "John Smith" in the "uname" element by its "id" attr
Then I should not see "1234" in the "pwordcss" element by attr
Then we should see "Welcome" in the "greeting" element by its "class" attribute
```

Pattern: `/^(I |we )*should( not)* see "([^"]*)?" in( the)* "([^"]*)?" element by( its)*(?: "([^"]*)?")* (attribute|attr)$/`

### Then I should see text matching "\d{4}" in the "#year" element

Assert that an element's text content does or does not match a regex.

```gherkin
Then I should see text matching "\d{4}" in the "#year" element
Then I should see text matching "\$\d+\.\d{2}" in the "#price" element
Then I should not see text matching "Error" in the "#status" element
Then we should see text matching "^[A-Z][a-z]+ [A-Z][a-z]+$" in the "#full-name" element
Then I should see text matching "(0?[1-9]|[12][0-9]|3[01])[\/\-](0?[1-9]|1[012])[\/\-]\d{4}" in the "#date" element
```

Pattern: `/^(I |we )*should( not)* see text matching "([^"]*)?" in( the)* "([^"]*)?" element$/`

### Then the "body" element should contain "color:white;"

Assert that an element has or does not have a specific CSS property.

```gherkin
Then the "body" element should contain "color:white;"
Then the "body" element should not contain "color:white;"
Then the "#uname" element should not contain "border:solid 5px red;"
Then the "pword" element should not contain "font-size: 26px;"
Then the "h1" element should contain "font-weight: 700"
```

Pattern: `/^(the )*"([^"]*)?" element should( not)* contain "([^"]*)?"$/`

### Then I should see 3 "li" elements

Assert the exact number of elements matching a CSS selector.

```gherkin
Then I should see 3 "li" elements
Then I should see 1 "h1" element
Then we should see 5 ".card" elements
Then I should see 0 ".error" elements
And I should see 10 "table tr" elements
Then I should see 2 "nav a" elements
```

Pattern: `/^(I |we )*should see (\d+) "([^"]*)" elements?$/`

### Then the "Login" link should contain "/log-in"

Assert that a link (located by its visible text) contains the given URL.

```gherkin
Then the "Login" link should contain "/log-in"
And the "About Us" link should contain "/about"
Then "Home" link should contain "/"
Then the "Contact Us" link should contain "/contact"
And "Privacy policy" link should contain "privacy"
```

Pattern: `/^(the )*"([^"]*)?" link should contain "([^"]*)?"$/`

### Then the "#about-us-id" link should contain "about" by attr

Assert that a link located by its attribute contains the given URL.

```gherkin
Then the "#about-us-id" link should contain "about" by attr
And the "aboutUs" link should contain "about" by its "class" attribute
And the ".contactUs" link should contain "/contact-" by attr
Then the "nav-home" link should contain "/" by its "id" attribute
And the "footer-link" link should contain "https://" by attr
```

Pattern: `/^(the )*"([^"]*)?" link should contain "([^"]*)?" by( its)*(?: "([^"]*)?")* (attribute|attr)$/`

### Then the response should contain "Welcome visitor"

Assert that the rendered HTML response contains or does not contain text.

```gherkin
Then the response should contain "Welcome visitor"
Then the response should not contain "Access denied"
And the response should contain "<title>Home</title>"
Then the response should contain "<html"
When I am on "/about"
```

Pattern: `/^(the )*response should( not)* contain "([^"]*)?"$/`

### Then the response status code should be 200

Assert that the current page's response status is or is not a given code.

```gherkin
Then the response status code should be 200
And the response status code should not be 404
Then the response status code should be 404
Then the response status code should not be 500
When I am on "/admin"
```

Pattern: `/^(the )*response status code should( not)* be (\d+)$/`

### Then there should be no broken images

Assert that no image of the page is broken: every `<img>` with an address loaded a picture. A broken image is one the browser could not load or decode; it ends with a natural width of 0.

```gherkin
Then there should be no broken images
Given I am on "/products"
And there should be no broken images
When I scroll to the bottom of the page
Then there should be no JavaScript errors
```

Pattern: `/^there should be no broken images$/`

### Then there should be no broken images in "#gallery"

Assert that no image inside the elements a CSS selector matches (or the matched image itself) is broken. The same check as "there should be no broken images", for a part of the page; it waits up to 5 seconds (the lookup length) for the selector to match.

```gherkin
Then there should be no broken images in "#gallery"
Then there should be no broken images in "main"
And there should be no broken images in ".product-card"
Then there should be no broken images in "header .logo"
When I press "Load more"
```

Pattern: `/^there should be no broken images in "([^"]*)"$/`
