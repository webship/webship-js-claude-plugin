# @webship-js/request-tracker-steps

> Source: @webship-js/request-tracker-steps 2.0.2 (npm, MIT), https://github.com/webship/request-tracker-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I open the tickets of the queue "Webship site"
- When I open the tickets I own
- When I search for "upload"
- Then the ticket list should show "The login page does not keep the user name"
- Then the ticket list should be empty
- Given I am a logged in user with the "developer" user
- When I log in with the "developer" user
- When I log in as "developer" with the password "not-the-right-password"
- Given I am not logged in
- When I log out
- Then I should be logged in as "Developer Test"
- Then I should not be logged in
- Then the login should be refused with "Your username or password is incorrect"
- Then I should be refused with "Permission Denied"
- Given there is a ticket "Webship test reply" in the queue "Webship site"
- Given there is no ticket "Webship test new" in the queue "Webship site"
- When I create a ticket "Webship test new"
- When I open the ticket "Webship test reply"
- When I reply "Checked on the test site" to the ticket
- When I set the status of the ticket to "open"
- When I give the ticket to "developer"
- When I take the ticket
- When I set the custom field "Area" of the ticket to "Interface"
- Then the status of the ticket should be "open"
- Then the owner of the ticket should be "Developer Test"
- Then the requestors of the ticket should include "requester"
- Then the custom field "Area" of the ticket should be "Interface"
- Then the ticket should show the reply "Checked on the test site" by "Developer Test"
- Then the ticket should depend on "Attachments larger than 2 MB fail"
- Then I should not be able to reply to the ticket
- Then I should be refused the ticket "The release checklist of the site"

Cucumber step definitions for Request Tracker (RT), the open-source ticket tracking system, a pack for webship-js (Playwright and Cucumber): logging in and out and its refusal, creating a ticket, one ticket (its replies and comments, its status, its owner, its people, its links and custom fields), the searches, and what an account without the rights of a queue may not do. Test content is made and removed through the site's own REST2 API.

- Install: `npm install --save-dev @webship-js/request-tracker-steps`
- npm: https://www.npmjs.com/package/@webship-js/request-tracker-steps
- Source: https://github.com/webship/request-tracker-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/request-tracker-step-definitions
- Load it: add `'node_modules/@webship-js/request-tracker-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (31)

### When I open the tickets of the queue "Webship site"

Open the active tickets (new, open, stalled) of a queue: a search of RT's own.

```gherkin
When I open the tickets of the queue "Webship site"
When I open the tickets of the queue
And we open the tickets of the queue "Webship site"
Given I open the tickets of the queue "Webship private"
When open the tickets of the queue
```

Pattern: `/^(I |we )*open the tickets of the queue(?: "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/request-tracker-step-definitions/when-i-open-the-tickets-of-the-queue

### When I open the tickets I own

Open the active tickets the session's account owns.

```gherkin
When I open the tickets I own
When we open the tickets I own
And I open the tickets I own
Given I open the tickets I own
When open the tickets I own
```

Pattern: `/^(I |we )*open the tickets I own$/`

Docs: https://webship.co/docs/webship-js/2.0.x/request-tracker-step-definitions/when-i-open-the-tickets-i-own

### When I search for "upload"

Search with the header's search box (active tickets whose subject or description holds the words).

```gherkin
When I search for "upload"
When I search for "user name"
And we search for "export"
When I search for "Webship nothing matches this"
When search for "upload"
```

Pattern: `/^(I |we )*search for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/request-tracker-step-definitions/when-i-search-for

### Then the ticket list should show "The login page does not keep the user name"

Assert the ticket list on screen shows a ticket by its subject, or does not.

```gherkin
Then the ticket list should show "The login page does not keep the user name"
Then the ticket list should not show "The release checklist of the site"
And the ticket list should show "Webship test list"
But the ticket list should not show "Webship test list"
Then the ticket list should show "Exported reports have no date"
```

Pattern: `/^the ticket list should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/request-tracker-step-definitions/then-the-ticket-list-should-show

### Then the ticket list should be empty

Assert the ticket list on screen found nothing ("Found 0 tickets").

```gherkin
Then the ticket list should be empty
And the ticket list should be empty
Then the ticket list should be empty
But the ticket list should be empty
Then the ticket list should be empty
```

Pattern: `/^the ticket list should be empty$/`

Docs: https://webship.co/docs/webship-js/2.0.x/request-tracker-step-definitions/then-the-ticket-list-should-be-empty

### Given I am a logged in user with the "developer" user

Log in with an account of the users registry in cucumber.js (`worldParameters.users`), by its handle, and make sure the session is that account's. The first time in a run the account goes through the login form; after that its session is put back.

```gherkin
Given I am a logged in user with the "developer" user
Given I am a logged in user with the "owner" user
Given we are a logged in user with the "requester" user
And I am a logged in user with the "viewer" user
When I am a logged in user with the "developer" user
```

Pattern: `/^(I am|we are) a logged in user with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/request-tracker-step-definitions/given-i-am-a-logged-in-user-with-the-user

### When I log in with the "developer" user

Log in through the form with the user name and the password of an account of the users registry, and assert nothing: the step to use when the scenario is about the login itself.

```gherkin
When I log in with the "developer" user
When I log in with the "owner" user
When we log in with the "requester" user
And I log in with the "viewer" user
When log in with the "developer" user
```

Pattern: `/^(I |we )*log in with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/request-tracker-step-definitions/when-i-log-in-with-the-user

### When I log in as "developer" with the password "not-the-right-password"

Fill in the login form with a user name and a password as typed in the step, and submit it. It asserts nothing.

```gherkin
When I log in as "developer" with the password "not-the-right-password"
When I log in as "nobody" with the password "whatever"
When we log in as "requester" with the password "wrong"
And I log in as "owner" with the password "wrong-password"
When I log in as "viewer" with the password "x"
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/request-tracker-step-definitions/when-i-log-in-as-with-the-password

### Given I am not logged in

Make sure nobody is logged in: the browser forgets its session.

```gherkin
Given I am not logged in
Given we are not logged in
And I am not logged in
When I am not logged in
Given I am not logged in
```

Pattern: `/^(I am|we are) not logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/request-tracker-step-definitions/given-i-am-not-logged-in

### When I log out

Log out through the site ("Logout" of the user menu), and wait until the session is a visitor's.

```gherkin
When I log out
When we log out
And I log out
Then I log out
When log out
```

Pattern: `/^(I |we )*log out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/request-tracker-step-definitions/when-i-log-out

### Then I should be logged in as "Developer Test"

Assert who the session is: the real name the site shows ("Developer Test"), or the user name ("developer").

```gherkin
Then I should be logged in as "Developer Test"
Then I should be logged in as "developer"
Then we should be logged in as "Owner Test"
And I should be logged in as "requester"
Then should be logged in as "Viewer Test"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/request-tracker-step-definitions/then-i-should-be-logged-in-as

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

Docs: https://webship.co/docs/webship-js/2.0.x/request-tracker-step-definitions/then-i-should-not-be-logged-in

### Then the login should be refused with "Your username or password is incorrect"

Assert that the login form refused the last login with a message that holds the text.

```gherkin
Then the login should be refused with "Your username or password is incorrect"
Then the login should be refused with "incorrect"
And the login should be refused with "username or password"
But the login should be refused with "is incorrect"
Then the login should be refused with "Your username or password"
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/request-tracker-step-definitions/then-the-login-should-be-refused-with

### Then I should be refused with "Permission Denied"

Assert that the site refused the last page or action, with a message that holds the text: its error page ("RT Error", "No permission to view ticket", "Permission Denied") or the message of the page it answered with. Give a scenario that opens a page it is refused @js-off: the site answers it with an error status the browser logs.

```gherkin
Then I should be refused with "Permission Denied"
Then I should be refused with "No permission to view ticket"
And I should be refused with "Permission Denied"
Then we should be refused with "No permission to create tickets"
Then should be refused with "Permission Denied"
```

Pattern: `/^(I |we )*should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/request-tracker-step-definitions/then-i-should-be-refused-with

### Given there is a ticket "Webship test reply" in the queue "Webship site"

Make a ticket through the site's REST2 API as the managing account, in the queue (the step's, else the one of cucumber.js); an active one of the subject left by a stopped run goes first. It goes again after the scenario.

```gherkin
Given there is a ticket "Webship test reply" in the queue "Webship site"
Given there is a ticket "Webship test status"
And there is a ticket "Webship test owner" in the queue "Webship site"
Given there is a ticket "Webship test private" in the queue "Webship private"
Given there is a ticket "Webship test list"
```

Pattern: `/^there is a ticket "([^"]*)"(?: in the queue "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/request-tracker-step-definitions/given-there-is-a-ticket-in-the-queue

### Given there is no ticket "Webship test new" in the queue "Webship site"

Make sure no active ticket of the subject is in the queue: one there is removed, as the managing account.

```gherkin
Given there is no ticket "Webship test new" in the queue "Webship site"
Given there is no ticket "Webship test new"
And there is no ticket "Webship test created"
Given there is no ticket "Webship test viewer"
Then there is no ticket "Webship test new" in the queue "Webship site"
```

Pattern: `/^there is no ticket "([^"]*)"(?: in the queue "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/request-tracker-step-definitions/given-there-is-no-ticket-in-the-queue

### When I create a ticket "Webship test new"

Create a ticket through the site's form ("Create Ticket"): the queue, the subject and the message, then "Create". It goes after the scenario.

```gherkin
When I create a ticket "Webship test new"
When I create a ticket "Webship test new" in the queue "Webship site" with the message "It does not work."
And we create a ticket "Webship test created"
When I create a ticket "Webship test requester" with the message "Steps to see it."
When create a ticket "Webship test new" in the queue "Webship site"
```

Pattern: `/^(I |we )*create a ticket "([^"]*)"(?: in the queue "([^"]*)")?(?: with the message "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/request-tracker-step-definitions/when-i-create-a-ticket

### When I open the ticket "Webship test reply"

Open a ticket by its subject (the active one of the queue, else the newest).

```gherkin
When I open the ticket "Webship test reply"
When I open the ticket "The login page does not keep the user name"
And we open the ticket "Exported reports have no date"
Given I open the ticket "Webship test status"
When open the ticket "Attachments larger than 2 MB fail"
```

Pattern: `/^(I |we )*open the ticket "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/request-tracker-step-definitions/when-i-open-the-ticket

### When I reply "Checked on the test site" to the ticket

Reply to the ticket (its "Reply": correspondence its requestors see), or comment on it (a comment only the queue's workers see), through its update page.

```gherkin
When I reply "Checked on the test site" to the ticket
When I comment "The form forgets the field" on the ticket
And we reply "It happens in every browser" to the ticket
When I comment "Seen again today" on the ticket
When reply "Fixed in the export" to the ticket
```

Pattern: `/^(I |we )*(reply|comment) "([^"]*)" (?:to|on) the ticket$/`

Docs: https://webship.co/docs/webship-js/2.0.x/request-tracker-step-definitions/when-i-reply-to-the-ticket

### When I set the status of the ticket to "open"

Set the status of the ticket (new, open, stalled, resolved, rejected) through its update page.

```gherkin
When I set the status of the ticket to "open"
When I set the status of the ticket to "resolved"
And we set the status of the ticket to "stalled"
When I set the status of the ticket to "rejected"
When set the status of the ticket to "open"
```

Pattern: `/^(I |we )*set the status of the ticket to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/request-tracker-step-definitions/when-i-set-the-status-of-the-ticket-to

### When I give the ticket to "developer"

Give the ticket to an account, by its user name (or its real name), through its update page's Owner.

```gherkin
When I give the ticket to "developer"
When I give the ticket to "owner"
And we give the ticket to "Developer Test"
When I give the ticket to "developer"
When give the ticket to "owner"
```

Pattern: `/^(I |we )*give the ticket to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/request-tracker-step-definitions/when-i-give-the-ticket-to

### When I take the ticket

Take the ticket: its "Take" action (the session's account becomes its owner).

```gherkin
When I take the ticket
When we take the ticket
And I take the ticket
Then I take the ticket
When take the ticket
```

Pattern: `/^(I |we )*take the ticket$/`

Docs: https://webship.co/docs/webship-js/2.0.x/request-tracker-step-definitions/when-i-take-the-ticket

### When I set the custom field "Area" of the ticket to "Interface"

Set a custom field of the ticket (a select of values) through its "Jumbo" page.

```gherkin
When I set the custom field "Area" of the ticket to "Interface"
When I set the custom field "Area" of the ticket to "Back end"
And we set the custom field "Area" of the ticket to "Interface"
When I set the custom field "Area" of the ticket to "Back end"
When set the custom field "Area" of the ticket to "Interface"
```

Pattern: `/^(I |we )*set the custom field "([^"]*)" of the ticket to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/request-tracker-step-definitions/when-i-set-the-custom-field-of-the-ticket-to

### Then the status of the ticket should be "open"

Assert the status of the open ticket.

```gherkin
Then the status of the ticket should be "open"
Then the status of the ticket should be "resolved"
And the status of the ticket should be "new"
Then the status of the ticket should be "stalled"
Then the status of the ticket should be "rejected"
```

Pattern: `/^the status of the ticket should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/request-tracker-step-definitions/then-the-status-of-the-ticket-should-be

### Then the owner of the ticket should be "Developer Test"

Assert the owner of the open ticket, by its real name or its user name ("Nobody in particular" for none).

```gherkin
Then the owner of the ticket should be "Developer Test"
Then the owner of the ticket should be "developer"
And the owner of the ticket should be "Owner Test"
Then the owner of the ticket should be "Nobody in particular"
Then the owner of the ticket should be "owner"
```

Pattern: `/^the owner of the ticket should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/request-tracker-step-definitions/then-the-owner-of-the-ticket-should-be

### Then the requestors of the ticket should include "requester"

Assert who the ticket's requestors are (one of them, by user name or real name).

```gherkin
Then the requestors of the ticket should include "requester"
Then the requestors of the ticket should include "Requester Test"
And the requestors of the ticket should include "owner"
Then the requestors of the ticket should include "developer"
Then the requestors of the ticket should include "Owner Test"
```

Pattern: `/^the requestors of the ticket should include "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/request-tracker-step-definitions/then-the-requestors-of-the-ticket-should-include

### Then the custom field "Area" of the ticket should be "Interface"

Assert a custom field's value on the open ticket.

```gherkin
Then the custom field "Area" of the ticket should be "Interface"
Then the custom field "Area" of the ticket should be "Back end"
And the custom field "Area" of the ticket should be "Interface"
Then the custom field "Area" of the ticket should be "Back end"
Then the custom field "Area" of the ticket should be "Interface"
```

Pattern: `/^the custom field "([^"]*)" of the ticket should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/request-tracker-step-definitions/then-the-custom-field-of-the-ticket-should-be

### Then the ticket should show the reply "Checked on the test site" by "Developer Test"

Assert the open ticket's history shows a reply (correspondence) or a comment that holds the text, by the account of that real name or user name.

```gherkin
Then the ticket should show the reply "Checked on the test site" by "Developer Test"
Then the ticket should show the comment "The form forgets the field" by "developer"
And the ticket should show the reply "Reproduced" by "Developer Test"
Then the ticket should show the comment "Seen again today" by "Owner Test"
Then the ticket should show the reply "Fixed with a larger upload limit" by "developer"
```

Pattern: `/^the ticket should show the (reply|comment) "([^"]*)" by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/request-tracker-step-definitions/then-the-ticket-should-show-the-reply-by

### Then the ticket should depend on "Attachments larger than 2 MB fail"

Assert the open ticket depends on, or refers to, another ticket (by its subject), as its Links panel shows.

```gherkin
Then the ticket should depend on "Attachments larger than 2 MB fail"
Then the ticket should refer to "The login page does not keep the user name"
And the ticket should depend on "Attachments larger than 2 MB fail"
Then the ticket should refer to "The login page does not keep the user name"
Then the ticket should depend on "Attachments larger than 2 MB fail"
```

Pattern: `/^the ticket should (depend on|refer to) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/request-tracker-step-definitions/then-the-ticket-should-depend-on

### Then I should not be able to reply to the ticket

Assert that the session may not reply to the open ticket: its Actions menu offers no "Reply".

```gherkin
Then I should not be able to reply to the ticket
Then we should not be able to reply to the ticket
And I should not be able to reply to the ticket
But I should not be able to reply to the ticket
Then should not be able to reply to the ticket
```

Pattern: `/^(I |we )*should not be able to reply to the ticket$/`

Docs: https://webship.co/docs/webship-js/2.0.x/request-tracker-step-definitions/then-i-should-not-be-able-to-reply-to-the-ticket

### Then I should be refused the ticket "The release checklist of the site"

Open a ticket by its subject (found as the managing account) and assert that the site refuses it to the session ("RT Error", "No permission to view ticket"). Give the scenario @js-off: the site answers with 403.

```gherkin
Then I should be refused the ticket "The release checklist of the site"
Then we should be refused the ticket "Webship test private"
And I should be refused the ticket "The upload error page has no way back"
But I should be refused the ticket "Webship test private"
Then should be refused the ticket "The release checklist of the site"
```

Pattern: `/^(I |we )*should be refused the ticket "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/request-tracker-step-definitions/then-i-should-be-refused-the-ticket
