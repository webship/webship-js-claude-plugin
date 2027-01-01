# @webship-js/glpi-steps

> Source: @webship-js/glpi-steps 2.0.0 (npm, MIT), https://github.com/webship/glpi-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I put "The printer is out of paper" in the "Title" field
- When I enter in the form:
- Then the "Category" field should read "Hardware"
- When I press "Add" in the form
- Then the page should show the message "Item successfully added"
- Then the page should show the record "Webship test printer"
- When I open the "Users" tab of the record
- When I search the articles for "password"
- Then the articles list should offer "How to reset your password"
- When I open the article "How to reset your password"
- Then the article should be titled "How to reset your password"
- When I write the article "Webship test article" saying "Restart the router first."
- When I delete the article
- When I search the help desk for "password"
- Then the help desk search should offer "How to reset your password"
- When I open the help desk form "Report an issue"
- When I look up "LAPTOP" in the list
- Then the list should show the row "LAPTOP-0042"
- Then the list should show a row with:
- Then the list should show 2 rows
- When I open the row "LAPTOP-0042"
- When I open the record of the ticket "The laptop does not start"
- Then the "Users" tab should list "Technician Tom"
- When I delete the record of the ticket "Webship test printer" for good
- Given I am logged in as the "administrator" user
- When I log in with the login "technician" and the password "Not-the-password-1"
- Then the page should show the error "Incorrect username or password"
- Then I should be logged in as "technician"
- When I log out
- Then I should see the login form
- Then I should be on the standard interface
- Then my profile should be "Super-Admin"
- When I open the "Tickets" page
- Then the navigation should offer "Administration"
- Then I should be refused access to the page
- When I add the followup "I replaced the cable."
- Then the timeline should show the followup "I replaced the cable."
- Then the ticket status should be "Solved"
- When I approve the solution
- When I link the computer "LAPTOP-0042" to the ticket
- Then the ticket should list the item "LAPTOP-0042"

Cucumber step definitions for the open-source service desk and asset manager, a pack for webship-js (Playwright and Cucumber): logging in and out, tickets (create, assign, follow up, solve, approve the solution), computers linked to tickets, users and groups, searching the lists and reading their rows, the knowledge base, and the simplified interface of a requester. What a scenario makes is removed at its end.

- Install: `npm install --save-dev @webship-js/glpi-steps`
- npm: https://www.npmjs.com/package/@webship-js/glpi-steps
- Source: https://github.com/webship/glpi-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/glpi-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (41)

### When I put "The printer is out of paper" in the "Title" field

Set a field of the form by its label or its question: a text box is filled in, a drop-down list is opened, searched and its option chosen (a tree list's "»" and a computer's " - serial - inventory" are left out of the name), a list of people gets the person added, a rich-text editor is typed into. On a ticket with an answer form open (a follow-up, a solution), the field is the one of that form.

```gherkin
When I put "The printer is out of paper" in the "Title" field
When I put "Hardware" in the "Category" field
And I put "Technician Tom" in the "Assigned to" field
And we put "The tray is empty." in the "Description" field
When I put "Laptop" in the "Type" field
```

Pattern: `/^(?:I |we )*put "([^"]*)" in the "([^"]*)" field$/`

### When I enter in the form:

Set several fields of the form at once, in the order of the table: one row per field, its label (or question) and its value, as the step above.

```gherkin
When I enter in the form:
When we enter in the form:
And I enter in the form:
Given I enter in the form:
Then I enter in the form:
```

Pattern: `/^(?:I |we )*enter in the form:$/`

### Then the "Category" field should read "Hardware"

Assert the value a field of the form shows, by a part of its text: a text box's text, the value of a drop-down list, one of the people of a list of people, or the text of an editor.

```gherkin
Then the "Category" field should read "Hardware"
Then the "Assigned to" field should read "Technician Tom"
And the "Status" field should read "Solved"
And the "Serial number" field should read "EX-0042-2026"
Then the "Assigned to" field should not read "Requester Rita"
```

Pattern: `/^the "([^"]*)" field should( not)* read "([^"]*)"$/`

### When I press "Add" in the form

Press a button of the form by its name, and wait for the page to settle: the open answer form of a ticket, the open dialog, else the page.

```gherkin
When I press "Add" in the form
When I press "Save" in the form
And we press "Submit" in the form
And I press "Add" in the form
Then I press "Save" in the form
```

Pattern: `/^(?:I |we )*press "([^"]*)" in the form$/`

### Then the page should show the message "Item successfully added"

Assert a message the site shows after an action (the notice at the corner of the page), by a part of its text.

```gherkin
Then the page should show the message "Item successfully added"
Then the page should show the message "Item successfully updated"
And the page should show the message "Item successfully deleted"
And the page should show the message "Item successfully purged"
Then the page should show the message "successfully added: Webship test PC"
```

Pattern: `/^the page should show the message "([^"]*)"$/`

### Then the page should show the record "Webship test printer"

Assert the title of the record the page shows (its main heading), by a part of its text: a ticket's title, a computer's name, a group's name.

```gherkin
Then the page should show the record "Webship test printer"
Then the page should show the record "LAPTOP-0042"
And the page should show the record "Service Desk"
And the page should show the record "The laptop does not start"
Then the page should not show the record "DESKTOP-0007"
```

Pattern: `/^the page should( not)* show the record "([^"]*)"$/`

### When I open the "Users" tab of the record

Open a tab of the record page by its name, without its count ("Users" for "Users (2)"), and wait for its content.

```gherkin
When I open the "Users" tab of the record
When I open the "Tickets" tab of the record
And we open the "Groups" tab of the record
And I open the "Items" tab of the record
When I open the "Authorizations" tab of the record
```

Pattern: `/^(?:I |we )*open the "([^"]*)" tab of the record$/`

### When I search the articles for "password"

Search the list of articles of the knowledge base (or the FAQ) for a text: its "Search articles" box. The list keeps only the articles that match.

```gherkin
When I search the articles for "password"
When we search the articles for "router"
And I search the articles for "reset"
When I search the articles for "Webship test"
And I search the articles for "nothing like this"
```

Pattern: `/^(?:I |we )*search the articles for "([^"]*)"$/`

### Then the articles list should offer "How to reset your password"

Assert an article the list of articles offers, by its title.

```gherkin
Then the articles list should offer "How to reset your password"
Then the articles list should not offer "How to reset your password"
And the articles list should offer "Webship test article"
And the articles list should not offer "Webship test article"
Then the articles list should offer "Home"
```

Pattern: `/^the articles list should( not)* offer "([^"]*)"$/`

### When I open the article "How to reset your password"

Open an article of the list of articles by its title, and wait for it.

```gherkin
When I open the article "How to reset your password"
When we open the article "Webship test article"
And I open the article "Home"
Given I open the article "How to reset your password"
And I open the article "Webship test article"
```

Pattern: `/^(?:I |we )*open the article "([^"]*)"$/`

### Then the article should be titled "How to reset your password"

Assert the article the page shows: its title, or a part of its text.

```gherkin
Then the article should be titled "How to reset your password"
Then the article should say "Forgotten password?"
And the article should say "Restart the router first."
And the article should not say "Call the vendor"
Then the article should be titled "Webship test article"
```

Pattern: `/^the article should( not)* (be titled|say) "([^"]*)"$/`

### When I write the article "Webship test article" saying "Restart the router first."

Write a new article of the knowledge base with a title and a text, and add it: the "New article" page, its title and its editor typed into as a person types, then "Add article".

```gherkin
When I write the article "Webship test article" saying "Restart the router first."
When we write the article "Webship test printer tips" saying "Check the paper tray."
And I write the article "Webship test VPN" saying "Use the company network."
Given I write the article "Webship test article" saying "Restart it."
When I write the article "Webship test mail" saying "Open the inbox."
```

Pattern: `/^(?:I |we )*write the article "([^"]*)" saying "([^"]*)"$/`

### When I delete the article

Delete the article the page shows: "More actions", "Delete article", then "Delete" in the confirmation; the article is gone for good.

```gherkin
When I delete the article
When we delete the article
And I delete the article
Then I delete the article
Given I delete the article
```

Pattern: `/^(?:I |we )*delete the article$/`

### When I search the help desk for "password"

Search the help desk home (its "Search for knowledge base entries or forms" box) for a text, and wait for its results.

```gherkin
When I search the help desk for "password"
When we search the help desk for "issue"
And I search the help desk for "reset"
When I search the help desk for "service"
And I search the help desk for "nothing like this"
```

Pattern: `/^(?:I |we )*search the help desk for "([^"]*)"$/`

### Then the help desk search should offer "How to reset your password"

Assert a result of the help desk search, by a part of its title: an article of the FAQ or a form.

```gherkin
Then the help desk search should offer "How to reset your password"
Then the help desk search should offer "Report an issue"
And the help desk search should not offer "Webship test article"
And the help desk search should offer "Request a service"
Then the help desk search should not offer "How to reset your password"
```

Pattern: `/^the help desk search should( not)* offer "([^"]*)"$/`

### When I open the help desk form "Report an issue"

Open a form of the help desk from its home, by its name as the home names it ("Report an issue", "Request a service"), and wait for its questions.

```gherkin
When I open the help desk form "Report an issue"
When we open the help desk form "Request a service"
And I open the help desk form "Report an issue"
Given I open the help desk form "Report an issue"
When I open the help desk form "Request a service"
```

Pattern: `/^(?:I |we )*open the help desk form "([^"]*)"$/`

### When I look up "LAPTOP" in the list

Search the list the page shows for a text (the filter "Items seen contains", the first one of the list), and wait for the rows that answer.

```gherkin
When I look up "LAPTOP" in the list
When we look up "0042" in the list
And I look up "Service Desk" in the list
When I look up "The laptop does not start" in the list
And I look up "technician" in the list
```

Pattern: `/^(?:I |we )*look up "([^"]*)" in the list$/`

### Then the list should show the row "LAPTOP-0042"

Assert a row of the list the page shows, by a cell that holds exactly the text (a name, a title, a login).

```gherkin
Then the list should show the row "LAPTOP-0042"
Then the list should not show the row "DESKTOP-0007"
And the list should show the row "Service Desk"
And the list should show the row "The laptop does not start"
Then the list should not show the row "Webship test PC"
```

Pattern: `/^the list should( not)* show the row "([^"]*)"$/`

### Then the list should show a row with:

Assert a row of the list the page shows that holds every cell of the table: one row per column, its header as the list shows it and a part of the cell's text.

```gherkin
Then the list should show a row with:
And the list should show a row with:
But the list should show a row with:
Given the list should show a row with:
* the list should show a row with:
```

Pattern: `/^the list should show a row with:$/`

### Then the list should show 2 rows

Assert the number of rows the list shows on its page, or that it is empty ("No results found").

```gherkin
Then the list should show 2 rows
Then the list should show 1 row
And the list should show no rows
Then the list should show no rows
And the list should show 3 rows
```

Pattern: `/^the list should show (\d+|no) rows?$/`

### When I open the row "LAPTOP-0042"

Open the record of a row of the list the page shows: the link of the row whose text is the name.

```gherkin
When I open the row "LAPTOP-0042"
When we open the row "Service Desk"
And I open the row "The laptop does not start"
When I open the row "technician"
And I open the row "DESKTOP-0007"
```

Pattern: `/^(?:I |we )*open the row "([^"]*)"$/`

### When I open the record of the ticket "The laptop does not start"

Open a record by its name: its list, searched for the name, then its link. A ticket by its title, a computer or a group by its name, a user by its login.

```gherkin
When I open the record of the ticket "The laptop does not start"
When I open the record of the computer "LAPTOP-0042"
And we open the record of the group "Service Desk"
When I open the record of the user "technician"
Given I open the record of the ticket "Webship test printer"
```

Pattern: `/^(?:I |we )*open the record of the (ticket|computer|user|group) "([^"]*)"$/`

### Then the "Users" tab should list "Technician Tom"

Assert what a tab of the record page lists, by a part of its text: the users of a group, the groups of a user, the tickets of a computer, the tickets of the help desk home. The step opens the tab.

```gherkin
Then the "Users" tab should list "Technician Tom"
Then the "Tickets" tab should list "Webship test screen"
And the "Groups" tab should list "Service Desk"
And the "Users" tab should not list "Requester Rita"
Then the "Ongoing tickets" tab should list "The laptop does not start"
```

Pattern: `/^the "([^"]*)" tab should( not)* list "([^"]*)"$/`

### When I delete the record of the ticket "Webship test printer" for good

Remove a record for good, by its name (or the record the page shows): a ticket, a computer or a group. "Put in trashbin" first where it has a trash, then "Delete permanently" and its confirmation. For the end of a scenario that made it.

```gherkin
When I delete the record of the ticket "Webship test printer" for good
And we delete the record of the computer "Webship test PC" for good
Then I delete the record of the group "Webship test group" for good
When I delete the ticket for good
And I delete the computer for good
```

Pattern: `/^(?:I |we )*delete the (?:record of the )?(ticket|computer|group)(?: "([^"]*)")? for good$/`

### Given I am logged in as the "administrator" user

Log in as an account of the users registry (`worldParameters.users` in cucumber.js), by its handle, through the login form. The step proves the session: the user menu shows.

```gherkin
Given I am logged in as the "administrator" user
Given we are logged in as the "technician" user
Given I am logged in as the "requester" user
And I am logged in as the "technician" user
Given I am logged in as the "administrator" user
```

Pattern: `/^(?:I am |we are )*logged in as the "([^"]*)" user$/`

### When I log in with the login "technician" and the password "Not-the-password-1"

Send the login form with a login and a password. The step does not expect the site to take it: assert the outcome with the next step.

```gherkin
When I log in with the login "technician" and the password "Not-the-password-1"
When we log in with the login "nobody" and the password "Whatever-123!"
And I log in with the login "requester" and the password "wrong"
When I log in with the login "administrator" and the password "Wrong-password-2"
When I log in with the login "tech" and the password "tech"
```

Pattern: `/^(?:I |we )*log in with the login "([^"]*)" and the password "([^"]*)"$/`

### Then the page should show the error "Incorrect username or password"

Assert the error page the site shows, by a part of its text: the refusal of a login, or the page a visitor gets for a page of the site ("Your session has expired"). Nobody is logged in on it.

```gherkin
Then the page should show the error "Incorrect username or password"
Then the page should show the error "Your session has expired"
And the page should show the error "Incorrect username"
Then the page should show the error "Please log in again"
And the page should show the error "password"
```

Pattern: `/^the page should show the error "([^"]*)"$/`

### Then I should be logged in as "technician"

Assert who is logged in: the user menu names the account of the users registry (its `name`, "Last First" as the site shows it); without a handle, that somebody (or nobody) is logged in.

```gherkin
Then I should be logged in as "technician"
Then we should be logged in as "administrator"
Then I should be logged in
Then I should not be logged in
And I should be logged in as "requester"
```

Pattern: `/^(?:I |we )*should( not)* be logged in(?: as "([^"]*)")?$/`

### When I log out

Log out as a person does: the user menu of the header, then "Logout". The session ends on the server: the login form shows.

```gherkin
When I log out
When we log out
And I log out
Then I log out
Given I log out
```

Pattern: `/^(?:I |we )*log out$/`

### Then I should see the login form

Assert that the page is (or is not) the login form: where a visitor is sent for any page of the site.

```gherkin
Then I should see the login form
Then we should see the login form
Then I should not see the login form
And I should see the login form
And I should not see the login form
```

Pattern: `/^(?:I |we )*should( not)* see the login form$/`

### Then I should be on the standard interface

Assert the interface the profile of the account gets: the standard one (the main menu at the side) or the simplified one (the help desk home, for requesters).

```gherkin
Then I should be on the standard interface
Then I should be on the simplified interface
And we should be on the simplified interface
And I should be on the standard interface
Then we should be on the standard interface
```

Pattern: `/^(?:I |we )*should be on the (standard|simplified) interface$/`

### Then my profile should be "Super-Admin"

Assert the profile the account works with, as the user menu names it.

```gherkin
Then my profile should be "Super-Admin"
Then my profile should be "Technician"
And my profile should be "Self-Service"
Then our profile should be "Technician"
And my profile should not be "Super-Admin"
```

Pattern: `/^(?:my|our) profile should( not)* be "([^"]*)"$/`

### When I open the "Tickets" page

Open a page of the site by its name and wait for it to load: Home, Help desk home, Service catalog, Tickets, New ticket, Computers, New computer, Users, Groups, New group, Profiles, Ticket categories, Knowledge base, New article, FAQ, My settings. A list opens with its search reset. A page of a sensitive area that asks for the password again gets the account's.

```gherkin
When I open the "Tickets" page
When we open the "New computer" page
And I open the "Groups" page
Given I open the "Knowledge base" page
When I open the "Help desk home" page
```

Pattern: `/^(?:I |we )*open the "([^"]*)" page$/`

### Then the navigation should offer "Administration"

Assert an entry of the main menu (the sidebar of the standard interface, or the header of the simplified one), by its name: the menu shows only what the profile allows.

```gherkin
Then the navigation should offer "Administration"
Then the navigation should not offer "Administration"
And the navigation should offer "Assets"
And the navigation should offer "FAQ"
Then the navigation should not offer "Setup"
```

Pattern: `/^the navigation should( not)* offer "([^"]*)"$/`

### Then I should be refused access to the page

Assert that the site refused the page that was opened ("Access denied"), as it does for a page the profile may not open.

```gherkin
Then I should be refused access to the page
Then we should be refused access to the page
Then I should not be refused access to the page
And I should be refused access to the page
And I should not be refused access to the page
```

Pattern: `/^(?:I |we )*should( not)* be refused access to the page$/`

### When I add the followup "I replaced the cable."

Answer the ticket the page shows in its timeline: a follow-up (seen by the requester), a private follow-up (seen only by the technicians), a task, or a solution. The step opens the answer form, types the text into its editor, adds it, and waits for it in the timeline.

```gherkin
When I add the followup "I replaced the cable."
When I add the private followup "The cable was cut by a chair."
And we add the task "Order a new cable."
When I add the solution "The cable was loose."
And I add the followup "It works again, thank you."
```

Pattern: `/^(?:I |we )*add the (followup|private followup|task|solution) "([^"]*)"$/`

### Then the timeline should show the followup "I replaced the cable."

Assert an answer in the timeline of the ticket the page shows, by a part of its text: a follow-up, a task or a solution.

```gherkin
Then the timeline should show the followup "I replaced the cable."
Then the timeline should show the solution "The cable was loose."
And the timeline should not show the followup "The cable was cut by a chair."
And the timeline should show the task "Order a new cable."
Then the timeline should not show the solution "Reinstalled"
```

Pattern: `/^the timeline should( not)* show the (followup|task|solution) "([^"]*)"$/`

### Then the ticket status should be "Solved"

Assert the status of the ticket the page shows, as its heading names it: New, Processing (assigned), Processing (planned), Pending, Solved, Closed.

```gherkin
Then the ticket status should be "Solved"
Then the ticket status should be "New"
And the ticket status should be "Processing (assigned)"
And the ticket status should be "Closed"
Then the ticket status should not be "Solved"
```

Pattern: `/^the ticket status should( not)* be "([^"]*)"$/`

### When I approve the solution

Approve the solution of the ticket the page shows, or refuse it with a reason, as its requester does: the "Approval of the solution" part of the timeline. Approving closes the ticket; refusing opens it again.

```gherkin
When I approve the solution
When we approve the solution
When I refuse the solution with "The screen still flickers."
And I refuse the solution with "It is not fixed."
And I approve the solution
```

Pattern: `/^(?:I |we )*(approve|refuse) the solution(?: with "([^"]*)")?$/`

### When I link the computer "LAPTOP-0042" to the ticket

Link a computer to the ticket the page shows, by its name, as a person does in the "Items" part of the ticket: the kind "Computer", the computer, "Add", then "Save".

```gherkin
When I link the computer "LAPTOP-0042" to the ticket
When we link the computer "DESKTOP-0007" to the ticket
And I link the computer "Webship test PC" to the ticket
And I link the computer "LAPTOP-0042" to the ticket
Given I link the computer "DESKTOP-0007" to the ticket
```

Pattern: `/^(?:I |we )*link the computer "([^"]*)" to the ticket$/`

### Then the ticket should list the item "LAPTOP-0042"

Assert a computer (or another item) in the "Items" part of the ticket the page shows, by its name.

```gherkin
Then the ticket should list the item "LAPTOP-0042"
Then the ticket should not list the item "DESKTOP-0007"
And the ticket should list the item "Webship test PC"
And the ticket should not list the item "LAPTOP-0042"
Then the ticket should list the item "DESKTOP-0007"
```

Pattern: `/^the ticket should( not)* list the item "([^"]*)"$/`
