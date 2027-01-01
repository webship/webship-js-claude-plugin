# @webship-js/contact-form-7-steps

> Source: @webship-js/contact-form-7-steps 2.0.0 (npm, MIT), https://github.com/webship/contact-form-7-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then the form should be sent
- Then the form should say "Thank you for your message. It has been sent."
- Then the form should announce "Thank you for your message. It has been sent."
- Then the "Your email" field should show the error "Please enter an email address."
- Then the form should show 5 field errors
- When I start a new form "Webship test form"
- When I open the form "Contact form 1"
- When I add a "text" field named "your-company" to the form
- When I write the form template:
- Then the form template should have the field "your-company"
- When I open the "Mail" tab of the form
- When I set the "To" of the mail to "[_site_admin_email]"
- When I turn on the second mail
- Then the "To" of the mail should be "[_site_admin_email]"
- When I set the message "Sender's message was sent successfully" to "Thanks, we will call you back."
- Then the message "Sender's message was sent successfully" should be "Thank you for your message. It has been sent."
- When I save the form
- Then the form should have no configuration errors
- Then the "To" of the mail should show the configuration error "Invalid mailbox syntax is used."
- Then the editor should show the shortcode of the form
- When I copy the form
- Then I should not be able to edit the form
- When I put the form "Webship test form" on a new page "Webship test page"
- When I enter "Visitor Test" in the "Your name" field
- When I choose "Evening" in the "Session" field
- When I tick "Building" in the "Topics" field
- When I tick the box "I agree that the organisers keep my details for this event."
- When I answer the quiz "What is 2 + 3?" with "5"
- When I attach "notes.txt" to the "Attachment (optional)" field
- When I send the form
- Then the form should show the fields "Your name", "Your email", "Subject"
- Then the "Your name" field should be required
- Then the "Session" field should offer "Morning", "Afternoon", "Evening"
- Then I should not be able to send the form
- Then the form should be cleared
- Then the list of forms should include "Contact form 1"
- Then the form "Webship test form" should be marked with configuration errors
- When I search the forms for "registration"
- When I copy the form "Contact form 1" from the list
- When I delete the forms "Webship test form" from the list
- Then the list of forms should offer to add a form
- Then a mail "registration" should reach "administrator@example.com"
- Then the mail "registration" should read "Session: Evening"
- Then the mail "registration" should come from "noreply@example.org"
- Then the mail "registration" should carry the file "notes.txt"

Cucumber step definitions for forms on WordPress with Contact Form 7, a plugin for webship-js (Playwright and Cucumber): the front-end form (its fields, the submission and the plugin's answer, the validation messages of each field, the acceptance box and the quiz, an attachment), the mail it sends (read in the local mail catcher), and the forms' administration (the list, a new form built with the field tag generators, its mail and messages, the configuration errors, a copy and a deletion). It brings @webship-js/wordpress-steps along for the login and the administration area.

- Install: `npm install --save-dev @webship-js/contact-form-7-steps`
- npm: https://www.npmjs.com/package/@webship-js/contact-form-7-steps
- Source: https://github.com/webship/contact-form-7-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/contact-form-7-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (45)

### Then the form should be sent

The form was sent (the site took it and sent its mail), or not.

```gherkin
Then the form should be sent
And the form should be sent
Then the form should not be sent
And the form should not be sent
But the form should not be sent
```

Pattern: `/^the form should( not)? be sent$/`

### Then the form should say "Thank you for your message. It has been sent."

The answer the form shows under it after a send: the words of the plugin's messages ("Thank you for your message. It has been sent.", "One or more fields have an error. Please check and try again.").

```gherkin
Then the form should say "Thank you for your message. It has been sent."
Then the form should say "One or more fields have an error. Please check and try again."
And the form should say "Thank you for your message."
Then the form should say "You must accept the terms and conditions before sending your message."
And the form should say "Thanks, see you at the event."
```

Pattern: `/^the form should say "([^"]*)"$/`

### Then the form should announce "Thank you for your message. It has been sent."

What the form announces to a screen reader after a send: its answer and the list of field errors, in the plugin's live region (`.screen-reader-response`, role "status").

```gherkin
Then the form should announce "Thank you for your message. It has been sent."
Then the form should announce "One or more fields have an error."
And the form should announce "Please fill out this field."
And the form should announce "Please enter an email address."
Then the form should announce "The answer to the quiz is incorrect."
```

Pattern: `/^the form should announce "([^"]*)"$/`

### Then the "Your email" field should show the error "Please enter an email address."

The error the plugin shows under a field, or that it shows none.

```gherkin
Then the "Your email" field should show the error "Please enter an email address."
Then the "Your name" field should show the error "Please fill out this field."
And the "What is 2 + 3?" field should show the error "The answer to the quiz is incorrect."
Then the "Your name" field should not show an error
And the "Attachment (optional)" field should show the error "The uploaded file is too large."
```

Pattern: `/^the "([^"]*)" field should (?:show the error "([^"]*)"|(not) show an error)$/`

### Then the form should show 5 field errors

How many fields of the form show an error.

```gherkin
Then the form should show 5 field errors
Then the form should show 1 field error
Then the form should show no field errors
And the form should show 2 field errors
And the form should show no field errors
```

Pattern: `/^the form should show (no|\d+) field errors?$/`

### When I start a new form "Webship test form"

Start a new form: the "Add Contact Form" screen, with the form's title typed. The plugin fills the template with its own first fields. The form, once saved, is deleted when the scenario ends.

```gherkin
When I start a new form "Webship test form"
When I start a new form "Webship test quote request"
And I start a new form "Webship test newsletter"
When I start a new form "Webship test survey"
And I start a new form "Webship test callback"
```

Pattern: `/^I start a new form "([^"]*)"$/`

### When I open the form "Contact form 1"

Open a form of the site in its editor, from the list of forms. What the scenario changes in it comes back when it ends.

```gherkin
When I open the form "Contact form 1"
When I open the form "Webship event registration"
And I open the form "Webship test form"
When I open the form "Contact form 1"
And I open the form "Webship event registration"
```

Pattern: `/^I open the form "([^"]*)"$/`

### When I add a "text" field named "your-company" to the form

Add a field to the form template with the plugin's field generator: the button of its kind above the template ("text", "email", "URL", "tel", "number", "date", "text area", "drop-down menu", "checkboxes", "radio buttons", "acceptance", "quiz", "file"), its name, whether it is required, and its values: the items of a menu or a group of boxes, the words of an agreement, "question|answer" for a quiz, the default value of a field to type in. The field goes in before the send button.

```gherkin
When I add a "text" field named "your-company" to the form
When I add a required "email" field named "your-work-email" to the form
And I add a required "drop-down menu" field named "your-plan" to the form with the values "Basic", "Pro"
And I add a required "acceptance" field named "your-terms" to the form with the values "I accept the terms."
And I add a "quiz" field named "your-check" to the form with the values "What is 1 + 1?|2"
```

Pattern: `/^I add an? (required )?"([^"]*)" field named "([^"]*)" to the form(?: with the values "(.*)")?$/`

### When I write the form template:

Write the whole form template, as a person types it in the Form tab.

```gherkin
When I write the form template:
And I write the form template:
When I write the form template:
And I write the form template:
Then I write the form template:
```

Pattern: `/^I write the form template:$/`

### Then the form template should have the field "your-company"

The form template holds a field of this name (its tag, [email* your-work-email]), required or not, or none.

```gherkin
Then the form template should have the field "your-company"
Then the form template should have the required field "your-work-email"
And the form template should have the required field "your-plan"
Then the form template should not have the field "your-company"
And the form template should have the field "your-check"
```

Pattern: `/^the form template should( not)? have the (required )?field "([^"]*)"$/`

### When I open the "Mail" tab of the form

Open a tab of the form editor.

```gherkin
When I open the "Mail" tab of the form
When I open the "Messages" tab of the form
And I open the "Form" tab of the form
And I open the "Additional Settings" tab of the form
When I open the "Mail" tab of the form
```

Pattern: `/^I open the "([^"]*)" tab of the form$/`

### When I set the "To" of the mail to "[_site_admin_email]"

Set a field of the form's mail, or of its second mail (the one often used as an answer to the sender): "To", "From", "Subject", "Additional headers", "Message body", "File attachments".

```gherkin
When I set the "To" of the mail to "[_site_admin_email]"
When I set the "Subject" of the mail to "New request: [your-subject]"
And I set the "Additional headers" of the mail to "Reply-To: [your-work-email]"
And I set the "To" of the second mail to "[your-work-email]"
And I set the "Subject" of the second mail to "We received your request"
```

Pattern: `/^I set the "([^"]*)" of the (second )?mail to "([^"]*)"$/`

### When I turn on the second mail

Turn the second mail of the form on or off ("Use Mail (2)").

```gherkin
When I turn on the second mail
When I turn off the second mail
And I turn on the second mail
And I turn off the second mail
Then I turn on the second mail
```

Pattern: `/^I turn (on|off) the second mail$/`

### Then the "To" of the mail should be "[_site_admin_email]"

A field of the form's mail, or of its second mail, holds a value.

```gherkin
Then the "To" of the mail should be "[_site_admin_email]"
Then the "Subject" of the mail should be "New request: [your-subject]"
And the "To" of the second mail should be "[your-work-email]"
And the "From" of the mail should be "[_site_title] <noreply@example.org>"
Then the "Subject" of the second mail should be "We received your request"
```

Pattern: `/^the "([^"]*)" of the (second )?mail should be "([^"]*)"$/`

### When I set the message "Sender's message was sent successfully" to "Thanks, we will call you back."

Set one of the form's messages, named by the description above its field in the Messages tab.

```gherkin
When I set the message "Sender's message was sent successfully" to "Thanks, we will call you back."
When I set the message "There is a field that the sender must fill in" to "This one is needed."
And I set the message "Validation errors occurred" to "Please look at the fields again."
And I set the message "Email address that the sender entered is invalid" to "That is not an address."
When I set the message "There are terms that the sender must accept" to "Please accept the terms."
```

Pattern: `/^I set the message "([^"]*)" to "([^"]*)"$/`

### Then the message "Sender's message was sent successfully" should be "Thank you for your message. It has been sent."

One of the form's messages holds a value.

```gherkin
Then the message "Sender's message was sent successfully" should be "Thank you for your message. It has been sent."
Then the message "There is a field that the sender must fill in" should be "Please fill out this field."
And the message "Validation errors occurred" should be "One or more fields have an error. Please check and try again."
And the message "Sender's message was sent successfully" should be "Thanks, we will call you back."
Then the message "Email address that the sender entered is invalid" should be "Please enter an email address."
```

Pattern: `/^the message "([^"]*)" should be "([^"]*)"$/`

### When I save the form

Save the form with the editor's "Save" button, and wait for the page the site answers with.

```gherkin
When I save the form
And I save the form
Then I save the form
When I save the form
And I save the form
```

Pattern: `/^I save the form$/`

### Then the form should have no configuration errors

The configuration errors the plugin found in the saved form (an address it cannot use, a mail-tag of no field): how many there are, in every tab.

```gherkin
Then the form should have no configuration errors
Then the form should have 1 configuration error
And the form should have 2 configuration errors
And the form should have no configuration errors
Then the form should have 3 configuration errors
```

Pattern: `/^the form should have (no|\d+) configuration errors?$/`

### Then the "To" of the mail should show the configuration error "Invalid mailbox syntax is used."

The configuration error the plugin shows under a field of the mail, of the second mail, or of the form template.

```gherkin
Then the "To" of the mail should show the configuration error "Invalid mailbox syntax is used."
Then the "Additional headers" of the mail should show the configuration error "Invalid mailbox syntax is used in the Reply-To field."
And the "To" of the second mail should show the configuration error "Invalid mailbox syntax is used."
And the "From" of the mail should show the configuration error "Sender email address does not belong to the site domain."
Then the "Subject" of the mail should show the configuration error "There is a possible empty field."
```

Pattern: `/^the "([^"]*)" of the (second )?mail should show the configuration error "([^"]*)"$/`

### Then the editor should show the shortcode of the form

The editor of a saved form shows the shortcode that puts the form on a page, with its title.

```gherkin
Then the editor should show the shortcode of the form
And the editor should show the shortcode of the form
Then the editor should not show the shortcode of the form
And the editor should not show the shortcode of the form
But the editor should show the shortcode of the form
```

Pattern: `/^the editor should( not)? show the shortcode of the form$/`

### When I copy the form

Copy the form of the editor ("Duplicate"), or delete it ("Delete", answered yes). A copy is named "<title>_copy" and is deleted when the scenario ends.

```gherkin
When I copy the form
When I delete the form
And I copy the form
And I delete the form
Then I delete the form
```

Pattern: `/^I (copy|delete) the form$/`

### Then I should not be able to edit the form

An account that may not edit forms opens one: the editor says so and offers no "Save".

```gherkin
Then I should not be able to edit the form
Then I should be able to edit the form
And I should not be able to edit the form
And I should be able to edit the form
But I should not be able to edit the form
```

Pattern: `/^I should( not)? be able to edit the form$/`

### When I put the form "Webship test form" on a new page "Webship test page"

Put a form on a new page of the site (its shortcode in the page's content, published), and go to that page. The page is deleted when the scenario ends. The account logged in must be allowed to publish pages.

```gherkin
When I put the form "Webship test form" on a new page "Webship test page"
When I put the form "Webship test quote request" on a new page "Webship test quote"
And I put the form "Contact form 1" on a new page "Webship test contact"
And I put the form "Webship test newsletter" on a new page "Webship test newsletter page"
When I put the form "Webship event registration" on a new page "Webship test registration"
```

Pattern: `/^I put the form "([^"]*)" on a new page "([^"]*)"$/`

### When I enter "Visitor Test" in the "Your name" field

Type a value in a field of the form: a line of text, an email, a phone number, an address, a number, a date (YYYY-MM-DD) or a message. The field is named by its label.

```gherkin
When I enter "Visitor Test" in the "Your name" field
When I enter "visitor@example.org" in the "Your email" field
And I enter "2" in the "Number of seats" field
And I enter "2027-03-15" in the "Preferred date" field
And I enter "See you there." in the "Your message (optional)" field
```

Pattern: `/^I enter "([^"]*)" in the "([^"]*)" field$/`

### When I choose "Evening" in the "Session" field

Choose a value of a drop-down menu or of a group of radio buttons, by the words a person reads.

```gherkin
When I choose "Evening" in the "Session" field
When I choose "Phone" in the "How should we contact you?" field
And I choose "Morning" in the "Session" field
And I choose "Email" in the "How should we contact you?" field
When I choose "Afternoon" in the "Session" field
```

Pattern: `/^I choose "([^"]*)" in the "([^"]*)" field$/`

### When I tick "Building" in the "Topics" field

Tick or untick a box of a group of checkboxes, by the words beside it.

```gherkin
When I tick "Building" in the "Topics" field
When I tick "Testing" in the "Topics" field
And I tick "Hosting" in the "Topics" field
When I untick "Building" in the "Topics" field
And I untick "Testing" in the "Topics" field
```

Pattern: `/^I (tick|untick) "([^"]*)" in the "([^"]*)" field$/`

### When I tick the box "I agree that the organisers keep my details for this event."

Tick or untick the single box of an agreement (an acceptance), by the first words beside it. Until it is ticked, the plugin keeps the send button disabled.

```gherkin
When I tick the box "I agree that the organisers keep my details for this event."
When I tick the box "I agree"
And I tick the box "I agree that the organisers"
When I untick the box "I agree"
And I untick the box "I agree that the organisers keep my details for this event."
```

Pattern: `/^I (tick|untick) the box "([^"]*)"$/`

### When I answer the quiz "What is 2 + 3?" with "5"

Answer the quiz of the form, named by its question.

```gherkin
When I answer the quiz "What is 2 + 3?" with "5"
When I answer the quiz "What is 2 + 3?" with "4"
And I answer the quiz "What is 2 + 3?" with "five"
And I answer the quiz "What is 2 + 3?" with ""
When I answer the quiz "What is 2 + 3" with "5"
```

Pattern: `/^I answer the quiz "([^"]*)" with "([^"]*)"$/`

### When I attach "notes.txt" to the "Attachment (optional)" field

Attach a file to a file field: a file of the project's tests/fixtures/ (or a path from the project folder), or a made-up text file of a size, to try the field's limit. This pack ships notes.txt, notes.pdf and notes.csv.

```gherkin
When I attach "notes.txt" to the "Attachment (optional)" field
When I attach "notes.pdf" to the "Attachment (optional)" field
When I attach "notes.csv" to the "Attachment (optional)" field
When I attach a file of 2 MB to the "Attachment (optional)" field
And I attach a file of 10 KB to the "Attachment (optional)" field
```

Pattern: `/^I attach (?:"([^"]*)"|a file of (\d+) (KB|MB)) to the "([^"]*)" field$/`

### When I send the form

Press the form's send button (whatever its label, or the one named) and wait for the site's answer: the plugin's own event when it has answered, then the clearing it does after a sent form.

```gherkin
When I send the form
When I send the form with "Register"
And I send the form
And I send the form with "Submit"
When I send the form with "Send"
```

Pattern: `/^I send the form(?: with "([^"]*)")?$/`

### Then the form should show the fields "Your name", "Your email", "Subject"

The form shows these fields, by the words a person reads beside them, in this order or not.

```gherkin
Then the form should show the fields "Your name", "Your email", "Subject"
Then the form should show the fields "Your name", "Your email", "Subject", "Your message (optional)" in this order
And the form should show the fields "Session", "Topics"
Then the form should show the fields "What is 2 + 3?"
And the form should show the fields "Phone", "Website", "Number of seats" in this order
```

Pattern: `/^the form should show the fields "(.*)"( in this order)?$/`

### Then the "Your name" field should be required

A field of the form must be filled in (the plugin marks it with aria-required), or not.

```gherkin
Then the "Your name" field should be required
Then the "Your email" field should be required
And the "Session" field should be required
Then the "Phone" field should not be required
And the "Your message (optional)" field should not be required
```

Pattern: `/^the "([^"]*)" field should( not)? be required$/`

### Then the "Session" field should offer "Morning", "Afternoon", "Evening"

A drop-down menu or a group of boxes offers these values, all of them and in this order. The empty first item of a menu counts only when the step names it.

```gherkin
Then the "Session" field should offer "Morning", "Afternoon", "Evening"
Then the "Topics" field should offer "Testing", "Building", "Hosting"
And the "How should we contact you?" field should offer "Email", "Phone"
Then the "Session" field should offer "—Please choose an option—", "Morning", "Afternoon", "Evening"
But the "Session" field should offer "Morning", "Afternoon", "Evening"
```

Pattern: `/^the "([^"]*)" field should offer "(.*)"$/`

### Then I should not be able to send the form

Whether the form can be sent: the plugin disables its send button while a box of agreement is not ticked.

```gherkin
Then I should not be able to send the form
Then I should be able to send the form
And I should not be able to send the form
And I should be able to send the form
But I should not be able to send the form
```

Pattern: `/^I should( not)? be able to send the form$/`

### Then the form should be cleared

After a form was sent, the plugin clears it: every field is back to what it showed first (empty, or its default value), every box back as it was.

```gherkin
Then the form should be cleared
And the form should be cleared
Then the form should not be cleared
And the form should not be cleared
But the form should not be cleared
```

Pattern: `/^the form should( not)? be cleared$/`

### Then the list of forms should include "Contact form 1"

The list of forms lists a form, by its title, or not.

```gherkin
Then the list of forms should include "Contact form 1"
Then the list of forms should include "Webship event registration"
And the list of forms should include "Webship test form_copy"
Then the list of forms should not include "Webship test form"
And the list of forms should not include "Contact form 1"
```

Pattern: `/^the list of forms should( not)? include "([^"]*)"$/`

### Then the form "Webship test form" should be marked with configuration errors

The list marks a form whose configuration has errors ("has config errors" beside its title), or not.

```gherkin
Then the form "Webship test form" should be marked with configuration errors
Then the form "Contact form 1" should not be marked with configuration errors
And the form "Webship event registration" should not be marked with configuration errors
And the form "Webship test quote request" should be marked with configuration errors
But the form "Webship test form" should not be marked with configuration errors
```

Pattern: `/^the form "([^"]*)" should( not)? be marked with configuration errors$/`

### When I search the forms for "registration"

Search the list of forms with its search box, and wait for the list it answers with.

```gherkin
When I search the forms for "registration"
When I search the forms for "Contact"
And I search the forms for "Webship test form"
When I search the forms for "no form has this title"
And I search the forms for "event"
```

Pattern: `/^I search the forms for "([^"]*)"$/`

### When I copy the form "Contact form 1" from the list

Copy a form from its row of the list ("Duplicate"). The copy, "<title>_copy", is deleted when the scenario ends.

```gherkin
When I copy the form "Contact form 1" from the list
When I copy the form "Webship event registration" from the list
And I copy the form "Webship test form" from the list
When I copy the form "Contact form 1" from the list
And I copy the form "Webship event registration" from the list
```

Pattern: `/^I copy the form "([^"]*)" from the list$/`

### When I delete the forms "Webship test form" from the list

Delete forms with the list's bulk action: their boxes ticked, "Delete" chosen and applied.

```gherkin
When I delete the forms "Webship test form" from the list
When I delete the forms "Webship test form", "Webship test form_copy" from the list
And I delete the forms "Webship test quote request" from the list
When I delete the forms "Contact form 1_copy" from the list
And I delete the forms "Webship test form_copy" from the list
```

Pattern: `/^I delete the forms "(.*)" from the list$/`

### Then the list of forms should offer to add a form

What the list offers an account: "Add Contact Form", and a row's "Duplicate" and box for the bulk actions. An author reads the list and none of these.

```gherkin
Then the list of forms should offer to add a form
Then the list of forms should not offer to add a form
And the list of forms should offer to copy "Contact form 1"
And the list of forms should not offer to copy "Contact form 1"
But the list of forms should not offer to add a form
```

Pattern: `/^the list of forms should( not)? offer to (?:add a form|copy "([^"]*)")$/`

### Then a mail "registration" should reach "administrator@example.com"

A mail with these words in its subject reached an address during the scenario (waited for), or none did.

```gherkin
Then a mail "registration" should reach "administrator@example.com"
Then a mail "Your registration on Webship Events" should reach "visitor@example.org"
And a mail "registration" should reach "admin"
Then no mail "Your registration" should reach "visitor@example.org"
And no mail "registration" should reach "administrator@example.com"
```

Pattern: `/^(a|no) mail "([^"]*)" should reach "([^"]*)"$/`

### Then the mail "registration" should read "Session: Evening"

The text of the newest mail of the scenario with these words in its subject holds some words.

```gherkin
Then the mail "registration" should read "Session: Evening"
Then the mail "Your registration" should read "Hello Visitor Test,"
And the mail "registration" should read "Topics: Building, Hosting"
And the mail "Your registration" should read "Thank you for registering for the Evening session"
Then the mail "registration" should not read "Phone: +1"
```

Pattern: `/^the mail "([^"]*)" should( not)? read "([^"]*)"$/`

### Then the mail "registration" should come from "noreply@example.org"

Who the newest mail of the scenario with these words in its subject comes from, and who an answer goes to.

```gherkin
Then the mail "registration" should come from "noreply@example.org"
Then the mail "registration" should reply to "visitor@example.org"
And the mail "Your registration" should reply to "administrator@example.com"
And the mail "Your registration" should come from "Webship Events"
Then the mail "registration" should reply to "admin"
```

Pattern: `/^the mail "([^"]*)" should (come from|reply to) "([^"]*)"$/`

### Then the mail "registration" should carry the file "notes.txt"

The files the newest mail of the scenario with these words in its subject carries.

```gherkin
Then the mail "registration" should carry the file "notes.txt"
Then the mail "registration" should carry the file "notes.pdf"
Then the mail "Your registration" should carry no file
And the mail "registration" should carry no file
And the mail "registration" should carry the file "notes.txt"
```

Pattern: `/^the mail "([^"]*)" should carry (?:the file "([^"]*)"|(no) file)$/`
