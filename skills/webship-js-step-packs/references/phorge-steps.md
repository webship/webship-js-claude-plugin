# @webship-js/phorge-steps

> Source: @webship-js/phorge-steps 2.0.2 (npm, MIT), https://github.com/webship/phorge-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I open the task list "Assigned"
- When I search the tasks for "greting"
- Then the task list should show "The usage line spells greeting as greting"
- When I open the workboard of the project "Webship site"
- Then the column "In Progress" should list "The greeting script says Helo instead of Hello"
- Given I am a logged in user with the "member" user
- When I log in with the "member" user
- When I log in as "member" with the password "not-the-right-password"
- Given I am not logged in
- When I log out
- Then I should be logged in as "Member Test"
- Then I should not be logged in
- Then the login should be refused with "Username or password are incorrect."
- Given there is a task "Webship test work" in the project "Webship site"
- Given there is no task "Webship test create" in the project "Webship site"
- When I create the task "Webship test create"
- When I open the task "Webship test work"
- When I add the comment "Checked on the test site" to the task
- When I change the status of the task to "Resolved"
- When I change the priority of the task to "High"
- When I assign the task to "member"
- When I add the tag "Documentation" to the task
- When I move the task to the column "In Progress"
- When I subscribe to the task
- Then the task should have the status "Open"
- Then the task should have the priority "High"
- Then the task should show the comment "Checked on the test site" by "member"
- Then the task should be assigned to "member"
- Then the task should have the tag "Documentation"
- Then the task should be in the column "In Progress"
- Then the task should be subscribed by "member"
- Then the task should be authored by "member"
- Then I should not be able to edit the task
- Then I should be refused the task "The release checklist of the greeting"

Cucumber step definitions for Phorge, the open-source software development platform, a pack for webship-js (Playwright and Cucumber): logging in and out, a new task, one task with its comments, status, priority, assignee, project tags and subscribers, a project's workboard and its columns, the task lists and the search, and what a reader or someone outside a project may not do.

- Install: `npm install --save-dev @webship-js/phorge-steps`
- npm: https://www.npmjs.com/package/@webship-js/phorge-steps
- Source: https://github.com/webship/phorge-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions
- Load it: add `'node_modules/@webship-js/phorge-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (34)

### When I open the task list "Assigned"

Open a list of the task application from its menu: Assigned, Authored, Subscribed, Open Tasks or All Tasks.

```gherkin
When I open the task list "Assigned"
When open the task list "All Tasks"
And I open the task list "Authored"
And open the task list "Open Tasks"
When we open the task list "Subscribed"
```

Pattern: `/^(I |we )*open the task list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/when-i-open-the-task-list

### When I search the tasks for "greting"

Search the tasks for words: the task application's search form ("Query"), as its Advanced Search has it. The words are looked up in the tasks' titles and descriptions, as the site's search index has them.

```gherkin
When I search the tasks for "greting"
When search the tasks for "newline"
And I search the tasks for "Helo"
And search the tasks for "greeting"
When we search the tasks for "checklist"
```

Pattern: `/^(I |we )*search the tasks for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/when-i-search-the-tasks-for

### Then the task list should show "The usage line spells greeting as greting"

The list on the page shows (or does not show) a task by its title.

```gherkin
Then the task list should show "The usage line spells greeting as greting"
Then the task list should not show "The release checklist of the greeting"
And the task list should show "The greeting script says Helo instead of Hello"
And the task list should not show "The greeting script ends without a newline"
Then the task list should show "The release checklist of the greeting"
```

Pattern: `/^the task list should (not )?show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/then-the-task-list-should-show

### When I open the workboard of the project "Webship site"

Open the workboard of a project (the scenario's, else the default one) and wait for its columns. A workboard shows the open tasks; "with its closed tasks" shows them all (its "All Tasks").

```gherkin
When I open the workboard of the project "Webship site"
When open the workboard
And I open the workboard with its closed tasks
And open the workboard of the project "Webship site" with its closed tasks
When we open the workboard of the project "Webship site"
```

Pattern: `/^(I |we )*open the workboard(?: of the project "([^"]*)")?( with its closed tasks)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/when-i-open-the-workboard-of-the-project

### Then the column "In Progress" should list "The greeting script says Helo instead of Hello"

A column of the open workboard lists (or does not list) a task's card, by the task's title.

```gherkin
Then the column "In Progress" should list "The greeting script says Helo instead of Hello"
Then the column "Backlog" should not list "Webship test board"
And the column "Done" should list "The greeting script ends without a newline"
And the column "Backlog" should list "The usage line spells greeting as greting"
Then the column "In Progress" should not list "The greeting script ends without a newline"
```

Pattern: `/^the column "([^"]*)" should (not )?list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/then-the-column-should-list

### Given I am a logged in user with the "member" user

Log in as an account of the users registry (cucumber.js, worldParameters.users), or keep its session when it is the browser's already.

```gherkin
Given I am a logged in user with the "member" user
Given we are a logged in user with the "owner" user
And I am a logged in user with the "reader" user
And we are a logged in user with the "stranger" user
Given we are a logged in user with the "member" user
```

Pattern: `/^(I am|we are) a logged in user with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/given-i-am-a-logged-in-user-with-the-user

### When I log in with the "member" user

Log in through the form as an account of the users registry: a new session, whatever the browser held.

```gherkin
When I log in with the "member" user
When log in with the "reader" user
And I log in with the "owner" user
And log in with the "stranger" user
When we log in with the "member" user
```

Pattern: `/^(I |we )*log in with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/when-i-log-in-with-the-user

### When I log in as "member" with the password "not-the-right-password"

Log in through the form with a username and a password that need not be right: the step asserts nothing, a refusal is read by the steps after it.

```gherkin
When I log in as "member" with the password "not-the-right-password"
When log in as "nobody" with the password "dD.123123ddd"
And I log in as "reader" with the password "not-the-right-password"
And log in as "nobody" with the password "dD.123123ddd"
When we log in as "member" with the password "not-the-right-password"
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/when-i-log-in-as-with-the-password

### Given I am not logged in

Start with no session: the browser forgets its cookies.

```gherkin
Given I am not logged in
Given we are not logged in
And I am not logged in
And we are not logged in
Given I am not logged in
```

Pattern: `/^(I am|we are) not logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/given-i-am-not-logged-in

### When I log out

Log out from the account menu (the person's picture, top right): its "Log Out", then "Log Out" again in the dialog that asks whether to.

```gherkin
When I log out
When log out
And I log out
And log out
When we log out
```

Pattern: `/^(I |we )*log out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/when-i-log-out

### Then I should be logged in as "Member Test"

The session is this account's: its real name ("Member Test") or its username.

```gherkin
Then I should be logged in as "Member Test"
Then should be logged in as "reader"
And I should be logged in as "Owner Test"
And should be logged in as "stranger"
Then we should be logged in as "Member Test"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/then-i-should-be-logged-in-as

### Then I should not be logged in

There is no session: the site answers no account for the browser's cookies.

```gherkin
Then I should not be logged in
Then should not be logged in
And I should not be logged in
And should not be logged in
Then we should not be logged in
```

Pattern: `/^(I |we )*should not be logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/then-i-should-not-be-logged-in

### Then the login should be refused with "Username or password are incorrect."

The login was refused with the site's message.

```gherkin
Then the login should be refused with "Username or password are incorrect."
Then the login should be refused with "incorrect"
And the login should be refused with "Username or password are incorrect."
And the login should be refused with "are incorrect"
Then the login should be refused with "Username or password"
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/then-the-login-should-be-refused-with

### Given there is a task "Webship test work" in the project "Webship site"

There is a task with this title in the project (the default one when none is named): one is made, as the managing account, when there is none; one the scenario made is put away after it.

```gherkin
Given there is a task "Webship test work" in the project "Webship site"
Given there is a task "Webship test close"
And there is a task "Webship test board" in the project "Webship site"
And there is a task "Webship test tag"
Given there is a task "Webship test comment" in the project "Webship site"
```

Pattern: `/^there is a task "([^"]*)"(?: in the project "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/given-there-is-a-task-in-the-project

### Given there is no task "Webship test create" in the project "Webship site"

There is no task with this title in the project: one that is there is put away, as the managing account (closed as Invalid and renamed "Webship test (put away) …", since Phorge destroys nothing through its API).

```gherkin
Given there is no task "Webship test create" in the project "Webship site"
Given there is no task "Webship test create"
And there is no task "Webship test create" in the project "Webship site"
And there is no task "Webship test new"
Given there is no task "Webship test made" in the project "Webship site"
```

Pattern: `/^there is no task "([^"]*)"(?: in the project "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/given-there-is-no-task-in-the-project

### When I create the task "Webship test create"

Create a task with the site's Create Task form, in a project (the default one when none is named): its title and a description. The task is put away after the scenario; its page opens.

```gherkin
When I create the task "Webship test create"
When create the task "Webship test create" in the project "Webship site"
And I create the task "Webship test new"
And create the task "Webship test new" in the project "Webship site"
When we create the task "Webship test made"
```

Pattern: `/^(I |we )*create the task "([^"]*)"(?: in the project "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/when-i-create-the-task

### When I open the task "Webship test work"

Open a task on its own page by its title (or its number: "T1"), in the scenario's project (else the default one).

```gherkin
When I open the task "Webship test work"
When open the task "The greeting script says Helo instead of Hello"
And I open the task "T2"
And open the task "Webship test close"
When we open the task "The usage line spells greeting as greting"
```

Pattern: `/^(I |we )*open the task "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/when-i-open-the-task

### When I add the comment "Checked on the test site" to the task

Add a comment to the open task with its comment form ("Set Sail for Adventure").

```gherkin
When I add the comment "Checked on the test site" to the task
When add the comment "Seen again today" to the task
And I add the comment "Checked on the test site" to the task
And add the comment "Works for me" to the task
When we add the comment "Checked on the test site" to the task
```

Pattern: `/^(I |we )*add the comment "([^"]*)" to the task$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/when-i-add-the-comment-to-the-task

### When I change the status of the task to "Resolved"

Change the status of the open task: the comment form's "Change Status" (Open, Resolved, Wontfix, Invalid, Spite on a site with Phorge's own statuses).

```gherkin
When I change the status of the task to "Resolved"
When change the status of the task to "Open"
And I change the status of the task to "Wontfix"
And change the status of the task to "Invalid"
When we change the status of the task to "Resolved"
```

Pattern: `/^(I |we )*change the status of the task to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/when-i-change-the-status-of-the-task-to

### When I change the priority of the task to "High"

Change the priority of the open task: the comment form's "Change Priority" (Unbreak Now!, Needs Triage, High, Normal, Low, Wishlist on a site with Phorge's own priorities).

```gherkin
When I change the priority of the task to "High"
When change the priority of the task to "Low"
And I change the priority of the task to "Unbreak Now!"
And change the priority of the task to "Wishlist"
When we change the priority of the task to "Normal"
```

Pattern: `/^(I |we )*change the priority of the task to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/when-i-change-the-priority-of-the-task-to

### When I assign the task to "member"

Assign the open task to an account, by its username: the comment form's "Assign / Claim".

```gherkin
When I assign the task to "member"
When assign the task to "owner"
And I assign the task to "member"
And assign the task to "owner"
When we assign the task to "member"
```

Pattern: `/^(I |we )*assign the task to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/when-i-assign-the-task-to

### When I add the tag "Documentation" to the task

Add a project tag to the open task (a project the site has, by its name): the comment form's "Change Project Tags".

```gherkin
When I add the tag "Documentation" to the task
When add the tag "Documentation" to the task
And I add the tag "Documentation" to the task
And add the tag "Documentation" to the task
When we add the tag "Documentation" to the task
```

Pattern: `/^(I |we )*add the tag "([^"]*)" to the task$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/when-i-add-the-tag-to-the-task

### When I move the task to the column "In Progress"

Move the open task to a column of its project's workboard: the comment form's "Move on Workboard".

```gherkin
When I move the task to the column "In Progress"
When move the task to the column "Done"
And I move the task to the column "Backlog"
And move the task to the column "In Progress"
When we move the task to the column "Done"
```

Pattern: `/^(I |we )*move the task to the column "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/when-i-move-the-task-to-the-column

### When I subscribe to the task

Subscribe to the open task: the side's "Subscribe" (an account subscribed already has "Unsubscribe" there instead, and nothing is done).

```gherkin
When I subscribe to the task
When subscribe to the task
And I subscribe to the task
And subscribe to the task
When we subscribe to the task
```

Pattern: `/^(I |we )*subscribe to the task$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/when-i-subscribe-to-the-task

### Then the task should have the status "Open"

The open task has this status: the site says so (its Conduit API), and its page's header shows it ("Open, …" for an open task, "Closed, Resolved" for a closed one).

```gherkin
Then the task should have the status "Open"
Then the task should have the status "Resolved"
And the task should have the status "Open"
And the task should have the status "Wontfix"
Then the task should have the status "Resolved"
```

Pattern: `/^the task should have the status "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/then-the-task-should-have-the-status

### Then the task should have the priority "High"

The open task has this priority: the site says so, and the header of an open task shows it ("Open, High").

```gherkin
Then the task should have the priority "High"
Then the task should have the priority "Normal"
And the task should have the priority "Low"
And the task should have the priority "Needs Triage"
Then the task should have the priority "High"
```

Pattern: `/^the task should have the priority "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/then-the-task-should-have-the-priority

### Then the task should show the comment "Checked on the test site" by "member"

The open task's timeline shows a comment (its words), and, when an account is named, the comment is that account's (by its username or its real name).

```gherkin
Then the task should show the comment "Checked on the test site" by "member"
Then the task should show the comment "Checked on the test site"
And the task should show the comment "Seen on the test site: the greeting prints Helo." by "owner"
And the task should show the comment "Works for me" by "Member Test"
Then the task should show the comment "Checked: the output ends with a newline now." by "member"
```

Pattern: `/^the task should show the comment "([^"]*)"(?: by "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/then-the-task-should-show-the-comment-by

### Then the task should be assigned to "member"

The open task is assigned to this account (its username or its real name): the site says so, and the side of its page shows it under "Assigned To".

```gherkin
Then the task should be assigned to "member"
Then the task should be assigned to "owner"
And the task should be assigned to "Member Test"
And the task should be assigned to "owner"
Then the task should be assigned to "member"
```

Pattern: `/^the task should be assigned to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/then-the-task-should-be-assigned-to

### Then the task should have the tag "Documentation"

The open task carries this project tag (a project, by its name): the site says so, and the side of its page shows it under "Project Tags".

```gherkin
Then the task should have the tag "Documentation"
Then the task should have the tag "Webship site"
And the task should have the tag "Documentation"
And the task should have the tag "Webship site"
Then the task should have the tag "Documentation"
```

Pattern: `/^the task should have the tag "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/then-the-task-should-have-the-tag

### Then the task should be in the column "In Progress"

The open task is in this column of its project's workboard: the site says so, and the side of its page shows the column beside the project ("Webship site (In Progress)").

```gherkin
Then the task should be in the column "In Progress"
Then the task should be in the column "Backlog"
And the task should be in the column "Done"
And the task should be in the column "In Progress"
Then the task should be in the column "Backlog"
```

Pattern: `/^the task should be in the column "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/then-the-task-should-be-in-the-column

### Then the task should be subscribed by "member"

The open task has this subscriber (an account, by its username or its real name): the site says so, and the side of its page shows it under "Subscribers".

```gherkin
Then the task should be subscribed by "member"
Then the task should be subscribed by "owner"
And the task should be subscribed by "Member Test"
And the task should be subscribed by "owner"
Then the task should be subscribed by "member"
```

Pattern: `/^the task should be subscribed by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/then-the-task-should-be-subscribed-by

### Then the task should be authored by "member"

The open task was made by this account (its username or its real name): the site says so, and the side of its page shows it under "Authored By".

```gherkin
Then the task should be authored by "member"
Then the task should be authored by "owner"
And the task should be authored by "Member Test"
And the task should be authored by "owner"
Then the task should be authored by "member"
```

Pattern: `/^the task should be authored by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/then-the-task-should-be-authored-by

### Then I should not be able to edit the task

What the account may do with the open task, as its page offers it: "Edit Task" at the side (greyed out when it may not), and the comment form's actions (Change Status, Assign / Claim, Move on Workboard), which only an account that may edit the task has.

```gherkin
Then I should not be able to edit the task
Then should be able to change the status of the task
And I should not be able to assign the task
And should not be able to move the task on the workboard
Then we should be able to edit the task
```

Pattern: `/^(I |we )*should (not )?be able to (edit the task|change the status of the task|assign the task|move the task on the workboard)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/then-i-should-not-be-able-to-edit-the-task

### Then I should be refused the task "The release checklist of the greeting"

A task the account may not see: its page answers "You Shall Not Pass" ("You do not have permission to view this object."). The task is looked up as the managing account, who may see it.

```gherkin
Then I should be refused the task "The release checklist of the greeting"
Then should be refused the task "The release checklist of the greeting"
And I should be refused the task "T4"
And should be refused the task "The release checklist of the greeting"
Then we should be refused the task "T4"
```

Pattern: `/^(I |we )*should be refused the task "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phorge-step-definitions/then-i-should-be-refused-the-task
