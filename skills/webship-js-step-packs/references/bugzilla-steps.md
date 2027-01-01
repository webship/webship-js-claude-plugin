# @webship-js/bugzilla-steps

> Source: @webship-js/bugzilla-steps 2.0.2 (npm, MIT), https://github.com/webship/bugzilla-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given there is a bug "Webship test status" in the product "Webship site"
- Given there is no bug "Webship test new" in the product "Webship site"
- When I file a bug "Webship test new" in the component "Interface"
- When I open the bug "Webship test status"
- When I set the status of the bug to "IN_PROGRESS"
- When I add the comment "Checked on the test site" to the bug
- When I assign the bug to "developer@example.com"
- When I add "owner@example.com" to the CC of the bug
- When I set the keywords of the bug to "export"
- When I make the bug depend on "Attachments larger than 2 MB fail"
- When I keep the bug to the group "Webship insiders"
- When I attach the file "notes.txt" with the description "What I saw" to the bug
- Then the status of the bug should be "IN_PROGRESS"
- Then the bug should show the comment "Checked on the test site" by "Developer Test"
- Then the bug should be assigned to "Developer Test"
- Then the CC list of the bug should include "owner@example.com"
- Then the keywords of the bug should include "export"
- Then the bug should depend on "Attachments larger than 2 MB fail"
- Then the bug should have the attachment "What I saw"
- Then the bug should be kept to the group "Webship insiders"
- Then I should not be able to change the status of the bug
- Then I should be refused the bug "The release checklist of the site"
- When I open the bugs of the product "Webship site"
- When I search for "upload"
- When I open my bugs
- Then the bug list should show "The login page does not keep the email address"
- Then the bug list should be empty
- Given I am a logged in user with the "developer" user
- When I log in with the "developer" user
- When I log in as "developer@example.com" with the password "not-the-right-password"
- Given I am not logged in
- When I log out
- Then I should be logged in as "Developer Test"
- Then I should not be logged in
- Then the login should be refused with "The login or password you entered is not valid"
- Then I should be refused with "Bug Access Denied"

Cucumber step definitions for Bugzilla, the open-source bug tracker, a pack for webship-js (Playwright and Cucumber): logging in and out and its refusal, filing a bug, one bug (its status and resolution through the workflow, its comments, its assignee, CC, keywords, dependencies and attachments), the bug list, the search and My Bugs, and what a reporter, a viewer or a logged-out reader may not do. Test content is made and closed through the site's own JSON-RPC API.

- Install: `npm install --save-dev @webship-js/bugzilla-steps`
- npm: https://www.npmjs.com/package/@webship-js/bugzilla-steps
- Source: https://github.com/webship/bugzilla-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions
- Load it: add `'node_modules/@webship-js/bugzilla-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (36)

### Given there is a bug "Webship test status" in the product "Webship site"

File a bug through the site's JSON-RPC API as the managing account, confirmed, in the product's first component (or the one named); an open one of the summary left by a stopped run is closed first. It is closed again after the scenario.

```gherkin
Given there is a bug "Webship test status" in the product "Webship site"
Given there is a bug "Webship test comment"
And there is a bug "Webship test assignee" in the product "Webship site"
Given there is a bug "Webship test list" in the component "Interface"
Given there is a bug "Webship test kept"
```

Pattern: `/^there is a bug "([^"]*)"(?: in the (product|component) "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/given-there-is-a-bug-in-the-product

### Given there is no bug "Webship test new" in the product "Webship site"

Make sure no open bug of the summary is in the product: one there is closed, as the managing account.

```gherkin
Given there is no bug "Webship test new" in the product "Webship site"
Given there is no bug "Webship test new"
And there is no bug "Webship test filed"
Given there is no bug "Webship test viewer"
Then there is no bug "Webship test new" in the product "Webship site"
```

Pattern: `/^there is no bug "([^"]*)"(?: in the product "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/given-there-is-no-bug-in-the-product

### When I file a bug "Webship test new" in the component "Interface"

File a bug through the site's form ("New"): the component, the summary and the description, then "Submit Bug". With one product the account may file bugs in, the form is that product's; with several, the step's product is chosen. The bug is closed after the scenario.

```gherkin
When I file a bug "Webship test new" in the component "Interface"
When I file a bug "Webship test filed" in the component "Back end" with the description "It does not work."
And we file a bug "Webship test new" in the component "Interface"
When I file a bug "Webship test reporter" in the component "Back end"
When file a bug "Webship test new" in the component "Interface" with the description "Steps to see it."
```

Pattern: `/^(I |we )*file a bug "([^"]*)" in the component "([^"]*)"(?: with the description "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/when-i-file-a-bug-in-the-component

### When I open the bug "Webship test status"

Open a bug by its summary (the open one of the product, else the last closed one).

```gherkin
When I open the bug "Webship test status"
When I open the bug "The login page does not keep the email address"
And we open the bug "Webship test comment"
Given I open the bug "Exported reports have no date"
When open the bug "Webship test assignee"
```

Pattern: `/^(I |we )*open the bug "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/when-i-open-the-bug

### When I set the status of the bug to "IN_PROGRESS"

Set the status of the open bug to one the workflow allows from its status; a closed status takes a resolution ("RESOLVED" with "FIXED"), and is saved with it.

```gherkin
When I set the status of the bug to "IN_PROGRESS"
When I set the status of the bug to "RESOLVED" with the resolution "FIXED"
And we set the status of the bug to "CONFIRMED"
When I set the status of the bug to "VERIFIED"
When I set the status of the bug to "RESOLVED" with the resolution "WONTFIX"
```

Pattern: `/^(I |we )*set the status of the bug to "([^"]*)"(?: with the resolution "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/when-i-set-the-status-of-the-bug-to

### When I add the comment "Checked on the test site" to the bug

Add a comment to the open bug ("Additional Comments", then "Save Changes").

```gherkin
When I add the comment "Checked on the test site" to the bug
When I add the comment "It happens in every browser" to the bug
And we add the comment "Seen again today" to the bug
When I add the comment "Fixed in the export" to the bug
When add the comment "A comment" to the bug
```

Pattern: `/^(I |we )*add the comment "([^"]*)" to the bug$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/when-i-add-the-comment-to-the-bug

### When I assign the bug to "developer@example.com"

Assign the open bug to an account, by its login (its email address), through the Assignee's "(edit)".

```gherkin
When I assign the bug to "developer@example.com"
When I assign the bug to "owner@example.com"
And we assign the bug to "developer@example.com"
When I assign the bug to "reporter@example.com"
When assign the bug to "owner@example.com"
```

Pattern: `/^(I |we )*assign the bug to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/when-i-assign-the-bug-to

### When I add "owner@example.com" to the CC of the bug

Add an account to the CC list of the open bug, by its login.

```gherkin
When I add "owner@example.com" to the CC of the bug
When I add "reporter@example.com" to the CC of the bug
And we add "developer@example.com" to the CC of the bug
When I add "viewer@example.com" to the CC of the bug
When add "owner@example.com" to the CC of the bug
```

Pattern: `/^(I |we )*add "([^"]*)" to the CC of the bug$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/when-i-add-to-the-cc-of-the-bug

### When I set the keywords of the bug to "export"

Set the keywords of the open bug (the site's keywords, separated by commas).

```gherkin
When I set the keywords of the bug to "export"
When I set the keywords of the bug to "login, export"
And we set the keywords of the bug to "login"
When I set the keywords of the bug to ""
When set the keywords of the bug to "export"
```

Pattern: `/^(I |we )*set the keywords of the bug to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/when-i-set-the-keywords-of-the-bug-to

### When I make the bug depend on "Attachments larger than 2 MB fail"

Make the open bug depend on another bug, by its summary.

```gherkin
When I make the bug depend on "Attachments larger than 2 MB fail"
When I make the bug depend on "Webship test first"
And we make the bug depend on "Exported reports have no date"
When I make the bug depend on "Webship test blocker"
When make the bug depend on "Attachments larger than 2 MB fail"
```

Pattern: `/^(I |we )*make the bug depend on "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/when-i-make-the-bug-depend-on

### When I keep the bug to the group "Webship insiders"

Keep the open bug to a group of the product (its box under "Only users in at least one of the selected groups can view this bug"), or open it to everyone again.

```gherkin
When I keep the bug to the group "Webship insiders"
When I open the bug to everyone from the group "Webship insiders"
And we keep the bug to the group "Webship insiders"
When I keep the bug to the group "Webship insiders"
When open the bug to everyone from the group "Webship insiders"
```

Pattern: `/^(I |we )*(keep the bug to|open the bug to everyone from) the group "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/when-i-keep-the-bug-to-the-group

### When I attach the file "notes.txt" with the description "What I saw" to the bug

Attach a small text file to the open bug ("Add an attachment"), with its description.

```gherkin
When I attach the file "notes.txt" with the description "What I saw" to the bug
When I attach the file "steps.txt" with the description "The steps" to the bug
And we attach the file "log.txt" with the description "The log" to the bug
When I attach the file "webship-test.txt" with the description "A test file" to the bug
When attach the file "notes.txt" with the description "Notes" to the bug
```

Pattern: `/^(I |we )*attach the file "([^"]*)" with the description "([^"]*)" to the bug$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/when-i-attach-the-file-with-the-description-to-the-bug

### Then the status of the bug should be "IN_PROGRESS"

Assert the status of the open bug, with its resolution when it has one ("RESOLVED FIXED").

```gherkin
Then the status of the bug should be "IN_PROGRESS"
Then the status of the bug should be "RESOLVED FIXED"
And the status of the bug should be "UNCONFIRMED"
Then the status of the bug should be "CONFIRMED"
Then the status of the bug should be "VERIFIED FIXED"
```

Pattern: `/^the status of the bug should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/then-the-status-of-the-bug-should-be

### Then the bug should show the comment "Checked on the test site" by "Developer Test"

Assert that the open bug shows a comment that holds the text, by the account of that real name.

```gherkin
Then the bug should show the comment "Checked on the test site" by "Developer Test"
Then the bug should show the comment "Reproduced" by "Developer Test"
And the bug should show the comment "It happens in every browser" by "Reporter Test"
Then the bug should show the comment "Fixed with a larger upload limit" by "Developer Test"
Then the bug should show the comment "Seen again" by "Owner Test"
```

Pattern: `/^the bug should show the comment "([^"]*)" by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/then-the-bug-should-show-the-comment-by

### Then the bug should be assigned to "Developer Test"

Assert the assignee of the open bug, by the real name the page shows (or the login of an account with none).

```gherkin
Then the bug should be assigned to "Developer Test"
Then the bug should be assigned to "Owner Test"
And the bug should be assigned to "Developer Test"
Then the bug should be assigned to "Reporter Test"
Then the bug should be assigned to "Owner Test"
```

Pattern: `/^the bug should be assigned to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/then-the-bug-should-be-assigned-to

### Then the CC list of the bug should include "owner@example.com"

Assert that an account is in the CC list of the open bug, by its login.

```gherkin
Then the CC list of the bug should include "owner@example.com"
Then the CC list of the bug should include "reporter@example.com"
And the CC list of the bug should include "developer@example.com"
Then the CC list of the bug should include "viewer@example.com"
Then the CC list of the bug should include "owner@example.com"
```

Pattern: `/^the CC list of the bug should include "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/then-the-cc-list-of-the-bug-should-include

### Then the keywords of the bug should include "export"

Assert the keywords of the open bug hold a keyword.

```gherkin
Then the keywords of the bug should include "export"
Then the keywords of the bug should include "login"
And the keywords of the bug should include "export"
Then the keywords of the bug should include "login"
Then the keywords of the bug should include "export"
```

Pattern: `/^the keywords of the bug should include "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/then-the-keywords-of-the-bug-should-include

### Then the bug should depend on "Attachments larger than 2 MB fail"

Assert that the open bug depends on another, by its summary.

```gherkin
Then the bug should depend on "Attachments larger than 2 MB fail"
Then the bug should depend on "Webship test first"
And the bug should depend on "Exported reports have no date"
Then the bug should depend on "Webship test blocker"
Then the bug should depend on "Attachments larger than 2 MB fail"
```

Pattern: `/^the bug should depend on "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/then-the-bug-should-depend-on

### Then the bug should have the attachment "What I saw"

Assert that the open bug lists an attachment of that description.

```gherkin
Then the bug should have the attachment "What I saw"
Then the bug should have the attachment "The error the upload ends with"
And the bug should have the attachment "The steps"
Then the bug should have the attachment "A test file"
Then the bug should have the attachment "Notes"
```

Pattern: `/^the bug should have the attachment "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/then-the-bug-should-have-the-attachment

### Then the bug should be kept to the group "Webship insiders"

Assert that the open bug is kept to a group (its box checked), or open to everyone ("should not be kept").

```gherkin
Then the bug should be kept to the group "Webship insiders"
Then the bug should not be kept to the group "Webship insiders"
And the bug should be kept to the group "Webship insiders"
But the bug should not be kept to the group "Webship insiders"
Then the bug should be kept to the group "Webship insiders"
```

Pattern: `/^the bug should( not)? be kept to the group "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/then-the-bug-should-be-kept-to-the-group

### Then I should not be able to change the status of the bug

Assert that the session may not change the status of the open bug (the page offers it no status list), as a reporter on someone else's bug or a viewer.

```gherkin
Then I should not be able to change the status of the bug
Then we should not be able to change the status of the bug
And I should not be able to change the status of the bug
But I should not be able to change the status of the bug
Then should not be able to change the status of the bug
```

Pattern: `/^(I |we )*should not be able to change the status of the bug$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/then-i-should-not-be-able-to-change-the-status-of-the-bug

### Then I should be refused the bug "The release checklist of the site"

Open a bug by its summary and assert that the site refuses it to the session ("Bug Access Denied"): a bug kept to a group the account is not in. The bug is found as the managing account.

```gherkin
Then I should be refused the bug "The release checklist of the site"
Then we should be refused the bug "Webship test kept"
And I should be refused the bug "The release checklist of the site"
But I should be refused the bug "Webship test kept"
Then should be refused the bug "The release checklist of the site"
```

Pattern: `/^(I |we )*should be refused the bug "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/then-i-should-be-refused-the-bug

### When I open the bugs of the product "Webship site"

Open the list of the open bugs of a product (the step's, else the one of cucumber.js).

```gherkin
When I open the bugs of the product "Webship site"
When I open the bugs of the product
And we open the bugs of the product "Webship site"
Given I open the bugs of the product "Webship site"
When open the bugs of the product
```

Pattern: `/^(I |we )*open the bugs of the product(?: "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/when-i-open-the-bugs-of-the-product

### When I search for "upload"

Search for words with the quick search of the front page (the open bugs whose summary or comments hold them).

```gherkin
When I search for "upload"
When I search for "email address"
And we search for "export"
When I search for "nothing matches this"
When search for "upload"
```

Pattern: `/^(I |we )*search for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/when-i-search-for

### When I open my bugs

Open My Bugs: the open bugs the session's account reported or is assigned (the link of the site's footer).

```gherkin
When I open my bugs
When we open my bugs
And I open my bugs
Given I open my bugs
When open my bugs
```

Pattern: `/^(I |we )*open my bugs$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/when-i-open-my-bugs

### Then the bug list should show "The login page does not keep the email address"

Assert the bug list on screen (a product's, a search's, My Bugs) shows a bug by its summary, or does not.

```gherkin
Then the bug list should show "The login page does not keep the email address"
Then the bug list should not show "The release checklist of the site"
And the bug list should show "Webship test list"
But the bug list should not show "Webship test list"
Then the bug list should show "Exported reports have no date"
```

Pattern: `/^the bug list should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/then-the-bug-list-should-show

### Then the bug list should be empty

Assert the bug list on screen found no bug ("Zarro Boogs found.").

```gherkin
Then the bug list should be empty
And the bug list should be empty
Then the bug list should be empty
But the bug list should be empty
Then the bug list should be empty
```

Pattern: `/^the bug list should be empty$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/then-the-bug-list-should-be-empty

### Given I am a logged in user with the "developer" user

Log in with an account of the users registry in cucumber.js (`worldParameters.users`), by its handle, and make sure the session is that account's. An account that is already logged in is kept. The first time in a run the account goes through the login form; after that its session is put back, so switching accounts inside a scenario is quick.

```gherkin
Given I am a logged in user with the "developer" user
Given I am a logged in user with the "owner" user
Given we are a logged in user with the "reporter" user
And I am a logged in user with the "viewer" user
When I am a logged in user with the "developer" user
```

Pattern: `/^(I am|we are) a logged in user with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/given-i-am-a-logged-in-user-with-the-user

### When I log in with the "developer" user

Log in through the form with the login and the password of an account of the users registry, without the checks of "I am a logged in user with the … user": the step to use when the scenario is about the login itself. Follow it with a step that says what should happen.

```gherkin
When I log in with the "developer" user
When I log in with the "owner" user
When we log in with the "reporter" user
And I log in with the "viewer" user
When log in with the "developer" user
```

Pattern: `/^(I |we )*log in with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/when-i-log-in-with-the-user

### When I log in as "developer@example.com" with the password "not-the-right-password"

Fill in the login form with a login (an email address) and a password as typed in the step, and submit it. It asserts nothing: follow it with a step that says what should happen (logged in, or the login refused). For the accounts of the registry use "I am a logged in user with the … user".

```gherkin
When I log in as "developer@example.com" with the password "not-the-right-password"
When I log in as "nobody@example.com" with the password "whatever"
When we log in as "reporter@example.com" with the password "wrong"
And I log in as "owner@example.com" with the password "wrong-password"
When I log in as "viewer@example.com" with the password "x"
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/when-i-log-in-as-with-the-password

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

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/given-i-am-not-logged-in

### When I log out

Log out through the site's header ("Log out"), and wait until the session is a visitor's.

```gherkin
When I log out
When we log out
And I log out
Then I log out
When log out
```

Pattern: `/^(I |we )*log out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/when-i-log-out

### Then I should be logged in as "Developer Test"

Assert who the session is: the real name the site shows for the account ("Developer Test"), or its login ("developer@example.com").

```gherkin
Then I should be logged in as "Developer Test"
Then I should be logged in as "developer@example.com"
Then we should be logged in as "Owner Test"
And I should be logged in as "reporter@example.com"
Then should be logged in as "Viewer Test"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/then-i-should-be-logged-in-as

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

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/then-i-should-not-be-logged-in

### Then the login should be refused with "The login or password you entered is not valid"

Assert that the login form refused the last login with a message that holds the text (the site's error page, "The login or password you entered is not valid.").

```gherkin
Then the login should be refused with "The login or password you entered is not valid"
Then the login should be refused with "not valid"
And the login should be refused with "login or password"
But the login should be refused with "is not valid"
Then the login should be refused with "The login or password"
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/then-the-login-should-be-refused-with

### Then I should be refused with "Bug Access Denied"

Assert that the site refused the last page or action with its refusal of that title ("Bug Access Denied", "No Products", "Product Edit Access Denied", "Authorization Required", "Invalid Login Or Password").

```gherkin
Then I should be refused with "Bug Access Denied"
Then I should be refused with "No Products"
And I should be refused with "Product Edit Access Denied"
Then we should be refused with "Authorization Required"
Then should be refused with "Invalid Login Or Password"
```

Pattern: `/^(I |we )*should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bugzilla-step-definitions/then-i-should-be-refused-with
