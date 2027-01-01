# Steps: field

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/field.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then the field "username" should be empty
- Then the field "username" should not be empty
- Then the field "username" should exist
- Then the field "missing-field" should not exist
- Then the field "username" should have "enabled" state
- Then the field "Email" should be invalid
- Then the field "Email" should have the validation message containing "@"
- Then the field "username" should be required
- Then the field "bio" should not be required
- When I fill in the multi-value field "tags" with the following values:
- When I fill in the color field "favorite" with the value "#ff0000"
- Then the color field "favorite" should have the value "#ff0000"
- When I fill in the WYSIWYG field "body" with the "Hello world"
- Then the option "Mercedes" should exist within the select element "#cars"
- Then the option "Manager" should not exist within the select element "#role"
- Then the option "Mercedes" should be selected within the select element "#cars"
- Then the option "Admin" should not be selected within the select element "#role"
- When I unselect "Red" from "#colors"
- When I clear the select "#colors"
- When I check the checkbox "#agree"
- When I uncheck the checkbox "#newsletter"
- When I choose the radio button "#gender-male"
- When I fill in the field "#username" with "alice"
- Given browser validation for the form "#signup" is disabled
- When I fill in the datetime field "Start" with date "2026-05-08" and time "10:00"
- When I fill in the date part of the datetime field "Start" with "2026-05-08"
- When I fill in the time part of the datetime field "Start" with "10:00"
- When I fill in the start datetime field "Event" with date "2026-05-08" and time "10:00"
- When I fill in the end datetime field "Event" with date "2026-05-09" and time "18:00"

29 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### Then the field "username" should be empty

Assert a field's current value is the empty string.

```gherkin
Then the field "username" should be empty
Then the field "Email" should be empty
And the field "#search" should be empty
Then the field "[name=phone]" should be empty
When I fill in "" for "Username"
```

Pattern: `'the field {string} should be empty'`

### Then the field "username" should not be empty

Assert a field has a non-empty value.

```gherkin
Then the field "username" should not be empty
Then the field "Email" should not be empty
And the field "#search" should not be empty
When I fill in "alice" for "Username"
Then the field "[name=phone]" should not be empty
```

Pattern: `'the field {string} should not be empty'`

### Then the field "username" should exist

Assert a field exists in the DOM (any state).

```gherkin
Then the field "username" should exist
Then the field "Email" should exist
And the field "#search" should exist
Then the field "Password" should exist
Then the field "[name=phone]" should exist
```

Pattern: `'the field {string} should exist'`

### Then the field "missing-field" should not exist

Assert a field does NOT exist in the DOM.

```gherkin
Then the field "missing-field" should not exist
Then the field "Legacy field" should not exist
And the field "#deprecated" should not exist
Then the field "Old name" should not exist
Then the field "[name=internal_only]" should not exist
```

Pattern: `'the field {string} should not exist'`

### Then the field "username" should have "enabled" state

Assert a field's state: `enabled`, `disabled`, `editable` (enabled and not read-only) or `read-only` (enabled, but its value cannot be changed; `readonly` works too). Any other word fails the step with the list of the states it can check.

```gherkin
Then the field "username" should have "enabled" state
Then the field "Email" should have "disabled" state
And the field "#search" should have "enabled" state
Then the field "Password" should have "disabled" state
Then the field "Country" should have "enabled" state
Then the field "Reference" should have "read-only" state
```

Pattern: `'the field {string} should have {string} state'`

### Then the field "Email" should be invalid

Assert the browser's own validation of a field: `invalid` when the browser refuses its value (a `type="email"` field holding no @, a `required` field left empty, a `pattern` it does not match), `valid` otherwise. Its bubble is not page text, so `I should see` cannot read it. The field is found the way `I fill in` finds one (label, placeholder, name), and the step waits for the lookup length of the configuration (`worldParameters.timeouts.lookup`).

```gherkin
Then the field "Email" should be invalid
Then the field "Email" should be valid
When I fill in "Email" with "not-an-email"
And the field "Postal code" should be invalid
Then the field "password" should be valid
```

Pattern: `/^the field "([^"]*)" should be (valid|invalid)$/`

### Then the field "Email" should have the validation message containing "@"

Assert the browser's own validation message of a field contains a text. The message is written by the browser, in its language, so the step looks for a part of it (letter case aside), not the whole message. The field is found the way `I fill in` finds one, and the step waits for the lookup length of the configuration.

```gherkin
Then the field "Email" should have the validation message containing "@"
Then the field "Name" should have the validation message containing "fill out"
And the field "Age" should have the validation message containing "18"
When I fill in "Email" with "alice"
Then the field "email" should have the validation message containing "email"
```

Pattern: `'the field {string} should have the validation message containing {string}'`

### Then the field "username" should be required

Assert a field has the `required` or `aria-required="true"` attribute.

```gherkin
Then the field "username" should be required
Then the field "Email" should be required
And the field "Password" should be required
Then the field "Country" should be required
Then the field "Card number" should be required
```

Pattern: `'the field {string} should be required'`

### Then the field "bio" should not be required

Assert a field is NOT required.

```gherkin
Then the field "bio" should not be required
Then the field "Nickname" should not be required
And the field "Phone" should not be required
Then the field "Comments" should not be required
Then the field "Twitter handle" should not be required
```

Pattern: `'the field {string} should not be required'`

### When I fill in the multi-value field "tags" with the following values:

Fill a multi-value form field from a table, one value per input, in the order of the page.

```gherkin
When I fill in the multi-value field "tags" with the following values:
When I fill in the multi-value field "skills" with the following values:
And we fill in the multi-value field "phones" with the following values:
When I fill in the multi-value field "ids" with the following values:
When I fill in the multi-value field "categories" with the following values:
When I fill in the multi-value field "Phone numbers" with the following values:
```

Pattern: `/^(I |we )*fill in the multi-value field "([^"]*)" with the following values:$/`

### When I fill in the color field "favorite" with the value "#ff0000"

Fill an `<input type="color">` field with a hex value.

```gherkin
When I fill in the color field "favorite" with the value "#ff0000"
When I fill in the color field "primary" with the value "#0066cc"
And we fill in the color field "Accent" with the value "#00aa66"
When I fill in the color field "#bg-color" with the value "#000000"
When I fill in the color field "Theme" with the value "#ffaa00"
```

Pattern: `/^(I |we )*fill in the color field "([^"]*)" with the value "([^"]*)"$/`

### Then the color field "favorite" should have the value "#ff0000"

Assert an `<input type="color">` field's current value (case-insensitive).

```gherkin
Then the color field "favorite" should have the value "#ff0000"
Then the color field "primary" should have the value "#0066cc"
And the color field "Accent" should have the value "#00aa66"
Then the color field "#bg-color" should have the value "#000000"
Then the color field "Theme" should have the value "#ffaa00"
```

Pattern: `'the color field {string} should have the value {string}'`

### When I fill in the WYSIWYG field "body" with the "Hello world"

Fill a CKEditor / contenteditable rich-text field with HTML.

```gherkin
When I fill in the WYSIWYG field "body" with the "Hello world"
When I fill in the WYSIWYG field "Description" with the "<strong>Bold</strong>"
And we fill in the WYSIWYG field "content" with the "Plain paragraph"
When I fill in the WYSIWYG field "post" with the "Multi line\ntext"
When I fill in the WYSIWYG field "Notes" with the "Final notes here"
```

Pattern: `/^(I |we )*fill in the WYSIWYG field "([^"]*)" with the "([^"]*)"$/`

### Then the option "Mercedes" should exist within the select element "#cars"

Assert a `<select>` contains an option with the given visible text.

```gherkin
Then the option "Mercedes" should exist within the select element "#cars"
Then the option "Editor" should exist within the select element "select[name=role]"
And the option "English" should exist within the select element "#language"
Then the option "Premium" should exist within the select element "#plan"
Then the option "Jordan" should exist within the select element "#country"
```

Pattern: `'the option {string} should exist within the select element {string}'`

### Then the option "Manager" should not exist within the select element "#role"

Assert a `<select>` does NOT contain an option with the given text.

```gherkin
Then the option "Manager" should not exist within the select element "#role"
Then the option "Trial" should not exist within the select element "#plan"
And the option "Old country" should not exist within the select element "#country"
Then the option "Hidden" should not exist within the select element "#status"
Then the option "Legacy" should not exist within the select element "#mode"
```

Pattern: `'the option {string} should not exist within the select element {string}'`

### Then the option "Mercedes" should be selected within the select element "#cars"

Assert an option is currently selected in a `<select>`.

```gherkin
Then the option "Mercedes" should be selected within the select element "#cars"
Then the option "Editor" should be selected within the select element "#role"
And the option "English" should be selected within the select element "#language"
Then the option "Premium" should be selected within the select element "#plan"
Then the option "Jordan" should be selected within the select element "#country"
```

Pattern: `'the option {string} should be selected within the select element {string}'`

### Then the option "Admin" should not be selected within the select element "#role"

Assert an option is NOT currently selected in a `<select>`.

```gherkin
Then the option "Admin" should not be selected within the select element "#role"
Then the option "Pro" should not be selected within the select element "#plan"
And the option "Other" should not be selected within the select element "#country"
Then the option "Inactive" should not be selected within the select element "#status"
Then the option "Trial" should not be selected within the select element "#mode"
```

Pattern: `'the option {string} should not be selected within the select element {string}'`

### When I unselect "Red" from "#colors"

Unselect a single option from a `<select multiple>`.

```gherkin
When I unselect "Red" from "#colors"
When I unselect "Editor" from "#role"
And we unselect "tag-a" from "select[name=tags]"
When I unselect "EN" from "#languages"
When I unselect "Beta" from "#features"
```

Pattern: `/^(I |we )*unselect "([^"]*)" from "([^"]*)"$/`

### When I clear the select "#colors"

Clear all selections in a `<select multiple>`.

```gherkin
When I clear the select "#colors"
When I clear the select "#tags"
And I clear the select "select[name=roles]"
When I clear the select "#languages"
When I clear the select "#features"
```

Pattern: `/^(I |we )*clear the select "([^"]*)"$/`

### When I check the checkbox "#agree"

Check a checkbox. One whose input is covered by a part of its own label (a toggle switch) or hidden (a box drawn by its label) is clicked through its label.

```gherkin
When I check the checkbox "#agree"
When I check the checkbox "input[name=newsletter]"
And we check the checkbox ".terms"
When I check the checkbox "#remember-me"
When I check the checkbox "[data-testid=privacy-checkbox]"
```

Pattern: `/^(I |we )*check the checkbox "([^"]*)"$/`

### When I uncheck the checkbox "#newsletter"

Uncheck a checkbox. One whose input is covered by a part of its own label (a toggle switch) or hidden (a box drawn by its label) is clicked through its label.

```gherkin
When I uncheck the checkbox "#newsletter"
When I uncheck the checkbox "input[name=marketing]"
And we uncheck the checkbox ".analytics-opt-in"
When I uncheck the checkbox "#remember-me"
When I uncheck the checkbox "[data-testid=privacy-checkbox]"
```

Pattern: `/^(I |we )*uncheck the checkbox "([^"]*)"$/`

### When I choose the radio button "#gender-male"

Select a radio button. One whose input is covered by a part of its own label (a toggle switch) or hidden (a box drawn by its label) is clicked through its label.

```gherkin
When I choose the radio button "#gender-male"
When I choose the radio button "input[value=premium]"
And we choose the radio button ".plan-monthly"
When I choose the radio button "#yes"
When I choose the radio button "[data-testid=annual]"
```

Pattern: `/^(I |we )*choose the radio button "([^"]*)"$/`

### When I fill in the field "#username" with "alice"

Fill an input or a textarea with a value. The field is named by a CSS selector, the exact text of its label, its name or its id; one that is not found within 5 seconds (the lookup length), or that is hidden, disabled or read-only, fails the step plainly.

```gherkin
When I fill in the field "#username" with "alice"
When I fill in the field "input[name=email]" with "alice@example.com"
And we fill in the field "#search" with "laptops"
When I fill in the field "[data-testid=phone]" with "0790000000"
When I fill in the field "textarea#message" with "Hello"
```

Pattern: `/^(I |we )*fill in the field "([^"]*)" with "([^"]*)"$/`

### Given browser validation for the form "#signup" is disabled

Disable native browser validation on a form (sets `novalidate`).

```gherkin
Given browser validation for the form "#signup" is disabled
Given browser validation for the form "form[name=login]" is disabled
And browser validation for the form ".checkout-form" is disabled
Given browser validation for the form "#contact" is disabled
Given browser validation for the form "[data-testid=newsletter]" is disabled
```

Pattern: `'browser validation for the form {string} is disabled'`

### When I fill in the datetime field "Start" with date "2026-05-08" and time "10:00"

Fill paired `<input type=date>` + `<input type=time>` controls for a label.

```gherkin
When I fill in the datetime field "Start" with date "2026-05-08" and time "10:00"
When I fill in the datetime field "Departure" with date "2026-12-31" and time "23:59"
And we fill in the datetime field "Pickup" with date "2026-07-04" and time "08:30"
When I fill in the datetime field "Booking" with date "2026-01-01" and time "00:00"
When I fill in the datetime field "Reminder" with date "2026-09-15" and time "14:00"
```

Pattern: `/^(I |we )*fill in the datetime field "([^"]*)" with date "([^"]*)" and time "([^"]*)"$/`

### When I fill in the date part of the datetime field "Start" with "2026-05-08"

Fill only the date component of a paired datetime field.

```gherkin
When I fill in the date part of the datetime field "Start" with "2026-05-08"
When I fill in the date part of the datetime field "Birth date" with "1990-01-15"
And we fill in the date part of the datetime field "Booking" with "2026-12-31"
When I fill in the date part of the datetime field "Pickup" with "2026-07-04"
When I fill in the date part of the datetime field "Reminder" with "2026-09-15"
```

Pattern: `/^(I |we )*fill in the date part of the datetime field "([^"]*)" with "([^"]*)"$/`

### When I fill in the time part of the datetime field "Start" with "10:00"

Fill only the time component of a paired datetime field.

```gherkin
When I fill in the time part of the datetime field "Start" with "10:00"
When I fill in the time part of the datetime field "Pickup" with "08:30"
And we fill in the time part of the datetime field "Booking" with "23:59"
When I fill in the time part of the datetime field "Reminder" with "14:00"
When I fill in the time part of the datetime field "Departure" with "06:15"
```

Pattern: `/^(I |we )*fill in the time part of the datetime field "([^"]*)" with "([^"]*)"$/`

### When I fill in the start datetime field "Event" with date "2026-05-08" and time "10:00"

Fill the `start` half of a date-range pair.

```gherkin
When I fill in the start datetime field "Event" with date "2026-05-08" and time "10:00"
When I fill in the start datetime field "Trip" with date "2026-12-31" and time "08:00"
And we fill in the start datetime field "Window" with date "2026-07-04" and time "12:00"
When I fill in the start datetime field "Promo" with date "2026-01-01" and time "00:00"
When I fill in the start datetime field "Booking" with date "2026-09-15" and time "14:00"
```

Pattern: `/^(I |we )*fill in the start datetime field "([^"]*)" with date "([^"]*)" and time "([^"]*)"$/`

### When I fill in the end datetime field "Event" with date "2026-05-09" and time "18:00"

Fill the `end` half of a date-range pair.

```gherkin
When I fill in the end datetime field "Event" with date "2026-05-09" and time "18:00"
When I fill in the end datetime field "Trip" with date "2027-01-07" and time "20:00"
And we fill in the end datetime field "Window" with date "2026-07-04" and time "18:00"
When I fill in the end datetime field "Promo" with date "2026-01-31" and time "23:59"
When I fill in the end datetime field "Booking" with date "2026-09-15" and time "16:00"
```

Pattern: `/^(I |we )*fill in the end datetime field "([^"]*)" with date "([^"]*)" and time "([^"]*)"$/`
