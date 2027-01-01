# @webship-js/freescout-steps

> Source: @webship-js/freescout-steps 2.0.2 (npm, MIT), https://github.com/webship/freescout-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given there is a conversation "Webship test reply"
- Given there is no conversation "Webship test new"
- When I start a conversation "Webship test started" with "webship.customer@example.com"
- When I open the conversation "Webship test reply"
- When I reply "Checked on the test site" to the conversation
- When I add the note "The form forgets the field" to the conversation
- When I set the status of the conversation to "Closed"
- When I assign the conversation to "Owner Test"
- Then the status of the conversation should be "Active"
- Then the conversation should be assigned to "Owner Test"
- Then the conversation should show the reply "Checked on the test site" by "Developer Test"
- Then I should be refused the conversation "The release checklist of the site"
- When I open the folder "Unassigned"
- When I search for "export"
- Then the conversation list should show "Exported reports have no date"
- Then the conversation list should be empty
- Given I am a logged in user with the "developer" user
- When I log in with the "developer" user
- When I log in as "developer@example.com" with the password "not-the-right-password"
- Given I am not logged in
- When I log out
- Then I should be logged in as "Developer Test"
- Then I should not be logged in
- Then the login should be refused with "These credentials do not match our records."
- Then I should be refused with "Access denied"

Cucumber step definitions for FreeScout, the open-source help desk and shared mailbox, a pack for webship-js (Playwright and Cucumber): logging in and its refusal, a mailbox's folders, one conversation (its replies, notes, status and assignee), a new conversation, the search, and what a user without access to a mailbox may not see. Test content is made through the site's own pages and removed with FreeScout's own Delete.

- Install: `npm install --save-dev @webship-js/freescout-steps`
- npm: https://www.npmjs.com/package/@webship-js/freescout-steps
- Source: https://github.com/webship/freescout-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/freescout-step-definitions
- Load it: add `'node_modules/@webship-js/freescout-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (25)

### Given there is a conversation "Webship test reply"

Start a conversation in a mailbox (the one of cucumber.js unless the step names one) as the managing user, through the mailbox's "New Conversation" form, to an address of its own: active and assigned to nobody, as a customer's new conversation is. A conversation of the subject left by a stopped run goes first. It goes after the scenario.

```gherkin
Given there is a conversation "Webship test reply"
Given there is a conversation "Webship test sales" in the mailbox "Webship Sales"
And there is a conversation "Webship test status"
Given there is a conversation "Webship test list" in the mailbox "Webship Support"
Given there is a conversation "Webship test work"
```

Pattern: `/^there is a conversation "([^"]*)"(?: in the mailbox "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/freescout-step-definitions/given-there-is-a-conversation

### Given there is no conversation "Webship test new"

Make sure there is no conversation of the subject: one there is deleted, as the managing user.

```gherkin
Given there is no conversation "Webship test new"
Given there is no conversation "Webship test started"
And there is no conversation "Webship test new"
Then there is no conversation "Webship test new"
Given there is no conversation "Webship test started"
```

Pattern: `/^there is no conversation "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/freescout-step-definitions/given-there-is-no-conversation

### When I start a conversation "Webship test started" with "webship.customer@example.com"

Start a conversation as the session's user through a mailbox's "New Conversation" form (the mailbox of cucumber.js unless the step names one), to an address. It goes after the scenario.

```gherkin
When I start a conversation "Webship test started" with "webship.customer@example.com"
When I start a conversation "Webship test started" with "webship.customer@example.com" with the message "The page title shows the old name."
When I start a conversation "Webship test sales" with "webship.buyer@example.com" in the mailbox "Webship Sales"
And we start a conversation "Webship test started" with "webship.customer@example.com"
When start a conversation "Webship test started" with "webship.customer@example.com"
```

Pattern: `/^(I |we )*start a conversation "([^"]*)" with "([^"]*)"(?: in the mailbox "([^"]*)")?(?: with the message "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/freescout-step-definitions/when-i-start-a-conversation-with

### When I open the conversation "Webship test reply"

Open a conversation by its subject (found by the managing user).

```gherkin
When I open the conversation "Webship test reply"
When I open the conversation "The login page does not keep the user name"
And we open the conversation "Exported reports have no date"
Given I open the conversation "Webship test status"
When open the conversation "The upload error page has no way back"
```

Pattern: `/^(I |we )*open the conversation "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/freescout-step-definitions/when-i-open-the-conversation

### When I reply "Checked on the test site" to the conversation

Reply to the open conversation: its "Reply" and "Send Reply" (mailed to the customer; the conversation becomes pending, as the reply's form says by default).

```gherkin
When I reply "Checked on the test site" to the conversation
When I reply "It happens in every browser" to the conversation
And we reply "Fixed in the export" to the conversation
When I reply "Thank you" to the conversation
When reply "Checked on the test site" to the conversation
```

Pattern: `/^(I |we )*reply "([^"]*)" to the conversation$/`

Docs: https://webship.co/docs/webship-js/2.0.x/freescout-step-definitions/when-i-reply-to-the-conversation

### When I add the note "The form forgets the field" to the conversation

Add a note to the open conversation: its "Note" and "Add Note" (the users see it; the customer is not mailed).

```gherkin
When I add the note "The form forgets the field" to the conversation
When I add the note "Seen again today" to the conversation
And we add the note "Only the team sees this" to the conversation
When I add the note "Waiting for the customer" to the conversation
When add the note "Checked" to the conversation
```

Pattern: `/^(I |we )*add the note "([^"]*)" to the conversation$/`

Docs: https://webship.co/docs/webship-js/2.0.x/freescout-step-definitions/when-i-add-the-note-to-the-conversation

### When I set the status of the conversation to "Closed"

Set the status of the open conversation with its status menu (Active, Pending, Closed, Spam).

```gherkin
When I set the status of the conversation to "Closed"
When I set the status of the conversation to "Pending"
And we set the status of the conversation to "Active"
When I set the status of the conversation to "Spam"
When set the status of the conversation to "Closed"
```

Pattern: `/^(I |we )*set the status of the conversation to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/freescout-step-definitions/when-i-set-the-status-of-the-conversation-to

### When I assign the conversation to "Owner Test"

Assign the open conversation with its assignee menu: a user by the name the site shows, "Me" or "Anyone" (nobody).

```gherkin
When I assign the conversation to "Owner Test"
When I assign the conversation to "Me"
And we assign the conversation to "Anyone"
When I assign the conversation to "Developer Test"
When assign the conversation to "Owner Test"
```

Pattern: `/^(I |we )*assign the conversation to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/freescout-step-definitions/when-i-assign-the-conversation-to

### Then the status of the conversation should be "Active"

Assert the status of the open conversation.

```gherkin
Then the status of the conversation should be "Active"
Then the status of the conversation should be "Closed"
And the status of the conversation should be "Pending"
Then the status of the conversation should be "Active"
Then the status of the conversation should be "Spam"
```

Pattern: `/^the status of the conversation should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/freescout-step-definitions/then-the-status-of-the-conversation-should-be

### Then the conversation should be assigned to "Owner Test"

Assert who the open conversation is assigned to (the name the site shows; "Me" for the session's user), or that nobody is ("Anyone").

```gherkin
Then the conversation should be assigned to "Owner Test"
Then the conversation should be assigned to "Developer Test"
And the conversation should not be assigned
Then the conversation should be assigned to "Me"
Then the conversation should not be assigned
```

Pattern: `/^the conversation should (?:be assigned to "([^"]*)"|not be assigned)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/freescout-step-definitions/then-the-conversation-should-be-assigned-to

### Then the conversation should show the reply "Checked on the test site" by "Developer Test"

Assert the open conversation's thread shows an entry that holds the text: a reply (a user's), a note, or a message (the customer's), by the person of that name ("you" stands for the session's user).

```gherkin
Then the conversation should show the reply "Checked on the test site" by "Developer Test"
Then the conversation should show the note "The session cookie is set too late." by "Owner Test"
And the conversation should show the message "After a wrong password the form is empty again." by "Customer Test"
Then the conversation should show the reply "Reproduced on the test site." by "Developer Test"
Then the conversation should show the note "Looked at it" by "Developer Test"
```

Pattern: `/^the conversation should show the (reply|note|message) "([^"]*)" by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/freescout-step-definitions/then-the-conversation-should-show-the-reply-by

### Then I should be refused the conversation "The release checklist of the site"

Open a conversation by its subject (found by the managing user) and assert that the site refuses it to the session ("Access denied", status 403: give the scenario @js-off).

```gherkin
Then I should be refused the conversation "The release checklist of the site"
Then we should be refused the conversation "Webship test sales"
And I should be refused the conversation "The release checklist of the site"
But I should be refused the conversation "Exported reports have no date"
Then should be refused the conversation "The release checklist of the site"
```

Pattern: `/^(I |we )*should be refused the conversation "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/freescout-step-definitions/then-i-should-be-refused-the-conversation

### When I open the folder "Unassigned"

Open a folder of a mailbox (the mailbox of cucumber.js unless the step names one) by the name its menu gives it: Unassigned, Mine, Starred, Assigned, Closed, Spam.

```gherkin
When I open the folder "Unassigned"
When I open the folder "Mine" of the mailbox "Webship Support"
And we open the folder "Closed"
Given I open the folder "Assigned"
When open the folder "Unassigned" of the mailbox "Webship Sales"
```

Pattern: `/^(I |we )*open the folder "([^"]*)"(?: of the mailbox "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/freescout-step-definitions/when-i-open-the-folder

### When I search for "export"

Search the conversations with the site's search (the mailboxes the session works).

```gherkin
When I search for "export"
When I search for "user name"
And we search for "checklist"
When I search for "Webship nothing matches this"
When search for "upload"
```

Pattern: `/^(I |we )*search for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/freescout-step-definitions/when-i-search-for

### Then the conversation list should show "Exported reports have no date"

Assert the list on screen shows a conversation by its subject, or does not.

```gherkin
Then the conversation list should show "Exported reports have no date"
Then the conversation list should not show "The release checklist of the site"
And the conversation list should show "Webship test list"
But the conversation list should not show "Attachments larger than 2 MB fail"
Then the conversation list should show "The login page does not keep the user name"
```

Pattern: `/^the conversation list should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/freescout-step-definitions/then-the-conversation-list-should-show

### Then the conversation list should be empty

Assert the list on screen has no conversation ("There are no conversations here").

```gherkin
Then the conversation list should be empty
And the conversation list should be empty
Then the conversation list should be empty
But the conversation list should be empty
Then the conversation list should be empty
```

Pattern: `/^the conversation list should be empty$/`

Docs: https://webship.co/docs/webship-js/2.0.x/freescout-step-definitions/then-the-conversation-list-should-be-empty

### Given I am a logged in user with the "developer" user

Log in with an account of the users registry in cucumber.js (`worldParameters.users`), by its handle, and make sure the session is that account's. The first time in a run the account goes through the login form; after that its session is put back.

```gherkin
Given I am a logged in user with the "developer" user
Given I am a logged in user with the "owner" user
Given we are a logged in user with the "sales" user
And I am a logged in user with the "developer" user
When I am a logged in user with the "owner" user
```

Pattern: `/^(I am|we are) a logged in user with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/freescout-step-definitions/given-i-am-a-logged-in-user-with-the-user

### When I log in with the "developer" user

Log in through the form with the email address and the password of an account of the users registry, and assert nothing: the step to use when the scenario is about the login itself.

```gherkin
When I log in with the "developer" user
When I log in with the "owner" user
When we log in with the "sales" user
And I log in with the "developer" user
When log in with the "owner" user
```

Pattern: `/^(I |we )*log in with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/freescout-step-definitions/when-i-log-in-with-the-user

### When I log in as "developer@example.com" with the password "not-the-right-password"

Fill in the login form with an email address and a password as typed in the step, and submit it. It asserts nothing.

```gherkin
When I log in as "developer@example.com" with the password "not-the-right-password"
When I log in as "nobody@example.com" with the password "whatever"
When we log in as "sales@example.com" with the password "wrong"
And I log in as "owner@example.com" with the password "wrong-password"
When log in as "developer@example.com" with the password "x"
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/freescout-step-definitions/when-i-log-in-as-with-the-password

### Given I am not logged in

Forget the browser's session: a visitor.

```gherkin
Given I am not logged in
Given we are not logged in
And I am not logged in
When I am not logged in
Given I am not logged in
```

Pattern: `/^(I am|we are) not logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/freescout-step-definitions/given-i-am-not-logged-in

### When I log out

Log out through the site (the account menu's "Log Out"), and wait until the session is a visitor's.

```gherkin
When I log out
When we log out
And I log out
Then I log out
When log out
```

Pattern: `/^(I |we )*log out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/freescout-step-definitions/when-i-log-out

### Then I should be logged in as "Developer Test"

Assert who the session is: an account's full name or first name (the header shows the first name), or a handle of the users registry.

```gherkin
Then I should be logged in as "Developer Test"
Then I should be logged in as "owner"
And I should be logged in as "Developer"
Then we should be logged in as "sales"
Then should be logged in as "Owner Test"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/freescout-step-definitions/then-i-should-be-logged-in-as

### Then I should not be logged in

Assert that nobody is logged in.

```gherkin
Then I should not be logged in
Then we should not be logged in
And I should not be logged in
But I should not be logged in
Then should not be logged in
```

Pattern: `/^(I |we )*should not be logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/freescout-step-definitions/then-i-should-not-be-logged-in

### Then the login should be refused with "These credentials do not match our records."

Assert that the login just submitted was refused with a message ("These credentials do not match our records.").

```gherkin
Then the login should be refused with "These credentials do not match our records."
Then the login should be refused with "do not match"
And the login should be refused with "These credentials do not match our records."
Then the login should be refused with "credentials"
Then the login should be refused with "These credentials do not match our records."
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/freescout-step-definitions/then-the-login-should-be-refused-with

### Then I should be refused with "Access denied"

Assert that the site refused the last page with a message: its "Access denied" page (status 403, so give the scenario @js-off), or a message on the page.

```gherkin
Then I should be refused with "Access denied"
Then we should be refused with "Access denied"
And I should be refused with "Access denied"
But I should be refused with "Access denied"
Then should be refused with "Access denied"
```

Pattern: `/^(I |we )*should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/freescout-step-definitions/then-i-should-be-refused-with
