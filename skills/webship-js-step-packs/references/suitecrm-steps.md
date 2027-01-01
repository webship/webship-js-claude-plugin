# @webship-js/suitecrm-steps

> Source: @webship-js/suitecrm-steps 2.0.3 (npm, MIT), https://github.com/webship/suitecrm-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given there is a case "Webship test update"
- Given there is no case "Webship test new"
- When I create a case "Webship test made"
- When I open the case "Webship test update"
- When I post the update "Checked on the test site" on the case
- When I set the status of the case to "Pending Input"
- When I assign the case to "Owner Test"
- Then the status of the case should be "New"
- Then the case should be assigned to "Owner Test"
- Then the case should show the update "Checked on the test site" by "Developer Test"
- Then I should not be able to change the case
- Then I should be refused the case "The release checklist of the site"
- When I open the case list
- When I search the cases for "Export"
- Then the case list should show "Exported reports have no date"
- Then the case list should be empty
- Given I am a logged in user with the "developer" user
- When I log in with the "developer" user
- When I log in as "developer" with the password "not-the-right-password"
- Given I am not logged in
- When I log out
- Then I should be logged in as "Developer Test"
- Then I should not be logged in
- Then the login should be refused with "Login credentials incorrect, please try again."

Cucumber step definitions for SuiteCRM, the open-source CRM, a pack for webship-js (Playwright and Cucumber): logging in and its refusal, the cases, one case with its updates, status and assignee, the list and the search, and what a user outside a security group or role may not see or do.

- Install: `npm install --save-dev @webship-js/suitecrm-steps`
- npm: https://www.npmjs.com/package/@webship-js/suitecrm-steps
- Source: https://github.com/webship/suitecrm-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/suitecrm-step-definitions
- Load it: add `'node_modules/@webship-js/suitecrm-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (24)

### Given there is a case "Webship test update"

Make a case as the managing user through the site's REST API: status New, nobody assigned, for the account of cucumber.js. The site puts it in the security groups of its maker and of its account. A case of the name a stopped run left goes first. It goes after the scenario.

```gherkin
Given there is a case "Webship test update"
Given there is a case "Webship test status"
And there is a case "Webship test work"
Given there is a case "Webship test list"
Given there is a case "Webship test viewer"
```

Pattern: `/^there is a case "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/suitecrm-step-definitions/given-there-is-a-case

### Given there is no case "Webship test new"

Make sure there is no case of the name: one there is removed, as the managing user.

```gherkin
Given there is no case "Webship test new"
Given there is no case "Webship test made"
And there is no case "Webship test new"
Then there is no case "Webship test new"
Given there is no case "Webship test made"
```

Pattern: `/^there is no case "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/suitecrm-step-definitions/given-there-is-no-case

### When I create a case "Webship test made"

Create a case as the session's user through the site's form (Cases, Create): its subject, the account of cucumber.js (the site asks every case for one) and, when the step gives one, its description. It goes after the scenario.

```gherkin
When I create a case "Webship test made"
When I create a case "Webship test made" with the description "The page title shows the old name."
And we create a case "Webship test made"
When I create a case "Webship test made" with the description "Seen on the test site."
When create a case "Webship test made"
```

Pattern: `/^(I |we )*create a case "([^"]*)"(?: with the description "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/suitecrm-step-definitions/when-i-create-a-case

### When I open the case "Webship test update"

Open a case by its subject (found by the managing user).

```gherkin
When I open the case "Webship test update"
When I open the case "The login page does not keep the user name"
And we open the case "Exported reports have no date"
Given I open the case "Webship test status"
When open the case "The upload error page has no way back"
```

Pattern: `/^(I |we )*open the case "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/suitecrm-step-definitions/when-i-open-the-case

### When I post the update "Checked on the test site" on the case

Post an update on the thread of the case on screen (its "Updates" box and Submit).

```gherkin
When I post the update "Checked on the test site" on the case
When I post the update "It happens in every browser" on the case
And we post the update "Fixed in the export" on the case
When I post the update "Waiting for the customer" on the case
When post the update "Checked on the test site" on the case
```

Pattern: `/^(I |we )*post the update "([^"]*)" on the case$/`

Docs: https://webship.co/docs/webship-js/2.0.x/suitecrm-step-definitions/when-i-post-the-update-on-the-case

### When I set the status of the case to "Pending Input"

Set the status of the case on screen (its Edit, the State and the Status, Save): New, Assigned, Pending Input (open), Closed, Rejected, Duplicate (closed).

```gherkin
When I set the status of the case to "Pending Input"
When I set the status of the case to "Closed"
And we set the status of the case to "Assigned"
When I set the status of the case to "Rejected"
When set the status of the case to "Pending Input"
```

Pattern: `/^(I |we )*set the status of the case to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/suitecrm-step-definitions/when-i-set-the-status-of-the-case-to

### When I assign the case to "Owner Test"

Assign the case on screen to a user by the name the site shows (its Edit, the Assigned to box, Save), or to nobody ("nobody").

```gherkin
When I assign the case to "Owner Test"
When I assign the case to "Developer Test"
And we assign the case to "nobody"
When I assign the case to "Owner Test"
When assign the case to "Developer Test"
```

Pattern: `/^(I |we )*assign the case to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/suitecrm-step-definitions/when-i-assign-the-case-to

### Then the status of the case should be "New"

Assert the status of the case on screen.

```gherkin
Then the status of the case should be "New"
Then the status of the case should be "Pending Input"
And the status of the case should be "Assigned"
Then the status of the case should be "Closed"
Then the status of the case should be "Pending Input"
```

Pattern: `/^the status of the case should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/suitecrm-step-definitions/then-the-status-of-the-case-should-be

### Then the case should be assigned to "Owner Test"

Assert who the case on screen is assigned to (the name the site shows), or that nobody is.

```gherkin
Then the case should be assigned to "Owner Test"
Then the case should be assigned to "Developer Test"
And the case should not be assigned
Then the case should be assigned to "Sales Test"
Then the case should not be assigned
```

Pattern: `/^the case should (?:be assigned to "([^"]*)"|not be assigned)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/suitecrm-step-definitions/then-the-case-should-be-assigned-to

### Then the case should show the update "Checked on the test site" by "Developer Test"

Assert the thread of the case on screen shows an update that holds the text, by a user (a handle of the registry, its full name or its user name: the thread shows the user name).

```gherkin
Then the case should show the update "Checked on the test site" by "Developer Test"
Then the case should show the update "The session cookie is set too late." by "Owner Test"
And the case should show the update "Reproduced on the test site." by "developer"
Then the case should show the update "Seen it, nothing to change" by "Viewer Test"
Then the case should show the update "Fixed in the upload settings." by "Developer Test"
```

Pattern: `/^the case should show the update "([^"]*)" by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/suitecrm-step-definitions/then-the-case-should-show-the-update-by

### Then I should not be able to change the case

Assert the session may not change the case on screen: the case offers no Edit. Its Updates box may still be there (a user whose role only reads cases may still post an update).

```gherkin
Then I should not be able to change the case
Then we should not be able to change the case
And I should not be able to change the case
But I should not be able to change the case
Then should not be able to change the case
```

Pattern: `/^(I |we )*should not be able to change the case$/`

Docs: https://webship.co/docs/webship-js/2.0.x/suitecrm-step-definitions/then-i-should-not-be-able-to-change-the-case

### Then I should be refused the case "The release checklist of the site"

Open a case by its subject (found by the managing user) and assert that the site refuses it to the session: its message "You are not authorized to view this page. Please contact your system administrator.", and no record of it.

```gherkin
Then I should be refused the case "The release checklist of the site"
Then we should be refused the case "Exported reports have no date"
And I should be refused the case "The release checklist of the site"
But I should be refused the case "Exported reports have no date"
Then should be refused the case "The release checklist of the site"
```

Pattern: `/^(I |we )*should be refused the case "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/suitecrm-step-definitions/then-i-should-be-refused-the-case

### When I open the case list

Open the case list, with no search: the cases the session may see.

```gherkin
When I open the case list
When we open the case list
And I open the case list
Given I open the case list
When open the case list
```

Pattern: `/^(I |we )*open the case list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/suitecrm-step-definitions/when-i-open-the-case-list

### When I search the cases for "Export"

Search the case list by the start of a case's subject (the Filter's Subject, then Search).

```gherkin
When I search the cases for "Export"
When I search the cases for "The login"
And we search the cases for "The release"
When I search the cases for "Webship nothing matches this"
When search the cases for "Attachments"
```

Pattern: `/^(I |we )*search the cases for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/suitecrm-step-definitions/when-i-search-the-cases-for

### Then the case list should show "Exported reports have no date"

Assert the case list on screen shows a case by its subject, or does not.

```gherkin
Then the case list should show "Exported reports have no date"
Then the case list should not show "The release checklist of the site"
And the case list should show "Webship test list"
But the case list should not show "Attachments larger than 2 MB fail"
Then the case list should show "The login page does not keep the user name"
```

Pattern: `/^the case list should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/suitecrm-step-definitions/then-the-case-list-should-show

### Then the case list should be empty

Assert the case list on screen has no case.

```gherkin
Then the case list should be empty
And the case list should be empty
Then the case list should be empty
But the case list should be empty
Then the case list should be empty
```

Pattern: `/^the case list should be empty$/`

Docs: https://webship.co/docs/webship-js/2.0.x/suitecrm-step-definitions/then-the-case-list-should-be-empty

### Given I am a logged in user with the "developer" user

Log in with an account of the users registry in cucumber.js (`worldParameters.users`), by its handle, and make sure the session is that account's: through the login form, unless the session already is.

```gherkin
Given I am a logged in user with the "developer" user
Given I am a logged in user with the "owner" user
Given we are a logged in user with the "sales" user
And I am a logged in user with the "viewer" user
When I am a logged in user with the "owner" user
```

Pattern: `/^(I am|we are) a logged in user with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/suitecrm-step-definitions/given-i-am-a-logged-in-user-with-the-user

### When I log in with the "developer" user

Log in through the form with the user name and the password of an account of the users registry, and assert nothing: the step to use when the scenario is about the login itself.

```gherkin
When I log in with the "developer" user
When I log in with the "owner" user
When we log in with the "sales" user
And I log in with the "viewer" user
When log in with the "owner" user
```

Pattern: `/^(I |we )*log in with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/suitecrm-step-definitions/when-i-log-in-with-the-user

### When I log in as "developer" with the password "not-the-right-password"

Fill in the login form with a user name and a password as typed in the step, and submit it. It asserts nothing.

```gherkin
When I log in as "developer" with the password "not-the-right-password"
When I log in as "nobody" with the password "whatever"
When we log in as "sales" with the password "wrong"
And I log in as "owner" with the password "wrong-password"
When log in as "developer" with the password "x"
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/suitecrm-step-definitions/when-i-log-in-as-with-the-password

### Given I am not logged in

Forget the browser's session: a visitor.

```gherkin
Given I am not logged in
Given we are not logged in
And I am not logged in
When I am not logged in
Given I am not logged in
```

Pattern: `/^(I am|we are) not logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/suitecrm-step-definitions/given-i-am-not-logged-in

### When I log out

Log out through the site (the user menu's "Logout", behind the user icon at the top right), and wait until the session is a visitor's.

```gherkin
When I log out
When we log out
And I log out
Then I log out
When log out
```

Pattern: `/^(I |we )*log out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/suitecrm-step-definitions/when-i-log-out

### Then I should be logged in as "Developer Test"

Assert who the session is: an account's full name, or a handle of the users registry.

```gherkin
Then I should be logged in as "Developer Test"
Then I should be logged in as "owner"
And I should be logged in as "Viewer Test"
Then we should be logged in as "sales"
Then should be logged in as "Owner Test"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/suitecrm-step-definitions/then-i-should-be-logged-in-as

### Then I should not be logged in

Assert that nobody is logged in.

```gherkin
Then I should not be logged in
Then we should not be logged in
And I should not be logged in
But I should not be logged in
Then should not be logged in
```

Pattern: `/^(I |we )*should not be logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/suitecrm-step-definitions/then-i-should-not-be-logged-in

### Then the login should be refused with "Login credentials incorrect, please try again."

Assert that the login just submitted was refused with a message ("Login credentials incorrect, please try again."). The site logs its refusal of the login request in the browser's console (a 401): this step lets through exactly that line, logged since the login was submitted, and nothing else.

```gherkin
Then the login should be refused with "Login credentials incorrect, please try again."
Then the login should be refused with "Login credentials incorrect"
And the login should be refused with "Login credentials incorrect, please try again."
Then the login should be refused with "credentials incorrect"
Then the login should be refused with "Login credentials incorrect, please try again."
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/suitecrm-step-definitions/then-the-login-should-be-refused-with
