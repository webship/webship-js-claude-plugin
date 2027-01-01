# @webship-js/mantisbt-steps

> Source: @webship-js/mantisbt-steps 2.0.2 (npm, MIT), https://github.com/webship/mantisbt-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given there is an issue "Webship test login" in the project "Webship site"
- Given there is no issue "Webship test login" in the project "Webship site"
- When I report the issue "Webship test report"
- When I open the issue "The login page does not keep the username"
- When I add the note "Checked on the test site" to the issue
- Then the issue should show the note "Checked on the test site"
- When I change the status of the issue to "acknowledged"
- When I resolve the issue as "fixed"
- When I close the issue
- Then the issue should have the status "resolved"
- When I assign the issue to "developer"
- Then the issue should be assigned to "developer"
- When I attach the tag "login" to the issue
- Then the issue should have the tag "login"
- When I attach the file "tests/fixtures/upload.txt" to the issue
- Then the issue should list the file "upload.txt"
- When I relate the issue to "Attachments larger than 2 MB fail" as "related to"
- Then the issue should be related to "Attachments larger than 2 MB fail"
- When I monitor the issue
- Then the issue should be monitored by "developer"
- Then the issue should be reported by "reporter"
- Then I should not be able to change the status of the issue
- Then I should not be able to report an issue
- Given I am a logged in user with the "developer" user
- When I log in with the "developer" user
- When I log in as "developer" with the password "not-the-right-password"
- Given I am not logged in
- When I log out
- Then I should be logged in as "Developer Test"
- Then I should not be logged in
- Then the login should be refused with "Your account may be disabled or blocked"
- When I open the project "Webship site"
- Then I should be refused the page "/manage_overview_page.php"
- When I open the issue list of the project "Webship site"
- When I search the issue list for "username"
- Then the issue list should show "The login page does not keep the username"
- Then My View should list "The login page does not keep the username" in "Assigned to Me"
- Then the change log of the version "1.0" should list "Attachments larger than 2 MB fail"
- Then the summary should count at least 1 issue "resolved"

Cucumber step definitions for MantisBT, the open-source issue tracker, a pack for webship-js (Playwright and Cucumber): logging in and out, reporting an issue in a category, one issue with its notes, tags, assignee, status from new to closed and reopened, files, relationships and monitors, the issue list and its search, My View, the change log, the roadmap and the summary, and what a viewer or a reporter may not do.

- Install: `npm install --save-dev @webship-js/mantisbt-steps`
- npm: https://www.npmjs.com/package/@webship-js/mantisbt-steps
- Source: https://github.com/webship/mantisbt-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions
- Load it: add `'node_modules/@webship-js/mantisbt-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (39)

### Given there is an issue "Webship test login" in the project "Webship site"

There is an issue with this summary in the project (the default one when none is named): one is made, as the managing account, in the category General, when there is none; one the scenario made goes after it.

```gherkin
Given there is an issue "Webship test login" in the project "Webship site"
Given there is an issue "Webship test export"
And there is an issue "Webship test login" in the project "Webship site"
And there is an issue "Webship test export"
Given there is an issue "Webship test notes" in the project "Webship site"
```

Pattern: `/^there is an issue "([^"]*)"(?: in the project "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/given-there-is-an-issue-in-the-project

### Given there is no issue "Webship test login" in the project "Webship site"

There is no issue with this summary in the project: one that is there is removed for good, as the managing account.

```gherkin
Given there is no issue "Webship test login" in the project "Webship site"
Given there is no issue "Webship test export"
And there is no issue "Webship test login" in the project "Webship site"
And there is no issue "Webship test export"
Given there is no issue "Webship test notes" in the project "Webship site"
```

Pattern: `/^there is no issue "([^"]*)"(?: in the project "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/given-there-is-no-issue-in-the-project

### When I report the issue "Webship test report"

Report an issue through the site's Report Issue page, in a category (General when none is named): its summary and a description. The issue goes after the scenario; the issue's page opens.

```gherkin
When I report the issue "Webship test report"
When report the issue "Webship test report" in the category "Interface"
And I report the issue "Webship test report"
And report the issue "Webship test report" in the category "Back end"
When we report the issue "Webship test report"
```

Pattern: `/^(I |we )*report the issue "([^"]*)"(?: in the category "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/when-i-report-the-issue

### When I open the issue "The login page does not keep the username"

Open an issue on its own page, by its summary or its number ("#1"), in the scenario's project (else the default one).

```gherkin
When I open the issue "The login page does not keep the username"
When open the issue "#1"
And I open the issue "Webship test login"
And open the issue "0000003"
When we open the issue "Exported reports have no date"
```

Pattern: `/^(I |we )*open the issue "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/when-i-open-the-issue

### When I add the note "Checked on the test site" to the issue

Add a note to the open issue, from its page's Add Note.

```gherkin
When I add the note "Checked on the test site" to the issue
When add the note "Reproduced on the second try" to the issue
And I add the note "Checked on the test site" to the issue
And add the note "Reproduced on the second try" to the issue
When we add the note "Checked on the test site" to the issue
```

Pattern: `/^(I |we )*add the note "([^"]*)" to the issue$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/when-i-add-the-note-to-the-issue

### Then the issue should show the note "Checked on the test site"

The open issue shows a note with this text, by this person when one is named: their username or their real name (the site's REST API says who wrote it; the page shows the username unless the site shows real names).

```gherkin
Then the issue should show the note "Checked on the test site"
Then the issue should show the note "Checked on the test site" by "developer"
And the issue should show the note "Reproduced on the second try"
And the issue should show the note "Reproduced on the second try" by "Reporter Test"
Then the issue should show the note "Fixed with a larger upload limit." by "developer"
```

Pattern: `/^the issue should show the note "([^"]*)"(?: by "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/then-the-issue-should-show-the-note

### When I change the status of the issue to "acknowledged"

Change the status of the open issue from its page's "Change Status To:": resolved and closed take the resolution "fixed" (or the one a later step sets).

```gherkin
When I change the status of the issue to "acknowledged"
When change the status of the issue to "resolved"
And I change the status of the issue to "assigned"
And change the status of the issue to "closed"
When we change the status of the issue to "confirmed"
```

Pattern: `/^(I |we )*change the status of the issue to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/when-i-change-the-status-of-the-issue-to

### When I resolve the issue as "fixed"

Resolve the open issue with a resolution ("fixed", "unable to reproduce", "not fixable", "duplicate", "no change required", "suspended", "won't fix").

```gherkin
When I resolve the issue as "fixed"
When resolve the issue as "unable to reproduce"
And I resolve the issue as "fixed"
And resolve the issue as "no change required"
When we resolve the issue as "fixed"
```

Pattern: `/^(I |we )*resolve the issue as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/when-i-resolve-the-issue-as

### When I close the issue

Close the open issue (its "Change Status To:" closed, or its Close button once it is resolved; the resolution fixed), or reopen it (its Reopen, to feedback).

```gherkin
When I close the issue
When reopen the issue
And I close the issue
And reopen the issue
When we close the issue
```

Pattern: `/^(I |we )*(close|reopen) the issue$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/when-i-close-the-issue

### Then the issue should have the status "resolved"

The open issue has this status, and this resolution when one is named, on its page and in the site's REST API.

```gherkin
Then the issue should have the status "resolved"
Then the issue should have the status "resolved" and the resolution "fixed"
And the issue should have the status "acknowledged"
And the issue should have the status "closed" and the resolution "fixed"
Then the issue should have the status "new"
```

Pattern: `/^the issue should have the status "([^"]*)"(?: and the resolution "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/then-the-issue-should-have-the-status

### When I assign the issue to "developer"

Assign the open issue to someone from its page's "Assign To:" (their username, as the list shows it, or "[Myself]").

```gherkin
When I assign the issue to "developer"
When assign the issue to "manager"
And I assign the issue to "developer"
And assign the issue to "[Myself]"
When we assign the issue to "developer"
```

Pattern: `/^(I |we )*assign the issue to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/when-i-assign-the-issue-to

### Then the issue should be assigned to "developer"

The open issue is assigned to this person (their username, or their real name in the site's REST API).

```gherkin
Then the issue should be assigned to "developer"
Then the issue should be assigned to "Developer Test"
And the issue should be assigned to "manager"
And the issue should be assigned to "Manager Test"
Then the issue should be assigned to "developer"
```

Pattern: `/^the issue should be assigned to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/then-the-issue-should-be-assigned-to

### When I attach the tag "login" to the issue

Attach a tag to the open issue from its page's Attach Tags.

```gherkin
When I attach the tag "login" to the issue
When attach the tag "export" to the issue
And I attach the tag "login" to the issue
And attach the tag "webship-test" to the issue
When we attach the tag "login" to the issue
```

Pattern: `/^(I |we )*attach the tag "([^"]*)" to the issue$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/when-i-attach-the-tag-to-the-issue

### Then the issue should have the tag "login"

The open issue has this tag.

```gherkin
Then the issue should have the tag "login"
Then the issue should have the tag "export"
And the issue should have the tag "login"
And the issue should have the tag "webship-test"
Then the issue should have the tag "login"
```

Pattern: `/^the issue should have the tag "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/then-the-issue-should-have-the-tag

### When I attach the file "tests/fixtures/upload.txt" to the issue

Attach a file to the open issue with a note (the page's Add Note takes files: its upload box, then Add Note), a file of the project by its path from where the suite runs, or an absolute path.

```gherkin
When I attach the file "tests/fixtures/upload.txt" to the issue
When attach the file "tests/fixtures/upload.txt" to the issue
And I attach the file "tests/fixtures/upload.txt" to the issue
And attach the file "tests/fixtures/upload.txt" to the issue
When we attach the file "tests/fixtures/upload.txt" to the issue
```

Pattern: `/^(I |we )*attach the file "([^"]*)" to the issue$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/when-i-attach-the-file-to-the-issue

### Then the issue should list the file "upload.txt"

The open issue lists a file of this name, in the site's REST API too.

```gherkin
Then the issue should list the file "upload.txt"
Then the issue should list the file "upload-error.txt"
And the issue should list the file "upload.txt"
And the issue should list the file "upload-error.txt"
Then the issue should list the file "upload.txt"
```

Pattern: `/^the issue should list the file "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/then-the-issue-should-list-the-file

### When I relate the issue to "Attachments larger than 2 MB fail" as "related to"

Relate the open issue to another issue, by its summary or number, from its page's Relationships: "related to", "duplicate of", "has duplicate", "parent of", "child of".

```gherkin
When I relate the issue to "Attachments larger than 2 MB fail" as "related to"
When relate the issue to "#3" as "child of"
And I relate the issue to "Webship test login" as "duplicate of"
And relate the issue to "#1" as "related to"
When we relate the issue to "Attachments larger than 2 MB fail" as "parent of"
```

Pattern: `/^(I |we )*relate the issue to "([^"]*)" as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/when-i-relate-the-issue-to-as

### Then the issue should be related to "Attachments larger than 2 MB fail"

The open issue is related to another issue (by its summary or number), as this relationship when one is named.

```gherkin
Then the issue should be related to "Attachments larger than 2 MB fail"
Then the issue should be related to "#3" as "child of"
And the issue should be related to "Webship test login"
And the issue should be related to "#1" as "related to"
Then the issue should be related to "Attachments larger than 2 MB fail" as "related to"
```

Pattern: `/^the issue should be related to "([^"]*)"(?: as "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/then-the-issue-should-be-related-to

### When I monitor the issue

Monitor the open issue from its page's Monitor: the account gets its mail.

```gherkin
When I monitor the issue
When monitor the issue
And I monitor the issue
And monitor the issue
When we monitor the issue
```

Pattern: `/^(I |we )*monitor the issue$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/when-i-monitor-the-issue

### Then the issue should be monitored by "developer"

The open issue is monitored by this person (their username or real name).

```gherkin
Then the issue should be monitored by "developer"
Then the issue should be monitored by "Reporter Test"
And the issue should be monitored by "developer"
And the issue should be monitored by "Reporter Test"
Then the issue should be monitored by "manager"
```

Pattern: `/^the issue should be monitored by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/then-the-issue-should-be-monitored-by

### Then the issue should be reported by "reporter"

The open issue was reported by this person (their username or real name).

```gherkin
Then the issue should be reported by "reporter"
Then the issue should be reported by "Reporter Test"
And the issue should be reported by "manager"
And the issue should be reported by "Updater Test"
Then the issue should be reported by "reporter"
```

Pattern: `/^the issue should be reported by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/then-the-issue-should-be-reported-by

### Then I should not be able to change the status of the issue

What the open issue does not let this account do: change its status (no "Change Status To:"), add a note (no Add Note), or assign it (no "Assign To:").

```gherkin
Then I should not be able to change the status of the issue
Then should not be able to add a note to the issue
And I should not be able to assign the issue
And should not be able to change the status of the issue
Then we should not be able to add a note to the issue
```

Pattern: `/^(I |we )*should not be able to (change the status of the issue|add a note to the issue|assign the issue)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/then-i-should-not-be-able-to-change-the-status-of-the-issue

### Then I should not be able to report an issue

What the account may not do anywhere in the project: report an issue (its Report Issue page answers "Access Denied", and the menu has no Report Issue).

```gherkin
Then I should not be able to report an issue
Then should not be able to report an issue
And I should not be able to report an issue
And should not be able to report an issue
Then we should not be able to report an issue
```

Pattern: `/^(I |we )*should not be able to report an issue$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/then-i-should-not-be-able-to-report-an-issue

### Given I am a logged in user with the "developer" user

Log in as an account of the users registry (cucumber.js, worldParameters.users), or keep its session when it is the browser's already.

```gherkin
Given I am a logged in user with the "developer" user
Given we are a logged in user with the "manager" user
And I am a logged in user with the "reporter" user
And we are a logged in user with the "viewer" user
Given we are a logged in user with the "updater" user
```

Pattern: `/^(I am|we are) a logged in user with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/given-i-am-a-logged-in-user-with-the-user

### When I log in with the "developer" user

Log in through the forms as an account of the users registry: a new session, whatever the browser held.

```gherkin
When I log in with the "developer" user
When log in with the "viewer" user
And I log in with the "reporter" user
And log in with the "manager" user
When we log in with the "updater" user
```

Pattern: `/^(I |we )*log in with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/when-i-log-in-with-the-user

### When I log in as "developer" with the password "not-the-right-password"

Log in through the forms with a username and a password that need not be right: the step asserts nothing, a refusal is read by the steps after it.

```gherkin
When I log in as "developer" with the password "not-the-right-password"
When log in as "nobody" with the password "dD.123123ddd"
And I log in as "reporter" with the password "not-the-right-password"
And log in as "nobody" with the password "dD.123123ddd"
When we log in as "developer" with the password "not-the-right-password"
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/when-i-log-in-as-with-the-password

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

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/given-i-am-not-logged-in

### When I log out

Log out from the user menu (the person's name, top right): its Logout.

```gherkin
When I log out
When log out
And I log out
And log out
When we log out
```

Pattern: `/^(I |we )*log out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/when-i-log-out

### Then I should be logged in as "Developer Test"

The session is this account's: its real name ("Developer Test") or its username.

```gherkin
Then I should be logged in as "Developer Test"
Then should be logged in as "reporter"
And I should be logged in as "Manager Test"
And should be logged in as "viewer"
Then we should be logged in as "Updater Test"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/then-i-should-be-logged-in-as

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

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/then-i-should-not-be-logged-in

### Then the login should be refused with "Your account may be disabled or blocked"

The login was refused with the site's message.

```gherkin
Then the login should be refused with "Your account may be disabled or blocked"
Then the login should be refused with "the username/password you entered is incorrect"
And the login should be refused with "Your account may be disabled or blocked"
And the login should be refused with "incorrect"
Then the login should be refused with "disabled or blocked"
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/then-the-login-should-be-refused-with

### When I open the project "Webship site"

Make a project the current one (set_project.php, as the project menu does), and wait for the site to hold it: its cookie. With one project the site shows no project menu.

```gherkin
When I open the project "Webship site"
When open the project "Webship site"
And I open the project "Webship site"
And open the project "Webship site"
When we open the project "Webship site"
```

Pattern: `/^(I |we )*open the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/when-i-open-the-project

### Then I should be refused the page "/manage_overview_page.php"

A page the account may not open: the site answers it with its "Access Denied".

```gherkin
Then I should be refused the page "/manage_overview_page.php"
Then should be refused the page "/bug_report_page.php"
And I should be refused the page "/manage_user_page.php"
And should be refused the page "/manage_user_page.php"
Then we should be refused the page "/manage_overview_page.php"
```

Pattern: `/^(I |we )*should be refused the page "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/then-i-should-be-refused-the-page

### When I open the issue list of the project "Webship site"

Open the issue list (View Issues) of a project (the scenario's, else the default one).

```gherkin
When I open the issue list of the project "Webship site"
When open the issue list
And I open the issue list of the project "Webship site"
And open the issue list
When we open the issue list of the project "Webship site"
```

Pattern: `/^(I |we )*open the issue list(?: of the project "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/when-i-open-the-issue-list-of-the-project

### When I search the issue list for "username"

Search the open issue list for words (its search box): the list keeps the issues that have them.

```gherkin
When I search the issue list for "username"
When search the issue list for "export"
And I search the issue list for "username"
And search the issue list for "Webship test"
When we search the issue list for "upload"
```

Pattern: `/^(I |we )*search the issue list for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/when-i-search-the-issue-list-for

### Then the issue list should show "The login page does not keep the username"

The open issue list shows (or does not show) an issue with this summary.

```gherkin
Then the issue list should show "The login page does not keep the username"
Then the issue list should not show "The upload error page has no way back"
And the issue list should show "Webship test login"
And the issue list should not show "Exported reports have no date"
Then the issue list should show "Exported reports have no date"
```

Pattern: `/^the issue list should (not )?show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/then-the-issue-list-should-show

### Then My View should list "The login page does not keep the username" in "Assigned to Me"

My View's box shows (or does not show) an issue with this summary: "Assigned to Me", "Unassigned", "Reported by Me", "Resolved", "Recently Modified", "Monitored by Me".

```gherkin
Then My View should list "The login page does not keep the username" in "Assigned to Me"
Then My View should not list "Exported reports have no date" in "Assigned to Me"
And My View should list "Webship test login" in "Reported by Me"
And My View should list "Exported reports have no date" in "Unassigned"
Then My View should list "Attachments larger than 2 MB fail" in "Resolved"
```

Pattern: `/^My View should (not )?list "([^"]*)" in "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/then-my-view-should-list-in

### Then the change log of the version "1.0" should list "Attachments larger than 2 MB fail"

The change log (or the roadmap) of a version lists (or does not list) an issue with this summary: the change log lists under a released version the issues fixed in it; the roadmap, under a version, those that target it.

```gherkin
Then the change log of the version "1.0" should list "Attachments larger than 2 MB fail"
Then the roadmap of the version "1.1" should list "The login page does not keep the username"
And the change log of the version "1.0" should not list "Exported reports have no date"
And the roadmap of the version "1.0" should list "The upload error page has no way back"
Then the change log of the version "1.0" should list "The upload error page has no way back"
```

Pattern: `/^the (change log|roadmap) of the version "([^"]*)" should (not )?list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/then-the-change-log-of-the-version-should-list

### Then the summary should count at least 1 issue "resolved"

The current project's Summary page (a manager and above) counts at least this many issues in a status: the column "total" of the status's row in its table "By Status".

```gherkin
Then the summary should count at least 1 issue "resolved"
Then the summary should count at least 2 issues "new"
And the summary should count at least 1 issue "closed"
And the summary should count at least 1 issue "assigned"
Then the summary should count at least 1 issue "acknowledged"
```

Pattern: `/^the summary should count at least (\d+) issues? "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mantisbt-step-definitions/then-the-summary-should-count-at-least-1-issue
