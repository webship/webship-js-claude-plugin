# @webship-js/vikunja-steps

> Source: @webship-js/vikunja-steps 2.0.3 (npm, MIT), https://github.com/webship/vikunja-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given I am a logged in user with the "member" user
- When I log in with the "member" user
- When I log in as "member" with the password "not-the-right-password"
- Given I am not logged in
- When I log out
- Then I should be logged in as "Member Test"
- Then I should not be logged in
- Then the login should be refused with "Wrong username or password"
- When I open the project "Webship site"
- Then I should be refused the project "Webship site"
- Given there is a task "Webship test work" in the project "Webship site"
- Given there is no task "Webship test new" in the project "Webship site"
- Then the task list should show "The greeting script says Helo instead of Hello"
- When I create a task "Webship test new" in the project "Webship site"
- When I open the task "The greeting script says Helo instead of Hello"
- When I mark the task done
- Then the task should be done
- When I add the comment "Checked on the test site" to the task
- Then the task should show the comment "Checked on the test site"
- When I add the label "bug" to the task
- Then the task should have the label "bug"
- When I assign the task to "Owner Test"
- Then the task should be assigned to "Owner Test"
- Then the task should be created by "Owner Test"
- When I move the task to the trash
- Then the task should be in the trash
- When I restore the task from the trash
- Then I should not be able to change the task
- Then I should not be able to comment on the task
- Then I should not be able to create a task in the project "Webship site"
- Then I should be refused the task "The greeting script says Helo instead of Hello"
- When I open the board of the project "Webship site"
- Then the bucket "Doing" should list the task "The greeting script says Helo instead of Hello"
- When I move the task "Webship test bucket" to the bucket "Doing"
- When I open the table of the project "Webship site"
- Then the table should show the task "The greeting script says Helo instead of Hello"
- Then the table row of the task "The greeting script says Helo instead of Hello" should show "bug"

Cucumber step definitions for Vikunja, the open-source to-do and project management app, a pack for webship-js (Playwright and Cucumber): logging in and out and its refusals, a project and who may open it by its sharing, the task list, one task (done or not, its comments, its labels, its assignee, who made it), a new task, what read-only sharing or none may not do, and the board with its buckets. Test content is made and removed through the site's own API, so a run leaves the site as it found it.

- Install: `npm install --save-dev @webship-js/vikunja-steps`
- npm: https://www.npmjs.com/package/@webship-js/vikunja-steps
- Source: https://github.com/webship/vikunja-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions
- Load it: add `'node_modules/@webship-js/vikunja-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (37)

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

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/given-i-am-a-logged-in-user-with-the-user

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

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/when-i-log-in-with-the-user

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

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/when-i-log-in-as-with-the-password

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

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/given-i-am-not-logged-in

### When I log out

Log out, the way the site does it (its user menu, then Logout), and wait until the session is gone.

```gherkin
When I log out
When we log out
And I log out
And we log out
Then I log out
```

Pattern: `/^(I |we )*log out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/when-i-log-out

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

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/then-i-should-be-logged-in-as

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

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/then-i-should-not-be-logged-in

### Then the login should be refused with "Wrong username or password"

The login form stayed, with the site's message: the account was refused.

```gherkin
Then the login should be refused with "Wrong username or password"
Then the login should be refused with "Wrong username"
And the login should be refused with "Wrong username or password"
But the login should be refused with "Wrong username"
Given the login should be refused with "Wrong username or password"
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/then-the-login-should-be-refused-with

### When I open the project "Webship site"

Open a project by its title: its first view, the task list.

```gherkin
When I open the project "Webship site"
When we open the project "Webship site"
And I open the project "Webship site"
And we open the project "Webship site"
Then I open the project "Webship site"
```

Pattern: `/^(I |we )*open the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/when-i-open-the-project

### Then I should be refused the project "Webship site"

The browser's account is refused a project: the site does not open it for an account it is not shared with.

```gherkin
Then I should be refused the project "Webship site"
Then we should be refused the project "Webship site"
And I should be refused the project "Webship site"
But we should be refused the project "Webship site"
Given I should be refused the project "Webship site"
```

Pattern: `/^(I |we )*should be refused the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/then-i-should-be-refused-the-project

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

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/given-there-is-a-task-in-the-project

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

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/given-there-is-no-task-in-the-project

### Then the task list should show "The greeting script says Helo instead of Hello"

The open project's task list shows (or does not show) a task of this title.

```gherkin
Then the task list should show "The greeting script says Helo instead of Hello"
Then the task list should not show "Webship test nothing"
And the task list should show "The greeting script says Helo instead of Hello"
But the task list should not show "Webship test nothing"
Given the task list should show "The greeting script says Helo instead of Hello"
```

Pattern: `/^the task list should (not )?show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/then-the-task-list-should-show

### When I create a task "Webship test new" in the project "Webship site"

Make a task through the list's own field ("Add a task…"), then Enter. It goes after the scenario.

```gherkin
When I create a task "Webship test new" in the project "Webship site"
When we create a task "Webship test new"
And I create a task "Webship test new" in the project "Webship site"
And we create a task "Webship test new"
When we create a task "Webship test new" in the project "Webship site"
```

Pattern: `/^(I |we )*create a task "([^"]*)"(?: in the project "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/when-i-create-a-task-in-the-project

### When I open the task "The greeting script says Helo instead of Hello"

Open a task of the project by its title (or its key, as "WEB-1"), on its own page.

```gherkin
When I open the task "The greeting script says Helo instead of Hello"
When we open the task "WEB-1"
And I open the task "The greeting script says Helo instead of Hello"
And we open the task "WEB-1"
When we open the task "The greeting script says Helo instead of Hello"
```

Pattern: `/^(I |we )*open the task "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/when-i-open-the-task

### When I mark the task done

Mark the open task done ("Mark task done!"), or not done again ("Mark as undone").

```gherkin
When I mark the task done
When we mark the task undone
And I mark the task done
And we mark the task undone
When we mark the task done
```

Pattern: `/^(I |we )*mark the task (done|undone)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/when-i-mark-the-task-done

### Then the task should be done

The open task is done (or not), as the site has it, and its page shows it ("Done").

```gherkin
Then the task should be done
Then the task should not be done
And the task should be done
But the task should not be done
Given the task should be done
```

Pattern: `/^the task should (not )?be done$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/then-the-task-should-be-done

### When I add the comment "Checked on the test site" to the task

Comment on the open task through its editor and COMMENT, and wait until the task holds the comment.

```gherkin
When I add the comment "Checked on the test site" to the task
When we add the comment "Looked into it" to the task
And I add the comment "Checked on the test site" to the task
And we add the comment "Looked into it" to the task
When we add the comment "Checked on the test site" to the task
```

Pattern: `/^(I |we )*add the comment "([^"]*)" to the task$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/when-i-add-the-comment-to-the-task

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

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/then-the-task-should-show-the-comment

### When I add the label "bug" to the task

Add a label to the open task by its title, through "Add labels": a label the account can use.

```gherkin
When I add the label "bug" to the task
When we add the label "bug" to the task
And I add the label "bug" to the task
And we add the label "bug" to the task
When we add the label "bug" to the task
```

Pattern: `/^(I |we )*add the label "([^"]*)" to the task$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/when-i-add-the-label-to-the-task

### Then the task should have the label "bug"

The open task has this label, as the site has it now.

```gherkin
Then the task should have the label "bug"
Then the task should have the label "bug"
And the task should have the label "bug"
But the task should have the label "bug"
Given the task should have the label "bug"
```

Pattern: `/^the task should have the label "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/then-the-task-should-have-the-label

### When I assign the task to "Owner Test"

Assign the open task to someone the project is shared with (read & write or more), through "Assign to user".

```gherkin
When I assign the task to "Owner Test"
When we assign the task to "member"
And I assign the task to "Owner Test"
And we assign the task to "member"
When we assign the task to "Owner Test"
```

Pattern: `/^(I |we )*assign the task to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/when-i-assign-the-task-to

### Then the task should be assigned to "Owner Test"

The open task is assigned to this person (their name or username), and its page shows them.

```gherkin
Then the task should be assigned to "Owner Test"
Then the task should be assigned to "member"
And the task should be assigned to "Owner Test"
But the task should be assigned to "member"
Given the task should be assigned to "Member Test"
```

Pattern: `/^the task should be assigned to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/then-the-task-should-be-assigned-to

### Then the task should be created by "Owner Test"

The open task was made by this person, as its page says ("Created … by …").

```gherkin
Then the task should be created by "Owner Test"
Then the task should be created by "owner"
And the task should be created by "Owner Test"
But the task should be created by "owner"
Given the task should be created by "Member Test"
```

Pattern: `/^the task should be created by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/then-the-task-should-be-created-by

### When I move the task to the trash

Move the open task to the site's trash from its page ("Delete"). The site keeps a task there 30 days; a task the scenario made goes after it for good.

```gherkin
When I move the task to the trash
When we move the task to the trash
And I move the task to the trash
And we move the task to the trash
Then I move the task to the trash
```

Pattern: `/^(I |we )*move the task to the trash$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/when-i-move-the-task-to-the-trash

### Then the task should be in the trash

The open task is in the site's trash (or not), as the site has it now; one that is shows on the trash page.

```gherkin
Then the task should be in the trash
Then the task should not be in the trash
And the task should be in the trash
But the task should not be in the trash
Given the task should be in the trash
```

Pattern: `/^the task should (not )?be in the trash$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/then-the-task-should-be-in-the-trash

### When I restore the task from the trash

Restore the open task from the site's trash: its row of the trash page, Restore.

```gherkin
When I restore the task from the trash
When we restore the task from the trash
And I restore the task from the trash
And we restore the task from the trash
Then I restore the task from the trash
```

Pattern: `/^(I |we )*restore the task from the trash$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/when-i-restore-the-task-from-the-trash

### Then I should not be able to change the task

The browser's account may not change the open task: its page offers no "Mark task done!" and its priority is closed.

```gherkin
Then I should not be able to change the task
Then we should not be able to change the task
And I should not be able to change the task
But we should not be able to change the task
Given I should not be able to change the task
```

Pattern: `/^(I |we )*should not be able to change the task$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/then-i-should-not-be-able-to-change-the-task

### Then I should not be able to comment on the task

The browser's account may not comment on the open task: its page offers no COMMENT.

```gherkin
Then I should not be able to comment on the task
Then we should not be able to comment on the task
And I should not be able to comment on the task
But we should not be able to comment on the task
Given I should not be able to comment on the task
```

Pattern: `/^(I |we )*should not be able to comment on the task$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/then-i-should-not-be-able-to-comment-on-the-task

### Then I should not be able to create a task in the project "Webship site"

The browser's account may not make a task in the project: its list offers no "Add a task…".

```gherkin
Then I should not be able to create a task in the project "Webship site"
Then we should not be able to create a task in the project "Webship site"
And I should not be able to create a task in the project "Webship site"
But we should not be able to create a task in the project "Webship site"
Given I should not be able to create a task in the project "Webship site"
```

Pattern: `/^(I |we )*should not be able to create a task in the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/then-i-should-not-be-able-to-create-a-task-in-the-project

### Then I should be refused the task "The greeting script says Helo instead of Hello"

The browser's account is refused a task: the site reads it nothing of it, and shows its "Not found" page.

```gherkin
Then I should be refused the task "The greeting script says Helo instead of Hello"
Then we should be refused the task "WEB-1"
And I should be refused the task "The greeting script says Helo instead of Hello"
But we should be refused the task "WEB-1"
Then we should be refused the task "The greeting script says Helo instead of Hello"
```

Pattern: `/^(I |we )*should be refused the task "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/then-i-should-be-refused-the-task

### When I open the board of the project "Webship site"

Open the board of a project: its Kanban view.

```gherkin
When I open the board of the project "Webship site"
When we open the board of the project "Webship site"
And I open the board of the project "Webship site"
And we open the board of the project "Webship site"
Then I open the board of the project "Webship site"
```

Pattern: `/^(I |we )*open the board of the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/when-i-open-the-board-of-the-project

### Then the bucket "Doing" should list the task "The greeting script says Helo instead of Hello"

A bucket of the open board lists (or does not list) a task of this title.

```gherkin
Then the bucket "Doing" should list the task "The greeting script says Helo instead of Hello"
Then the bucket "Doing" should not list the task "The usage line spells greeting as greting"
And the bucket "To-Do" should list the task "The usage line spells greeting as greting"
But the bucket "Done" should not list the task "The greeting script says Helo instead of Hello"
Given the bucket "Doing" should list the task "The greeting script says Helo instead of Hello"
```

Pattern: `/^the bucket "([^"]*)" should (not )?list the task "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/then-the-bucket-should-list-the-task

### When I move the task "Webship test bucket" to the bucket "Doing"

Move a task of the open board to another bucket from its own page: its card opens it, and its page, opened from the board, offers the board's buckets by the bucket's name under its title. The board opens again after the move.

```gherkin
When I move the task "Webship test bucket" to the bucket "Doing"
When we move the task "Webship test bucket" to the bucket "To-Do"
And I move the task "Webship test bucket" to the bucket "Doing"
And we move the task "Webship test bucket" to the bucket "To-Do"
Then I move the task "Webship test bucket" to the bucket "Doing"
```

Pattern: `/^(I |we )*move the task "([^"]*)" to the bucket "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/when-i-move-the-task-to-the-bucket

### When I open the table of the project "Webship site"

Open the table of a project: its Table view, which lists its tasks done or not, a row each.

```gherkin
When I open the table of the project "Webship site"
When we open the table of the project "Webship site"
And I open the table of the project "Webship site"
And we open the table of the project "Webship site"
Then I open the table of the project "Webship site"
```

Pattern: `/^(I |we )*open the table of the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/when-i-open-the-table-of-the-project

### Then the table should show the task "The greeting script says Helo instead of Hello"

The open table shows (or does not show) a row of a task of this title.

```gherkin
Then the table should show the task "The greeting script says Helo instead of Hello"
Then the table should not show the task "Webship test nothing"
And the table should show the task "The greeting script says Helo instead of Hello"
But the table should not show the task "Webship test nothing"
Given the table should show the task "The usage line spells greeting as greting"
```

Pattern: `/^the table should (not )?show the task "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/then-the-table-should-show-the-task

### Then the table row of the task "The greeting script says Helo instead of Hello" should show "bug"

The row of a task in the open table shows a text in one of its cells: its key, "Done", a label, a due date.

```gherkin
Then the table row of the task "The greeting script says Helo instead of Hello" should show "bug"
Then the table row of the task "The greeting script says Helo instead of Hello" should show "WEB-1"
And the table row of the task "Webship test done" should show "Done"
But the table row of the task "The usage line spells greeting as greting" should show "WEB-2"
Given the table row of the task "The greeting script says Helo instead of Hello" should show "bug"
```

Pattern: `/^the table row of the task "([^"]*)" should show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vikunja-step-definitions/then-the-table-row-of-the-task-should-show
