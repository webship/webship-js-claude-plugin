# @webship-js/roundcube-steps

> Source: @webship-js/roundcube-steps 2.0.3 (npm, MIT), https://github.com/webship/roundcube-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I start a new message
- When I reply to the message "Webship weekly report"
- When I write to "bob@example.com"
- When I set the subject to "Webship test hello"
- When I write the text "A test mail from the scenario."
- When I insert the response "Thanks"
- Then the message should go to "Bob Test"
- When I send the message
- When I save the message as a draft
- When I discard the message
- When I add the contact "Webship Tester" with the address "tester@example.com"
- Then the contact list should show "Bob Test"
- When I open the contact "Bob Test"
- Then the contact should show "bob@example.com"
- When I delete the contact "Webship Tester"
- When I create the group "Webship test group"
- Then the address book should list the group "Webship team"
- When I add the contact "Carol Test" to the group "Webship team"
- Then the group "Webship team" should list "Bob Test"
- When I delete the group "Webship test group"
- When I open the folder "Sent"
- Then the folder "Inbox" should show 2 unread
- Then the message list should show "Webship weekly report"
- Then the message list should show "Lunch on Friday", "Webship weekly report" in this order
- Then the message "Webship weekly report" should be unread
- When I open the message "The test plan, attached"
- Then the message should be from "Bob Test"
- Then the message should list the attachment "test-plan.txt"
- When I mark the message "Webship weekly report" as flagged
- When I delete the message "Webship news: November"
- When I move the message "Webship weekly report" to the folder "Projects"
- When I search the mail for "report"
- Given I am logged in to the webmail as "alice"
- When I log in to the webmail with the address "alice@example.com" and the password "Not-the-password-1"
- Then the webmail should refuse the login with "Login failed."
- Then I should be logged in to the webmail as "alice@example.com"
- When I log out of the webmail
- Then the webmail should say "Message(s) moved to Trash successfully."
- When I create the folder "Webship test folder"
- When I rename the folder "Projects" to "Webship test projects"
- When I delete the folder "Webship test folder"
- Then the folder list should show "Webship test folder"
- When I add the identity "Alice at work" with the address "alice@example.com"
- When I delete the identity "Webship test identity <alice@example.com>"
- Then the identities should list "Alice Test <alice@example.com>"
- When I add the response "Webship test response" with the text "I will answer tomorrow."
- When I delete the response "Webship test response"
- Then the responses should list "Thanks"
- When I set the preference "Time format" to "07:30 AM" in "User Interface"
- Then the preference "Time format" in "User Interface" should be "07:30 AM"

Cucumber step definitions for Roundcube webmail, a plugin for webship-js (Playwright and Cucumber): the login, the mail list and a message, writing, replying and sending, folders, the address book and its groups, and the settings (identities, responses, preferences).

- Install: `npm install --save-dev @webship-js/roundcube-steps`
- npm: https://www.npmjs.com/package/@webship-js/roundcube-steps
- Source: https://github.com/webship/roundcube-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions
- Load it: add `'node_modules/@webship-js/roundcube-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (50)

### When I start a new message

Start a new message with the menu's "Compose".

```gherkin
When I start a new message
When we start a new message
And I start a new message
Given I start a new message
When I start a new message
```

Pattern: `/^(?:I|we) start a new message$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/when-i-start-a-new-message

### When I reply to the message "Webship weekly report"

Reply to, reply to all of, or forward a message of the list, by its subject, with the toolbar: the compose screen opens with the recipients, the subject and the text the webmail fills in. (The message is selected first, which marks it read; what it was comes back when the scenario ends.)

```gherkin
When I reply to the message "Webship weekly report"
When I reply to all of the message "Webship weekly report"
When I forward the message "The test plan, attached"
When we reply to the message "Lunch on Friday"
When I forward the message "Webship news: November"
```

Pattern: `/^(?:I|we) (reply to|reply to all of|forward) the message "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/when-i-reply-to-the-message

### When I write to "bob@example.com"

Add a recipient to the message being written, in its "To" field (or "Cc" / "Bcc", which the field menu adds first): an address, or an account of the users registry by its handle.

```gherkin
When I write to "bob@example.com"
When I write to "bob"
When I add "alice@example.com" as Cc
And we write to "Bob Test <bob@example.com>"
When I add "bob@example.com" as Bcc
```

Pattern: `/^(?:I|we) (?:write to "([^"]*)"|add "([^"]*)" as (Cc|Bcc))$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/when-i-write-to

### When I set the subject to "Webship test hello"

Set the subject of the message being written.

```gherkin
When I set the subject to "Webship test hello"
When we set the subject to "Webship test plan"
And I set the subject to "Webship test report"
When I set the subject to "Webship test draft"
When I set the subject to "Webship test question"
```

Pattern: `/^(?:I|we) set the subject to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/when-i-set-the-subject-to

### When I write the text "A test mail from the scenario."

Write the text of the message being written (it replaces what the text holds).

```gherkin
When I write the text "A test mail from the scenario."
When we write the text "See you on Friday."
And I write the text "The report is attached."
When I write the text "Hello Bob"
When I write the text "Thank you."
```

Pattern: `/^(?:I|we) write the text "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/when-i-write-the-text

### When I insert the response "Thanks"

Insert a response (a saved text of Settings > Responses) into the message being written, with the toolbar's "Insert a response".

```gherkin
When I insert the response "Thanks"
When we insert the response "Thanks"
And I insert the response "Thanks"
When I insert the response "Webship test response"
When I insert the response "Thanks"
```

Pattern: `/^(?:I|we) insert the response "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/when-i-insert-the-response

### Then the message should go to "Bob Test"

The message being written: who it goes to (in its "To" field), its subject, or a text it holds.

```gherkin
Then the message should go to "Bob Test"
Then the subject should be "Re: Webship weekly report"
Then the text should contain "Bob Test wrote:"
And the message should go to "bob@example.com"
Then the text should contain "Thank you, I will look at it today."
```

Pattern: `/^the (message should go to|subject should be|text should contain) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/then-the-message-should-go-to

### When I send the message

Send the message being written with "Send": the webmail sends it and goes back to the mail. The copy in the sender's sent folder, and the copy an account of the users registry got in its inbox, are taken away when the scenario ends.

```gherkin
When I send the message
When we send the message
And I send the message
Then I send the message
When I send the message
```

Pattern: `/^(?:I|we) send the message$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/when-i-send-the-message

### When I save the message as a draft

Save the message being written as a draft with "Save as draft"; the draft is taken away when the scenario ends.

```gherkin
When I save the message as a draft
When we save the message as a draft
And I save the message as a draft
Then I save the message as a draft
When I save the message as a draft
```

Pattern: `/^(?:I|we) save the message as a draft$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/when-i-save-the-message-as-a-draft

### When I discard the message

Leave the message being written without sending it: the menu's "Mail", then "Discard" in the webmail's question.

```gherkin
When I discard the message
When we discard the message
And I discard the message
Then I discard the message
When I discard the message
```

Pattern: `/^(?:I|we) discard the message$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/when-i-discard-the-message

### When I add the contact "Webship Tester" with the address "tester@example.com"

Add a contact to "Personal Addresses" with "Create": a name (its first word is the first name, the rest the last name) and an address. It is deleted when the scenario ends.

```gherkin
When I add the contact "Webship Tester" with the address "tester@example.com"
When we add the contact "Dana Test" with the address "dana@example.com"
And I add the contact "Webship Reviewer" with the address "reviewer@example.com"
When I add the contact "Erin Test" with the address "erin@example.com"
When I add the contact "Webship Tester" with the address "tester@example.com"
```

Pattern: `/^(?:I|we) add the contact "([^"]*)" with the address "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/when-i-add-the-contact-with-the-address

### Then the contact list should show "Bob Test"

The contact list (of "Personal Addresses", or of the group that is open) shows a contact by its name, or does not.

```gherkin
Then the contact list should show "Bob Test"
Then the contact list should not show "Webship Tester"
And the contact list should show "Carol Test"
Then the contact list should show "Webship Tester"
Then the contact list should not show "Dana Test"
```

Pattern: `/^the contact list should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/then-the-contact-list-should-show

### When I open the contact "Bob Test"

Open a contact of "Personal Addresses" by its name: the right side shows it.

```gherkin
When I open the contact "Bob Test"
When we open the contact "Carol Test"
And I open the contact "Webship Tester"
When I open the contact "Bob Test"
When I open the contact "Carol Test"
```

Pattern: `/^(?:I|we) open the contact "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/when-i-open-the-contact

### Then the contact should show "bob@example.com"

The contact open on the right side shows a text: its name, an address, a phone number. The text is what the contact's frame shows, line by line (the tab that is open; "Properties" when a contact opens).

```gherkin
Then the contact should show "bob@example.com"
Then the contact should show "Carol Test"
And the contact should show "tester@example.com"
Then the contact should show "Bob Test"
Then the contact should show "carol@example.com"
```

Pattern: `/^the contact should show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/then-the-contact-should-show

### When I delete the contact "Webship Tester"

Delete a contact of "Personal Addresses" by its name: select it, "Delete", and confirm. A scenario deletes a contact it added.

```gherkin
When I delete the contact "Webship Tester"
When we delete the contact "Dana Test"
And I delete the contact "Webship Reviewer"
When I delete the contact "Erin Test"
When I delete the contact "Webship Tester"
```

Pattern: `/^(?:I|we) delete the contact "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/when-i-delete-the-contact

### When I create the group "Webship test group"

Make a group of "Personal Addresses" with the address book's menu ("Add group"). It is deleted when the scenario ends.

```gherkin
When I create the group "Webship test group"
When we create the group "Webship test team"
And I create the group "Webship test reviewers"
When I create the group "Webship test group"
When I create the group "Webship test group"
```

Pattern: `/^(?:I|we) create the group "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/when-i-create-the-group

### Then the address book should list the group "Webship team"

The address book lists a group by its name, or does not.

```gherkin
Then the address book should list the group "Webship team"
Then the address book should not list the group "Webship test group"
And the address book should list the group "Webship test group"
Then the address book should list the group "Webship test team"
Then the address book should not list the group "Webship test reviewers"
```

Pattern: `/^the address book should( not)? list the group "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/then-the-address-book-should-list-the-group

### When I add the contact "Carol Test" to the group "Webship team"

Put a contact of "Personal Addresses" in one of its groups with "More" → "Assign to group...". It leaves the group when the scenario ends.

```gherkin
When I add the contact "Carol Test" to the group "Webship team"
When we add the contact "Bob Test" to the group "Webship test group"
And I add the contact "Webship Tester" to the group "Webship team"
When I add the contact "Carol Test" to the group "Webship test group"
When I add the contact "Carol Test" to the group "Webship team"
```

Pattern: `/^(?:I|we) add the contact "([^"]*)" to the group "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/when-i-add-the-contact-to-the-group

### Then the group "Webship team" should list "Bob Test"

A group of the address book lists a contact by its name, or does not (the group is opened first).

```gherkin
Then the group "Webship team" should list "Bob Test"
Then the group "Webship team" should not list "Carol Test"
And the group "Webship test group" should list "Bob Test"
Then the group "Webship team" should list "Carol Test"
Then the group "Webship test group" should not list "Webship Tester"
```

Pattern: `/^the group "([^"]*)" should( not)? list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/then-the-group-should-list

### When I delete the group "Webship test group"

Delete a group of the address book with its menu ("Delete group"), and confirm. A scenario deletes a group it made.

```gherkin
When I delete the group "Webship test group"
When we delete the group "Webship test team"
And I delete the group "Webship test reviewers"
When I delete the group "Webship test group"
When I delete the group "Webship test group"
```

Pattern: `/^(?:I|we) delete the group "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/when-i-delete-the-group

### When I open the folder "Sent"

Open a folder of the mail by the name the folder list shows.

```gherkin
When I open the folder "Sent"
When we open the folder "Inbox"
And I open the folder "Projects"
When I open the folder "Trash"
When I open the folder "Drafts"
```

Pattern: `/^(?:I|we) open the folder "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/when-i-open-the-folder

### Then the folder "Inbox" should show 2 unread

The unread count a folder of the folder list shows (none when it shows no count).

```gherkin
Then the folder "Inbox" should show 2 unread
Then the folder "Inbox" should show no unread
And the folder "Projects" should show no unread
Then the folder "Inbox" should show 3 unread
Then the folder "Inbox" should show 1 unread
```

Pattern: `/^the folder "([^"]*)" should show (no|\d+) unread$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/then-the-folder-should-show-2-unread

### Then the message list should show "Webship weekly report"

The message list of the open folder shows a message, by its subject, or does not.

```gherkin
Then the message list should show "Webship weekly report"
Then the message list should not show "Webship news: November"
And the message list should show "Notes from the meeting"
Then the message list should not show "Webship test hello"
Then the message list should show "Lunch on Friday"
```

Pattern: `/^the message list should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/then-the-message-list-should-show

### Then the message list should show "Lunch on Friday", "Webship weekly report" in this order

The message list shows these messages in this order (others may be between them).

```gherkin
Then the message list should show "Lunch on Friday", "Webship weekly report" in this order
Then the message list should show "Webship news: November", "The test plan, attached" in this order
And the message list should show "Lunch on Friday", "The test plan, attached", "Webship weekly report" in this order
Then the message list should show "The test plan, attached", "Webship weekly report" in this order
Then the message list should show "Lunch on Friday", "Webship news: November" in this order
```

Pattern: `/^the message list should show ((?:"[^"]*", )+"[^"]*") in this order$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/then-the-message-list-should-show-in-this-order

### Then the message "Webship weekly report" should be unread

A message of the list, by its subject, is read or unread, flagged or not flagged.

```gherkin
Then the message "Webship weekly report" should be unread
Then the message "Lunch on Friday" should be flagged
And the message "Webship news: November" should be read
Then the message "Webship weekly report" should be not flagged
Then the message "The test plan, attached" should be read
```

Pattern: `/^the message "([^"]*)" should be (read|unread|flagged|not flagged)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/then-the-message-should-be-unread

### When I open the message "The test plan, attached"

Open a message of the list by its subject: the preview shows it (and the webmail marks it read; what it was comes back when the scenario ends).

```gherkin
When I open the message "The test plan, attached"
When we open the message "Webship weekly report"
And I open the message "Lunch on Friday"
When I open the message "Notes from the meeting"
When I open the message "Webship news: November"
```

Pattern: `/^(?:I|we) open the message "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/when-i-open-the-message

### Then the message should be from "Bob Test"

The message open in the preview: its sender, its recipients, its subject, or a text of its body.

```gherkin
Then the message should be from "Bob Test"
Then the message should be to "Alice Test"
Then the message should have the subject "The test plan, attached"
Then the message should say "twelve scenarios passed"
And the message should be from "Webship Newsletter"
```

Pattern: `/^the message should (be from|be to|have the subject|say) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/then-the-message-should-be-from

### Then the message should list the attachment "test-plan.txt"

The attachments of the message open in the preview, by their file names.

```gherkin
Then the message should list the attachment "test-plan.txt"
Then the message should not list the attachment "test-plan.txt"
And the message should list the attachment "test-plan.txt"
Then the message should not list the attachment "report.pdf"
Then the message should list the attachment "test-plan.txt"
```

Pattern: `/^the message should( not)? list the attachment "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/then-the-message-should-list-the-attachment

### When I mark the message "Webship weekly report" as flagged

Mark a message of the list with the toolbar's "Mark": read, unread, flagged or unflagged. The message is selected first (which marks it read); what it was comes back when the scenario ends.

```gherkin
When I mark the message "Webship weekly report" as flagged
When I mark the message "The test plan, attached" as unread
When we mark the message "Lunch on Friday" as unflagged
And I mark the message "Webship weekly report" as read
When I mark the message "Webship news: November" as unread
```

Pattern: `/^(?:I|we) mark the message "([^"]*)" as (read|unread|flagged|unflagged)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/when-i-mark-the-message-as-flagged

### When I delete the message "Webship news: November"

Delete a message of the list with the toolbar's "Delete": the webmail moves it to the trash. It comes back to its folder when the scenario ends.

```gherkin
When I delete the message "Webship news: November"
When we delete the message "Lunch on Friday"
And I delete the message "Webship weekly report"
When I delete the message "The test plan, attached"
When I delete the message "Notes from the meeting"
```

Pattern: `/^(?:I|we) delete the message "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/when-i-delete-the-message

### When I move the message "Webship weekly report" to the folder "Projects"

Move a message of the list to another folder with "More" → "Move to...". It comes back to its folder when the scenario ends.

```gherkin
When I move the message "Webship weekly report" to the folder "Projects"
When we move the message "Lunch on Friday" to the folder "Projects"
And I move the message "Webship project plan" to the folder "Inbox"
When I move the message "The test plan, attached" to the folder "Junk"
When I move the message "Webship news: November" to the folder "Projects"
```

Pattern: `/^(?:I|we) move the message "([^"]*)" to the folder "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/when-i-move-the-message-to-the-folder

### When I search the mail for "report"

Search the open folder with the search box of the list: the list shows what it found.

```gherkin
When I search the mail for "report"
When we search the mail for "Lunch"
And I search the mail for "test plan"
When I search the mail for "Webship"
When I search the mail for "nothing like this"
```

Pattern: `/^(?:I|we) search the mail for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/when-i-search-the-mail-for

### Given I am logged in to the webmail as "alice"

Log in to the webmail as an account of the users registry (worldParameters.users in cucumber.js), by its handle: the login form of the front page, then the inbox. A session that is open is logged out first.

```gherkin
Given I am logged in to the webmail as "alice"
Given we are logged in to the webmail as "bob"
When I log in to the webmail as "alice"
And we log in to the webmail as "bob"
Given I am logged in to the webmail as "alice"
```

Pattern: `/^(?:(?:I am|we are) logged in|(?:I|we) log in) to the webmail as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/given-i-am-logged-in-to-the-webmail-as

### When I log in to the webmail with the address "alice@example.com" and the password "Not-the-password-1"

Log in to the webmail with an address and a password as they are written: for a login that must be refused. A scenario that must log in uses the handle of an account instead, so that no password is written in a feature.

```gherkin
When I log in to the webmail with the address "alice@example.com" and the password "Not-the-password-1"
When we log in to the webmail with the address "nobody@example.com" and the password "Not-the-password-1"
When I log in to the webmail with the address "alice@example.com" and the password ""
When I log in to the webmail with the address "bob@example.com" and the password "wrong"
When I log in to the webmail with the address "alice@example.com" and the password "Not-the-password-1"
```

Pattern: `/^(?:I|we) log in to the webmail with the address "([^"]*)" and the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/when-i-log-in-to-the-webmail-with-the-address-and-the-password

### Then the webmail should refuse the login with "Login failed."

The login was refused, and the webmail says why. The login form is still there.

```gherkin
Then the webmail should refuse the login with "Login failed."
Then the webmail should refuse the login with "Login failed"
And the webmail should refuse the login with "Login failed."
Then the webmail should refuse the login with "failed"
And the webmail should refuse the login with "Login failed."
```

Pattern: `/^the webmail should refuse the login with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/then-the-webmail-should-refuse-the-login-with

### Then I should be logged in to the webmail as "alice@example.com"

The webmail shows the account that is logged in (the address at the top of the menu).

```gherkin
Then I should be logged in to the webmail as "alice@example.com"
Then we should be logged in to the webmail as "bob@example.com"
And I should be logged in to the webmail as "alice@example.com"
Then I should be logged in to the webmail as "alice"
Then I should be logged in to the webmail as "bob"
```

Pattern: `/^(?:I|we) should be logged in to the webmail as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/then-i-should-be-logged-in-to-the-webmail-as

### When I log out of the webmail

Log out with the menu's "Logout": the webmail ends the session and shows its login form again.

```gherkin
When I log out of the webmail
When we log out of the webmail
And I log out of the webmail
Then I log out of the webmail
When I log out of the webmail
```

Pattern: `/^(?:I|we) log out of the webmail$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/when-i-log-out-of-the-webmail

### Then the webmail should say "Message(s) moved to Trash successfully."

A message of the webmail: what it answered last (they are kept as they come, so one that is gone is still read).

```gherkin
Then the webmail should say "Message(s) moved to Trash successfully."
Then the webmail should say "Message sent successfully."
Then the webmail should say "Folder created successfully."
And the webmail should say "Successfully saved."
Then the webmail should say "You have successfully terminated the session. Goodbye!"
```

Pattern: `/^the webmail should say "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/then-the-webmail-should-say

### When I create the folder "Webship test folder"

Make a folder in Settings > Folders ("Create"), at the top of the folder list or in a folder of it. It is deleted when the scenario ends.

```gherkin
When I create the folder "Webship test folder"
When I create the folder "Webship test archive" in "Projects"
When we create the folder "Webship test folder"
And I create the folder "Webship test reports" in "Inbox"
When I create the folder "Webship test folder"
```

Pattern: `/^(?:I|we) create the folder "([^"]*)"(?: in "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/when-i-create-the-folder

### When I rename the folder "Projects" to "Webship test projects"

Rename a folder of Settings > Folders: select it, change its name, Save. Its old name comes back when the scenario ends.

```gherkin
When I rename the folder "Projects" to "Webship test projects"
When we rename the folder "Webship test folder" to "Webship test renamed"
And I rename the folder "Projects" to "Webship test work"
When I rename the folder "Webship test folder" to "Webship test reports"
When I rename the folder "Projects" to "Webship test projects"
```

Pattern: `/^(?:I|we) rename the folder "([^"]*)" to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/when-i-rename-the-folder-to

### When I delete the folder "Webship test folder"

Delete a folder of Settings > Folders: select it, "Delete", and confirm. A scenario deletes a folder it made: a folder the site had is not put back.

```gherkin
When I delete the folder "Webship test folder"
When we delete the folder "Webship test archive"
And I delete the folder "Webship test folder"
When I delete the folder "Webship test reports"
When I delete the folder "Webship test folder"
```

Pattern: `/^(?:I|we) delete the folder "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/when-i-delete-the-folder

### Then the folder list should show "Webship test folder"

The folder list (of the mail, or of the folder settings, whichever the page shows) shows a folder, or does not.

```gherkin
Then the folder list should show "Webship test folder"
Then the folder list should not show "Webship test folder"
And the folder list should show "Projects"
Then the folder list should show "Webship test projects"
Then the folder list should not show "Projects"
```

Pattern: `/^the folder list should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/then-the-folder-list-should-show

### When I add the identity "Alice at work" with the address "alice@example.com"

Add an identity in Settings > Identities: a name and an address a message can go out from. It is deleted when the scenario ends.

```gherkin
When I add the identity "Alice at work" with the address "alice@example.com"
When we add the identity "Webship test identity" with the address "alice@example.com"
And I add the identity "Alice Support" with the address "alice@example.com"
When I add the identity "Bob at work" with the address "bob@example.com"
When I add the identity "Webship test identity" with the address "alice@example.com"
```

Pattern: `/^(?:I|we) add the identity "([^"]*)" with the address "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/when-i-add-the-identity-with-the-address

### When I delete the identity "Webship test identity <alice@example.com>"

Delete an identity of Settings > Identities by its text ("Name <address>"): select it, "Delete", and confirm.

```gherkin
When I delete the identity "Webship test identity <alice@example.com>"
When we delete the identity "Alice at work <alice@example.com>"
And I delete the identity "Webship test identity"
When I delete the identity "Alice Support"
When I delete the identity "Webship test identity <alice@example.com>"
```

Pattern: `/^(?:I|we) delete the identity "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/when-i-delete-the-identity

### Then the identities should list "Alice Test <alice@example.com>"

The identities of Settings > Identities list one ("Name <address>", or a part of it), or do not.

```gherkin
Then the identities should list "Alice Test <alice@example.com>"
Then the identities should not list "Webship test identity"
And the identities should list "Webship test identity <alice@example.com>"
Then the identities should list "Alice Test"
Then the identities should not list "Alice at work"
```

Pattern: `/^the identities should( not)? list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/then-the-identities-should-list

### When I add the response "Webship test response" with the text "I will answer tomorrow."

Add a response in Settings > Responses: a name and the text it inserts into a message. It is deleted when the scenario ends.

```gherkin
When I add the response "Webship test response" with the text "I will answer tomorrow."
When we add the response "Webship test thanks" with the text "Thank you for the report."
And I add the response "Webship test meeting" with the text "See you at the meeting."
When I add the response "Webship test response" with the text "Received, thank you."
When I add the response "Webship test response" with the text "I will answer tomorrow."
```

Pattern: `/^(?:I|we) add the response "([^"]*)" with the text "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/when-i-add-the-response-with-the-text

### When I delete the response "Webship test response"

Delete a response of Settings > Responses by its name: select it, "Delete", and confirm.

```gherkin
When I delete the response "Webship test response"
When we delete the response "Webship test thanks"
And I delete the response "Webship test meeting"
When I delete the response "Webship test response"
When I delete the response "Webship test response"
```

Pattern: `/^(?:I|we) delete the response "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/when-i-delete-the-response

### Then the responses should list "Thanks"

The responses of Settings > Responses list one by its name, or do not.

```gherkin
Then the responses should list "Thanks"
Then the responses should not list "Webship test response"
And the responses should list "Webship test response"
Then the responses should list "Webship test thanks"
Then the responses should not list "Webship test meeting"
```

Pattern: `/^the responses should( not)? list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/then-the-responses-should-list

### When I set the preference "Time format" to "07:30 AM" in "User Interface"

Set a preference of a section of Settings > Preferences by its label, then Save: a list's option by the label it shows, a switch "on" or "off", or a text. The preferences come back as they were when the scenario ends.

```gherkin
When I set the preference "Time format" to "07:30 AM" in "User Interface"
When I set the preference "Pretty dates" to "off" in "User Interface"
When we set the preference "Date format" to "24.07.2026" in "User Interface"
And I set the preference "Display next list entry after delete/move" to "off" in "User Interface"
When I set the preference "Refresh (check for new messages, etc.)" to "never" in "User Interface"
```

Pattern: `/^(?:I|we) set the preference "([^"]*)" to "([^"]*)" in "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/when-i-set-the-preference-to-in

### Then the preference "Time format" in "User Interface" should be "07:30 AM"

A preference of a section of Settings > Preferences shows a value: a list's option by its label, a switch "on" or "off", or a text.

```gherkin
Then the preference "Time format" in "User Interface" should be "07:30 AM"
Then the preference "Pretty dates" in "User Interface" should be "on"
And the preference "Date format" in "User Interface" should be "2026-07-24"
Then the preference "Display next list entry after delete/move" in "User Interface" should be "on"
Then the preference "Time format" in "User Interface" should be "07:30"
```

Pattern: `/^the preference "([^"]*)" in "([^"]*)" should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/roundcube-step-definitions/then-the-preference-in-should-be
