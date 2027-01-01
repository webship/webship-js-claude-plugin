# @webship-js/taiga-steps

> Source: @webship-js/taiga-steps 2.0.3 (npm, MIT), https://github.com/webship/taiga-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given I am a logged in user with the "member" user
- When I log in with the "member" user
- When I log in as "member" with the password "not-the-right-password"
- Given I am not logged in
- When I log out
- Then I should be logged in as "Member Test"
- Then I should not be logged in
- Then the login should be refused with "your username/email or password are incorrect"
- Then I should be sent to the login form
- Given there is a user story "Webship test work" in the project "Webship site"
- Given there is a user story "Webship test ready" with the status "Ready" in the project "Webship site"
- Given there is a user story "Webship test planned" in the sprint "Sprint 1" of the project "Webship site"
- Given there is no user story "Webship test new" in the project "Webship site"
- When I open the user story "The greeting script says Helo instead of Hello"
- When I change the status of the user story to "Ready"
- Then the user story should have the status "Ready"
- When I add the comment "Checked on the test site" to the user story
- Then the user story should show the comment "Seen on the test site: the greeting prints Helo."
- Then the user story should show the comment "Checked on the test site" by "Member Test"
- When I add the tag "bug" to the user story
- Then the user story should have the tag "bug"
- When I assign the user story to "Member Test"
- Then the user story should be assigned to "Member Test"
- Then the user story should be created by "Owner Test"
- Then the user story should have the task "Fix the spelling in greeting.sh"
- Then I should not be able to change the user story
- Then I should not be able to comment on the user story
- When I open the backlog of the project "Webship site"
- Then the backlog should show the user story "The usage line spells greeting as greting"
- Then the sprint "Sprint 1" should show the user story "The greeting script says Helo instead of Hello"
- When I add the user story "Webship test new" to the backlog
- Then I should not be able to add a user story
- When I open the taskboard of the sprint "Sprint 1" of the project "Webship site"
- Then the taskboard should show the user story "The greeting script says Helo instead of Hello"
- Then the taskboard should show the task "Fix the spelling in greeting.sh" in the column "New"
- When I open the kanban board of the project "Webship site"
- Then the column "In progress" should show the user story "The greeting script says Helo instead of Hello"
- When I search the project "Webship site" for "greting"
- Then the search should show the user story "The usage line spells greeting as greting"
- Then I should be refused the project "Webship site"

Cucumber step definitions for Taiga, the open-source agile project management platform, a pack for webship-js (Playwright and Cucumber): signing in and out and its refusal, a project and who may open it, its backlog and its sprints, the taskboard of a sprint and the Kanban board, one user story (its status, comments, tags, assigned users, creator, tasks and sprint), a new user story, and what a reader of the project or someone it does not have may not do. Test content is made and removed through the site's own REST API, so a run leaves the site as it found it.

- Install: `npm install --save-dev @webship-js/taiga-steps`
- npm: https://www.npmjs.com/package/@webship-js/taiga-steps
- Source: https://github.com/webship/taiga-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions
- Load it: add `'node_modules/@webship-js/taiga-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (40)

### Given I am a logged in user with the "member" user

Sign in as an account of the users registry (cucumber.js, worldParameters.users), or keep its session when it is the browser's already.

```gherkin
Given I am a logged in user with the "member" user
Given we are a logged in user with the "owner" user
And I am a logged in user with the "member" user
And we are a logged in user with the "owner" user
Given we are a logged in user with the "member" user
```

Pattern: `/^(I am|we are) a logged in user with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/given-i-am-a-logged-in-user-with-the-user

### When I log in with the "member" user

Sign in through the form as an account of the users registry: a new session, whatever the browser held.

```gherkin
When I log in with the "member" user
When log in with the "reader" user
And I log in with the "member" user
And log in with the "reader" user
When we log in with the "member" user
```

Pattern: `/^(I |we )*log in with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/when-i-log-in-with-the-user

### When I log in as "member" with the password "not-the-right-password"

Sign in through the form with a username and a password that need not be right: the step asserts nothing, a refusal is read by the steps after it.

```gherkin
When I log in as "member" with the password "not-the-right-password"
When log in as "nobody" with the password "dD.123123ddd"
And I log in as "member" with the password "not-the-right-password"
And log in as "nobody" with the password "dD.123123ddd"
When we log in as "member" with the password "not-the-right-password"
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/when-i-log-in-as-with-the-password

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

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/given-i-am-not-logged-in

### When I log out

Sign out, the way the site does it (the person's menu, their picture at the top right, then Logout), and wait until the session is gone.

```gherkin
When I log out
When we log out
And I log out
And we log out
Then I log out
```

Pattern: `/^(I |we )*log out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/when-i-log-out

### Then I should be logged in as "Member Test"

The browser's session is an account's: its full name as the site shows it, or its username.

```gherkin
Then I should be logged in as "Member Test"
Then I should be logged in as "member"
And I should be logged in as "Member Test"
But I should be logged in as "member"
Then we should be logged in as "Member Test"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/then-i-should-be-logged-in-as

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

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/then-i-should-not-be-logged-in

### Then the login should be refused with "your username/email or password are incorrect"

The sign-in form stayed, with the site's message: the account was refused.

```gherkin
Then the login should be refused with "your username/email or password are incorrect"
Then the login should be refused with "Oops, something went wrong"
And the login should be refused with "your username/email or password are incorrect"
But the login should be refused with "Oops, something went wrong"
Given the login should be refused with "your username/email or password are incorrect"
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/then-the-login-should-be-refused-with

### Then I should be sent to the login form

A page of the site sends a visitor to the sign-in form, and back to the page after signing in.

```gherkin
Then I should be sent to the login form
Then we should be sent to the login form
And I should be sent to the login form
But we should be sent to the login form
Given I should be sent to the login form
```

Pattern: `/^(I |we )*should be sent to the login form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/then-i-should-be-sent-to-the-login-form

### Given there is a user story "Webship test work" in the project "Webship site"

A user story of the scenario's own, made through the site's API as the managing account in the backlog of a project, in the project's first status; it goes after the scenario. Name it "Webship test …".

```gherkin
Given there is a user story "Webship test work" in the project "Webship site"
Given there is a user story "Webship test status" in the project "Webship site"
And there is a user story "Webship test work" in the project "Webship site"
And there is a user story "Webship test tag" in the project "Webship site"
When there is a user story "Webship test assign" in the project "Webship site"
```

Pattern: `/^there is a user story "([^"]*)" in the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/given-there-is-a-user-story-in-the-project

### Given there is a user story "Webship test ready" with the status "Ready" in the project "Webship site"

A user story of the scenario's own in a status of the project; it goes after the scenario.

```gherkin
Given there is a user story "Webship test ready" with the status "Ready" in the project "Webship site"
Given there is a user story "Webship test done" with the status "Done" in the project "Webship site"
And there is a user story "Webship test ready" with the status "Ready" in the project "Webship site"
And there is a user story "Webship test going" with the status "In progress" in the project "Webship site"
When there is a user story "Webship test done" with the status "Done" in the project "Webship site"
```

Pattern: `/^there is a user story "([^"]*)" with the status "([^"]*)" in the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/given-there-is-a-user-story-with-the-status-in-the-project

### Given there is a user story "Webship test planned" in the sprint "Sprint 1" of the project "Webship site"

A user story of the scenario's own in a sprint of the project; it goes after the scenario.

```gherkin
Given there is a user story "Webship test planned" in the sprint "Sprint 1" of the project "Webship site"
Given there is a user story "Webship test board" in the sprint "Sprint 1" of the project "Webship site"
And there is a user story "Webship test planned" in the sprint "Sprint 1" of the project "Webship site"
And there is a user story "Webship test board" in the sprint "Sprint 1" of the project "Webship site"
When there is a user story "Webship test planned" in the sprint "Sprint 1" of the project "Webship site"
```

Pattern: `/^there is a user story "([^"]*)" in the sprint "([^"]*)" of the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/given-there-is-a-user-story-in-the-sprint-of-the-project

### Given there is no user story "Webship test new" in the project "Webship site"

No user story of this subject in a project: the ones a stopped run left are removed first, as the managing account.

```gherkin
Given there is no user story "Webship test new" in the project "Webship site"
Given there is no user story "Webship test made" in the project "Webship site"
And there is no user story "Webship test new" in the project "Webship site"
And there is no user story "Webship test made" in the project "Webship site"
When there is no user story "Webship test new" in the project "Webship site"
```

Pattern: `/^there is no user story "([^"]*)" in the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/given-there-is-no-user-story-in-the-project

### When I open the user story "The greeting script says Helo instead of Hello"

Open a user story's page: by its subject, in the project of the scenario (else worldParameters.project).

```gherkin
When I open the user story "The greeting script says Helo instead of Hello"
When open the user story "Webship test work"
And I open the user story "The usage line spells greeting as greting"
And open the user story "Webship test work"
When we open the user story "Add a test for the greeting"
```

Pattern: `/^(I |we )*open the user story "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/when-i-open-the-user-story

### When I change the status of the user story to "Ready"

Change the open user story's status with its status menu, and wait until its page shows the new one.

```gherkin
When I change the status of the user story to "Ready"
When change the status of the user story to "In progress"
And I change the status of the user story to "Done"
And change the status of the user story to "Ready for test"
When we change the status of the user story to "Ready"
```

Pattern: `/^(I |we )*change the status of the user story to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/when-i-change-the-status-of-the-user-story-to

### Then the user story should have the status "Ready"

The open user story has a status, as its page shows it and as the site keeps it.

```gherkin
Then the user story should have the status "Ready"
Then the user story should have the status "In progress"
And the user story should have the status "New"
But the user story should have the status "Done"
Given the user story should have the status "Ready"
```

Pattern: `/^the user story should have the status "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/then-the-user-story-should-have-the-status

### When I add the comment "Checked on the test site" to the user story

Write a comment on the open user story with its comment editor, Save, and wait until the comment is on its page.

```gherkin
When I add the comment "Checked on the test site" to the user story
When add the comment "Fixed in greeting.sh" to the user story
And I add the comment "Checked on the test site" to the user story
And add the comment "Fixed in greeting.sh" to the user story
When we add the comment "Checked on the test site" to the user story
```

Pattern: `/^(I |we )*add the comment "([^"]*)" to the user story$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/when-i-add-the-comment-to-the-user-story

### Then the user story should show the comment "Seen on the test site: the greeting prints Helo."

A comment on the open user story, as its page shows it; with "by", its author's name too.

```gherkin
Then the user story should show the comment "Seen on the test site: the greeting prints Helo."
Then the user story should show the comment "Checked on the test site"
And the user story should show the comment "Checked on the test site"
But the user story should show the comment "Seen on the test site: the greeting prints Helo."
Given the user story should show the comment "Checked on the test site"
```

Pattern: `/^the user story should show the comment "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/then-the-user-story-should-show-the-comment

### Then the user story should show the comment "Checked on the test site" by "Member Test"

A comment on the open user story by a person: their full name, as the site shows it beside the comment.

```gherkin
Then the user story should show the comment "Checked on the test site" by "Member Test"
Then the user story should show the comment "Seen on the test site: the greeting prints Helo." by "Owner Test"
And the user story should show the comment "Checked on the test site" by "Member Test"
But the user story should show the comment "Seen on the test site: the greeting prints Helo." by "Owner Test"
Given the user story should show the comment "Checked on the test site" by "Member Test"
```

Pattern: `/^the user story should show the comment "([^"]*)" by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/then-the-user-story-should-show-the-comment-by

### When I add the tag "bug" to the user story

Tag the open user story: Add tag, the tag's name, Enter; and wait until the tag is on its page. The site's tags are free: a name the project has no tag for becomes a new one.

```gherkin
When I add the tag "bug" to the user story
When add the tag "bug" to the user story
And I add the tag "bug" to the user story
And add the tag "bug" to the user story
When we add the tag "bug" to the user story
```

Pattern: `/^(I |we )*add the tag "([^"]*)" to the user story$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/when-i-add-the-tag-to-the-user-story

### Then the user story should have the tag "bug"

The open user story has (or has not) a tag, as its page shows it.

```gherkin
Then the user story should have the tag "bug"
Then the user story should not have the tag "bug"
And the user story should have the tag "bug"
But the user story should not have the tag "bug"
Given the user story should have the tag "bug"
```

Pattern: `/^the user story should( not)? have the tag "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/then-the-user-story-should-have-the-tag

### When I assign the user story to "Member Test"

Assign the open user story to a member of the project: Add assigned, the person in the list, Add; and wait until the page shows them among its assigned users.

```gherkin
When I assign the user story to "Member Test"
When assign the user story to "Owner Test"
And I assign the user story to "Member Test"
And assign the user story to "Owner Test"
When we assign the user story to "Member Test"
```

Pattern: `/^(I |we )*assign the user story to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/when-i-assign-the-user-story-to

### Then the user story should be assigned to "Member Test"

One of the open user story's assigned users, by the full name its page shows.

```gherkin
Then the user story should be assigned to "Member Test"
Then the user story should be assigned to "Owner Test"
And the user story should be assigned to "Member Test"
But the user story should be assigned to "Owner Test"
Given the user story should be assigned to "Member Test"
```

Pattern: `/^the user story should be assigned to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/then-the-user-story-should-be-assigned-to

### Then the user story should be created by "Owner Test"

Who made the open user story, as its page says it ("Created by …").

```gherkin
Then the user story should be created by "Owner Test"
Then the user story should be created by "Member Test"
And the user story should be created by "Owner Test"
But the user story should be created by "Member Test"
Given the user story should be created by "Owner Test"
```

Pattern: `/^the user story should be created by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/then-the-user-story-should-be-created-by

### Then the user story should have the task "Fix the spelling in greeting.sh"

A task of the open user story, as its page lists it under Tasks.

```gherkin
Then the user story should have the task "Fix the spelling in greeting.sh"
Then the user story should have the task "Fix the spelling in greeting.sh"
And the user story should have the task "Fix the spelling in greeting.sh"
But the user story should have the task "Fix the spelling in greeting.sh"
Given the user story should have the task "Fix the spelling in greeting.sh"
```

Pattern: `/^the user story should have the task "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/then-the-user-story-should-have-the-task

### Then I should not be able to change the user story

The open user story offers the session nothing to change: no status menu, no Add tag, no Add assigned, and the site keeps it as it was.

```gherkin
Then I should not be able to change the user story
Then we should not be able to change the user story
And I should not be able to change the user story
But we should not be able to change the user story
Given I should not be able to change the user story
```

Pattern: `/^(I |we )*should not be able to change the user story$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/then-i-should-not-be-able-to-change-the-user-story

### Then I should not be able to comment on the user story

The open user story offers the session no comment editor.

```gherkin
Then I should not be able to comment on the user story
Then we should not be able to comment on the user story
And I should not be able to comment on the user story
But we should not be able to comment on the user story
Given I should not be able to comment on the user story
```

Pattern: `/^(I |we )*should not be able to comment on the user story$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/then-i-should-not-be-able-to-comment-on-the-user-story

### When I open the backlog of the project "Webship site"

Open a project's backlog: its user stories not planned yet, and its open sprints beside them.

```gherkin
When I open the backlog of the project "Webship site"
When open the backlog of the project "Webship site"
And I open the backlog of the project "Webship site"
And open the backlog of the project "Webship site"
When we open the backlog of the project "Webship site"
```

Pattern: `/^(I |we )*open the backlog of the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/when-i-open-the-backlog-of-the-project

### Then the backlog should show the user story "The usage line spells greeting as greting"

The backlog shows (or does not show) a user story among the ones not planned yet.

```gherkin
Then the backlog should show the user story "The usage line spells greeting as greting"
Then the backlog should not show the user story "The greeting script says Helo instead of Hello"
And the backlog should show the user story "Webship test new"
But the backlog should not show the user story "Webship test planned"
Given the backlog should show the user story "The usage line spells greeting as greting"
```

Pattern: `/^the backlog should( not)? show the user story "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/then-the-backlog-should-show-the-user-story

### Then the sprint "Sprint 1" should show the user story "The greeting script says Helo instead of Hello"

A sprint on the backlog shows (or does not show) a user story among its own.

```gherkin
Then the sprint "Sprint 1" should show the user story "The greeting script says Helo instead of Hello"
Then the sprint "Sprint 1" should not show the user story "The usage line spells greeting as greting"
And the sprint "Sprint 1" should show the user story "Add a test for the greeting"
But the sprint "Sprint 1" should not show the user story "Webship test new"
Given the sprint "Sprint 1" should show the user story "Webship test planned"
```

Pattern: `/^the sprint "([^"]*)" should( not)? show the user story "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/then-the-sprint-should-show-the-user-story

### When I add the user story "Webship test new" to the backlog

Add a user story to the backlog of the project on screen: the backlog's "+ User story", its subject, Create; and wait until the backlog lists it. It goes after the scenario.

```gherkin
When I add the user story "Webship test new" to the backlog
When add the user story "Webship test made" to the backlog
And I add the user story "Webship test new" to the backlog
And add the user story "Webship test made" to the backlog
When we add the user story "Webship test new" to the backlog
```

Pattern: `/^(I |we )*add the user story "([^"]*)" to the backlog$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/when-i-add-the-user-story-to-the-backlog

### Then I should not be able to add a user story

The backlog on screen offers the session no way to add a user story.

```gherkin
Then I should not be able to add a user story
Then we should not be able to add a user story
And I should not be able to add a user story
But we should not be able to add a user story
Given I should not be able to add a user story
```

Pattern: `/^(I |we )*should not be able to add a user story$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/then-i-should-not-be-able-to-add-a-user-story

### When I open the taskboard of the sprint "Sprint 1" of the project "Webship site"

Open the taskboard of a sprint: a row for each of its user stories, their tasks in a column for each task status.

```gherkin
When I open the taskboard of the sprint "Sprint 1" of the project "Webship site"
When open the taskboard of the sprint "Sprint 1" of the project "Webship site"
And I open the taskboard of the sprint "Sprint 1" of the project "Webship site"
And open the taskboard of the sprint "Sprint 1" of the project "Webship site"
When we open the taskboard of the sprint "Sprint 1" of the project "Webship site"
```

Pattern: `/^(I |we )*open the taskboard of the sprint "([^"]*)" of the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/when-i-open-the-taskboard-of-the-sprint-of-the-project

### Then the taskboard should show the user story "The greeting script says Helo instead of Hello"

The taskboard on screen shows (or does not show) a row for a user story.

```gherkin
Then the taskboard should show the user story "The greeting script says Helo instead of Hello"
Then the taskboard should not show the user story "The usage line spells greeting as greting"
And the taskboard should show the user story "Add a test for the greeting"
But the taskboard should not show the user story "The usage line spells greeting as greting"
Given the taskboard should show the user story "Webship test board"
```

Pattern: `/^the taskboard should( not)? show the user story "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/then-the-taskboard-should-show-the-user-story

### Then the taskboard should show the task "Fix the spelling in greeting.sh" in the column "New"

The taskboard on screen shows a task in a column (a task status), in the row of its user story.

```gherkin
Then the taskboard should show the task "Fix the spelling in greeting.sh" in the column "New"
Then the taskboard should show the task "Fix the spelling in greeting.sh" in the column "New"
And the taskboard should show the task "Fix the spelling in greeting.sh" in the column "New"
But the taskboard should show the task "Fix the spelling in greeting.sh" in the column "New"
Given the taskboard should show the task "Fix the spelling in greeting.sh" in the column "New"
```

Pattern: `/^the taskboard should show the task "([^"]*)" in the column "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/then-the-taskboard-should-show-the-task-in-the-column

### When I open the kanban board of the project "Webship site"

Open a project's Kanban board: a column for each status of its user stories.

```gherkin
When I open the kanban board of the project "Webship site"
When open the kanban board of the project "Webship site"
And I open the kanban board of the project "Webship site"
And open the kanban board of the project "Webship site"
When we open the kanban board of the project "Webship site"
```

Pattern: `/^(I |we )*open the kanban board of the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/when-i-open-the-kanban-board-of-the-project

### Then the column "In progress" should show the user story "The greeting script says Helo instead of Hello"

A column of the Kanban board on screen shows (or does not show) a user story.

```gherkin
Then the column "In progress" should show the user story "The greeting script says Helo instead of Hello"
Then the column "New" should not show the user story "The greeting script says Helo instead of Hello"
And the column "Done" should show the user story "Add a test for the greeting"
But the column "Done" should not show the user story "The usage line spells greeting as greting"
Given the column "New" should show the user story "The usage line spells greeting as greting"
```

Pattern: `/^the column "([^"]*)" should( not)? show the user story "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/then-the-column-should-show-the-user-story

### When I search the project "Webship site" for "greting"

Search a project: its search screen, with the words in its field.

```gherkin
When I search the project "Webship site" for "greting"
When search the project "Webship site" for "greeting"
And I search the project "Webship site" for "greting"
And search the project "Webship site" for "greeting"
When we search the project "Webship site" for "greting"
```

Pattern: `/^(I |we )*search the project "([^"]*)" for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/when-i-search-the-project-for

### Then the search should show the user story "The usage line spells greeting as greting"

The project's search on screen shows (or does not show) a user story among what it found.

```gherkin
Then the search should show the user story "The usage line spells greeting as greting"
Then the search should not show the user story "The greeting script says Helo instead of Hello"
And the search should show the user story "The usage line spells greeting as greting"
But the search should not show the user story "Add a test for the greeting"
Given the search should show the user story "The usage line spells greeting as greting"
```

Pattern: `/^the search should( not)? show the user story "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/then-the-search-should-show-the-user-story

### Then I should be refused the project "Webship site"

A project the session may not open: its pages are not found.

```gherkin
Then I should be refused the project "Webship site"
Then we should be refused the project "Webship site"
And I should be refused the project "Webship site"
But we should be refused the project "Webship site"
Given I should be refused the project "Webship site"
```

Pattern: `/^(I |we )*should be refused the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/taiga-step-definitions/then-i-should-be-refused-the-project
