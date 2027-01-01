# @webship-js/mailpit-steps

> Source: @webship-js/mailpit-steps 2.0.1 (npm, MIT), https://github.com/webship/mailpit-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given the inbox is empty
- Then an email to "visitor@example.org" should arrive
- Then no email to "nobody@example.org" should arrive
- Then 2 emails to "visitor@example.org" should have arrived
- When I open the newest email to "visitor@example.org"
- Then the email should have the attachment "notes.txt"
- Then the email should have 2 attachments
- Then the attachment "report.pdf" should be of the type "application/pdf"
- Then the attachment "notes.txt" should contain "Visits: 42"
- Then the attachment "report.pdf" should be the same as the file "site/files/report.pdf"
- Given I am on the inbox
- When I search the inbox for "to:editor@example.com"
- Then the inbox should list the email "Reset your password"
- Then the inbox should list 3 emails
- When I open the email "Reset your password" in the inbox
- When I switch to the "Text" view of the email
- Then the email view should show "Reset my password"
- Then the "Subject" of the opened email should show "Reset your password"
- Then the opened email should list the attachment "notes.txt"
- When I delete all emails in the inbox
- Then the email should have a link "Reset my password"
- When I follow the link "Reset my password" in the email
- Then every link in the email should work
- Then the email should contain a 6-digit code
- When I fill in "Code" with the code from the email
- Then the email subject should be "Reset your password"
- Then the email should be from "noreply@example.org"
- Then the email should be sent to "visitor@example.org"
- Then the email should reply to "reports@example.org"
- Then the email body should contain "Someone asked to reset the password"
- Then the email should have an HTML part and a text part
- Then the email header "X-Webship-Demo" should be "password-reset"

Cucumber step definitions for the mail a site sends, read in the local mail catcher (Mailpit, built into every DDEV project), a plugin for webship-js (Playwright and Cucumber): the email half of sign-up, password reset and login-code recipes. Wait for the newest email to an address, check its subject, sender, words, HTML and text parts and headers, follow a link in it, type its code, check its attachments, empty the inbox, through the catcher's API and in its web inbox.

- Install: `npm install --save-dev @webship-js/mailpit-steps`
- npm: https://www.npmjs.com/package/@webship-js/mailpit-steps
- Source: https://github.com/webship/mailpit-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/mailpit-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (32)

### Given the inbox is empty

Deletes every email the mail catcher holds, through its API, and checks it is empty.

```gherkin
Given the inbox is empty
When I empty the inbox
And we empty the inbox
Given the inbox is empty
When I empty the inbox
```

Pattern: `/^(?:the inbox is empty|(?:I|we) empty the inbox)$/`

### Then an email to "visitor@example.org" should arrive

An email to an address (in its To or Cc) arrives during the scenario, optionally with words in its subject: the step waits for it (worldParameters.mail.wait seconds, 15 by default).

```gherkin
Then an email to "visitor@example.org" should arrive
Then an email to "editor@example.com" with the subject "Reset your password" should arrive
And an email to "editor" with the subject "Reset" should arrive
Then an email to "copy@example.org" with the subject "Your report" should arrive
Then an email to "visitor@example.org" with the subject "Confirm your address" should arrive
```

Pattern: `/^an email to "([^"]*)"(?: with the subject "([^"]*)")? should arrive$/`

### Then no email to "nobody@example.org" should arrive

No email to an address (with words in its subject, when given) arrives during the scenario: the step gives the site a few seconds (worldParameters.mail.quiet, 3 by default) to send one, then looks.

```gherkin
Then no email to "nobody@example.org" should arrive
Then no email to "visitor@example.org" with the subject "Reset your password" should arrive
And no email to "editor" with the subject "Confirm" should arrive
Then no email to "unknown@example.org" should arrive
Then no email to "administrator@example.com" should arrive
```

Pattern: `/^no email to "([^"]*)"(?: with the subject "([^"]*)")? should arrive$/`

### Then 2 emails to "visitor@example.org" should have arrived

How many emails to an address arrived during the scenario (waited for until there are that many, then checked that there are no more).

```gherkin
Then 2 emails to "visitor@example.org" should have arrived
Then one email to "editor@example.com" should have arrived
And three emails to "visitor@example.org" should have arrived
Then no emails to "nobody@example.org" should have arrived
Then 1 email to "editor" should have arrived
```

Pattern: `/^(\d+|no|one|two|three|four|five|six|seven|eight|nine|ten) emails? to "([^"]*)" should have arrived$/`

### When I open the newest email to "visitor@example.org"

Opens the newest email to an address (with words in its subject, when given) that arrived during the scenario, waiting for it: the steps about "the email" read it next.

```gherkin
When I open the newest email to "visitor@example.org"
When I open the newest email to "editor@example.com" with the subject "Reset your password"
And I open the newest email to "editor"
When we open the newest email to "copy@example.org" with the subject "report"
When I open the newest email to "visitor@example.org" with the subject "Your login code"
```

Pattern: `/^(?:I|we) open the newest email to "([^"]*)"(?: with the subject "([^"]*)")?$/`

### Then the email should have the attachment "notes.txt"

The email carries a file of that name, or does not.

```gherkin
Then the email should have the attachment "notes.txt"
Then the email should have the attachment "report.pdf"
And the email should not have the attachment "report.pdf"
Then the email should have the attachment "notes.txt"
And the email should not have the attachment "invoice.pdf"
```

Pattern: `/^the email should( not)? have the attachment "([^"]*)"$/`

### Then the email should have 2 attachments

How many files the email carries (pictures inside the HTML are not attachments).

```gherkin
Then the email should have 2 attachments
Then the email should have no attachments
And the email should have one attachment
Then the email should have 1 attachment
And the email should have two attachments
```

Pattern: `/^the email should have (\d+|no|one|two|three|four|five|six|seven|eight|nine|ten) attachments?$/`

### Then the attachment "report.pdf" should be of the type "application/pdf"

The type the email gives a file it carries (its Content-Type, without the parameters).

```gherkin
Then the attachment "report.pdf" should be of the type "application/pdf"
Then the attachment "notes.txt" should be of the type "text/plain"
And the attachment "report.pdf" should be of the type "application/pdf"
Then the attachment "notes.txt" should be of the type "text/plain"
And the attachment "report.pdf" should be of the type "application/pdf"
```

Pattern: `/^the attachment "([^"]*)" should be of the type "([^"]*)"$/`

### Then the attachment "notes.txt" should contain "Visits: 42"

What a text file the email carries says (read as UTF-8 text).

```gherkin
Then the attachment "notes.txt" should contain "Visits: 42"
And the attachment "notes.txt" should not contain "Visits: 0"
Then the attachment "notes.txt" should contain "Webship mail demo report"
And the attachment "notes.txt" should contain "Sign-ups: 7"
Then the attachment "notes.txt" should not contain "error"
```

Pattern: `/^the attachment "([^"]*)" should( not)? contain "([^"]*)"$/`

### Then the attachment "report.pdf" should be the same as the file "site/files/report.pdf"

A file the email carries is the same, byte for byte, as a file of the project (a path from the project's folder, or from tests/fixtures/; else the pack's own tests/fixtures/).

```gherkin
Then the attachment "report.pdf" should be the same as the file "site/files/report.pdf"
Then the attachment "notes.txt" should be the same as the file "notes.txt"
And the attachment "report.pdf" should be the same as the file "report.pdf"
Then the attachment "notes.txt" should be the same as the file "site/files/notes.txt"
And the attachment "report.pdf" should be the same as the file "tests/fixtures/report.pdf"
```

Pattern: `/^the attachment "([^"]*)" should be the same as the file "([^"]*)"$/`

### Given I am on the inbox

Opens the mail catcher's web inbox in the browser (worldParameters.mail.url) and waits for its list.

```gherkin
Given I am on the inbox
When I go to the inbox
And we go to the inbox
Given we are on the inbox
When I go to the inbox
```

Pattern: `/^(?:(?:I am|we are) on|(?:I|we) go to) the inbox$/`

### When I search the inbox for "to:editor@example.com"

Searches the inbox, as a person types in its search box: words, or the catcher's search terms (to:, from:, subject:, has:attachment, is:unread).

```gherkin
When I search the inbox for "to:editor@example.com"
When I search the inbox for "Reset your password"
And we search the inbox for "has:attachment"
When I search the inbox for "subject:report"
When I search the inbox for "is:unread"
```

Pattern: `/^(?:I|we) search the inbox for "([^"]*)"$/`

### Then the inbox should list the email "Reset your password"

The inbox lists an email with these words in its subject, or does not (it waits for a new one to show up, since the list receives new mail live).

```gherkin
Then the inbox should list the email "Reset your password"
Then the inbox should not list the email "Your login code"
And the inbox should list the email "Your report"
Then the inbox should list the email "Confirm your address"
And the inbox should not list the email "Reset your password"
```

Pattern: `/^the inbox should( not)? list the email "([^"]*)"$/`

### Then the inbox should list 3 emails

How many emails the list shows (the page of the list, up to its page size), and how many are unread (the inbox's unread count).

```gherkin
Then the inbox should list 3 emails
Then the inbox should list no emails
And the inbox should list one email
Then the inbox should show 2 unread emails
And the inbox should show no unread emails
```

Pattern: `/^the inbox should (list|show) (\d+|no|one|two|three|four|five|six|seven|eight|nine|ten) (unread )?emails?$/`

### When I open the email "Reset your password" in the inbox

Opens in the inbox the newest listed email with these words in its subject, or the email a step opened through the API ("the email"), and waits for its header table.

```gherkin
When I open the email "Reset your password" in the inbox
When I open the email in the inbox
And we open the email "Your report" in the inbox
When I open the email "Confirm your address" in the inbox
When we open the email in the inbox
```

Pattern: `/^(?:I|we) open the email(?: "([^"]*)")? in the inbox$/`

### When I switch to the "Text" view of the email

Shows a view of the opened email, by the name of its tab: HTML, HTML Source, Text, Headers, Raw, HTML Check, Link Check.

```gherkin
When I switch to the "Text" view of the email
When I switch to the "Headers" view of the email
And we switch to the "HTML Source" view of the email
When I switch to the "Raw" view of the email
When I switch to the "HTML" view of the email
```

Pattern: `/^(?:I|we) switch to the "([^"]*)" view of the email$/`

### Then the email view should show "Reset my password"

The view now shown of the opened email (the HTML preview, the text, the headers…) shows some words, or does not.

```gherkin
Then the email view should show "Reset my password"
Then the email view should show "X-Webship-Demo"
And the email view should not show "Unsubscribe"
Then the email view should show "The link works for one hour."
And the email view should show "Content-Type: multipart/alternative"
```

Pattern: `/^the email view should( not)? show "([^"]*)"$/`

### Then the "Subject" of the opened email should show "Reset your password"

The header table of the opened email: a line (From, To, Cc, Reply-To, Subject…) shows some words.

```gherkin
Then the "Subject" of the opened email should show "Reset your password"
Then the "To" of the opened email should show "editor@example.com"
And the "Reply-To" of the opened email should show "reports@example.org"
Then the "From" of the opened email should show "Webship Mail Demo"
And the "Cc" of the opened email should show "copy@example.org"
```

Pattern: `/^the "([^"]*)" of the opened email should show "([^"]*)"$/`

### Then the opened email should list the attachment "notes.txt"

The opened email lists a file it carries (the "Attachments" list of the inbox), or does not.

```gherkin
Then the opened email should list the attachment "notes.txt"
Then the opened email should list the attachment "report.pdf"
And the opened email should not list the attachment "report.pdf"
Then the opened email should list the attachment "notes.txt"
And the opened email should not list the attachment "invoice.pdf"
```

Pattern: `/^the opened email should( not)? list the attachment "([^"]*)"$/`

### When I delete all emails in the inbox

Deletes every email in the inbox, as a person does: "Delete all", then "Delete" in the dialog that asks; then waits for the empty list.

```gherkin
When I delete all emails in the inbox
And we delete all emails in the inbox
When I delete all emails in the inbox
When we delete all emails in the inbox
And I delete all emails in the inbox
```

Pattern: `/^(?:I|we) delete all emails in the inbox$/`

### Then the email should have a link "Reset my password"

The email has a link: by the words a person reads on it, or to an address (the whole address or a part of it).

```gherkin
Then the email should have a link "Reset my password"
Then the email should have a link to "/reset-password?token="
And the email should not have a link to "/unsubscribe"
Then the email should have a link to "/confirm"
And the email should not have a link "Unsubscribe"
```

Pattern: `/^the email should( not)? have a link (to )?"([^"]*)"$/`

### When I follow the link "Reset my password" in the email

Opens a link of the email in the browser: by its words, to an address (or part of it), or the first one. The page it leads to is then the current page, for the webship-js steps.

```gherkin
When I follow the link "Reset my password" in the email
When I follow the link to "/confirm?token=" in the email
And I follow the first link in the email
When we follow the link "Confirm my address" in the email
When I follow the link to "/reset-password" in the email
```

Pattern: `/^(?:I|we) follow (?:the link (to )?"([^"]*)"|the (first) link) in the email$/`

### Then every link in the email should work

Every link of the email answers (a status below 400), checked from the test run, so the links to the local site count too. Pictures and style sheets are not links.

```gherkin
Then every link in the email should work
And every link in the email should work
Then every link in the email should work
And every link in the email should work
Then every link in the email should work
```

Pattern: `/^every link in the email should work$/`

### Then the email should contain a 6-digit code

The email holds a code: a number of that many digits standing alone in its words (4 to 8 digits when no length is given). The step keeps it for the next steps.

```gherkin
Then the email should contain a 6-digit code
Then the email should contain a code
And the email should contain a 6-digit code
Then the email should contain a 4-digit code
And the email should contain a code
```

Pattern: `/^the email should contain an? (?:(\d+)-digit )?code$/`

### When I fill in "Code" with the code from the email

Types the code of the email (a number of 4 to 8 digits, or of that many digits) into a field found by its label, name, id or placeholder.

```gherkin
When I fill in "Code" with the code from the email
When I fill in "Code" with the 6-digit code from the email
And we fill in "code" with the code from the email
When I fill in "Verification code" with the code from the email
When I fill in "Code" with the 6-digit code from the email
```

Pattern: `/^(?:I|we) fill in "([^"]*)" with the (?:(\d+)-digit )?code from the email$/`

### Then the email subject should be "Reset your password"

The subject of the email is a text (letter case and white space aside), or holds some words.

```gherkin
Then the email subject should be "Reset your password"
Then the email subject should contain "Confirm"
And the email subject should not contain "Invoice"
Then the email subject should be "Your report"
And the email subject should not be "Your login code"
```

Pattern: `/^the email subject should( not)? (be|contain) "([^"]*)"$/`

### Then the email should be from "noreply@example.org"

Who sent the email: an address, or the sender's name.

```gherkin
Then the email should be from "noreply@example.org"
Then the email should be from "Webship Mail Demo"
And the email should not be from "visitor@example.org"
Then the email should be from "noreply@example.org"
And the email should be from "Webship Mail Demo"
```

Pattern: `/^the email should( not)? be from "([^"]*)"$/`

### Then the email should be sent to "visitor@example.org"

Who the email is for: an address (or the handle of an account) in its To or its Cc. A blind copy is not in the mail the catcher receives, so no step reads it.

```gherkin
Then the email should be sent to "visitor@example.org"
Then the email should be copied to "copy@example.org"
And the email should not be copied to "visitor@example.org"
Then the email should be sent to "editor"
And the email should not be sent to "copy@example.org"
```

Pattern: `/^the email should( not)? be (sent|copied) to "([^"]*)"$/`

### Then the email should reply to "reports@example.org"

Where an answer to the email goes (its Reply-To): an address or a name.

```gherkin
Then the email should reply to "reports@example.org"
Then the email should reply to "Webship Reports"
And the email should reply to "reports@example.org"
Then the email should reply to "reports@example.org"
And the email should reply to "Webship Reports"
```

Pattern: `/^the email should reply to "([^"]*)"$/`

### Then the email body should contain "Someone asked to reset the password"

The words of the email hold some words: its body (the text part, or the words of the HTML part when it has no text part), its text part only, or its HTML part only (the words a person reads in it, without the tags).

```gherkin
Then the email body should contain "Someone asked to reset the password"
Then the email text should contain "The link works for one hour."
And the email HTML should contain "Confirm my address"
Then the email body should not contain "password"
And the email HTML should not contain "{{ name }}"
```

Pattern: `/^the email (body|text|HTML) should( not)? contain "([^"]*)"$/`

### Then the email should have an HTML part and a text part

The parts of the email: an HTML part with a text part beside it, an HTML part only, or plain text only.

```gherkin
Then the email should have an HTML part and a text part
Then the email should be plain text only
And the email should have an HTML part only
Then the email should have an HTML part and a text part
Then the email should be plain text only
```

Pattern: `/^the email should (have an HTML part and a text part|have an HTML part only|be plain text only)$/`

### Then the email header "X-Webship-Demo" should be "password-reset"

A header of the email has a value (the whole value, letter case aside), holds some words, or is there at all.

```gherkin
Then the email header "X-Webship-Demo" should be "password-reset"
Then the email header "Content-Type" should contain "multipart/alternative"
And the email should have the header "Message-Id"
Then the email should not have the header "List-Unsubscribe"
And the email header "MIME-Version" should be "1.0"
```

Pattern: `/^the email (?:header "([^"]*)" should (be|contain) "([^"]*)"|should( not)? have the header "([^"]*)")$/`
