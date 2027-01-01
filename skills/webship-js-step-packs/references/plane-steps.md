# @webship-js/plane-steps

> Source: @webship-js/plane-steps 2.0.4 (npm, MIT), https://github.com/webship/plane-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I open the cycle "Sprint 1" of the project "WEB"
- Then the cycle should list the work item "The greeting script says Helo instead of Hello"
- When I open the cycles of the project "WEB"
- Then the cycles should list "Sprint 1"
- Given I am a logged in user with the "member" user
- When I log in with the "member" user
- When I log in as "member@example.com" with the password "not-the-right-password"
- Given I am not logged in
- When I log out
- Then I should be logged in as "member"
- Then I should not be logged in
- Then the login should be refused with "Authentication failed"
- When I open the project "WEB"
- Then I should be refused the project "WEB"
- Given there is a work item "Webship test work" in the project "WEB"
- Given there is no work item "Webship test new" in the project "WEB"
- Then the work item list should show "The greeting script says Helo instead of Hello"
- When I create a work item "Webship test new" in the project "WEB"
- When I open the work item "Webship test work"
- When I set the state of the work item to "In Progress"
- Then the state of the work item should be "In Progress"
- When I add the comment "Checked on the test site" to the work item
- Then the work item should show the comment "Checked on the test site"
- When I assign the work item to "owner"
- Then the work item should be assigned to "member"
- Then the work item should be last edited by "owner"
- Then I should not be able to change the state of the work item
- Then I should not be able to create a work item in the project "WEB"
- Then I should be refused the work item "WEB-1"

Cucumber step definitions for Plane, the open-source project and work management software (Community Edition), a pack for webship-js (Playwright and Cucumber): logging in and out and its refusals, a project and who may open it, the work item list, one work item (its state, its comments, its assignee, who last edited it), a new work item, a Guest's limits, and the cycles with their work items. Test content is made and removed through the site's own API, so a run leaves the site as it found it.

- Install: `npm install --save-dev @webship-js/plane-steps`
- npm: https://www.npmjs.com/package/@webship-js/plane-steps
- Source: https://github.com/webship/plane-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/plane-step-definitions
- Load it: add `'node_modules/@webship-js/plane-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (29)

### When I open the cycle "Sprint 1" of the project "WEB"

Open a cycle's own page, by its name, in a project: the work items it holds.

```gherkin
When I open the cycle "Sprint 1" of the project "WEB"
When I open the cycle "Sprint 1" of the project "Webship site"
And we open the cycle "Sprint 1" of the project "WEB"
Given I open the cycle "Sprint 2" of the project "WEB"
When open the cycle "Sprint 1" of the project "WEB"
```

Pattern: `/^(I |we )*open the cycle "([^"]*)" of the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/plane-step-definitions/when-i-open-the-cycle-of-the-project

### Then the cycle should list the work item "The greeting script says Helo instead of Hello"

Assert that the cycle on screen holds (or does not hold) a work item whose title holds the text.

```gherkin
Then the cycle should list the work item "The greeting script says Helo instead of Hello"
Then the cycle should not list the work item "The usage line spells greeting as greting"
And the cycle should list the work item "The greeting script says Helo instead of Hello"
But the cycle should not list the work item "An issue opened by someone outside the project"
Then the cycle should not list the work item "Webship test work"
```

Pattern: `/^the cycle should (not )?list the work item "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/plane-step-definitions/then-the-cycle-should-list-the-work-item

### When I open the cycles of the project "WEB"

Open the cycles page of a project: its active, upcoming and completed cycles.

```gherkin
When I open the cycles of the project "WEB"
When I open the cycles of the project "Webship site"
And we open the cycles of the project "WEB"
Given I open the cycles of the project "WEB"
When open the cycles of the project "WEB"
```

Pattern: `/^(I |we )*open the cycles of the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/plane-step-definitions/when-i-open-the-cycles-of-the-project

### Then the cycles should list "Sprint 1"

Assert that the cycles page on screen lists (or does not list) a cycle by its name.

```gherkin
Then the cycles should list "Sprint 1"
Then the cycles should not list "Sprint 9"
And the cycles should list "Sprint 1"
But the cycles should not list "Sprint 0"
Then the cycles should list "Sprint 1"
```

Pattern: `/^the cycles should (not )?list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/plane-step-definitions/then-the-cycles-should-list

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

Docs: https://webship.co/docs/webship-js/2.0.x/plane-step-definitions/given-i-am-a-logged-in-user-with-the-user

### When I log in with the "member" user

Log in through the form with the e-mail address and the password of an account of the users registry, without the checks of "I am a logged in user with the … user": the step to use when the scenario is about the login itself. Follow it with a step that says what should happen.

```gherkin
When I log in with the "member" user
When I log in with the "owner" user
When we log in with the "reader" user
And I log in with the "stranger" user
When log in with the "member" user
```

Pattern: `/^(I |we )*log in with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/plane-step-definitions/when-i-log-in-with-the-user

### When I log in as "member@example.com" with the password "not-the-right-password"

Fill in the login form with an e-mail address and a password as typed in the step, and submit it. It asserts nothing: follow it with a step that says what should happen (logged in, or the login refused). For the accounts of the registry use "I am a logged in user with the … user".

```gherkin
When I log in as "member@example.com" with the password "not-the-right-password"
When I log in as "owner@example.com" with the password "wrong"
When we log in as "reader@example.com" with the password "wrong"
And I log in as "member@example.com" with the password "wrong-password"
When I log in as "stranger@example.com" with the password "nope"
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/plane-step-definitions/when-i-log-in-as-with-the-password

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

Docs: https://webship.co/docs/webship-js/2.0.x/plane-step-definitions/given-i-am-not-logged-in

### When I log out

Log out through the site, the way its account menu does (Sign out), and wait until the session is a visitor's. An account with no workspace has no such menu: the site's own sign-out is asked for instead.

```gherkin
When I log out
When we log out
And I log out
Then I log out
When log out
```

Pattern: `/^(I |we )*log out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/plane-step-definitions/when-i-log-out

### Then I should be logged in as "member"

Assert who the session is: the display name the site shows for the account ("member"), its e-mail address, or its whole name ("Member Test").

```gherkin
Then I should be logged in as "member"
Then I should be logged in as "member@example.com"
Then we should be logged in as "Owner Test"
And I should be logged in as "reader"
Then should be logged in as "owner"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/plane-step-definitions/then-i-should-be-logged-in-as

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

Docs: https://webship.co/docs/webship-js/2.0.x/plane-step-definitions/then-i-should-not-be-logged-in

### Then the login should be refused with "Authentication failed"

Assert that the login form refused the last login with a message that holds the text (the site's error banner above the form). Give such a scenario @js-off: the browser logs the refused request.

```gherkin
Then the login should be refused with "Authentication failed"
Then the login should be refused with "Please try again"
And the login should be refused with "Authentication failed. Please try again."
But the login should be refused with "Authentication failed"
Then the login should be refused with "try again"
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/plane-step-definitions/then-the-login-should-be-refused-with

### When I open the project "WEB"

Open a project of the workspace, by its identifier ("WEB") or its name ("Webship site"): its work items, the page the site opens a project on.

```gherkin
When I open the project "WEB"
When I open the project "Webship site"
And we open the project "WEB"
Given I open the project "WEB"
When open the project "Webship site"
```

Pattern: `/^(I |we )*open the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/plane-step-definitions/when-i-open-the-project

### Then I should be refused the project "WEB"

Assert that the session may not open a project: the site says the workspace is not found (no membership of it), or that the project is not open to the account. Give such a scenario @js-off: the browser logs the refused requests.

```gherkin
Then I should be refused the project "WEB"
Then we should be refused the project "Webship site"
And I should be refused the project "WEB"
But I should be refused the project "WEB"
Then should be refused the project "Webship site"
```

Pattern: `/^(I |we )*should be refused the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/plane-step-definitions/then-i-should-be-refused-the-project

### Given there is a work item "Webship test work" in the project "WEB"

Make a work item through the site's own API, as the managing account (`worldParameters.manager`): the project's default state, a line of text. A work item of that title left by a stopped run goes first. It goes after the scenario. The project part is optional: the last project the scenario used, else the one of cucumber.js.

```gherkin
Given there is a work item "Webship test work" in the project "WEB"
Given there is a work item "Webship test comment"
And there is a work item "Webship test state" in the project "Webship site"
Given there is a work item "Webship test assignee" in the project "WEB"
Given there is a work item "Webship test list"
```

Pattern: `/^there is a work item "([^"]*)"(?: in the project "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/plane-step-definitions/given-there-is-a-work-item-in-the-project

### Given there is no work item "Webship test new" in the project "WEB"

Make sure a project holds no work item of that title: any is removed, as the managing account.

```gherkin
Given there is no work item "Webship test new" in the project "WEB"
Given there is no work item "Webship test new"
And there is no work item "Webship test form" in the project "Webship site"
Given there is no work item "Webship test made" in the project "WEB"
Given there is no work item "Webship test other"
```

Pattern: `/^there is no work item "([^"]*)"(?: in the project "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/plane-step-definitions/given-there-is-no-work-item-in-the-project

### Then the work item list should show "The greeting script says Helo instead of Hello"

Assert that the work item list on screen shows (or does not show) a work item whose title holds the text.

```gherkin
Then the work item list should show "The greeting script says Helo instead of Hello"
Then the work item list should not show "The greeting script says Helo instead of Hello"
And the work item list should show "Webship test list"
But the work item list should not show "Webship test gone"
Then the work item list should show "An issue opened by someone outside the project"
```

Pattern: `/^the work item list should (not )?show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/plane-step-definitions/then-the-work-item-list-should-show

### When I create a work item "Webship test new" in the project "WEB"

Create a work item through the form of the project's list ("Add work item"), as the account logged in: its title, the project's default state. It goes after the scenario.

```gherkin
When I create a work item "Webship test new" in the project "WEB"
When I create a work item "Webship test form"
And we create a work item "Webship test made" in the project "Webship site"
When I create a work item "Webship test other" in the project "WEB"
When create a work item "Webship test new"
```

Pattern: `/^(I |we )*create a work item "([^"]*)"(?: in the project "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/plane-step-definitions/when-i-create-a-work-item-in-the-project

### When I open the work item "Webship test work"

Open a work item by its title or its id ("WEB-1"), in the project the scenario used (else the one of cucumber.js).

```gherkin
When I open the work item "Webship test work"
When I open the work item "WEB-1"
And we open the work item "The greeting script says Helo instead of Hello"
Given I open the work item "An issue opened by someone outside the project"
When open the work item "WEB-3"
```

Pattern: `/^(I |we )*open the work item "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/plane-step-definitions/when-i-open-the-work-item

### When I set the state of the work item to "In Progress"

Move the work item on screen to a state of its project, through its state control and the list it opens.

```gherkin
When I set the state of the work item to "In Progress"
When I set the state of the work item to "Done"
And we set the state of the work item to "Todo"
When I set the state of the work item to "Cancelled"
When set the state of the work item to "Backlog"
```

Pattern: `/^(I |we )*set the state of the work item to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/plane-step-definitions/when-i-set-the-state-of-the-work-item-to

### Then the state of the work item should be "In Progress"

Assert the state the work item on screen shows.

```gherkin
Then the state of the work item should be "In Progress"
Then the state of the work item should be "Done"
And the state of the work item should be "Todo"
But the state of the work item should be "Backlog"
Then the state of the work item should be "Cancelled"
```

Pattern: `/^the state of the work item should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/plane-step-definitions/then-the-state-of-the-work-item-should-be

### When I add the comment "Checked on the test site" to the work item

Add a comment to the work item on screen, through its comment editor and its Comment button, and wait until the work item shows it.

```gherkin
When I add the comment "Checked on the test site" to the work item
When I add the comment "Done on a branch" to the work item
And we add the comment "Looks right" to the work item
When I add the comment "A comment of a test" to the work item
When add the comment "Checked again" to the work item
```

Pattern: `/^(I |we )*add the comment "([^"]*)" to the work item$/`

Docs: https://webship.co/docs/webship-js/2.0.x/plane-step-definitions/when-i-add-the-comment-to-the-work-item

### Then the work item should show the comment "Checked on the test site"

Assert that the work item on screen shows a comment holding the text, written by that account when one is named (the display name the site shows).

```gherkin
Then the work item should show the comment "Checked on the test site"
Then the work item should show the comment "Checked on the test site" by "member"
And the work item should show the comment "The script is in the project's repository" by "owner"
But the work item should show the comment "Looks right" by "owner"
Then the work item should show the comment "Done on a branch"
```

Pattern: `/^the work item should show the comment "([^"]*)"(?: by "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/plane-step-definitions/then-the-work-item-should-show-the-comment

### When I assign the work item to "owner"

Assign the work item on screen to an account of the project, by the display name the site shows ("owner"): through its assignees control and the list it opens. An account that is already assigned stays.

```gherkin
When I assign the work item to "owner"
When I assign the work item to "member"
And we assign the work item to "owner"
When I assign the work item to "member"
When assign the work item to "owner"
```

Pattern: `/^(I |we )*assign the work item to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/plane-step-definitions/when-i-assign-the-work-item-to

### Then the work item should be assigned to "member"

Assert that the work item on screen is assigned to an account (the display name the site shows), among others.

```gherkin
Then the work item should be assigned to "member"
Then the work item should be assigned to "owner"
And the work item should be assigned to "member"
But the work item should be assigned to "owner"
Then the work item should be assigned to "member"
```

Pattern: `/^the work item should be assigned to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/plane-step-definitions/then-the-work-item-should-be-assigned-to

### Then the work item should be last edited by "owner"

Assert who the work item on screen says last edited it ("Last edited by owner", under its description): the last account that changed its title or description, else the account that made it.

```gherkin
Then the work item should be last edited by "owner"
Then the work item should be last edited by "member"
And the work item should be last edited by "reader"
But the work item should be last edited by "owner"
Then the work item should be last edited by "member"
```

Pattern: `/^the work item should be last edited by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/plane-step-definitions/then-the-work-item-should-be-last-edited-by

### Then I should not be able to change the state of the work item

Assert that the session may not move the work item on screen: its state control is disabled (a Guest's, on the work items it created).

```gherkin
Then I should not be able to change the state of the work item
Then we should not be able to change the state of the work item
And I should not be able to change the state of the work item
But I should not be able to change the state of the work item
Then should not be able to change the state of the work item
```

Pattern: `/^(I |we )*should not be able to change the state of the work item$/`

Docs: https://webship.co/docs/webship-js/2.0.x/plane-step-definitions/then-i-should-not-be-able-to-change-the-state-of-the-work-item

### Then I should not be able to create a work item in the project "WEB"

Assert that the session may not make a work item in a project: its list offers no button that is open for it (a Guest's).

```gherkin
Then I should not be able to create a work item in the project "WEB"
Then we should not be able to create a work item in the project "Webship site"
And I should not be able to create a work item in the project "WEB"
But I should not be able to create a work item in the project "WEB"
Then should not be able to create a work item in the project "WEB"
```

Pattern: `/^(I |we )*should not be able to create a work item in the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/plane-step-definitions/then-i-should-not-be-able-to-create-a-work-item-in-the-project

### Then I should be refused the work item "WEB-1"

Assert that the session may not open a work item: the site says the account has no access to it (a Guest, on a work item it did not create), or that the workspace is not found (no membership). Give such a scenario @js-off: the browser logs the refused requests.

```gherkin
Then I should be refused the work item "WEB-1"
Then we should be refused the work item "The greeting script says Helo instead of Hello"
And I should be refused the work item "WEB-2"
But I should be refused the work item "WEB-1"
Then should be refused the work item "WEB-2"
```

Pattern: `/^(I |we )*should be refused the work item "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/plane-step-definitions/then-i-should-be-refused-the-work-item
