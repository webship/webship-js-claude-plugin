# Steps: action

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/action.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I press "Log In"
- When I press "btn-pressid" by attr
- When I click "Contact Us"
- When I click "#about-us-id" by attr
- When I click "Edit" in the "John Smith" row
- When I follow "Contact Us"
- When I attach the file "profile-icon.jpg" to "#profile-icon-upload"

7 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### When I press "Log In"

Press a button, submit input, or link by its visible text.

```gherkin
When I press "Log In"
And I press the "Log In" button
And I press the "Save as" button
When we press "Submit"
And press "Cancel"
```

Pattern: `/^(I |we )*press( the)* "([^"]*)?"( button)*$/`

### When I press "btn-pressid" by attr

Press a button by its attribute (id, class, name, placeholder, data-*).

```gherkin
When I press "btn-pressid" by attr
When I press "btn-pressid" by attribute
And I press "Your full name" by "placeholder" attribute
And I press "Your full name" by its "placeholder" attribute
And I press "save-name" by "data-selector" attr
```

Pattern: `/^(I |we )*press "([^"]*)?" by( its)*(?: "([^"]*)?")* (attribute|attr)$/`

### When I click "Contact Us"

Click a link or button by its visible text.

```gherkin
When I click "Contact Us"
And I click "aboutUs"
When we click "Read more"
And click "Home"
When we click "Sign up"
```

Pattern: `/^(I |we )*click "([^"]*)?"$/`

### When I click "#about-us-id" by attr

Click a link or button by its attribute (id, class, name, data-*).

```gherkin
When I click "#about-us-id" by attr
When I click "data-selector-about" by attribute
And I click "about-us-css" by "class" attr
And I click "about-us-id" by its "id" attribute
When we click "submit-button" by its "data-testid" attribute
```

Pattern: `/^(I |we )*click "([^"]*)?" by( its)*(?: "([^"]*)?")* (attribute|attr)$/`

### When I click "Edit" in the "John Smith" row

Click a clickable element inside a table row identified by text.

```gherkin
When I click "Edit" in the "John Smith" row
When I click "Delete" in the "Product A" row
When we click "View Details" in the "Order #12345" row
And I click "Download" in the "Report 2024" row
When we click "Archive" in the "Invoice 1042" row
```

Pattern: `/^(I |we )*click "([^"]*)?" in( the)* "([^"]*)?" row$/`

### When I follow "Contact Us"

Follow a link by its visible text. Uses Playwright's accessibility-first `getByRole('link', { name })` with a text-match fallback, and follows the first link of that name a person can see: a hidden copy in a collapsed menu is passed over.

```gherkin
When I follow "Contact Us"
When I follow "About"
When we follow "Home"
And follow "Read more"
When I follow "Documentation"
When we follow "Sign in"
```

Pattern: `/^(I |we )*follow "([^"]*)"$/`

### When I attach the file "profile-icon.jpg" to "#profile-icon-upload"

Attach a file from tests/assets/ to a file input.

```gherkin
When I attach the file "profile-icon.jpg" to "#profile-icon-upload"
When we attach file "resume.pdf" to "#resume"
And I attach the file "logo.svg" to "input[name=logo]"
When I attach file "report-2026-q1.csv" to "[data-testid=csv-upload]"
Given I am on "/upload"
```

Pattern: `/^(I |we )*attach( the)* file "([^"]*)?" to "([^"]*)?"$/`
