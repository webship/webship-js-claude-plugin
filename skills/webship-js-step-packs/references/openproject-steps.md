# @webship-js/openproject-steps

> Source: @webship-js/openproject-steps 2.0.3 (npm, MIT), https://github.com/webship/openproject-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I open the backlog of the project "webship-site"
- Then the sprint "Sprint 1" should list the work package "The greeting script says Helo instead of Hello"
- Then the backlog should list the work package "The usage page spells greeting as greting"
- Then the sprint "Sprint 1" should be "Active"
- Given I am a logged in user with the "member" user
- When I log in with the "member" user
- When I log in as "member" with the password "not-the-right-password"
- Given I am not logged in
- When I log out
- Then I should be logged in as "Member Test"
- Then I should not be logged in
- Then the login should be refused with "Invalid user or password"
- When I open the project "webship-site"
- Then I should be refused the project "webship-site"
- Given there is a work package "Webship test task" in the project "webship-site"
- Given there is no work package "Webship test new" in the project "webship-site"
- When I open the work packages of the project "webship-site"
- Then the work package list should show "Webship test task"
- When I open the work package "Webship test task"
- When I create a work package "Webship test new" in the project "webship-site"
- When I set the status of the work package to "In progress"
- Then the status of the work package should be "In progress"
- When I comment "Checked on the test site" on the work package
- Then the work package should show the comment "Checked on the test site"
- When I log "0.5" hours on the work package
- Then the time spent on the work package should be "0.5h"
- When I assign the work package to "Member Test"
- Then the work package should be assigned to "Member Test"
- Then I should not be able to change the status of the work package
- Then I should not be able to log time on the work package
- Then I should not be able to create a work package in the project "webship-site"

Cucumber step definitions for OpenProject, the open-source project management software, a pack for webship-js (Playwright and Cucumber): logging in and out and its refusals, a project and who may see it, the work package list, one work package (its status through the workflow, its comments, the time logged on it, its assignee), a new work package, and the backlog with its sprints. Test content is made and removed through the site's own API, so a run leaves the site as it found it.

- Install: `npm install --save-dev @webship-js/openproject-steps`
- npm: https://www.npmjs.com/package/@webship-js/openproject-steps
- Source: https://github.com/webship/openproject-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/openproject-step-definitions
- Load it: add `'node_modules/@webship-js/openproject-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (31)

### When I open the backlog of the project "webship-site"

Open the "Backlog and sprints" page of a project: its backlog (the inbox and the buckets) beside its sprints.

```gherkin
When I open the backlog of the project "webship-site"
When I open the backlog of the project "Webship site"
And we open the backlog of the project "webship-site"
Given I open the backlog of the project "webship-site"
When open the backlog of the project "Webship site"
```

Pattern: `/^(I |we )*open the backlog of the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/openproject-step-definitions/when-i-open-the-backlog-of-the-project

### Then the sprint "Sprint 1" should list the work package "The greeting script says Helo instead of Hello"

Assert that a sprint on the backlog page lists (or does not list) a work package, by its subject.

```gherkin
Then the sprint "Sprint 1" should list the work package "The greeting script says Helo instead of Hello"
Then the sprint "Sprint 1" should not list the work package "The usage page spells greeting as greting"
And the sprint "Sprint 1" should list the work package "Webship test task"
But the sprint "Sprint 2" should not list the work package "Webship test task"
Then the sprint "Sprint 1" should list the work package "The greeting script says Helo instead of Hello"
```

Pattern: `/^the sprint "([^"]*)" should (not )?list the work package "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/openproject-step-definitions/then-the-sprint-should-list-the-work-package

### Then the backlog should list the work package "The usage page spells greeting as greting"

Assert that the backlog of the open backlog page (its inbox and buckets, not the sprints) lists (or does not list) a work package, by its subject.

```gherkin
Then the backlog should list the work package "The usage page spells greeting as greting"
Then the backlog should not list the work package "The greeting script says Helo instead of Hello"
And the backlog should list the work package "Webship test task"
But the backlog should not list the work package "Webship test task"
Then the backlog should list the work package "A work package opened by someone outside the project"
```

Pattern: `/^the backlog should (not )?list the work package "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/openproject-step-definitions/then-the-backlog-should-list-the-work-package

### Then the sprint "Sprint 1" should be "Active"

Assert the state a sprint shows on the backlog page ("Active", "In planning", "Completed").

```gherkin
Then the sprint "Sprint 1" should be "Active"
Then the sprint "Sprint 2" should be "In planning"
And the sprint "Sprint 1" should be "Active"
But the sprint "Sprint 0" should be "Completed"
Then the sprint "Sprint 1" should be "Active"
```

Pattern: `/^the sprint "([^"]*)" should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/openproject-step-definitions/then-the-sprint-should-be

### Given I am a logged in user with the "member" user

Log in with an account of the users registry in cucumber.js (`worldParameters.users`), by its handle, and make sure the session is that account's. An account that is already logged in is kept. The first time in a run the account goes through the login form; after that its session is put back, so switching accounts inside a scenario is quick. The welcome dialog of a first login and the introduction tour are closed when they show.

```gherkin
Given I am a logged in user with the "member" user
Given I am a logged in user with the "owner" user
Given we are a logged in user with the "reader" user
And I am a logged in user with the "stranger" user
When I am a logged in user with the "member" user
```

Pattern: `/^(I am|we are) a logged in user with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/openproject-step-definitions/given-i-am-a-logged-in-user-with-the-user

### When I log in with the "member" user

Log in through the form with the login and the password of an account of the users registry, without the checks of "I am a logged in user with the … user": the step to use when the scenario is about the login itself. Follow it with a step that says what should happen.

```gherkin
When I log in with the "member" user
When I log in with the "owner" user
When we log in with the "reader" user
And I log in with the "stranger" user
When log in with the "member" user
```

Pattern: `/^(I |we )*log in with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/openproject-step-definitions/when-i-log-in-with-the-user

### When I log in as "member" with the password "not-the-right-password"

Fill in the login form with a login and a password as typed in the step, and submit it. It asserts nothing: follow it with a step that says what should happen (logged in, or the login refused). For the accounts of the registry use "I am a logged in user with the … user".

```gherkin
When I log in as "member" with the password "not-the-right-password"
When I log in as "nobody" with the password "whatever"
When we log in as "reader" with the password "wrong"
And I log in as "owner" with the password "wrong-password"
When I log in as "member" with the password ""
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/openproject-step-definitions/when-i-log-in-as-with-the-password

### Given I am not logged in

Make sure nobody is logged in: the browser forgets its session. (To end a session through the screens, use "I log out".)

```gherkin
Given I am not logged in
Given we are not logged in
And I am not logged in
When I am not logged in
Given I am not logged in
```

Pattern: `/^(I am|we are) not logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/openproject-step-definitions/given-i-am-not-logged-in

### When I log out

Log out through the site, the way its user menu does, and wait until the session is a visitor's.

```gherkin
When I log out
When we log out
And I log out
Then I log out
When log out
```

Pattern: `/^(I |we )*log out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/openproject-step-definitions/when-i-log-out

### Then I should be logged in as "Member Test"

Assert who the session is: the name the site shows for the account ("Member Test"), or its login ("member").

```gherkin
Then I should be logged in as "Member Test"
Then I should be logged in as "member"
Then we should be logged in as "Owner Test"
And I should be logged in as "reader"
Then should be logged in as "Stranger Test"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/openproject-step-definitions/then-i-should-be-logged-in-as

### Then I should not be logged in

Assert that nobody is logged in: the session is a visitor's.

```gherkin
Then I should not be logged in
Then we should not be logged in
And I should not be logged in
But I should not be logged in
Then should not be logged in
```

Pattern: `/^(I |we )*should not be logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/openproject-step-definitions/then-i-should-not-be-logged-in

### Then the login should be refused with "Invalid user or password"

Assert that the login form refused the last login with a message that holds the text (the site's error banner). Give such a scenario @js-off: the browser logs the refused request.

```gherkin
Then the login should be refused with "Invalid user or password"
Then the login should be refused with "Invalid user"
And the login should be refused with "password"
But the login should be refused with "Invalid user or password"
Then the login should be refused with "blocked due to multiple failed login attempts"
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/openproject-step-definitions/then-the-login-should-be-refused-with

### When I open the project "webship-site"

Open the overview of a project, by its identifier ("webship-site") or its name ("Webship site").

```gherkin
When I open the project "webship-site"
When I open the project "Webship site"
And we open the project "webship-site"
Given I open the project "webship-site"
When open the project "Webship site"
```

Pattern: `/^(I |we )*open the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/openproject-step-definitions/when-i-open-the-project

### Then I should be refused the project "webship-site"

Assert that the session may not open a project: the site answers "not found" (it does not say a project it hides is there). Give such a scenario @js-off: the browser logs the refused page.

```gherkin
Then I should be refused the project "webship-site"
Then we should be refused the project "Webship site"
And I should be refused the project "webship-site"
But I should be refused the project "webship-site"
Then should be refused the project "Webship site"
```

Pattern: `/^(I |we )*should be refused the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/openproject-step-definitions/then-i-should-be-refused-the-project

### Given there is a work package "Webship test task" in the project "webship-site"

Make a work package through the site's API as the managing account, in the project's first type and default status; one of the subject left by a stopped run goes first. It goes again after the scenario.

```gherkin
Given there is a work package "Webship test task" in the project "webship-site"
Given there is a work package "Webship test comment" in the project "Webship site"
And there is a work package "Webship test status"
Given there is a work package "Webship test time" in the project "webship-site"
Given there is a work package "Webship test assignee"
```

Pattern: `/^there is a work package "([^"]*)"(?: in the project "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/openproject-step-definitions/given-there-is-a-work-package-in-the-project

### Given there is no work package "Webship test new" in the project "webship-site"

Make sure no work package of the subject is in the project: one there is removed with the time logged on it, as the managing account.

```gherkin
Given there is no work package "Webship test new" in the project "webship-site"
Given there is no work package "Webship test new" in the project "Webship site"
And there is no work package "Webship test task"
Given there is no work package "Webship test created"
Then there is no work package "Webship test new" in the project "webship-site"
```

Pattern: `/^there is no work package "([^"]*)"(?: in the project "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/openproject-step-definitions/given-there-is-no-work-package-in-the-project

### When I open the work packages of the project "webship-site"

Open the work package list of a project (its default view: the open work packages).

```gherkin
When I open the work packages of the project "webship-site"
When I open the work packages of the project "Webship site"
And we open the work packages of the project "webship-site"
Given I open the work packages of the project "webship-site"
When open the work packages of the project "Webship site"
```

Pattern: `/^(I |we )*open the work packages of the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/openproject-step-definitions/when-i-open-the-work-packages-of-the-project

### Then the work package list should show "Webship test task"

Assert that the work package list on screen shows (or does not show) a row of the subject.

```gherkin
Then the work package list should show "Webship test task"
Then the work package list should not show "Webship test task"
And the work package list should show "The greeting script says Helo instead of Hello"
But the work package list should not show "Webship test closed"
Then the work package list should show "Webship test new"
```

Pattern: `/^the work package list should (not )?show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/openproject-step-definitions/then-the-work-package-list-should-show

### When I open the work package "Webship test task"

Open a work package by its subject, at its activity (comments and changes), in the project the scenario works in.

```gherkin
When I open the work package "Webship test task"
When I open the work package "The greeting script says Helo instead of Hello"
And we open the work package "Webship test comment"
Given I open the work package "Webship test status"
When open the work package "Webship test time"
```

Pattern: `/^(I |we )*open the work package "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/openproject-step-definitions/when-i-open-the-work-package

### When I create a work package "Webship test new" in the project "webship-site"

Create a work package through the form of a project (its default type), and wait until it is saved. It goes again after the scenario.

```gherkin
When I create a work package "Webship test new" in the project "webship-site"
When I create a work package "Webship test new" in the project "Webship site"
And we create a work package "Webship test created"
When I create a work package "Webship test new"
Then I create a work package "Webship test created" in the project "webship-site"
```

Pattern: `/^(I |we )*create a work package "([^"]*)"(?: in the project "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/openproject-step-definitions/when-i-create-a-work-package-in-the-project

### When I set the status of the work package to "In progress"

Move the open work package to a status, through its status menu (the statuses the workflow of the account's role allows).

```gherkin
When I set the status of the work package to "In progress"
When I set the status of the work package to "Closed"
And we set the status of the work package to "On hold"
When I set the status of the work package to "Rejected"
Then I set the status of the work package to "New"
```

Pattern: `/^(I |we )*set the status of the work package to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/openproject-step-definitions/when-i-set-the-status-of-the-work-package-to

### Then the status of the work package should be "In progress"

Assert the status the open work package shows.

```gherkin
Then the status of the work package should be "In progress"
Then the status of the work package should be "New"
And the status of the work package should be "Closed"
But the status of the work package should be "On hold"
Then the status of the work package should be "Confirmed"
```

Pattern: `/^the status of the work package should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/openproject-step-definitions/then-the-status-of-the-work-package-should-be

### When I comment "Checked on the test site" on the work package

Add a comment to the open work package through its activity, and wait until it is listed.

```gherkin
When I comment "Checked on the test site" on the work package
When I comment "Webship test comment" on the work package
And we comment "Ready for a review" on the work package
When I comment "Done" on the work package
Then I comment "Webship test reply" on the work package
```

Pattern: `/^(I |we )*comment "([^"]*)" on the work package$/`

Docs: https://webship.co/docs/webship-js/2.0.x/openproject-step-definitions/when-i-comment-on-the-work-package

### Then the work package should show the comment "Checked on the test site"

Assert that the activity of the open work package lists a comment holding the text, written by an account when it names one (its name as the site shows it).

```gherkin
Then the work package should show the comment "Checked on the test site"
Then the work package should show the comment "Checked on the test site" by "Member Test"
And the work package should show the comment "The script is in the project's repository"
Then the work package should show the comment "Ready for a review" by "Owner Test"
But the work package should show the comment "Done"
```

Pattern: `/^the work package should show the comment "([^"]*)"(?: by "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/openproject-step-definitions/then-the-work-package-should-show-the-comment

### When I log "0.5" hours on the work package

Log time on the open work package through its "Log time" dialog: the hours ("0.5", "1", "1h 30m"), and a comment when the step gives one. The day is today.

```gherkin
When I log "0.5" hours on the work package
When I log "1" hours on the work package with the comment "Read the code"
And we log "2" hours on the work package
When I log "1.25" hours on the work package with the comment "Webship test time"
Then I log "0.5" hours on the work package
```

Pattern: `/^(I |we )*log "([^"]*)" hours on the work package(?: with the comment "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/openproject-step-definitions/when-i-log-hours-on-the-work-package

### Then the time spent on the work package should be "0.5h"

Assert the time spent on the open work package, as it shows it ("0.5h", "1h 30m").

```gherkin
Then the time spent on the work package should be "0.5h"
Then the time spent on the work package should be "0h"
And the time spent on the work package should be "1h"
But the time spent on the work package should be "2h"
Then the time spent on the work package should be "1.25h"
```

Pattern: `/^the time spent on the work package should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/openproject-step-definitions/then-the-time-spent-on-the-work-package-should-be

### When I assign the work package to "Member Test"

Assign the open work package to someone who takes work packages in its project, by the name the site shows.

```gherkin
When I assign the work package to "Member Test"
When I assign the work package to "Owner Test"
And we assign the work package to "Member Test"
Then I assign the work package to "Owner Test"
When assign the work package to "Member Test"
```

Pattern: `/^(I |we )*assign the work package to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/openproject-step-definitions/when-i-assign-the-work-package-to

### Then the work package should be assigned to "Member Test"

Assert who the open work package is assigned to, by the name the site shows.

```gherkin
Then the work package should be assigned to "Member Test"
Then the work package should be assigned to "Owner Test"
And the work package should be assigned to "Member Test"
But the work package should be assigned to "Owner Test"
Then the work package should be assigned to "Member Test"
```

Pattern: `/^the work package should be assigned to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/openproject-step-definitions/then-the-work-package-should-be-assigned-to

### Then I should not be able to change the status of the work package

Assert that the account of the session may not move the open work package: its status button is off.

```gherkin
Then I should not be able to change the status of the work package
Then we should not be able to change the status of the work package
And I should not be able to change the status of the work package
But I should not be able to change the status of the work package
Then should not be able to change the status of the work package
```

Pattern: `/^(I |we )*should not be able to change the status of the work package$/`

Docs: https://webship.co/docs/webship-js/2.0.x/openproject-step-definitions/then-i-should-not-be-able-to-change-the-status-of-the-work-package

### Then I should not be able to log time on the work package

Assert that the account of the session may not log time on the open work package: there is no "Log time".

```gherkin
Then I should not be able to log time on the work package
Then we should not be able to log time on the work package
And I should not be able to log time on the work package
But I should not be able to log time on the work package
Then should not be able to log time on the work package
```

Pattern: `/^(I |we )*should not be able to log time on the work package$/`

Docs: https://webship.co/docs/webship-js/2.0.x/openproject-step-definitions/then-i-should-not-be-able-to-log-time-on-the-work-package

### Then I should not be able to create a work package in the project "webship-site"

Assert that the account of the session may not create a work package in a project: the list's create button is off or not there.

```gherkin
Then I should not be able to create a work package in the project "webship-site"
Then we should not be able to create a work package in the project "Webship site"
And I should not be able to create a work package in the project "webship-site"
But I should not be able to create a work package in the project "webship-site"
Then should not be able to create a work package in the project "Webship site"
```

Pattern: `/^(I |we )*should not be able to create a work package in the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/openproject-step-definitions/then-i-should-not-be-able-to-create-a-work-package-in-the-project
