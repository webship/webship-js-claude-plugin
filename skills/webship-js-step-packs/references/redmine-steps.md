# @webship-js/redmine-steps

> Source: @webship-js/redmine-steps 2.0.3 (npm, MIT), https://github.com/webship/redmine-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given there is an issue "Webship test task" in the project "webship-site"
- Given there is no issue "Webship test new" in the project "webship-site"
- When I open the issues of the project "webship-site"
- Then the issue list should show "Webship test task"
- When I open the issue "Webship test task"
- When I create an issue "Webship test new" in the project "webship-site"
- When I set the status of the issue to "In Progress"
- Then the status of the issue should be "In Progress"
- When I add the note "Checked on the test site" to the issue
- Then the issue should show the note "Checked on the test site"
- When I log "0.5" hours on the issue
- Then the time spent on the issue should be "0:30 h"
- When I assign the issue to "Member Test"
- Then the issue should be assigned to "Member Test"
- Then I should not be able to change the status of the issue
- Then I should not be able to assign the issue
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
- When I open the version "Sprint 1" of the project "webship-site"
- Then the version should list the issue "The greeting script says Helo instead of Hello"
- Then the version should be "open"
- When I open the roadmap of the project "webship-site"
- Then the roadmap should list the version "Sprint 1"

Cucumber step definitions for Redmine, the open-source project management and issue tracking software, a pack for webship-js (Playwright and Cucumber): logging in and out and its refusals, a project and who may see it, the issue list, one issue (its status through the workflow, its notes, the time spent on it, its assignee), a new issue, and the roadmap with its versions. Test content is made and removed through the site's own REST API, so a run leaves the site as it found it.

- Install: `npm install --save-dev @webship-js/redmine-steps`
- npm: https://www.npmjs.com/package/@webship-js/redmine-steps
- Source: https://github.com/webship/redmine-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/redmine-step-definitions
- Load it: add `'node_modules/@webship-js/redmine-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (31)

### Given there is an issue "Webship test task" in the project "webship-site"

Make an issue through the site's REST API as the managing account, in the project's first tracker and default status; one of the subject left by a stopped run goes first. It goes again after the scenario.

```gherkin
Given there is an issue "Webship test task" in the project "webship-site"
Given there is an issue "Webship test note" in the project "Webship site"
And there is an issue "Webship test status"
Given there is an issue "Webship test time" in the project "webship-site"
Given there is an issue "Webship test assignee"
```

Pattern: `/^there is an issue "([^"]*)"(?: in the project "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/redmine-step-definitions/given-there-is-an-issue-in-the-project

### Given there is no issue "Webship test new" in the project "webship-site"

Make sure no issue of the subject is in the project: one there is removed with its notes and its time, as the managing account.

```gherkin
Given there is no issue "Webship test new" in the project "webship-site"
Given there is no issue "Webship test new" in the project "Webship site"
And there is no issue "Webship test task"
Given there is no issue "Webship test created"
Then there is no issue "Webship test new" in the project "webship-site"
```

Pattern: `/^there is no issue "([^"]*)"(?: in the project "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/redmine-step-definitions/given-there-is-no-issue-in-the-project

### When I open the issues of the project "webship-site"

Open the issue list of a project (its default query: the open issues).

```gherkin
When I open the issues of the project "webship-site"
When I open the issues of the project "Webship site"
And we open the issues of the project "webship-site"
Given I open the issues of the project "webship-site"
When open the issues of the project "Webship site"
```

Pattern: `/^(I |we )*open the issues of the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/redmine-step-definitions/when-i-open-the-issues-of-the-project

### Then the issue list should show "Webship test task"

Assert that the issue list on screen shows (or does not show) a row of the subject.

```gherkin
Then the issue list should show "Webship test task"
Then the issue list should not show "Webship test task"
And the issue list should show "The greeting script says Helo instead of Hello"
But the issue list should not show "Webship test closed"
Then the issue list should show "Webship test new"
```

Pattern: `/^the issue list should (not )?show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/redmine-step-definitions/then-the-issue-list-should-show

### When I open the issue "Webship test task"

Open an issue by its subject, in the project the scenario works in.

```gherkin
When I open the issue "Webship test task"
When I open the issue "The greeting script says Helo instead of Hello"
And we open the issue "Webship test note"
Given I open the issue "Webship test status"
When open the issue "Webship test time"
```

Pattern: `/^(I |we )*open the issue "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/redmine-step-definitions/when-i-open-the-issue

### When I create an issue "Webship test new" in the project "webship-site"

Create an issue through the form of a project (its default tracker), and wait until it is created. It goes again after the scenario.

```gherkin
When I create an issue "Webship test new" in the project "webship-site"
When I create an issue "Webship test new" in the project "Webship site"
And we create an issue "Webship test created"
When I create an issue "Webship test new"
Then I create an issue "Webship test created" in the project "webship-site"
```

Pattern: `/^(I |we )*create an issue "([^"]*)"(?: in the project "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/redmine-step-definitions/when-i-create-an-issue-in-the-project

### When I set the status of the issue to "In Progress"

Move the open issue to a status through its update form (the statuses the workflow of the account's role allows).

```gherkin
When I set the status of the issue to "In Progress"
When I set the status of the issue to "Closed"
And we set the status of the issue to "Resolved"
When I set the status of the issue to "Feedback"
Then I set the status of the issue to "New"
```

Pattern: `/^(I |we )*set the status of the issue to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/redmine-step-definitions/when-i-set-the-status-of-the-issue-to

### Then the status of the issue should be "In Progress"

Assert the status the open issue shows.

```gherkin
Then the status of the issue should be "In Progress"
Then the status of the issue should be "New"
And the status of the issue should be "Closed"
But the status of the issue should be "Feedback"
Then the status of the issue should be "Resolved"
```

Pattern: `/^the status of the issue should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/redmine-step-definitions/then-the-status-of-the-issue-should-be

### When I add the note "Checked on the test site" to the issue

Add a note to the open issue through its update form, and wait until its history lists it.

```gherkin
When I add the note "Checked on the test site" to the issue
When I add the note "Webship test note" to the issue
And we add the note "Ready for a review" to the issue
When I add the note "Done" to the issue
Then I add the note "Webship test reply" to the issue
```

Pattern: `/^(I |we )*add the note "([^"]*)" to the issue$/`

Docs: https://webship.co/docs/webship-js/2.0.x/redmine-step-definitions/when-i-add-the-note-to-the-issue

### Then the issue should show the note "Checked on the test site"

Assert that the history of the open issue lists a note holding the text, written by an account when it names one (its name as the site shows it).

```gherkin
Then the issue should show the note "Checked on the test site"
Then the issue should show the note "Checked on the test site" by "Member Test"
And the issue should show the note "The script is in the project's repository"
Then the issue should show the note "Ready for a review" by "Owner Test"
But the issue should show the note "Done"
```

Pattern: `/^the issue should show the note "([^"]*)"(?: by "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/redmine-step-definitions/then-the-issue-should-show-the-note

### When I log "0.5" hours on the issue

Log time on the open issue through its update form: the hours ("0.5", "1", "1:30"), the site's first activity, and a comment when the step gives one. The day is today.

```gherkin
When I log "0.5" hours on the issue
When I log "1" hours on the issue with the comment "Read the code"
And we log "2" hours on the issue
When I log "1.25" hours on the issue with the comment "Webship test time"
Then I log "0.5" hours on the issue
```

Pattern: `/^(I |we )*log "([^"]*)" hours on the issue(?: with the comment "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/redmine-step-definitions/when-i-log-hours-on-the-issue

### Then the time spent on the issue should be "0:30 h"

Assert the time spent on the open issue, as it shows it ("0:30 h", "1:00 h").

```gherkin
Then the time spent on the issue should be "0:30 h"
Then the time spent on the issue should be "1:00 h"
And the time spent on the issue should be "2:00 h"
But the time spent on the issue should be "1:15 h"
Then the time spent on the issue should be "0:30 h"
```

Pattern: `/^the time spent on the issue should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/redmine-step-definitions/then-the-time-spent-on-the-issue-should-be

### When I assign the issue to "Member Test"

Assign the open issue through its update form, to someone the form lists, by the name the site shows.

```gherkin
When I assign the issue to "Member Test"
When I assign the issue to "Owner Test"
And we assign the issue to "Member Test"
Then I assign the issue to "Owner Test"
When assign the issue to "Member Test"
```

Pattern: `/^(I |we )*assign the issue to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/redmine-step-definitions/when-i-assign-the-issue-to

### Then the issue should be assigned to "Member Test"

Assert who the open issue is assigned to, by the name the site shows.

```gherkin
Then the issue should be assigned to "Member Test"
Then the issue should be assigned to "Owner Test"
And the issue should be assigned to "Member Test"
But the issue should be assigned to "Owner Test"
Then the issue should be assigned to "Member Test"
```

Pattern: `/^the issue should be assigned to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/redmine-step-definitions/then-the-issue-should-be-assigned-to

### Then I should not be able to change the status of the issue

Assert that the account of the session may not move the open issue: its update form has no status (or there is no update form at all).

```gherkin
Then I should not be able to change the status of the issue
Then we should not be able to change the status of the issue
And I should not be able to change the status of the issue
But I should not be able to change the status of the issue
Then should not be able to change the status of the issue
```

Pattern: `/^(I |we )*should not be able to change the status of the issue$/`

Docs: https://webship.co/docs/webship-js/2.0.x/redmine-step-definitions/then-i-should-not-be-able-to-change-the-status-of-the-issue

### Then I should not be able to assign the issue

Assert that the account of the session may not assign the open issue: its update form has no assignee (or there is no update form at all).

```gherkin
Then I should not be able to assign the issue
Then we should not be able to assign the issue
And I should not be able to assign the issue
But I should not be able to assign the issue
Then should not be able to assign the issue
```

Pattern: `/^(I |we )*should not be able to assign the issue$/`

Docs: https://webship.co/docs/webship-js/2.0.x/redmine-step-definitions/then-i-should-not-be-able-to-assign-the-issue

### Given I am a logged in user with the "member" user

Log in with an account of the users registry in cucumber.js (`worldParameters.users`), by its handle, and make sure the session is that account's. An account that is already logged in is kept. The first time in a run the account goes through the login form; after that its session is put back, so switching accounts inside a scenario is quick.

```gherkin
Given I am a logged in user with the "member" user
Given I am a logged in user with the "owner" user
Given we are a logged in user with the "reader" user
And I am a logged in user with the "stranger" user
When I am a logged in user with the "member" user
```

Pattern: `/^(I am|we are) a logged in user with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/redmine-step-definitions/given-i-am-a-logged-in-user-with-the-user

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

Docs: https://webship.co/docs/webship-js/2.0.x/redmine-step-definitions/when-i-log-in-with-the-user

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

Docs: https://webship.co/docs/webship-js/2.0.x/redmine-step-definitions/when-i-log-in-as-with-the-password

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

Docs: https://webship.co/docs/webship-js/2.0.x/redmine-step-definitions/given-i-am-not-logged-in

### When I log out

Log out through the site, the way its account menu does (its sign-out page and its button), and wait until the session is a visitor's.

```gherkin
When I log out
When we log out
And I log out
Then I log out
When log out
```

Pattern: `/^(I |we )*log out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/redmine-step-definitions/when-i-log-out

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

Docs: https://webship.co/docs/webship-js/2.0.x/redmine-step-definitions/then-i-should-be-logged-in-as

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

Docs: https://webship.co/docs/webship-js/2.0.x/redmine-step-definitions/then-i-should-not-be-logged-in

### Then the login should be refused with "Invalid user or password"

Assert that the login form refused the last login with a message that holds the text (the site's error banner). Give such a scenario @js-off: the browser logs the refused request.

```gherkin
Then the login should be refused with "Invalid user or password"
Then the login should be refused with "Invalid user"
And the login should be refused with "password"
But the login should be refused with "Invalid user or password"
Then the login should be refused with "Invalid user"
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/redmine-step-definitions/then-the-login-should-be-refused-with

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

Docs: https://webship.co/docs/webship-js/2.0.x/redmine-step-definitions/when-i-open-the-project

### Then I should be refused the project "webship-site"

Assert that the session may not open a project: the site answers that it is not authorized (403), or "not found". Give such a scenario @js-off: the browser logs the refused page.

```gherkin
Then I should be refused the project "webship-site"
Then we should be refused the project "Webship site"
And I should be refused the project "webship-site"
But I should be refused the project "webship-site"
Then should be refused the project "Webship site"
```

Pattern: `/^(I |we )*should be refused the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/redmine-step-definitions/then-i-should-be-refused-the-project

### When I open the version "Sprint 1" of the project "webship-site"

Open the page of a version of a project, by its name: what it holds and its state.

```gherkin
When I open the version "Sprint 1" of the project "webship-site"
When I open the version "Sprint 1" of the project "Webship site"
And we open the version "Sprint 1" of the project "webship-site"
Given I open the version "Sprint 2" of the project "webship-site"
When open the version "Sprint 1" of the project "Webship site"
```

Pattern: `/^(I |we )*open the version "([^"]*)" of the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/redmine-step-definitions/when-i-open-the-version-of-the-project

### Then the version should list the issue "The greeting script says Helo instead of Hello"

Assert that the version on screen lists (or does not list) an issue, by its subject.

```gherkin
Then the version should list the issue "The greeting script says Helo instead of Hello"
Then the version should not list the issue "The usage page spells greeting as greting"
And the version should list the issue "Webship test task"
But the version should not list the issue "Webship test task"
Then the version should list the issue "The greeting script says Helo instead of Hello"
```

Pattern: `/^the version should (not )?list the issue "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/redmine-step-definitions/then-the-version-should-list-the-issue

### Then the version should be "open"

Assert the state the version on screen shows ("open", "locked", "closed").

```gherkin
Then the version should be "open"
Then the version should be "closed"
And the version should be "locked"
But the version should be "open"
Then the version should be "open"
```

Pattern: `/^the version should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/redmine-step-definitions/then-the-version-should-be

### When I open the roadmap of the project "webship-site"

Open the roadmap of a project: its open versions.

```gherkin
When I open the roadmap of the project "webship-site"
When I open the roadmap of the project "Webship site"
And we open the roadmap of the project "webship-site"
Given I open the roadmap of the project "webship-site"
When open the roadmap of the project "Webship site"
```

Pattern: `/^(I |we )*open the roadmap of the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/redmine-step-definitions/when-i-open-the-roadmap-of-the-project

### Then the roadmap should list the version "Sprint 1"

Assert that the roadmap on screen lists (or does not list) a version, by its name.

```gherkin
Then the roadmap should list the version "Sprint 1"
Then the roadmap should not list the version "Sprint 0"
And the roadmap should list the version "Sprint 1"
But the roadmap should not list the version "Webship test version"
Then the roadmap should list the version "Sprint 1"
```

Pattern: `/^the roadmap should (not )?list the version "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/redmine-step-definitions/then-the-roadmap-should-list-the-version
