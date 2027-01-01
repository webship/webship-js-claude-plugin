# Steps: form

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/form.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I fill in "Username" with "John Smith"
- When I fill in "#uname" with "John Smith" by attr
- When I fill in "Username" with:
- When I fill in "#uname" with: by attr
- When I fill in "jon-smith" for "Username"
- When I fill in "John Smith" for "#uname" by attr
- When I fill in the following:
- When I fill in the following: by attr
- When I select "Mercedes" from "Cars"
- When I additionally select "Red" from "Colors"
- When I check "Remember me"
- When I uncheck "Remember me"
- When I select radio button "Male"

13 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### When I fill in "Username" with "John Smith"

Fill an input field located by its label, placeholder, or name. An empty value ("") empties the field. A label that names several fields, one of them visible (the others copies in the page's closed dialogs), fills the visible one; two visible fields under one label are an ambiguity, and the step says so.

```gherkin
When I fill in "Username" with "John Smith"
When I fill in "Email" with "jon@example.com"
And we fill in "Organization" with "Webship.co"
And I fill in "Password" with "1234"
When we fill in "Search" with "webship"
```

Pattern: `/^(I |we )*fill in "([^"]*)?" with "([^"]*)?"$/`

### When I fill in "#uname" with "John Smith" by attr

Fill an input field located by its attribute. An empty value ("") empties the field.

```gherkin
When I fill in "#uname" with "John Smith" by attr
When I fill in "uname" with "John Smith" by attr
And I fill in "pwordcss" with "1234" by "class" attr
And I fill in "Your full name" with "John Smith" by its "placeholder" attribute
When we fill in "email" with "jon@example.com" by its "name" attribute
```

Pattern: `/^(I |we )*fill in "([^"]*)?" with "([^"]*)?" by( its)*(?: "([^"]*)?")* (attribute|attr)$/`

### When I fill in "Username" with:

Fill an input field located by its label with the text of a Doc String, or clear it when the step has no Doc String. The text is filled exactly: its line breaks and blank lines are kept, so a textarea gets several lines. The field is found the way "I fill in "…" with "…"" finds it.

```gherkin
When I fill in "Username" with:
And we fill in "Email" with:
And I fill in "Password" with:
When we fill in "Search" with:
When I fill in "Comment" with:
When I fill in "Description" with:
```

Pattern: `/^(I |we )*fill in "([^"]*)?" with:$/`

### When I fill in "#uname" with: by attr

Fill an input field located by its attribute with the text of a Doc String, or clear it when the step has no Doc String. The text is filled exactly: its line breaks and blank lines are kept.

```gherkin
When I fill in "#uname" with: by attr
When I fill in "uname" with: by attr
And I fill in "pwordcss" with: by "class" attr
And I fill in "Your full name" with: by its "placeholder" attribute
When we fill in "email" with: by its "name" attribute
When I fill in "#description" with: by attr
```

Pattern: `/^(I |we )*fill in "([^"]*)?" with: by( its)*(?: "([^"]*)?")* (attribute|attr)$/`

### When I fill in "jon-smith" for "Username"

Fill an input field located by label (reverse syntax). An empty value ("") empties the field.

```gherkin
When I fill in "jon-smith" for "Username"
When we fill in "Testing" for "Organization options"
And I fill in "1234" for "Password"
When we fill in "jon@example.com" for "Email"
And I fill in "Webship" for "Search"
```

Pattern: `/^(I |we )*fill in "([^"]*)?" for "([^"]*)?"$/`

### When I fill in "John Smith" for "#uname" by attr

Fill an input field located by attribute (reverse syntax). An empty value ("") empties the field.

```gherkin
When I fill in "John Smith" for "#uname" by attr
When I fill in "John Smith" for "uname" by attr
And I fill in "1234" for "password" by "class" attr
And I fill in "John Smith" for "Your full name" by its "placeholder" attribute
When we fill in "jon@example.com" for "email" by its "name" attribute
```

Pattern: `/^(I |we )*fill in "([^"]*)?" for "([^"]*)?" by( its)*(?: "([^"]*)?")* (attribute|attr)$/`

### When I fill in the following:

Fills multiple form fields from a data table, located by their labels.

```gherkin
When I fill in the following:
When we fill in the following:
And I fill in the following:
When I fill in the following:
When I fill in the following:
```

Pattern: `/^(I |we )*fill in( the)* following:$/`

### When I fill in the following: by attr

Fills multiple form fields from a data table, located by attribute.

```gherkin
When I fill in the following: by attr
When I fill in the following: by its "placeholder" attribute
When I fill in the following: by attribute
When we fill in the following: by attr
When I fill in the following: by its "name" attribute
```

Pattern: `/^(I |we )*fill in( the)* following: by( its)*(?: "([^"]*)?")* (attribute|attr)$/`

### When I select "Mercedes" from "Cars"

Select an option from a dropdown by label, id, class, or name.

```gherkin
When I select "Mercedes" from "Cars"
When I select "saab" from "#cars"
When I select "Mercedes" from "cars"
And we select "English" from "Language"
When I select "Red" from "filters[colour]"
```

Pattern: `/^(I |we )*select "([^"]*)?" from "([^"]*)?"$/`

### When I additionally select "Red" from "Colors"

Add an option to a <select multiple> without clearing the existing selection. Resolves the select by label, then by [name]/#id fallback.

```gherkin
When I additionally select "Red" from "Colors"
When I additionally select "Blue" from "Colors"
When we additionally select "Green" from "Colors"
And additionally select "Yellow" from "Colors"
When I additionally select "Admin" from "Roles"
When we additionally select "Editor" from "Roles"
```

Pattern: `/^(I |we )*additionally select "([^"]*)" from "([^"]*)"$/`

### When I check "Remember me"

Checks the specified checkbox by label, id, class, or name. A toggle switch whose slider covers its checkbox, and a checkbox whose label draws the box, are clicked through their label, as a person does. A label that names several checkboxes, one of them visible, takes the visible one.

```gherkin
When I check "Remember me"
When we check "Put site into maintenance mode"
And I check "#newsletter"
And we check ".terms-and-conditions"
When I check "I agree to the terms"
```

Pattern: `/^(I |we )*check "([^"]*)?"$/`

### When I uncheck "Remember me"

Unchecks the specified checkbox by label, id, class, or name. A toggle switch whose slider covers its checkbox, and a checkbox whose label draws the box, are clicked through their label, as a person does. A label that names several checkboxes, one of them visible, takes the visible one.

```gherkin
When I uncheck "Remember me"
When we uncheck "Put site into maintenance mode"
And I uncheck "#newsletter"
And we uncheck ".terms-and-conditions"
When I uncheck "Send me the newsletter"
```

Pattern: `/^(I |we )*uncheck "([^"]*)?"$/`

### When I select radio button "Male"

Selects a radio button by label, value, id, or class. A label that names several radio buttons, one of them visible, takes the visible one.

```gherkin
When I select radio button "Male"
When I select radio button "female"
When I select radio button "#gender-male"
When we select radio button "option1"
And we select radio button "Monthly"
```

Pattern: `/^(I |we )*select radio button "([^"]*)?"$/`
