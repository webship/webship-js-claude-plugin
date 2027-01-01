# @webship-js/webform-steps

> Source: @webship-js/webform-steps 2.0.1 (npm, MIT), https://github.com/webship/webform-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I make a new form titled "Suite survey"
- When I add a "Text field" element titled "Full name"
- When I make the "Full name" element required
- When I show the "Dietary needs" element only when "Format" is "In person"
- Then the form should have the elements "Full name, Email address"
- Then the "Full name" element should be required
- When I set the confirmation of the "Suite survey" form to the message "Thanks, we read every answer."
- When I add an email handler to the "Suite survey" form sending to "team@example.com" with the subject "New answer"
- Then the "Event registration" form should have the handler "Confirmation email"
- When I open the "Results" page of the "Event registration" form
- Then the results of the "Event registration" form should list 1 submission
- When I open the newest submission of the "Event registration" form
- Then the submission should show "Full name" as "Ada Lovelace"
- When I delete the newest submission of the "Event registration" form
- When I download the results of the "Event registration" form
- Then the downloaded results should hold 1 submission
- Then the downloaded results should have the column "Full name"
- Then I should not be able to read the results of the "Event registration" form
- When I open the "Event registration" form
- When I send the form
- When I go to the next page of the form
- Then the form should be on the "Your rating" page
- Then the "Full name" field should be required
- Then the "Dietary needs" field should be shown
- Then the "Full name" field should show the error "Full name field is required."
- Then the form should not have been sent
- Then the form should confirm "Thank you for registering, Ada Lovelace."
- Then I should be on the confirmation page of the form
- Then the preview should show "Comments" as "A good day."

Cucumber step definitions for the forms of Drupal sites built with the Webform module, a plugin for webship-js (Playwright and Cucumber): the form builder (a new form, elements with their options, required, a condition, the confirmation, email handlers), the form a visitor sends (required fields, conditions, the pages of a form and its preview, the messages of a refused send, the confirmation), and the results (the list, a submission, the download, who may read them). It brings @webship-js/drupal-core-steps for the login and the site, and @webship-js/mailpit-steps for the mail the forms send.

- Install: `npm install --save-dev @webship-js/webform-steps`
- npm: https://www.npmjs.com/package/@webship-js/webform-steps
- Source: https://github.com/webship/webform-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/webform-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (29)

### When I make a new form titled "Suite survey"

Make a new form with the form builder, by its title, from the forms overview's "Add webform" page: the machine name follows the title, and the form opens on its Build page. The form is removed after the scenario.

```gherkin
When I make a new form titled "Suite survey"
And I make a new form titled "Suite newsletter sign-up"
When we make a new form titled "Suite job application"
Given I make a new form titled "Suite event feedback"
When we make a new form titled "Suite contact us"
```

Pattern: `/^(?:I|we) make a new form titled "([^"]*)"$/`

### When I add a "Text field" element titled "Full name"

Add an element to the form whose Build page is on screen, the way the form builder does it: "Add element", the element type by the name the builder shows ("Text field", "Email", "Radios", "Select", "Checkboxes", "Textarea", "Number"), its title, and for a type with options the options (comma-separated texts). "required" ticks its "Required" box.

```gherkin
When I add a "Text field" element titled "Full name"
And I add a required "Email" element titled "Email address"
When I add a "Radios" element titled "Format" with the options "In person, Online"
And we add a required "Select" element titled "Track" with the options "Design, Testing"
When we add a "Textarea" element titled "Dietary needs"
```

Pattern: `/^(?:I|we) add an? (required )?"([^"]*)" element titled "([^"]*)"(?: with the options "([^"]*)")?$/`

### When I make the "Full name" element required

Make an element of the form on screen required, or optional, with the "Required" box of its row on the Build page, and save the elements.

```gherkin
When I make the "Full name" element required
And I make the "Dietary needs" element optional
When we make the "Email address" element required
And we make the "Track" element optional
When I make the "Format" element required
```

Pattern: `/^(?:I|we) make the "([^"]*)" element (required|optional)$/`

### When I show the "Dietary needs" element only when "Format" is "In person"

Give an element of the form on screen a condition: it is shown only when another element has a value. It is set in the element's "Conditions" tab, with the condition builder (state "Visible", the other element, "Value is", the value), and saved.

```gherkin
When I show the "Dietary needs" element only when "Format" is "In person"
And we show the "Guests" element only when "Format" is "In person"
When I show the "Company" element only when "Attending as" is "Business"
And I show the "Dietary needs" element only when "Format" is "in_person"
When we show the "Comments" element only when "Rating" is "Poor"
```

Pattern: `/^(?:I|we) show the "([^"]*)" element only when "([^"]*)" is "([^"]*)"$/`

### Then the form should have the elements "Full name, Email address"

Assert the elements of the form whose Build page is on screen, by their titles, in their order (or, with "include", that they are among them).

```gherkin
Then the form should have the elements "Full name, Email address"
And the form should have the elements "Full name, Email address, Format"
Then the form should include the elements "Format"
And the form should include the elements "Full name, Format"
Then the form should have the elements "Name, Email, Subject, Message"
```

Pattern: `/^the form should (have|include) the elements "([^"]*)"$/`

### Then the "Full name" element should be required

Assert that an element of the form whose Build page is on screen is required, or not, as the "Required" box of its row says.

```gherkin
Then the "Full name" element should be required
And the "Dietary needs" element should not be required
Then the "Email address" element should be required
And the "Track" element should not be required
Then the "Format" element should be required
```

Pattern: `/^the "([^"]*)" element should( not)? be required$/`

### When I set the confirmation of the "Suite survey" form to the message "Thanks, we read every answer."

Set the confirmation of a form to a message shown on the form's page after a send, with its text, on the form's "Confirmation settings" page.

```gherkin
When I set the confirmation of the "Suite survey" form to the message "Thanks, we read every answer."
And we set the confirmation of the "Suite survey" form to the message "Thank you."
When I set the confirmation of the "Suite contact us" form to the message "We will write back."
And I set the confirmation of the "Suite survey" form to the message "Saved."
When we set the confirmation of the "Suite newsletter sign-up" form to the message "You are on the list."
```

Pattern: `/^(?:I|we) set the confirmation of the "([^"]*)" form to the message "([^"]*)"$/`

### When I add an email handler to the "Suite survey" form sending to "team@example.com" with the subject "New answer"

Add an email handler to a form on its "Emails / Handlers" page: the email goes to an address (or to the address a visitor gives in a field, by the field's title), with a subject. The handler sends after each send of the form; the mail steps read it in the mail catcher.

```gherkin
When I add an email handler to the "Suite survey" form sending to "team@example.com" with the subject "New answer"
And I add an email handler to the "Suite survey" form sending to the "Email address" field with the subject "Thank you"
When we add an email handler to the "Suite contact us" form sending to "office@example.org" with the subject "Contact"
And we add an email handler to the "Suite survey" form sending to the "Email" field with the subject "Your answer"
When I add an email handler to the "Suite newsletter sign-up" form sending to "news@example.com" with the subject "Sign-up"
```

Pattern: `/^(?:I|we) add an email handler to the "([^"]*)" form sending to (?:"([^"]*)"|the "([^"]*)" field) with the subject "([^"]*)"$/`

### Then the "Event registration" form should have the handler "Confirmation email"

Assert the handlers of a form, as its "Emails / Handlers" page lists them, by their title.

```gherkin
Then the "Event registration" form should have the handler "Confirmation email"
And the "Event registration" form should have the handler "Notification email"
Then the "Suite survey" form should have the handler "Email"
And the "Contact" form should not have the handler "Notification email"
Then the "Feedback" form should not have the handler "Email"
```

Pattern: `/^the "([^"]*)" form should( not)? have the handler "([^"]*)"$/`

### When I open the "Results" page of the "Event registration" form

Open a page of a form in the administration, by the name of the page and the title of the form: "Build", "Test", "Settings", "Confirmation settings", "Emails / Handlers", "Results", "Download", "View".

```gherkin
When I open the "Results" page of the "Event registration" form
And I open the "Build" page of the "Suite survey" form
When we open the "Emails / Handlers" page of the "Event registration" form
Given I am on the "Download" page of the "Event registration" form
Given we are on the "Confirmation settings" page of the "Feedback" form
```

Pattern: `/^(?:(?:I|we) open|(?:I am|we are) on) the "([^"]*)" page of the "([^"]*)" form$/`

### Then the results of the "Event registration" form should list 1 submission

Assert how many submissions the results of a form list, as its results page counts them.

```gherkin
Then the results of the "Event registration" form should list 1 submission
And the results of the "Event registration" form should list 0 submissions
Then the results of the "Feedback" form should list at least 1 submission
And the results of the "Contact" form should list 2 submissions
Then the results of the "Feedback" form should list 0 submissions
```

Pattern: `/^the results of the "([^"]*)" form should list (at least )?(\d+) submissions?$/`

### When I open the newest submission of the "Event registration" form

Open the newest submission of a form, from its results, as a person does from the list.

```gherkin
When I open the newest submission of the "Event registration" form
And I open the newest submission of the "Feedback" form
When we open the newest submission of the "Contact" form
And we open the newest submission of the "Event registration" form
When I open the newest submission of the "Contact" form
```

Pattern: `/^(?:I|we) open the newest submission of the "([^"]*)" form$/`

### Then the submission should show "Full name" as "Ada Lovelace"

Assert what the submission on screen shows for a field: its label and the value that was sent, as the submission's page shows them.

```gherkin
Then the submission should show "Full name" as "Ada Lovelace"
And the submission should show "How will you attend?" as "In person"
Then the submission should show "Sessions" as "Workshop"
And the submission should not show "Dietary needs"
Then the submission should show "Email address" as "ada@example.org"
```

Pattern: `/^the submission should (?:show "([^"]*)" as "([^"]*)"|not show "([^"]*)")$/`

### When I delete the newest submission of the "Event registration" form

Delete the newest submission of a form, from its results, with the confirmation the site asks for.

```gherkin
When I delete the newest submission of the "Event registration" form
And I delete the newest submission of the "Feedback" form
When we delete the newest submission of the "Contact" form
And we delete the newest submission of the "Event registration" form
When I delete the newest submission of the "Contact" form
```

Pattern: `/^(?:I|we) delete the newest submission of the "([^"]*)" form$/`

### When I download the results of the "Event registration" form

Download the results of a form as a file of comma-separated values, from its "Download" page with its default choices, as a person does, and keep the file for the steps that read it.

```gherkin
When I download the results of the "Event registration" form
And I download the results of the "Feedback" form
When we download the results of the "Contact" form
And we download the results of the "Event registration" form
When I download the results of the "Feedback" form
```

Pattern: `/^(?:I|we) download the results of the "([^"]*)" form$/`

### Then the downloaded results should hold 1 submission

Assert how many submissions the downloaded results hold (the rows after the header row).

```gherkin
Then the downloaded results should hold 1 submission
And the downloaded results should hold 2 submissions
Then the downloaded results should hold 0 submissions
And the downloaded results should hold 1 submission
Then the downloaded results should hold 3 submissions
```

Pattern: `/^the downloaded results should hold (\d+) submissions?$/`

### Then the downloaded results should have the column "Full name"

Assert that the downloaded results have a column, by the label of the field, or that a row of them holds a value, in a column or anywhere.

```gherkin
Then the downloaded results should have the column "Full name"
And the downloaded results should have the column "Email address"
Then the downloaded results should contain "Ada Lovelace"
And the downloaded results should contain "ada@example.org" in the column "Email address"
Then the downloaded results should not contain "Grace Hopper"
```

Pattern: `/^the downloaded results should (?:have the column "([^"]*)"|(not )?contain "([^"]*)"(?: in the column "([^"]*)")?)$/`

### Then I should not be able to read the results of the "Event registration" form

Assert that the session may not read the results of a form: its results page answers "Access denied" (or the login form). The form is found at the address its title gives, as an account without access cannot see the forms overview.

```gherkin
Then I should not be able to read the results of the "Event registration" form
And we should not be able to read the results of the "Feedback" form
Then I should be able to read the results of the "Event registration" form
And we should be able to read the results of the "Contact" form
Then I should not be able to read the results of the "Contact" form
```

Pattern: `/^(?:I|we) should( not)? be able to read the results of the "([^"]*)" form$/`

### When I open the "Event registration" form

Open a form as its visitors do, by its title: at the address the form builder gives it (/form/<machine name, with dashes>), the machine name worked out from the title as the builder does. When that address is not a form (a form whose machine name was changed), the forms overview is asked, which needs an account that may see it.

```gherkin
When I open the "Event registration" form
Given I am on the "Contact" form
And we open the "Feedback" form
Given we are on the "Event registration" form
When I open the "Contact" form
```

Pattern: `/^(?:(?:I|we) open|(?:I am|we are) on) the "([^"]*)" form$/`

### When I send the form

Send the form on screen with its submit button, whatever its label ("Submit", "Register", "Send message"), and wait for the answer of the site. A required field left empty can be refused by the browser itself, before anything is sent: the step then records the fields the browser refused, for the steps that read the messages.

```gherkin
When I send the form
And I send the form
When we send the form
And we send the form
Then I send the form
```

Pattern: `/^(?:I|we) send the form$/`

### When I go to the next page of the form

Go to the next or the previous page of a form with several pages, or to its preview, with the button the form shows for it, and wait until that page is on screen.

```gherkin
When I go to the next page of the form
And I go to the previous page of the form
When I go to the preview of the form
And we go to the next page of the form
When we go to the preview of the form
```

Pattern: `/^(?:I|we) go to the (next page|previous page|preview) of the form$/`

### Then the form should be on the "Your rating" page

Assert the page of a form with several pages that is on screen, by its title as the progress bar of the form names it (the preview is "Preview").

```gherkin
Then the form should be on the "Your rating" page
And the form should be on the "Your comments" page
Then the form should be on the "Preview" page
And the form should not be on the "Your rating" page
Then the form should not be on the "Preview" page
```

Pattern: `/^the form should( not)? be on the "([^"]*)" page$/`

### Then the "Full name" field should be required

Assert that a field of the form on screen is marked as required (the mark after its label, and the required state of its control), or is not.

```gherkin
Then the "Full name" field should be required
And the "Email address" field should be required
Then the "Dietary needs" field should not be required
And the "How will you attend?" field should be required
Then the "Track" field should not be required
```

Pattern: `/^the "([^"]*)" field should( not)? be required$/`

### Then the "Dietary needs" field should be shown

Assert that a field of the form on screen is shown or hidden, the way the form's conditions leave it after the visitor's last answer. The step waits for the condition to apply.

```gherkin
Then the "Dietary needs" field should be shown
And the "Dietary needs" field should be hidden
Then the "Comments" field should be shown
And the "Guests" field should be shown
Then the "Dietary needs" field should be hidden
```

Pattern: `/^the "([^"]*)" field should be (shown|hidden)$/`

### Then the "Full name" field should show the error "Full name field is required."

Assert the message the site, or the browser, gives for a field after a refused send: its message under the field, an error message at the top of the page that names it, or, when the browser refused the form before sending it, the browser's own message for the field. The expected text is a part of the message; without it the step asserts there is one.

```gherkin
Then the "Full name" field should show the error "Full name field is required."
And the "Email address" field should show the error "Please give an email address we can write to."
Then the "Guests" field should show an error
And the "Full name" field should not show an error
Then the "How will you attend?" field should show the error "is required"
```

Pattern: `/^the "([^"]*)" field should (?:show the error "([^"]*)"|(not )?show an error)$/`

### Then the form should not have been sent

Assert that the last send did not go through: the form is still on screen and no confirmation was shown, because the browser or the site refused it.

```gherkin
Then the form should not have been sent
And the form should not have been sent
Then the form should have been refused
And the form should have been refused
Then the form should not have been sent
```

Pattern: `/^the form should (?:not have been sent|have been refused)$/`

### Then the form should confirm "Thank you for registering, Ada Lovelace."

Assert the confirmation the form gives after a send: a confirmation message on the page (or on the confirmation page the form goes to), with the expected text in it. Without a text, any confirmation will do.

```gherkin
Then the form should confirm "Thank you for registering, Ada Lovelace."
And the form should confirm "Your feedback was received."
Then the form should confirm the send
And the form should confirm "New submission added to Contact."
Then the form should confirm the send
```

Pattern: `/^the form should confirm (?:"([^"]*)"|the send)$/`

### Then I should be on the confirmation page of the form

Assert that the form went to its confirmation page after the send (the page type of confirmation), titled as the form's settings say.

```gherkin
Then I should be on the confirmation page of the form
And we should be on the confirmation page of the form
Then I should be on the confirmation page "Thank you for your feedback"
And we should be on the confirmation page "Thank you for your feedback"
Then I should be on the confirmation page of the form
```

Pattern: `/^(?:I|we) should be on the confirmation page(?: of the form| "([^"]*)")$/`

### Then the preview should show "Comments" as "A good day."

Assert what the preview of a form shows for a field, before it is sent.

```gherkin
Then the preview should show "Comments" as "A good day."
And the preview should show "How was the day?" as "Excellent"
Then the preview should not show "Comments"
And the preview should show "Comments" as "Well organised"
Then the preview should not show "How was the day?"
```

Pattern: `/^the preview should (?:show "([^"]*)" as "([^"]*)"|not show "([^"]*)")$/`
