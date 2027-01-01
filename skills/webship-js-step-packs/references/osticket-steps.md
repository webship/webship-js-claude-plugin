# @webship-js/osticket-steps

> Source: @webship-js/osticket-steps 2.0.2 (npm, MIT), https://github.com/webship/osticket-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I open the open tickets
- When I open the closed tickets
- When I open the tickets assigned to me
- When I search for "user name"
- Then the ticket list should show "The login page does not keep the user name"
- Then the ticket list should be empty
- Given I am a logged in user with the "developer" user
- When I log in with the "developer" user
- When I log in as "developer" with the password "not-the-right-password"
- Given I am not logged in
- When I log out
- Then I should be logged in as "Developer Test"
- Then I should not be logged in
- Then the login should be refused with "Access denied"
- Then I should be refused with "Access denied"
- Given there is a ticket "Webship test reply"
- Given there is no ticket "Webship test new"
- When I open a new ticket "Webship test opened"
- Then the ticket should be opened
- When I open the ticket "Webship test reply"
- When I reply "Checked on the test site" to the ticket
- When I post the internal note "The form forgets the field" on the ticket
- When I set the status of the ticket to "Resolved"
- When I assign the ticket to "Developer Test"
- When I transfer the ticket to the department "Maintenance"
- Then the status of the ticket should be "Open"
- Then the department of the ticket should be "Support"
- Then the ticket should be assigned to "Developer Test"
- Then the ticket should show the reply "Checked on the test site" by "Developer Test"
- Then the ticket should not show "The session cookie is set too late."
- Then I should not be able to reply to the ticket
- Then I should be refused the ticket "The release checklist of the site"

Cucumber step definitions for osTicket, the open-source helpdesk ticket system, a pack for webship-js (Playwright and Cucumber): the client portal (opening a ticket, the client's tickets, a reply), the staff panel (logging in and its refusal, a ticket's replies and internal notes, its status, assignee and department), the queues and the search, and what an agent or a client may not see or do. Test content is made through the site's own pages and removed with osTicket's own Delete Ticket.

- Install: `npm install --save-dev @webship-js/osticket-steps`
- npm: https://www.npmjs.com/package/@webship-js/osticket-steps
- Source: https://github.com/webship/osticket-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions
- Load it: add `'node_modules/@webship-js/osticket-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (32)

### When I open the open tickets

Open the open tickets: an agent's "Open" queue of the staff panel (the departments it works in), a client's own open tickets on the portal.

```gherkin
When I open the open tickets
When we open the open tickets
And I open the open tickets
Given I open the open tickets
When open the open tickets
```

Pattern: `/^(I |we )*open the open tickets$/`

Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions/when-i-open-the-open-tickets

### When I open the closed tickets

Open the closed tickets: the staff panel's "Closed" queue, or a client's closed tickets.

```gherkin
When I open the closed tickets
When we open the closed tickets
And I open the closed tickets
Given I open the closed tickets
When open the closed tickets
```

Pattern: `/^(I |we )*open the closed tickets$/`

Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions/when-i-open-the-closed-tickets

### When I open the tickets assigned to me

Open the tickets assigned to the session's agent (the staff panel's "Assigned to Me").

```gherkin
When I open the tickets assigned to me
When we open the tickets assigned to me
And I open the tickets assigned to me
Given I open the tickets assigned to me
When open the tickets assigned to me
```

Pattern: `/^(I |we )*open the tickets assigned to me$/`

Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions/when-i-open-the-tickets-assigned-to-me

### When I search for "user name"

Search the tickets with the staff panel's search box. osTicket searches the subjects its cron has indexed: a ticket made a moment ago may not be found until its cron runs (the Workspace's site runs it from the staff panel).

```gherkin
When I search for "user name"
When I search for "export"
And we search for "upload"
When I search for "Webship nothing matches this"
When search for "checklist"
```

Pattern: `/^(I |we )*search for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions/when-i-search-for

### Then the ticket list should show "The login page does not keep the user name"

Assert the list on screen shows a ticket by its subject, or does not.

```gherkin
Then the ticket list should show "The login page does not keep the user name"
Then the ticket list should not show "The release checklist of the site"
And the ticket list should show "Webship test list"
But the ticket list should not show "Attachments larger than 2 MB fail"
Then the ticket list should show "Exported reports have no date"
```

Pattern: `/^the ticket list should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions/then-the-ticket-list-should-show

### Then the ticket list should be empty

Assert the list on screen has no ticket.

```gherkin
Then the ticket list should be empty
And the ticket list should be empty
Then the ticket list should be empty
But the ticket list should be empty
Then the ticket list should be empty
```

Pattern: `/^the ticket list should be empty$/`

Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions/then-the-ticket-list-should-be-empty

### Given I am a logged in user with the "developer" user

Log in with an account of the users registry in cucumber.js (`worldParameters.users`), by its handle, and make sure the session is that account's: an agent on the staff panel, a client on the portal. The first time in a run the account goes through the form; after that its session is put back.

```gherkin
Given I am a logged in user with the "developer" user
Given I am a logged in user with the "owner" user
Given we are a logged in user with the "requester" user
And I am a logged in user with the "viewer" user
When I am a logged in user with the "developer" user
```

Pattern: `/^(I am|we are) a logged in user with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions/given-i-am-a-logged-in-user-with-the-user

### When I log in with the "developer" user

Log in through the form with the user name and the password of an account of the users registry (the staff panel's form for an agent, the portal's for a client), and assert nothing: the step to use when the scenario is about the login itself.

```gherkin
When I log in with the "developer" user
When I log in with the "requester" user
When we log in with the "owner" user
And I log in with the "viewer" user
When log in with the "developer" user
```

Pattern: `/^(I |we )*log in with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions/when-i-log-in-with-the-user

### When I log in as "developer" with the password "not-the-right-password"

Fill in the staff panel's login form (or, with "to the portal", the client portal's) with a user name and a password as typed in the step, and submit it. It asserts nothing. osTicket locks an account after several failed logins for a while: refuse the login of an account the next scenarios do not need, or few times.

```gherkin
When I log in as "developer" with the password "not-the-right-password"
When I log in to the portal as "requester" with the password "wrong"
When we log in as "nobody" with the password "whatever"
And I log in to the portal as "nobody@example.com" with the password "x"
When log in as "viewer" with the password "wrong-password"
```

Pattern: `/^(I |we )*log in (to the portal )?as "([^"]*)" with the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions/when-i-log-in-as-with-the-password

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

Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions/given-i-am-not-logged-in

### When I log out

Log out through the site (the staff panel's "Log Out", or the portal's "Sign Out"), and wait until the session is a visitor's.

```gherkin
When I log out
When we log out
And I log out
Then I log out
When log out
```

Pattern: `/^(I |we )*log out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions/when-i-log-out

### Then I should be logged in as "Developer Test"

Assert who the session is: an account's name as the site shows it (an agent's first name in "Welcome, …", a client's full name), its full name, or a handle of the users registry.

```gherkin
Then I should be logged in as "Developer Test"
Then I should be logged in as "Requester Test"
And I should be logged in as "developer"
Then we should be logged in as "owner"
Then should be logged in as "Viewer Test"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions/then-i-should-be-logged-in-as

### Then I should not be logged in

Assert that nobody is logged in: neither an agent nor a client.

```gherkin
Then I should not be logged in
Then we should not be logged in
And I should not be logged in
But I should not be logged in
Then should not be logged in
```

Pattern: `/^(I |we )*should not be logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions/then-i-should-not-be-logged-in

### Then the login should be refused with "Access denied"

Assert that the login just submitted was refused with a message: the staff panel says "Access denied", the portal "Access Denied" or "Invalid username or password".

```gherkin
Then the login should be refused with "Access denied"
Then the login should be refused with "Access Denied"
And the login should be refused with "denied"
Then the login should be refused with "Access denied"
Then the login should be refused with "Invalid username or password"
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions/then-the-login-should-be-refused-with

### Then I should be refused with "Access denied"

Assert that the site refused the last page or action with a message: an agent's "Access denied" for a department it may not see, a client's "Unknown or invalid ticket ID.", a form's error.

```gherkin
Then I should be refused with "Access denied"
Then I should be refused with "Unknown or invalid ticket ID."
And I should be refused with "Access denied. Contact admin if you believe this is in error"
Then we should be refused with "Access denied"
Then should be refused with "Unknown or invalid ticket ID."
```

Pattern: `/^(I |we )*should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions/then-i-should-be-refused-with

### Given there is a ticket "Webship test reply"

Make a ticket as a guest of the portal (the help topic General Inquiry, so the department of cucumber.js), from an address of its own, or a client's of the users registry; with a department named, the managing agent transfers it there. A ticket of the subject left by a stopped run goes first. It goes after the scenario.

```gherkin
Given there is a ticket "Webship test reply"
Given there is a ticket "Webship test client" from the "requester" user
Given there is a ticket "Webship test maintenance" in the department "Maintenance"
And there is a ticket "Webship test sales" in the department "Sales"
Given there is a ticket "Webship test list"
```

Pattern: `/^there is a ticket "([^"]*)"(?: from the "([^"]*)" user)?(?: in the department "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions/given-there-is-a-ticket

### Given there is no ticket "Webship test new"

Make sure there is no ticket of the subject: one there is deleted, as the managing agent.

```gherkin
Given there is no ticket "Webship test new"
Given there is no ticket "Webship test portal"
And there is no ticket "Webship test opened"
Then there is no ticket "Webship test new"
Given there is no ticket "Webship test client"
```

Pattern: `/^there is no ticket "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions/given-there-is-no-ticket

### When I open a new ticket "Webship test opened"

Open a new ticket through the portal's "Open a New Ticket" form: a signed-in client's (it lands on the ticket), or a guest's with its address and name. The help topic is General Inquiry unless the step names one. It goes after the scenario.

```gherkin
When I open a new ticket "Webship test opened"
When I open a new ticket "Webship test opened" with the message "The page title shows the old name."
When I open a new ticket "Webship test topic" in the help topic "Report a Problem"
When I open a new ticket "Webship test guest" as "Webship Guest" from "webship.guest@example.com"
And we open a new ticket "Webship test opened"
```

Pattern: `/^(I |we )*open a new ticket "([^"]*)"(?: in the help topic "([^"]*)")?(?: as "([^"]*)" from "([^"]*)")?(?: with the message "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions/when-i-open-a-new-ticket

### Then the ticket should be opened

Assert the portal said the ticket was made: a guest's "Support ticket request created", or a client's new ticket on screen.

```gherkin
Then the ticket should be opened
And the ticket should be opened
Then the ticket should be opened
Then the ticket should be opened
Then the ticket should be opened
```

Pattern: `/^the ticket should be opened$/`

Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions/then-the-ticket-should-be-opened

### When I open the ticket "Webship test reply"

Open a ticket by its subject (found by the managing agent: an open one first), on the staff panel for an agent, on the portal for a client.

```gherkin
When I open the ticket "Webship test reply"
When I open the ticket "The login page does not keep the user name"
And we open the ticket "Exported reports have no date"
Given I open the ticket "Webship test status"
When open the ticket "The upload error page has no way back"
```

Pattern: `/^(I |we )*open the ticket "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions/when-i-open-the-ticket

### When I reply "Checked on the test site" to the ticket

Reply to the open ticket: an agent's "Post Reply" (mailed to the client), a client's "Post a Reply".

```gherkin
When I reply "Checked on the test site" to the ticket
When I reply "It happens in every browser" to the ticket
And we reply "Fixed in the export" to the ticket
When I reply "Thank you" to the ticket
When reply "Checked on the test site" to the ticket
```

Pattern: `/^(I |we )*reply "([^"]*)" to the ticket$/`

Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions/when-i-reply-to-the-ticket

### When I post the internal note "The form forgets the field" on the ticket

Post an internal note on the open ticket, as an agent: the agents see it, the client does not.

```gherkin
When I post the internal note "The form forgets the field" on the ticket
When I post the internal note "Seen again today" on the ticket
And we post the internal note "Only the agents see this" on the ticket
When I post the internal note "Waiting for the client" on the ticket
When post the internal note "Checked" on the ticket
```

Pattern: `/^(I |we )*post the internal note "([^"]*)" on the ticket$/`

Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions/when-i-post-the-internal-note-on-the-ticket

### When I set the status of the ticket to "Resolved"

Set the status of the open ticket as an agent: osTicket's status menu (Open, Resolved, Closed) and its dialog.

```gherkin
When I set the status of the ticket to "Resolved"
When I set the status of the ticket to "Closed"
And we set the status of the ticket to "Open"
When I set the status of the ticket to "Resolved"
When set the status of the ticket to "Closed"
```

Pattern: `/^(I |we )*set the status of the ticket to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions/when-i-set-the-status-of-the-ticket-to

### When I assign the ticket to "Developer Test"

Assign the open ticket to an agent (by the name the site shows), as an agent: osTicket's Assign dialog.

```gherkin
When I assign the ticket to "Developer Test"
When I assign the ticket to "Owner Test"
And we assign the ticket to "Developer Test"
When I assign the ticket to "Viewer Test"
When assign the ticket to "Owner Test"
```

Pattern: `/^(I |we )*assign the ticket to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions/when-i-assign-the-ticket-to

### When I transfer the ticket to the department "Maintenance"

Transfer the open ticket to another department, as an agent: osTicket's Transfer dialog.

```gherkin
When I transfer the ticket to the department "Maintenance"
When I transfer the ticket to the department "Support"
And we transfer the ticket to the department "Sales"
When I transfer the ticket to the department "Maintenance"
When transfer the ticket to the department "Support"
```

Pattern: `/^(I |we )*transfer the ticket to the department "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions/when-i-transfer-the-ticket-to-the-department

### Then the status of the ticket should be "Open"

Assert the status of the open ticket (as the staff panel or the portal shows it).

```gherkin
Then the status of the ticket should be "Open"
Then the status of the ticket should be "Resolved"
And the status of the ticket should be "Closed"
Then the status of the ticket should be "Open"
Then the status of the ticket should be "Resolved"
```

Pattern: `/^the status of the ticket should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions/then-the-status-of-the-ticket-should-be

### Then the department of the ticket should be "Support"

Assert the department of the open ticket.

```gherkin
Then the department of the ticket should be "Support"
Then the department of the ticket should be "Maintenance"
And the department of the ticket should be "Sales"
Then the department of the ticket should be "Support"
Then the department of the ticket should be "Maintenance"
```

Pattern: `/^the department of the ticket should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions/then-the-department-of-the-ticket-should-be

### Then the ticket should be assigned to "Developer Test"

Assert who the open ticket is assigned to (the name the staff panel shows), or that nobody is.

```gherkin
Then the ticket should be assigned to "Developer Test"
Then the ticket should be assigned to "Owner Test"
And the ticket should not be assigned
Then the ticket should not be assigned
Then the ticket should be assigned to "Developer Test"
```

Pattern: `/^the ticket should (?:be assigned to "([^"]*)"|not be assigned)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions/then-the-ticket-should-be-assigned-to

### Then the ticket should show the reply "Checked on the test site" by "Developer Test"

Assert the open ticket's thread shows an entry that holds the text: a reply (an agent's response), an internal note, or a message (the client's), by the author of that name.

```gherkin
Then the ticket should show the reply "Checked on the test site" by "Developer Test"
Then the ticket should show the internal note "The form forgets the field" by "Developer Test"
And the ticket should show the message "It happens in every browser" by "Requester Test"
Then the ticket should show the reply "Reproduced on the test site." by "Developer Test"
Then the ticket should show the internal note "The session cookie is set too late." by "Owner Test"
```

Pattern: `/^the ticket should show the (reply|internal note|message) "([^"]*)" by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions/then-the-ticket-should-show-the-reply-by

### Then the ticket should not show "The session cookie is set too late."

Assert the open ticket's page does not show a text: what the client may not read (an internal note).

```gherkin
Then the ticket should not show "The session cookie is set too late."
Then the ticket should not show "Only the agents see this"
And the ticket should not show "The form forgets the field"
But the ticket should not show "Seen again today"
Then the ticket should not show "The session cookie is set too late."
```

Pattern: `/^the ticket should not show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions/then-the-ticket-should-not-show

### Then I should not be able to reply to the ticket

Assert that the session may not reply to the open ticket: the staff panel offers this agent no "Post Reply".

```gherkin
Then I should not be able to reply to the ticket
Then we should not be able to reply to the ticket
And I should not be able to reply to the ticket
But I should not be able to reply to the ticket
Then should not be able to reply to the ticket
```

Pattern: `/^(I |we )*should not be able to reply to the ticket$/`

Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions/then-i-should-not-be-able-to-reply-to-the-ticket

### Then I should be refused the ticket "The release checklist of the site"

Open a ticket by its subject (found by the managing agent) and assert that the site refuses it to the session: an agent's "Access denied" (a department it has no access to), a client's "Unknown or invalid ticket ID." (not its own).

```gherkin
Then I should be refused the ticket "The release checklist of the site"
Then we should be refused the ticket "Webship test sales"
And I should be refused the ticket "The upload error page has no way back"
But I should be refused the ticket "Webship test private"
Then should be refused the ticket "The release checklist of the site"
```

Pattern: `/^(I |we )*should be refused the ticket "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/osticket-step-definitions/then-i-should-be-refused-the-ticket
