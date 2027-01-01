# @webship-js/gitea-steps

> Source: @webship-js/gitea-steps 2.0.3 (npm, MIT), https://github.com/webship/gitea-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given there is an issue "Webship test comment" in the repository "owner/webship-site"
- Given there is no issue "Webship test new" in the repository "owner/webship-site"
- When I open the issues of the repository "owner/webship-site"
- Then the issue list should show "The greeting script says Helo instead of Hello"
- When I create an issue "Webship test form" in the repository "owner/webship-site"
- When I open the issue "The greeting script says Helo instead of Hello"
- When I add the comment "Checked on the test site" to the issue
- Then the issue should show the comment "Checked on the test site"
- When I close the issue
- Then the issue should be "open"
- When I log "0.5" hours on the issue
- Then the time spent on the issue should be "30 minutes"
- When I assign the issue to "member"
- Then the issue should be assigned to "member"
- Then the milestone of the issue should be "Sprint 1"
- Then I should not be able to close the issue
- Then I should not be able to assign the issue
- Then I should not be able to log time on the issue
- When I open the milestones of the repository "owner/webship-site"
- Then the milestones should list "Sprint 1"
- When I open the milestone "Sprint 1" of the repository "owner/webship-site"
- Then the milestone should list the issue "The greeting script says Helo instead of Hello"
- Given I am a logged in user with the "member" user
- When I log in with the "member" user
- When I log in as "member" with the password "not-the-right-password"
- Given I am not logged in
- When I log out
- Then I should be logged in as "Member Test"
- Then I should not be logged in
- Then the login should be refused with "Username or password is incorrect."
- When I open the repository "owner/webship-site"
- Then I should be refused the repository "owner/webship-site"

Cucumber step definitions for Gitea and Forgejo, the open-source self-hosted Git forges (one pack for both: Forgejo is a fork of Gitea), a pack for webship-js (Playwright and Cucumber): logging in and out and its refusal, a repository and who may see it, the issue list, one issue (its comments, closing and reopening it, the time spent on it, its assignee and milestone), a new issue, and the milestones with their issues. Test content is made and removed through the forge's own REST API, so a run leaves the site as it found it.

- Install: `npm install --save-dev @webship-js/gitea-steps`
- npm: https://www.npmjs.com/package/@webship-js/gitea-steps
- Source: https://github.com/webship/gitea-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions
- Load it: add `'node_modules/@webship-js/gitea-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (32)

### Given there is an issue "Webship test comment" in the repository "owner/webship-site"

Make sure there is an issue of this title in a repository (made through the API as the managing account; one of the same title is removed first, so a scenario starts from a known issue). It goes after the scenario. With "in the milestone …" it is in that milestone of the repository from the start.

```gherkin
Given there is an issue "Webship test comment" in the repository "owner/webship-site"
Given there is an issue "Webship test close"
And there is an issue "Webship test time" in the repository "owner/webship-site"
Given there is an issue "Webship test sprint" in the milestone "Sprint 1"
Given there is an issue "Webship test assign" in the milestone "Sprint 1" of the repository "owner/webship-site"
```

Pattern: `/^there is an issue "([^"]*)"(?: in the milestone "([^"]*)")?(?: (?:in|of) the repository "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions/given-there-is-an-issue-in-the-repository

### Given there is no issue "Webship test new" in the repository "owner/webship-site"

Make sure there is no issue of this title in a repository (any is removed through the API, with its comments and time).

```gherkin
Given there is no issue "Webship test new" in the repository "owner/webship-site"
Given there is no issue "Webship test form"
And there is no issue "Webship test new" in the repository "owner/webship-site"
Given there is no issue "Webship test made by hand"
But there is no issue "Webship test new"
```

Pattern: `/^there is no issue "([^"]*)"(?: in the repository "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions/given-there-is-no-issue-in-the-repository

### When I open the issues of the repository "owner/webship-site"

Open the issues of a repository (its list of open issues).

```gherkin
When I open the issues of the repository "owner/webship-site"
When we open the issues of the repository "owner/webship-site"
And I open the issues of the repository "owner/webship-site"
Given I open the issues of the repository "owner/webship-site"
When open the issues of the repository "owner/webship-site"
```

Pattern: `/^(I |we )*open the issues of the repository "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions/when-i-open-the-issues-of-the-repository

### Then the issue list should show "The greeting script says Helo instead of Hello"

Assert that the issue list on screen shows (or does not show) an issue of this title.

```gherkin
Then the issue list should show "The greeting script says Helo instead of Hello"
Then the issue list should not show "Webship test closed"
And the issue list should show "Webship test list"
But the issue list should not show "Webship test gone"
Then the issue list should show "The usage line spells greeting as greting"
```

Pattern: `/^the issue list should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions/then-the-issue-list-should-show

### When I create an issue "Webship test form" in the repository "owner/webship-site"

Make an issue through the form of a new issue, as the session's account (its title, and a description). It goes after the scenario.

```gherkin
When I create an issue "Webship test form" in the repository "owner/webship-site"
When we create an issue "Webship test form"
And I create an issue "Webship test made by hand" in the repository "owner/webship-site"
When I create an issue "Webship test new"
When create an issue "Webship test form"
```

Pattern: `/^(I |we )*create an issue "([^"]*)"(?: in the repository "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions/when-i-create-an-issue-in-the-repository

### When I open the issue "The greeting script says Helo instead of Hello"

Open an issue by its title, in the repository the scenario uses.

```gherkin
When I open the issue "The greeting script says Helo instead of Hello"
When we open the issue "Webship test comment"
And I open the issue "Webship test close"
Given I open the issue "Webship test time"
When open the issue "An issue opened by someone outside the project"
```

Pattern: `/^(I |we )*open the issue "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions/when-i-open-the-issue

### When I add the comment "Checked on the test site" to the issue

Add a comment to the open issue through its comment box, and wait until the issue shows it.

```gherkin
When I add the comment "Checked on the test site" to the issue
When we add the comment "Seen" to the issue
And I add the comment "The fix is on a branch" to the issue
Then I add the comment "Done" to the issue
When add the comment "Checked" to the issue
```

Pattern: `/^(I |we )*add the comment "([^"]*)" to the issue$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions/when-i-add-the-comment-to-the-issue

### Then the issue should show the comment "Checked on the test site"

Assert that the open issue shows a comment that holds the text, written by that account when one is named (its login, or the full name of a handle of the users registry).

```gherkin
Then the issue should show the comment "Checked on the test site"
Then the issue should show the comment "Checked on the test site" by "member"
And the issue should show the comment "The script is in the repository" by "owner"
But the issue should show the comment "Seen"
Then the issue should show the comment "Done" by "Member Test"
```

Pattern: `/^the issue should show the comment "([^"]*)"(?: by "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions/then-the-issue-should-show-the-comment

### When I close the issue

Close or reopen the open issue with its button (Gitea's "Close Issue" and "Reopen Issue", Forgejo's "Close issue" and "Reopen"), and wait until its state says so.

```gherkin
When I close the issue
When I reopen the issue
And we close the issue
Then I reopen the issue
When close the issue
```

Pattern: `/^(I |we )*(close|reopen) the issue$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions/when-i-close-the-issue

### Then the issue should be "open"

Assert the state of the open issue: "open" or "closed".

```gherkin
Then the issue should be "open"
Then the issue should be "closed"
And the issue should be "open"
But the issue should be "closed"
Then the issue should be "Open"
```

Pattern: `/^the issue should be "(open|closed|Open|Closed)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions/then-the-issue-should-be

### When I log "0.5" hours on the issue

Log time spent on the open issue through its time tracker ("Add Time": hours and minutes), and wait until the issue counts it. "0.5" hours are 30 minutes.

```gherkin
When I log "0.5" hours on the issue
When we log "1" hours on the issue
And I log "1.25" hours on the issue
Then I log "0.25" hours on the issue
When log "2" hours on the issue
```

Pattern: `/^(I |we )*log "([0-9]+(?:\.[0-9]+)?)" hours on the issue$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions/when-i-log-hours-on-the-issue

### Then the time spent on the issue should be "30 minutes"

Assert the total time spent on the open issue, as its sidebar says it ("30 minutes", "1 hour 15 minutes").

```gherkin
Then the time spent on the issue should be "30 minutes"
Then the time spent on the issue should be "1 hour"
And the time spent on the issue should be "1 hour 15 minutes"
But the time spent on the issue should be "15 minutes"
Then the time spent on the issue should be "2 hours"
```

Pattern: `/^the time spent on the issue should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions/then-the-time-spent-on-the-issue-should-be

### When I assign the issue to "member"

Assign the open issue to an account through its sidebar (its login, as the list of assignees shows it), and wait until the sidebar shows it.

```gherkin
When I assign the issue to "member"
When we assign the issue to "owner"
And I assign the issue to "member"
Then I assign the issue to "owner"
When assign the issue to "member"
```

Pattern: `/^(I |we )*assign the issue to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions/when-i-assign-the-issue-to

### Then the issue should be assigned to "member"

Assert that the open issue is assigned to an account: its login ("member") or its full name ("Member Test").

```gherkin
Then the issue should be assigned to "member"
Then the issue should be assigned to "Member Test"
And the issue should be assigned to "owner"
But the issue should be assigned to "member"
Then the issue should be assigned to "Owner Test"
```

Pattern: `/^the issue should be assigned to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions/then-the-issue-should-be-assigned-to

### Then the milestone of the issue should be "Sprint 1"

Assert the milestone the open issue is in, as its sidebar shows it.

```gherkin
Then the milestone of the issue should be "Sprint 1"
Then the milestone of the issue should be "Sprint 2"
And the milestone of the issue should be "Sprint 1"
But the milestone of the issue should be "Sprint 1"
Then the milestone of the issue should be "Release 1.0"
```

Pattern: `/^the milestone of the issue should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions/then-the-milestone-of-the-issue-should-be

### Then I should not be able to close the issue

Assert that the open issue offers the session no close button (a reader on someone else's issue).

```gherkin
Then I should not be able to close the issue
Then we should not be able to close the issue
And I should not be able to close the issue
But I should not be able to close the issue
Then should not be able to close the issue
```

Pattern: `/^(I |we )*should not be able to close the issue$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions/then-i-should-not-be-able-to-close-the-issue

### Then I should not be able to assign the issue

Assert that the open issue does not let the session change its assignees (the control is disabled, or not there).

```gherkin
Then I should not be able to assign the issue
Then we should not be able to assign the issue
And I should not be able to assign the issue
But I should not be able to assign the issue
Then should not be able to assign the issue
```

Pattern: `/^(I |we )*should not be able to assign the issue$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions/then-i-should-not-be-able-to-assign-the-issue

### Then I should not be able to log time on the issue

Assert that the open issue offers the session no time tracker (no "Add Time").

```gherkin
Then I should not be able to log time on the issue
Then we should not be able to log time on the issue
And I should not be able to log time on the issue
But I should not be able to log time on the issue
Then should not be able to log time on the issue
```

Pattern: `/^(I |we )*should not be able to log time on the issue$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions/then-i-should-not-be-able-to-log-time-on-the-issue

### When I open the milestones of the repository "owner/webship-site"

Open the milestones of a repository (its open milestones).

```gherkin
When I open the milestones of the repository "owner/webship-site"
When we open the milestones of the repository "owner/webship-site"
And I open the milestones of the repository "owner/webship-site"
Given I open the milestones of the repository "owner/webship-site"
When open the milestones of the repository "owner/webship-site"
```

Pattern: `/^(I |we )*open the milestones of the repository "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions/when-i-open-the-milestones-of-the-repository

### Then the milestones should list "Sprint 1"

Assert that the milestones on screen list (or do not list) a milestone of this name.

```gherkin
Then the milestones should list "Sprint 1"
Then the milestones should not list "Sprint 9"
And the milestones should list "Sprint 1"
But the milestones should not list "Release 0.1"
Then the milestones should list "Sprint 1"
```

Pattern: `/^the milestones should( not)? list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions/then-the-milestones-should-list

### When I open the milestone "Sprint 1" of the repository "owner/webship-site"

Open a milestone of a repository by its name: its page, with its issues.

```gherkin
When I open the milestone "Sprint 1" of the repository "owner/webship-site"
When I open the milestone "Sprint 1"
And we open the milestone "Sprint 1" of the repository "owner/webship-site"
Given I open the milestone "Sprint 1"
When open the milestone "Sprint 1" of the repository "owner/webship-site"
```

Pattern: `/^(I |we )*open the milestone "([^"]*)"(?: of the repository "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions/when-i-open-the-milestone-of-the-repository

### Then the milestone should list the issue "The greeting script says Helo instead of Hello"

Assert that the milestone on screen lists (or does not list) an issue of this title among its open issues.

```gherkin
Then the milestone should list the issue "The greeting script says Helo instead of Hello"
Then the milestone should not list the issue "The usage line spells greeting as greting"
And the milestone should list the issue "Webship test sprint"
But the milestone should not list the issue "Webship test elsewhere"
Then the milestone should list the issue "Webship test sprint"
```

Pattern: `/^the milestone should( not)? list the issue "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions/then-the-milestone-should-list-the-issue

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

Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions/given-i-am-a-logged-in-user-with-the-user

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

Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions/when-i-log-in-with-the-user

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

Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions/when-i-log-in-as-with-the-password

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

Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions/given-i-am-not-logged-in

### When I log out

Log out through the site, the way its account menu does (Gitea's "Sign Out" link, Forgejo's "Sign out" button of the menu's form), and wait until the session is a visitor's.

```gherkin
When I log out
When we log out
And I log out
Then I log out
When log out
```

Pattern: `/^(I |we )*log out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions/when-i-log-out

### Then I should be logged in as "Member Test"

Assert who the session is: the account's login ("member"), or the full name the forge shows for it ("Member Test").

```gherkin
Then I should be logged in as "Member Test"
Then I should be logged in as "member"
Then we should be logged in as "Owner Test"
And I should be logged in as "reader"
Then should be logged in as "Stranger Test"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions/then-i-should-be-logged-in-as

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

Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions/then-i-should-not-be-logged-in

### Then the login should be refused with "Username or password is incorrect."

Assert that the login form refused the last login with a message that holds the text (the forge's error banner, "Username or password is incorrect.").

```gherkin
Then the login should be refused with "Username or password is incorrect."
Then the login should be refused with "incorrect"
And the login should be refused with "Username or password"
But the login should be refused with "Username or password is incorrect."
Then the login should be refused with "password is incorrect"
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions/then-the-login-should-be-refused-with

### When I open the repository "owner/webship-site"

Open a repository's front page, by owner/name.

```gherkin
When I open the repository "owner/webship-site"
When we open the repository "owner/webship-site"
And I open the repository "owner/webship-site"
Given I open the repository "owner/webship-site"
When open the repository "owner/webship-site"
```

Pattern: `/^(I |we )*open the repository "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions/when-i-open-the-repository

### Then I should be refused the repository "owner/webship-site"

Assert that the session may not open a repository: the forge answers 404 ("…not authorized to view it"), as it does for a private repository an account has no access to. Give such a scenario @js-off: the browser logs the 404.

```gherkin
Then I should be refused the repository "owner/webship-site"
Then we should be refused the repository "owner/webship-site"
And I should be refused the repository "owner/webship-site"
But I should be refused the repository "owner/webship-site"
Then should be refused the repository "owner/webship-site"
```

Pattern: `/^(I |we )*should be refused the repository "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gitea-step-definitions/then-i-should-be-refused-the-repository
