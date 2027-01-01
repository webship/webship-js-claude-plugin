# @webship-js/kanboard-steps

> Source: @webship-js/kanboard-steps 2.0.3 (npm, MIT), https://github.com/webship/kanboard-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given I am a logged in user with the "member" user
- When I log in with the "member" user
- When I log in as "member" with the password "not-the-right-password"
- Given I am not logged in
- When I log out
- Then I should be logged in as "Member Test"
- Then I should not be logged in
- Then the login should be refused with "Bad username or password"
- When I open the project "Webship site"
- Then I should be refused the project "Webship site"
- Given there is a task "Webship test work" in the project "Webship site"
- Given there is no task "Webship test new" in the project "Webship site"
- When I open the task "The greeting script says Helo instead of Hello"
- When I move the task to the column "Ready"
- Then the task should be in the column "Ready"
- When I close the task
- Then the task should be closed
- When I add the comment "Checked on the test site" to the task
- Then the task should show the comment "Checked on the test site"
- When I add the tag "greeting" to the task
- Then the task should have the tag "greeting"
- When I set the category of the task to "Bug"
- Then the task should be in the category "Bug"
- When I assign the task to "Owner Test"
- Then the task should be assigned to "Owner Test"
- When I add the subtask "Check the output" to the task
- Then the task should have the subtask "Check the output"
- Then the task should be created by "Owner Test"
- Then I should not be able to change the task
- Then I should not be able to comment on the task
- Then I should be refused the task "The greeting script says Helo instead of Hello"
- Then the column "Work in progress" should list the task "The greeting script says Helo instead of Hello"
- When I open the list of the project "Webship site"
- Then the task list should show "The greeting script says Helo instead of Hello"
- When I create a task "Webship test new" in the project "Webship site"
- Then I should not be able to create a task in the project "Webship site"

Cucumber step definitions for Kanboard, the open-source Kanban project management software, a pack for webship-js (Playwright and Cucumber): logging in and out and its refusal, a project's board and who may open it, its columns and its list, one task (open or closed, its comments, tags, category, assignee and subtasks, who made it, a move to another column), a new task, and what a viewer of the project or someone it does not have may not do. Test content is made and removed through the site's own API, so a run leaves the site as it found it.

- Install: `npm install --save-dev @webship-js/kanboard-steps`
- npm: https://www.npmjs.com/package/@webship-js/kanboard-steps
- Source: https://github.com/webship/kanboard-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions
- Load it: add `'node_modules/@webship-js/kanboard-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (36)

### Given I am a logged in user with the "member" user

Log in as an account of the users registry (cucumber.js, worldParameters.users), or keep its session when it is the browser's already.

```gherkin
Given I am a logged in user with the "member" user
Given we are a logged in user with the "owner" user
And I am a logged in user with the "member" user
And we are a logged in user with the "owner" user
Given we are a logged in user with the "member" user
```

Pattern: `/^(I am|we are) a logged in user with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/given-i-am-a-logged-in-user-with-the-user

### When I log in with the "member" user

Log in through the form as an account of the users registry: a new session, whatever the browser held.

```gherkin
When I log in with the "member" user
When log in with the "reader" user
And I log in with the "member" user
And log in with the "reader" user
When we log in with the "member" user
```

Pattern: `/^(I |we )*log in with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/when-i-log-in-with-the-user

### When I log in as "member" with the password "not-the-right-password"

Log in through the form with a username and a password that need not be right: the step asserts nothing, a refusal is read by the steps after it.

```gherkin
When I log in as "member" with the password "not-the-right-password"
When log in as "nobody" with the password "dD.123123ddd"
And I log in as "member" with the password "not-the-right-password"
And log in as "nobody" with the password "dD.123123ddd"
When we log in as "member" with the password "not-the-right-password"
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/when-i-log-in-as-with-the-password

### Given I am not logged in

Start without a session: the browser holds none of the site's.

```gherkin
Given I am not logged in
Given we are not logged in
And I am not logged in
And we are not logged in
When I am not logged in
```

Pattern: `/^(I am|we are) not logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/given-i-am-not-logged-in

### When I log out

Log out, the way the site does it (its user menu, the person's picture, then Logout), and wait until the session is gone.

```gherkin
When I log out
When we log out
And I log out
And we log out
Then I log out
```

Pattern: `/^(I |we )*log out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/when-i-log-out

### Then I should be logged in as "Member Test"

The browser's session is an account's: its name as the site shows it, or its username.

```gherkin
Then I should be logged in as "Member Test"
Then I should be logged in as "member"
And I should be logged in as "Member Test"
But I should be logged in as "member"
Then we should be logged in as "Member Test"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/then-i-should-be-logged-in-as

### Then I should not be logged in

The browser holds no session of the site's.

```gherkin
Then I should not be logged in
Then we should not be logged in
And I should not be logged in
But we should not be logged in
Given I should not be logged in
```

Pattern: `/^(I |we )*should not be logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/then-i-should-not-be-logged-in

### Then the login should be refused with "Bad username or password"

The login form stayed, with the site's message: the account was refused.

```gherkin
Then the login should be refused with "Bad username or password"
Then the login should be refused with "Bad username"
And the login should be refused with "Bad username or password"
But the login should be refused with "Bad username"
Given the login should be refused with "Bad username or password"
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/then-the-login-should-be-refused-with

### When I open the project "Webship site"

Open a project by its name: its board.

```gherkin
When I open the project "Webship site"
When we open the project "Webship site"
And I open the project "Webship site"
And we open the project "Webship site"
Then I open the project "Webship site"
```

Pattern: `/^(I |we )*open the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/when-i-open-the-project

### Then I should be refused the project "Webship site"

The browser's account is refused a project: the site answers its board with "Access Forbidden".

```gherkin
Then I should be refused the project "Webship site"
Then we should be refused the project "Webship site"
And I should be refused the project "Webship site"
But we should be refused the project "Webship site"
Given I should be refused the project "Webship site"
```

Pattern: `/^(I |we )*should be refused the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/then-i-should-be-refused-the-project

### Given there is a task "Webship test work" in the project "Webship site"

A task of this title in the project (the default one when none is named), made through the site's API as the managing account when it is not there. It goes after the scenario.

```gherkin
Given there is a task "Webship test work" in the project "Webship site"
Given there is a task "Webship test work"
And there is a task "Webship test work" in the project "Webship site"
And there is a task "Webship test work"
When there is a task "Webship test work" in the project "Webship site"
```

Pattern: `/^there is a task "([^"]*)"(?: in the project "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/given-there-is-a-task-in-the-project

### Given there is no task "Webship test new" in the project "Webship site"

No task of this title in the project: any there is removed, as the managing account.

```gherkin
Given there is no task "Webship test new" in the project "Webship site"
Given there is no task "Webship test new"
And there is no task "Webship test new" in the project "Webship site"
And there is no task "Webship test new"
When there is no task "Webship test new" in the project "Webship site"
```

Pattern: `/^there is no task "([^"]*)"(?: in the project "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/given-there-is-no-task-in-the-project

### When I open the task "The greeting script says Helo instead of Hello"

Open a task of the project by its title (or its number, as "#1"), on its own page.

```gherkin
When I open the task "The greeting script says Helo instead of Hello"
When we open the task "#1"
And I open the task "The greeting script says Helo instead of Hello"
And we open the task "#1"
When we open the task "The usage line spells greeting as greting"
```

Pattern: `/^(I |we )*open the task "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/when-i-open-the-task

### When I move the task to the column "Ready"

Move the open task to another column of the board, through its sidebar's "Move position": the column, then Save.

```gherkin
When I move the task to the column "Ready"
When we move the task to the column "Work in progress"
And I move the task to the column "Ready"
And we move the task to the column "Work in progress"
Then I move the task to the column "Done"
```

Pattern: `/^(I |we )*move the task to the column "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/when-i-move-the-task-to-the-column

### Then the task should be in the column "Ready"

The open task is in this column of the board, as the site has it, and its summary says so.

```gherkin
Then the task should be in the column "Ready"
Then the task should be in the column "Work in progress"
And the task should be in the column "Ready"
But the task should be in the column "Backlog"
Given the task should be in the column "Work in progress"
```

Pattern: `/^the task should be in the column "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/then-the-task-should-be-in-the-column

### When I close the task

Close the open task, through its sidebar's "Close this task" and Yes; or open it again, through "Open this task".

```gherkin
When I close the task
When we open the task again
And I close the task
And we open the task again
Then I close the task
```

Pattern: `/^(I |we )*(close the task|open the task again)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/when-i-close-the-task

### Then the task should be closed

The open task is closed (or open), as the site has it, and its summary says so.

```gherkin
Then the task should be closed
Then the task should be open
And the task should be closed
But the task should be open
Given the task should be closed
```

Pattern: `/^the task should be (closed|open)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/then-the-task-should-be-closed

### When I add the comment "Checked on the test site" to the task

Comment on the open task through its sidebar's "Add a comment": the text, then Save.

```gherkin
When I add the comment "Checked on the test site" to the task
When we add the comment "Looked into it" to the task
And I add the comment "Checked on the test site" to the task
And we add the comment "Looked into it" to the task
When we add the comment "Checked on the test site" to the task
```

Pattern: `/^(I |we )*add the comment "([^"]*)" to the task$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/when-i-add-the-comment-to-the-task

### Then the task should show the comment "Checked on the test site"

The open task holds a comment with this text, written by that person when one is named, and its page shows it.

```gherkin
Then the task should show the comment "Checked on the test site"
Then the task should show the comment "Checked on the test site" by "Member Test"
And the task should show the comment "Seen on the test site"
But the task should show the comment "Seen on the test site" by "Owner Test"
Given the task should show the comment "Checked on the test site"
```

Pattern: `/^the task should show the comment "([^"]*)"(?: by "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/then-the-task-should-show-the-comment

### When I add the tag "greeting" to the task

Tag the open task through its sidebar's "Edit the task": the tag chosen in its Tags (one of the project's, or a new one, which the site makes), then Save.

```gherkin
When I add the tag "greeting" to the task
When we add the tag "greeting" to the task
And I add the tag "greeting" to the task
And we add the tag "greeting" to the task
When we add the tag "greeting" to the task
```

Pattern: `/^(I |we )*add the tag "([^"]*)" to the task$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/when-i-add-the-tag-to-the-task

### Then the task should have the tag "greeting"

The open task has this tag, as the site has it, and its summary shows it.

```gherkin
Then the task should have the tag "greeting"
Then the task should have the tag "greeting"
And the task should have the tag "greeting"
But the task should have the tag "greeting"
Given the task should have the tag "greeting"
```

Pattern: `/^the task should have the tag "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/then-the-task-should-have-the-tag

### When I set the category of the task to "Bug"

Set the open task's category through its sidebar's "Edit the task": the category, then Save.

```gherkin
When I set the category of the task to "Bug"
When we set the category of the task to "Bug"
And I set the category of the task to "Bug"
And we set the category of the task to "Bug"
Then I set the category of the task to "Bug"
```

Pattern: `/^(I |we )*set the category of the task to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/when-i-set-the-category-of-the-task-to

### Then the task should be in the category "Bug"

The open task is in this category, as its summary says.

```gherkin
Then the task should be in the category "Bug"
Then the task should be in the category "Bug"
And the task should be in the category "Bug"
But the task should be in the category "Bug"
Given the task should be in the category "Bug"
```

Pattern: `/^the task should be in the category "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/then-the-task-should-be-in-the-category

### When I assign the task to "Owner Test"

Assign the open task to one of the project's managers or members, through its sidebar's "Edit the task": the Assignee, by their name, then Save.

```gherkin
When I assign the task to "Owner Test"
When we assign the task to "Member Test"
And I assign the task to "Owner Test"
And we assign the task to "Member Test"
When we assign the task to "Owner Test"
```

Pattern: `/^(I |we )*assign the task to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/when-i-assign-the-task-to

### Then the task should be assigned to "Owner Test"

The open task is assigned to this person (their name or username), as its summary says.

```gherkin
Then the task should be assigned to "Owner Test"
Then the task should be assigned to "member"
And the task should be assigned to "Owner Test"
But the task should be assigned to "member"
Given the task should be assigned to "Member Test"
```

Pattern: `/^the task should be assigned to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/then-the-task-should-be-assigned-to

### When I add the subtask "Check the output" to the task

Add a subtask to the open task, through its sidebar's "Add a sub-task": its title, then Save.

```gherkin
When I add the subtask "Check the output" to the task
When we add the subtask "Check the output" to the task
And I add the subtask "Check the output" to the task
And we add the subtask "Check the output" to the task
Then I add the subtask "Check the output" to the task
```

Pattern: `/^(I |we )*add the subtask "([^"]*)" to the task$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/when-i-add-the-subtask-to-the-task

### Then the task should have the subtask "Check the output"

The open task has a subtask of this title, as the site has it, and its page lists it.

```gherkin
Then the task should have the subtask "Check the output"
Then the task should have the subtask "Fix the spelling in greeting.sh"
And the task should have the subtask "Check the output"
But the task should have the subtask "Fix the spelling in greeting.sh"
Given the task should have the subtask "Check the output"
```

Pattern: `/^the task should have the subtask "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/then-the-task-should-have-the-subtask

### Then the task should be created by "Owner Test"

The open task was made by this person, as its summary says ("Creator").

```gherkin
Then the task should be created by "Owner Test"
Then the task should be created by "owner"
And the task should be created by "Owner Test"
But the task should be created by "owner"
Given the task should be created by "Member Test"
```

Pattern: `/^the task should be created by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/then-the-task-should-be-created-by

### Then I should not be able to change the task

The browser's account may not change the open task: its sidebar offers no "Edit the task".

```gherkin
Then I should not be able to change the task
Then we should not be able to change the task
And I should not be able to change the task
But we should not be able to change the task
Given I should not be able to change the task
```

Pattern: `/^(I |we )*should not be able to change the task$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/then-i-should-not-be-able-to-change-the-task

### Then I should not be able to comment on the task

The browser's account may not comment on the open task: its sidebar offers no "Add a comment", and its page no comment form.

```gherkin
Then I should not be able to comment on the task
Then we should not be able to comment on the task
And I should not be able to comment on the task
But we should not be able to comment on the task
Given I should not be able to comment on the task
```

Pattern: `/^(I |we )*should not be able to comment on the task$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/then-i-should-not-be-able-to-comment-on-the-task

### Then I should be refused the task "The greeting script says Helo instead of Hello"

The browser's account is refused a task: the site answers its page with "Access Forbidden".

```gherkin
Then I should be refused the task "The greeting script says Helo instead of Hello"
Then we should be refused the task "#1"
And I should be refused the task "The greeting script says Helo instead of Hello"
But we should be refused the task "#1"
Then we should be refused the task "The greeting script says Helo instead of Hello"
```

Pattern: `/^(I |we )*should be refused the task "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/then-i-should-be-refused-the-task

### Then the column "Work in progress" should list the task "The greeting script says Helo instead of Hello"

A column of the open board lists (or does not list) a task of this title.

```gherkin
Then the column "Work in progress" should list the task "The greeting script says Helo instead of Hello"
Then the column "Ready" should not list the task "The usage line spells greeting as greting"
And the column "Backlog" should list the task "The usage line spells greeting as greting"
But the column "Done" should not list the task "The greeting script says Helo instead of Hello"
Given the column "Work in progress" should list the task "The greeting script says Helo instead of Hello"
```

Pattern: `/^the column "([^"]*)" should (not )?list the task "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/then-the-column-should-list-the-task

### When I open the list of the project "Webship site"

Open the list of a project: a row an open task.

```gherkin
When I open the list of the project "Webship site"
When we open the list of the project "Webship site"
And I open the list of the project "Webship site"
And we open the list of the project "Webship site"
Then I open the list of the project "Webship site"
```

Pattern: `/^(I |we )*open the list of the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/when-i-open-the-list-of-the-project

### Then the task list should show "The greeting script says Helo instead of Hello"

The open list shows (or does not show) a task of this title.

```gherkin
Then the task list should show "The greeting script says Helo instead of Hello"
Then the task list should not show "The greeting script ends without a newline"
And the task list should show "The usage line spells greeting as greting"
But the task list should not show "Webship test nothing"
Given the task list should show "The greeting script says Helo instead of Hello"
```

Pattern: `/^the task list should (not )?show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/then-the-task-list-should-show

### When I create a task "Webship test new" in the project "Webship site"

Make a task on the project's board, through "Add a new task" of its first column: its title, then Save. It goes after the scenario.

```gherkin
When I create a task "Webship test new" in the project "Webship site"
When we create a task "Webship test new" in the project "Webship site"
And I create a task "Webship test new" in the project "Webship site"
And we create a task "Webship test new" in the project "Webship site"
When we create a task "Webship test new" in the project "Webship site"
```

Pattern: `/^(I |we )*create a task "([^"]*)" in the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/when-i-create-a-task-in-the-project

### Then I should not be able to create a task in the project "Webship site"

The browser's account may not make a task in the project: its board offers no "Add a new task".

```gherkin
Then I should not be able to create a task in the project "Webship site"
Then we should not be able to create a task in the project "Webship site"
And I should not be able to create a task in the project "Webship site"
But we should not be able to create a task in the project "Webship site"
Given I should not be able to create a task in the project "Webship site"
```

Pattern: `/^(I |we )*should not be able to create a task in the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/kanboard-step-definitions/then-i-should-not-be-able-to-create-a-task-in-the-project
