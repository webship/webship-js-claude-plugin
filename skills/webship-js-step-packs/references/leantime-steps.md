# @webship-js/leantime-steps

> Source: @webship-js/leantime-steps 2.0.3 (npm, MIT), https://github.com/webship/leantime-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given I am a logged in user with the "member" user
- When I log in with the "member" user
- When I log in as "member@example.com" with the password "not-the-right-password"
- Given I am not logged in
- When I log out
- Then I should be logged in as "Member Test"
- Then I should not be logged in
- Then the login should be refused with "Username or password incorrect"
- When I open the project "Webship site"
- Then I should be refused the project "Webship site"
- When I open the sprint "Sprint 1" of the project "Webship site"
- Then the sprint should list the task "The greeting script says Helo instead of Hello"
- Given there is a task "Webship test site" in the project "Webship site"
- Given there is no task "Webship test new" in the project "Webship site"
- Then the task list should show "The greeting script says Helo instead of Hello"
- When I create a task "Webship test new" in the project "Webship site"
- When I open the task "The greeting script says Helo instead of Hello"
- When I set the status of the task to "In Progress"
- Then the status of the task should be "In Progress"
- When I add the comment "Checked on the test site" to the task
- Then the task should show the comment "Checked on the test site" by "Member Test"
- When I assign the task to "Member Test"
- Then the task should be assigned to "Member Test"
- When I log "1.5" hours on the task with the note "Looked into it"
- Then the task should have "1.5" hours logged
- Then the task should be created by "Owner"
- Then I should not be able to change the task
- Then I should not be able to comment on the task
- Then I should not be able to create a task in the project "Webship site"
- Then I should be refused the task "The greeting script says Helo instead of Hello"

Cucumber step definitions for Leantime, the open-source project management software, a pack for webship-js (Playwright and Cucumber): logging in and out and its refusals, a project and who may open it, the task list, one task (its status, its comments, its assignee, the time logged on it, who made it), a new task, what a Commenter and a Read Only person may not do, and the sprints with their tasks. Test content is made and removed through the site's own API, so a run leaves the site as it found it.

- Install: `npm install --save-dev @webship-js/leantime-steps`
- npm: https://www.npmjs.com/package/@webship-js/leantime-steps
- Source: https://github.com/webship/leantime-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/leantime-step-definitions
- Load it: add `'node_modules/@webship-js/leantime-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (30)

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

Docs: https://webship.co/docs/webship-js/2.0.x/leantime-step-definitions/given-i-am-a-logged-in-user-with-the-user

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

Docs: https://webship.co/docs/webship-js/2.0.x/leantime-step-definitions/when-i-log-in-with-the-user

### When I log in as "member@example.com" with the password "not-the-right-password"

Log in through the form with an e-mail address and a password that need not be right: the step asserts nothing, a refusal is read by the steps after it.

```gherkin
When I log in as "member@example.com" with the password "not-the-right-password"
When log in as "nobody@example.com" with the password "dD.123123ddd"
And I log in as "member@example.com" with the password "not-the-right-password"
And log in as "nobody@example.com" with the password "dD.123123ddd"
When we log in as "member@example.com" with the password "not-the-right-password"
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/leantime-step-definitions/when-i-log-in-as-with-the-password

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

Docs: https://webship.co/docs/webship-js/2.0.x/leantime-step-definitions/given-i-am-not-logged-in

### When I log out

Log out, the way the site does it (its logout address), and wait until the session is gone.

```gherkin
When I log out
When we log out
And I log out
And we log out
Then I log out
```

Pattern: `/^(I |we )*log out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/leantime-step-definitions/when-i-log-out

### Then I should be logged in as "Member Test"

The browser's session is an account's: its e-mail address, or its whole name as the site shows it.

```gherkin
Then I should be logged in as "Member Test"
Then I should be logged in as "member@example.com"
And I should be logged in as "Member Test"
But I should be logged in as "member@example.com"
Then we should be logged in as "Member Test"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/leantime-step-definitions/then-i-should-be-logged-in-as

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

Docs: https://webship.co/docs/webship-js/2.0.x/leantime-step-definitions/then-i-should-not-be-logged-in

### Then the login should be refused with "Username or password incorrect"

The login form came back with the site's message: the account was refused.

```gherkin
Then the login should be refused with "Username or password incorrect"
Then the login should be refused with "incorrect"
And the login should be refused with "Username or password incorrect"
But the login should be refused with "incorrect"
Given the login should be refused with "Username or password incorrect"
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/leantime-step-definitions/then-the-login-should-be-refused-with

### When I open the project "Webship site"

Open a project by its name: its tasks, on its own page.

```gherkin
When I open the project "Webship site"
When we open the project "Webship site"
And I open the project "Webship site"
And we open the project "Webship site"
Then I open the project "Webship site"
```

Pattern: `/^(I |we )*open the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/leantime-step-definitions/when-i-open-the-project

### Then I should be refused the project "Webship site"

The browser's account is refused a project: the site does not open it for an account that is not in its team.

```gherkin
Then I should be refused the project "Webship site"
Then we should be refused the project "Webship site"
And I should be refused the project "Webship site"
But we should be refused the project "Webship site"
Given I should be refused the project "Webship site"
```

Pattern: `/^(I |we )*should be refused the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/leantime-step-definitions/then-i-should-be-refused-the-project

### When I open the sprint "Sprint 1" of the project "Webship site"

Open a sprint of a project: the project's task list, of that sprint only.

```gherkin
When I open the sprint "Sprint 1" of the project "Webship site"
When we open the sprint "Sprint 1" of the project "Webship site"
And I open the sprint "Sprint 1" of the project "Webship site"
And we open the sprint "Sprint 1" of the project "Webship site"
Then I open the sprint "Sprint 1" of the project "Webship site"
```

Pattern: `/^(I |we )*open the sprint "([^"]*)" of the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/leantime-step-definitions/when-i-open-the-sprint-of-the-project

### Then the sprint should list the task "The greeting script says Helo instead of Hello"

The open sprint lists (or does not list) a task of this title.

```gherkin
Then the sprint should list the task "The greeting script says Helo instead of Hello"
Then the sprint should not list the task "The usage line spells greeting as greting"
And the sprint should list the task "The greeting script says Helo instead of Hello"
But the sprint should not list the task "The usage line spells greeting as greting"
Given the sprint should list the task "The greeting script says Helo instead of Hello"
```

Pattern: `/^the sprint should (not )?list the task "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/leantime-step-definitions/then-the-sprint-should-list-the-task

### Given there is a task "Webship test site" in the project "Webship site"

A task of this title is in the project, made for the scenario by the managing account when it is not there yet; a task the step makes goes after the scenario. The project of cucumber.js when the step names none.

```gherkin
Given there is a task "Webship test site" in the project "Webship site"
Given there is a task "Webship test a task"
And there is a task "Webship test site" in the project "Webship site"
And there is a task "Webship test a task"
When there is a task "Webship test site" in the project "Webship site"
```

Pattern: `/^there is a task "([^"]*)"(?: in the project "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/leantime-step-definitions/given-there-is-a-task-in-the-project

### Given there is no task "Webship test new" in the project "Webship site"

No task of this title is in the project: the managing account removes the ones there are.

```gherkin
Given there is no task "Webship test new" in the project "Webship site"
Given there is no task "Webship test new"
And there is no task "Webship test new" in the project "Webship site"
And there is no task "Webship test new"
When there is no task "Webship test new" in the project "Webship site"
```

Pattern: `/^there is no task "([^"]*)"(?: in the project "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/leantime-step-definitions/given-there-is-no-task-in-the-project

### Then the task list should show "The greeting script says Helo instead of Hello"

The task list of the open project shows (or does not show) a task of this title.

```gherkin
Then the task list should show "The greeting script says Helo instead of Hello"
Then the task list should not show "Webship test new"
And the task list should show "The greeting script says Helo instead of Hello"
But the task list should not show "Webship test new"
Given the task list should show "The greeting script says Helo instead of Hello"
```

Pattern: `/^the task list should (not )?show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/leantime-step-definitions/then-the-task-list-should-show

### When I create a task "Webship test new" in the project "Webship site"

Make a task on the project's board, the way a person does: Add To-Do, its title, Enter. It goes after the scenario.

```gherkin
When I create a task "Webship test new" in the project "Webship site"
When we create a task "Webship test new"
And I create a task "Webship test new" in the project "Webship site"
And we create a task "Webship test new"
When we create a task "Webship test new" in the project "Webship site"
```

Pattern: `/^(I |we )*create a task "([^"]*)"(?: in the project "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/leantime-step-definitions/when-i-create-a-task-in-the-project

### When I open the task "The greeting script says Helo instead of Hello"

Open a task of the project by its title (or its number, as "#1"), in its window. A window of help the board shows once a session is closed first, and the task asked for again when one came over it: the step may take up to two minutes on a slow site.

```gherkin
When I open the task "The greeting script says Helo instead of Hello"
When we open the task "#1"
And I open the task "The greeting script says Helo instead of Hello"
And we open the task "#1"
When we open the task "The greeting script says Helo instead of Hello"
```

Pattern: `/^(I |we )*open the task "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/leantime-step-definitions/when-i-open-the-task

### When I set the status of the task to "In Progress"

Set the open task's status, as its window offers it, and save the task.

```gherkin
When I set the status of the task to "In Progress"
When we set the status of the task to "Done"
And I set the status of the task to "In Progress"
And we set the status of the task to "Done"
When we set the status of the task to "In Progress"
```

Pattern: `/^(I |we )*set the status of the task to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/leantime-step-definitions/when-i-set-the-status-of-the-task-to

### Then the status of the task should be "In Progress"

The open task's status, as the site has it now.

```gherkin
Then the status of the task should be "In Progress"
Then the status of the task should be "New"
And the status of the task should be "In Progress"
But the status of the task should be "New"
Given the status of the task should be "In Progress"
```

Pattern: `/^the status of the task should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/leantime-step-definitions/then-the-status-of-the-task-should-be

### When I add the comment "Checked on the test site" to the task

Add a comment to the open task, from its Discussion.

```gherkin
When I add the comment "Checked on the test site" to the task
When we add the comment "A word on it" to the task
And I add the comment "Checked on the test site" to the task
And we add the comment "A word on it" to the task
When we add the comment "Checked on the test site" to the task
```

Pattern: `/^(I |we )*add the comment "([^"]*)" to the task$/`

Docs: https://webship.co/docs/webship-js/2.0.x/leantime-step-definitions/when-i-add-the-comment-to-the-task

### Then the task should show the comment "Checked on the test site" by "Member Test"

The open task shows a comment with this text, by this person (their whole name) when the step names one.

```gherkin
Then the task should show the comment "Checked on the test site" by "Member Test"
Then the task should show the comment "Checked on the test site"
And the task should show the comment "Checked on the test site" by "Member Test"
But the task should show the comment "Checked on the test site"
Given the task should show the comment "Checked on the test site" by "Member Test"
```

Pattern: `/^the task should show the comment "([^"]*)"(?: by "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/leantime-step-definitions/then-the-task-should-show-the-comment-by

### When I assign the task to "Member Test"

Assign the open task to someone of the project's team, by their whole name, and save the task.

```gherkin
When I assign the task to "Member Test"
When we assign the task to "Owner Test"
And I assign the task to "Member Test"
And we assign the task to "Owner Test"
When we assign the task to "Member Test"
```

Pattern: `/^(I |we )*assign the task to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/leantime-step-definitions/when-i-assign-the-task-to

### Then the task should be assigned to "Member Test"

The open task's assignee, as the site has it now (their whole name).

```gherkin
Then the task should be assigned to "Member Test"
Then the task should be assigned to "Owner Test"
And the task should be assigned to "Member Test"
But the task should be assigned to "Owner Test"
Given the task should be assigned to "Member Test"
```

Pattern: `/^the task should be assigned to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/leantime-step-definitions/then-the-task-should-be-assigned-to

### When I log "1.5" hours on the task with the note "Looked into it"

Log time on the open task, from its Time Tracking: the hours, and a note.

```gherkin
When I log "1.5" hours on the task with the note "Looked into it"
When we log "2" hours on the task with the note "Fixed the greeting"
And I log "1.5" hours on the task with the note "Looked into it"
And we log "2" hours on the task with the note "Fixed the greeting"
When we log "1.5" hours on the task with the note "Looked into it"
```

Pattern: `/^(I |we )*log "([0-9]+(?:\.[0-9]+)?)" hours on the task with the note "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/leantime-step-definitions/when-i-log-hours-on-the-task-with-the-note

### Then the task should have "1.5" hours logged

The open task holds this much logged time in all, as the site counts it.

```gherkin
Then the task should have "1.5" hours logged
Then the task should have "3" hours logged
And the task should have "1.5" hours logged
But the task should have "3" hours logged
Given the task should have "1.5" hours logged
```

Pattern: `/^the task should have "([0-9]+(?:\.[0-9]+)?)" hours logged$/`

Docs: https://webship.co/docs/webship-js/2.0.x/leantime-step-definitions/then-the-task-should-have-hours-logged

### Then the task should be created by "Owner"

The open task was made by this person, as its window says ("Created by …").

```gherkin
Then the task should be created by "Owner"
Then the task should be created by "Member Test"
And the task should be created by "Owner"
But the task should be created by "Member Test"
Given the task should be created by "Owner"
```

Pattern: `/^the task should be created by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/leantime-step-definitions/then-the-task-should-be-created-by

### Then I should not be able to change the task

The browser's account may not change the open task: its Save buttons and its lists are disabled.

```gherkin
Then I should not be able to change the task
Then we should not be able to change the task
And I should not be able to change the task
But we should not be able to change the task
Given I should not be able to change the task
```

Pattern: `/^(I |we )*should not be able to change the task$/`

Docs: https://webship.co/docs/webship-js/2.0.x/leantime-step-definitions/then-i-should-not-be-able-to-change-the-task

### Then I should not be able to comment on the task

The browser's account may not comment on the open task: its Discussion offers no new comment.

```gherkin
Then I should not be able to comment on the task
Then we should not be able to comment on the task
And I should not be able to comment on the task
But we should not be able to comment on the task
Given I should not be able to comment on the task
```

Pattern: `/^(I |we )*should not be able to comment on the task$/`

Docs: https://webship.co/docs/webship-js/2.0.x/leantime-step-definitions/then-i-should-not-be-able-to-comment-on-the-task

### Then I should not be able to create a task in the project "Webship site"

The browser's account may not make a task in the project: its board offers no Add To-Do.

```gherkin
Then I should not be able to create a task in the project "Webship site"
Then we should not be able to create a task in the project "Webship site"
And I should not be able to create a task in the project "Webship site"
But we should not be able to create a task in the project "Webship site"
Given I should not be able to create a task in the project "Webship site"
```

Pattern: `/^(I |we )*should not be able to create a task in the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/leantime-step-definitions/then-i-should-not-be-able-to-create-a-task-in-the-project

### Then I should be refused the task "The greeting script says Helo instead of Hello"

The browser's account is refused a task: the site gives it no window and no data of it.

```gherkin
Then I should be refused the task "The greeting script says Helo instead of Hello"
Then we should be refused the task "#1"
And I should be refused the task "The greeting script says Helo instead of Hello"
But we should be refused the task "#1"
Then we should be refused the task "The greeting script says Helo instead of Hello"
```

Pattern: `/^(I |we )*should be refused the task "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/leantime-step-definitions/then-i-should-be-refused-the-task
