# @webship-js/ojs-steps

> Source: @webship-js/ojs-steps 2.0.1 (npm, MIT), https://github.com/webship/ojs-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I open the journal's home page
- Then I should see the issue "Vol. 1 No. 2 (2026): Accounts and Roles"
- Then the page should list the article "Role-Based Access in Editorial Systems"
- Then the page should list 2 articles
- Then the archives should list the issue "Vol. 1 No. 1 (2025)"
- Then the archives should list 2 issues
- When I open the issue "Testing in Practice"
- Then I should see the article "Role-Based Access in Editorial Systems"
- Then the article should name the author "Ari Author"
- When I search the journal for "waiting"
- When I fill in the registration form with:
- When I send the registration form
- Then the registration should be refused with "The passwords do not match."
- Then the registration form should not be sent because "Username" is required
- Given I am a logged in user with the "editor" user
- When I log in as "author" with the login form
- When I log in as "editor" with its email address
- When I log in with the username "author" and the password "Not-the-password-1"
- Then the login should be refused with "Invalid username/email or password. Please try again."
- When I log out
- Then I should be logged in
- Then I should be logged in as "author"
- Then I should see the login form
- Then I should be refused access to the page
- When I open the "Active submissions" list of the dashboard
- Then the dashboard should offer the "Active submissions" list
- Then the list should hold the submission "Webship test: A Study of Waiting"
- When I start a new submission titled "Webship test: A Study of Waiting" in the "Articles" section
- When I begin a submission without filling in the form
- Then the "Title" field should show the error "This field is required."
- When I type "A made-up abstract." in the "Abstract" rich text field
- When I continue the submission
- Then the submission should be at the "Details" step
- When I upload the file "tests/fixtures/manuscript.pdf" as "Article Text"
- Then the submission files should list "manuscript.pdf" as "Article Text"
- When I submit the submission
- Then the submission should be complete
- When I open the submission "Webship test: A Study of Waiting" from the "Active submissions" list
- Then the submission should be in the "Submission" stage
- Then I should be offered the decisions "Send for Review, Accept and Skip Review, Decline Submission"
- When I record the decision "Send for Review"
- Then the decision should be recorded with "has been sent to the review stage"
- When I assign "Rae Reviewer" as a reviewer
- Then the reviewers should list "Rae Reviewer"
- When I open the review request for "Webship test: A Study of Waiting"
- When I accept the review request
- When I submit the review "Made-up comments: the study is clear." with the recommendation "Accept Submission"
- Then the review should be submitted
- When I remove the submission "Webship test: A Study of Waiting"
- Given there is no submission titled "Webship test: A Study of Waiting"
- Then a mail "Thank you for your submission" should reach "author"

Cucumber step definitions for the open-source journal publishing system, a pack for webship-js (Playwright and Cucumber): the login form and its refusals, role-based access, the public journal (current issue, archives, an article, search), registration refusals, the submission wizard (start, details, file upload, submit), the editorial workflow (send to review, assign a reviewer, the decision) and the reviewer's side (accept the request, submit a review), with the mails that reach the mail catcher. What a scenario makes is removed at its end.

- Install: `npm install --save-dev @webship-js/ojs-steps`
- npm: https://www.npmjs.com/package/@webship-js/ojs-steps
- Source: https://github.com/webship/ojs-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/ojs-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (51)

### When I open the journal's home page

Open a page of the public journal, as its navigation menu and links take a reader there: the home page, the current issue, the archives, the search, the login form, the registration form, or the "About the Journal" page.

```gherkin
When I open the journal's home page
When I open the journal's current issue
And I open the journal's archives
When we open the journal's search
When I open the journal's registration form
```

Pattern: `/^(I |we )*open the journal's (home page|current issue|archives|search|login form|registration form|about page)$/`

### Then I should see the issue "Vol. 1 No. 2 (2026): Accounts and Roles"

Assert the issue the page shows (the home page's "Current Issue", an issue's page), by its identification as the site prints it: volume, number, year and the issue's title.

```gherkin
Then I should see the issue "Vol. 1 No. 2 (2026): Accounts and Roles"
Then I should see the issue "Vol. 1 No. 1 (2025)"
And we should see the issue "Accounts and Roles"
Then I should not see the issue "Vol. 1 No. 1 (2025)"
And I should see the issue "Vol. 1 No. 2 (2026)"
```

Pattern: `/^(I |we )*should( not)* see the issue "([^"]*)"$/`

### Then the page should list the article "Role-Based Access in Editorial Systems"

Assert that the table of contents of the issue on the page (or the search results) lists an article, by its title.

```gherkin
Then the page should list the article "Role-Based Access in Editorial Systems"
Then the page should not list the article "Readable Failure Messages in Browser Tests"
And the page should list the article "Test Data That Cleans Up After Itself"
Then the page should list the article "A Review of Waiting Strategies for Web Pages"
And the page should not list the article "An Article That Does Not Exist"
```

Pattern: `/^the page should( not)* list the article "([^"]*)"$/`

### Then the page should list 2 articles

Assert how many articles the page lists (an issue's table of contents, the search results).

```gherkin
Then the page should list 2 articles
Then the page should list 1 article
And the page should list 0 articles
Then the page should list 4 articles
And the page should list 2 articles
```

Pattern: `/^the page should list (\d+) articles?$/`

### Then the archives should list the issue "Vol. 1 No. 1 (2025)"

Assert that the archives list an issue (by its identification or its title), or how many issues they list.

```gherkin
Then the archives should list the issue "Vol. 1 No. 1 (2025)"
Then the archives should list the issue "Accounts and Roles"
And the archives should not list the issue "Vol. 9 No. 9 (2099)"
Then the archives should list the issue "Testing in Practice"
And the archives should list the issue "Vol. 1 No. 2 (2026)"
```

Pattern: `/^the archives should( not)* list the issue "([^"]*)"$/`

### Then the archives should list 2 issues

Assert how many issues the archives list.

```gherkin
Then the archives should list 2 issues
Then the archives should list 1 issue
And the archives should list 2 issues
Then the archives should list 0 issues
And the archives should list 3 issues
```

Pattern: `/^the archives should list (\d+) issues?$/`

### When I open the issue "Testing in Practice"

Open an issue from the archives, or an article from the page (an issue's table of contents, the search results), by its title, as a reader clicks it.

```gherkin
When I open the issue "Testing in Practice"
When I open the article "Role-Based Access in Editorial Systems"
And we open the article "A Review of Waiting Strategies for Web Pages"
When I open the issue "Vol. 1 No. 1 (2025)"
And I open the article "Readable Failure Messages in Browser Tests"
```

Pattern: `/^(I |we )*open the (issue|article) "([^"]*)"$/`

### Then I should see the article "Role-Based Access in Editorial Systems"

Assert the article page the browser shows: its title (the page's heading).

```gherkin
Then I should see the article "Role-Based Access in Editorial Systems"
Then we should see the article "Readable Failure Messages in Browser Tests"
And I should see the article "Test Data That Cleans Up After Itself"
Then I should see the article "A Review of Waiting Strategies for Web Pages"
And we should see the article "Role-Based Access in Editorial Systems"
```

Pattern: `/^(I |we )*should see the article "([^"]*)"$/`

### Then the article should name the author "Ari Author"

Assert a detail of the article page: an author, a keyword, a phrase of the abstract, the issue or the section it was published in.

```gherkin
Then the article should name the author "Ari Author"
Then the article should have the keyword "test automation"
And the article's abstract should contain "made-up study"
Then the article should be published in the issue "Vol. 1 No. 1 (2025): Testing in Practice"
And the article should be published in the section "Reviews"
```

Pattern: `/^the article(?:'s abstract)* should (name the author|have the keyword|contain|be published in the issue|be published in the section) "([^"]*)"$/`

### When I search the journal for "waiting"

Search the journal's articles for some words, as the search page does, and wait for the results.

```gherkin
When I search the journal for "waiting"
When we search the journal for "roles"
And I search the journal for "made-up"
When I search the journal for "no-such-word-anywhere"
When I search the journal for "test data"
```

Pattern: `/^(I |we )*search the journal for "([^"]*)"$/`

### When I fill in the registration form with:

Fill in the registration form of the journal from a table of label and value, and agree to the privacy statement. Only for the refusals: send it with "I send the registration form" with a user name or an email address in use, or passwords that differ, never to make an account.

```gherkin
When I fill in the registration form with:
And we fill in the registration form with:
When I fill in the registration form with:
When I fill in the registration form with:
And I fill in the registration form with:
```

Pattern: `/^(I |we )*fill in the registration form with:$/`

### When I send the registration form

Send the registration form. Only for the refusals (see "I fill in the registration form with:"); the site answers with the form and its errors.

```gherkin
When I send the registration form
When we send the registration form
And I send the registration form
Then I send the registration form
And we send the registration form
```

Pattern: `/^(I |we )*send the registration form$/`

### Then the registration should be refused with "The passwords do not match."

Assert the refusals of the registration form after it was sent: each error the site lists for the form.

```gherkin
Then the registration should be refused with "The passwords do not match."
Then the registration should be refused with "The selected username is already in use by another user."
And the registration should be refused with "The selected email address is already in use by another user."
Then the registration should be refused with "already in use"
And the registration should be refused with "do not match"
```

Pattern: `/^the registration should be refused with "([^"]*)"$/`

### Then the registration form should not be sent because "Username" is required

Assert that the browser kept the registration form because a required field is empty (the form is not sent), and name that field by its label.

```gherkin
Then the registration form should not be sent because "Username" is required
Then the registration form should not be sent because "Email" is required
And the registration form should not be sent because "Given Name" is required
Then the registration form should not be sent because "Affiliation" is required
And the registration form should not be sent because "Password" is required
```

Pattern: `/^the registration form should not be sent because "([^"]*)" is required$/`

### Given I am a logged in user with the "editor" user

Log in as an account of the users registry (`worldParameters.users` in cucumber.js), by its handle. An account that logged in earlier in the run takes its session over; otherwise the step logs in through the login form. The browser ends on the journal's home page.

```gherkin
Given I am a logged in user with the "editor" user
Given we are a logged in user with the "author" user
Given I am a logged in user with "reviewer"
And I am a logged in user with the "manager" user
Given I am a logged in user with the "administrator" user
```

Pattern: `/^(I am |we are )*a logged in user with( the)* "([^"]*)"( user)*$/`

### When I log in as "author" with the login form

Log in through the login form as an account of the users registry, as a person does: a new session, never one taken over. The step fails when the site refuses the login.

```gherkin
When I log in as "author" with the login form
When we log in as "editor" with the login form
And I log in as "reviewer" with the login form
When I log in as "manager" with the login form
Given I log in as "administrator" with the login form
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the login form$/`

### When I log in as "editor" with its email address

Log in through the login form as an account of the users registry, with its email address instead of its user name (the form takes either). The step fails when the site refuses the login.

```gherkin
When I log in as "editor" with its email address
When we log in as "author" with its email address
And I log in as "reviewer" with its email address
When I log in as "manager" with its email address
Given I log in as "administrator" with its email address
```

Pattern: `/^(I |we )*log in as "([^"]*)" with its email address$/`

### When I log in with the username "author" and the password "Not-the-password-1"

Send the login form with a user name (or an email address) and a password. The step does not expect the login to succeed: assert the outcome with the next step.

```gherkin
When I log in with the username "author" and the password "Not-the-password-1"
When we log in with the username "nobody" and the password "Whatever-123!"
And I log in with the username "editor@example.com" and the password "Wrong-password-2"
When I log in with the username "reviewer" and the password "wrong"
When we log in with the username "no-such-account" and the password "Nothing-at-all-1!"
```

Pattern: `/^(I |we )*log in with the username "([^"]*)" and the password "([^"]*)"$/`

### Then the login should be refused with "Invalid username/email or password. Please try again."

Assert the refusal the login page shows after a login it did not take.

```gherkin
Then the login should be refused with "Invalid username/email or password. Please try again."
Then the login should be refused with "Invalid username/email or password"
And the login should be refused with "Please try again."
Then the login should be refused with "Invalid username"
And the login should be refused with "or password"
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

### When I log out

Log out as a person does: the account menu of the page header, then its "Logout" link. The session ends on the server.

```gherkin
When I log out
When we log out
And I log out
Then I log out
Given I log out
```

Pattern: `/^(I |we )*log out$/`

### Then I should be logged in

Assert that an account is (or is not) signed in: the page header of the journal names it in its account menu.

```gherkin
Then I should be logged in
Then I should not be logged in
And we should be logged in
And I should not be logged in
Then we should not be logged in
```

Pattern: `/^(I |we )*should( not)* be logged in$/`

### Then I should be logged in as "author"

Assert which account is signed in, by its handle in the users registry: the page header of the journal names its user name.

```gherkin
Then I should be logged in as "author"
And we should be logged in as "editor"
Then I should be logged in as "reviewer"
And I should be logged in as "manager"
Then I should be logged in as "administrator"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

### Then I should see the login form

Assert that the browser shows the login form of the journal (a page that needs an account sends a visitor there).

```gherkin
Then I should see the login form
Then I should not see the login form
And we should see the login form
And I should not see the login form
Then we should see the login form
```

Pattern: `/^(I |we )*should( not)* see the login form$/`

### Then I should be refused access to the page

Assert that the site refused the page to the signed-in account's role: its "access denied" page ("The current role does not have access to this operation."). A visitor is sent to the login form instead.

```gherkin
Then I should be refused access to the page
Then I should not be refused access to the page
And we should be refused access to the page
And I should not be refused access to the page
Then we should be refused access to the page
```

Pattern: `/^(I |we )*should( not)* be refused access to the page$/`

### When I open the "Active submissions" list of the dashboard

Open the dashboard of the signed-in account and choose one of its lists, by the name its menu shows (without the count).

```gherkin
When I open the "Active submissions" list of the dashboard
When I open the "Published" list of the dashboard
And we open the "All in review stage" list of the dashboard
When I open the "All assignments" list of the dashboard
When I open the "Active submissions" list of the dashboard
```

Pattern: `/^(I |we )*open the "([^"]*)" list of the dashboard$/`

### Then the dashboard should offer the "Active submissions" list

Assert that the dashboard's menu offers a list (or not), or how many items a list holds by the count its menu shows.

```gherkin
Then the dashboard should offer the "Active submissions" list
Then the dashboard should not offer the "Needs editor" list
And the dashboard should offer the "All assignments" list
Then the dashboard should offer the "Published" list with 4 items
And the dashboard should offer the "Declined" list with 0 items
```

Pattern: `/^the dashboard should( not)* offer the "([^"]*)" list(?: with (\d+) items?)*$/`

### Then the list should hold the submission "Webship test: A Study of Waiting"

Assert that the dashboard's list on the page holds (or does not hold) a submission, by its title.

```gherkin
Then the list should hold the submission "Webship test: A Study of Waiting"
Then the list should not hold the submission "Webship test: A Study of Waiting"
And the list should hold the submission "Role-Based Access in Editorial Systems"
Then the list should hold the submission "Test Data That Cleans Up After Itself"
And the list should not hold the submission "No Such Submission"
```

Pattern: `/^the list should( not)* hold the submission "([^"]*)"$/`

### When I start a new submission titled "Webship test: A Study of Waiting" in the "Articles" section

Start a new submission from the dashboard ("Start A New Submission"): the title, the section, the submission checklist and the privacy statement, then "Begin Submission". Ends on the wizard's "Details" step.

```gherkin
When I start a new submission titled "Webship test: A Study of Waiting" in the "Articles" section
When we start a new submission titled "Webship test: Roles" in the "Reviews" section
And I start a new submission titled "Webship test: Clean Data" in the "Articles" section
When I start a new submission titled "Webship test: A Second Look" in the "Articles" section
Given I start a new submission titled "Webship test: Draft" in the "Reviews" section
```

Pattern: `/^(I |we )*start a new submission titled "([^"]*)" in the "([^"]*)" section$/`

### When I begin a submission without filling in the form

Press the start form's "Begin Submission" with nothing filled in: the form then shows its errors under each field.

```gherkin
When I begin a submission without filling in the form
When we begin a submission without filling in the form
And I begin a submission without filling in the form
Given I begin a submission without filling in the form
Then I begin a submission without filling in the form
```

Pattern: `/^(I |we )*begin a submission without filling in the form$/`

### Then the "Title" field should show the error "This field is required."

Assert the error a form of the editorial pages shows under a field (or a group of choices), by the field's label.

```gherkin
Then the "Title" field should show the error "This field is required."
Then the "Section" field should show the error "This field is required."
And the "Privacy Consent" field should show the error "This field is required."
Then the "Abstract" field should show the error "This field is required."
And the "Submission Checklist" field should show the error "This field is required."
```

Pattern: `/^the "([^"]*)" field should show the error "([^"]*)"$/`

### When I type "A made-up abstract." in the "Abstract" rich text field

Type into a rich text field (the editor of a title, an abstract, a comment) as a person does, by the field's label.

```gherkin
When I type "A made-up abstract." in the "Abstract" rich text field
When we type "Made-up review comments." in the "comments" rich text field
And I type " (revised)" in the "Title" rich text field
When I type "Made-up words for the editor." in the "Comments for the Editor" rich text field
And I type "Another made-up abstract." in the "Abstract" rich text field
```

Pattern: `/^(I |we )*type "([^"]*)" in the "([^"]*)" rich text field$/`

### When I continue the submission

Go on to the next step of the submission wizard ("Continue"), and wait for it.

```gherkin
When I continue the submission
When we continue the submission
And I continue the submission
Then I continue the submission
Given I continue the submission
```

Pattern: `/^(I |we )*continue the submission$/`

### Then the submission should be at the "Details" step

Assert the step of the submission wizard the page shows.

```gherkin
Then the submission should be at the "Details" step
Then the submission should be at the "Upload Files" step
And the submission should be at the "Contributors" step
Then the submission should be at the "For the Editors" step
And the submission should be at the "Review" step
```

Pattern: `/^the submission should be at the "([^"]*)" step$/`

### When I upload the file "tests/fixtures/manuscript.pdf" as "Article Text"

Upload a file to the submission (the "Upload Files" step, or the files of a workflow stage) and say what kind of file it is ("Article Text", or "Other"). The path is the project's.

```gherkin
When I upload the file "tests/fixtures/manuscript.pdf" as "Article Text"
When we upload the file "tests/fixtures/manuscript.pdf" as "Article Text"
And I upload the file "tests/fixtures/manuscript.pdf" as "Other"
When I upload the file "fixtures/manuscript.pdf" as "Article Text"
And I upload the file "tests/fixtures/manuscript.pdf" as "Article Text"
```

Pattern: `/^(I |we )*upload the file "([^"]*)" as "([^"]*)"$/`

### Then the submission files should list "manuscript.pdf" as "Article Text"

Assert that the files of the submission (the wizard's "Upload Files" step or its review page) list a file, with its kind.

```gherkin
Then the submission files should list "manuscript.pdf" as "Article Text"
And the submission files should list "manuscript.pdf" as "Article Text"
Then the submission files should list "manuscript.pdf" as "Other"
Then the submission files should list "manuscript.pdf" as "Article Text"
And the submission files should list "manuscript.pdf" as "Article Text"
```

Pattern: `/^the submission files should list "([^"]*)" as "([^"]*)"$/`

### When I submit the submission

Submit the submission from the wizard's review page: "Submit", then confirm. Ends on the "Submission complete" page.

```gherkin
When I submit the submission
When we submit the submission
And I submit the submission
Then I submit the submission
Given I submit the submission
```

Pattern: `/^(I |we )*submit the submission$/`

### Then the submission should be complete

Assert that the submission was submitted: the "Submission complete" page.

```gherkin
Then the submission should be complete
And the submission should be complete
Then the submission should be complete
And the submission should be complete
Then the submission should be complete
```

Pattern: `/^the submission should be complete$/`

### When I open the submission "Webship test: A Study of Waiting" from the "Active submissions" list

Open a submission from a list of the dashboard (or the list on the page), by its title: its workflow opens in a dialog.

```gherkin
When I open the submission "Webship test: A Study of Waiting" from the "Active submissions" list
When I open the submission "Webship test: A Study of Waiting" from the dashboard
And we open the submission "Webship test: A Study of Waiting" from the "All in review stage" list
When I open the submission "Role-Based Access in Editorial Systems" from the "Published" list
And I open the submission "Webship test: A Study of Waiting" from the "My Assignments as Reviewer" list
```

Pattern: `/^(I |we )*open the submission "([^"]*)" from the (?:"([^"]*)" list|dashboard)$/`

### Then the submission should be in the "Submission" stage

Assert the stage of the submission open in the workflow dialog.

```gherkin
Then the submission should be in the "Submission" stage
Then the submission should be in the "Review" stage
And the submission should be in the "Copyediting" stage
Then the submission should be in the "Production" stage
And the submission should be in the "Review" stage
```

Pattern: `/^the submission should be in the "([^"]*)" stage$/`

### Then I should be offered the decisions "Send for Review, Accept and Skip Review, Decline Submission"

Assert the decisions the workflow dialog offers (or not) at the submission's stage, as a comma-separated list of the buttons' names.

```gherkin
Then I should be offered the decisions "Send for Review, Accept and Skip Review, Decline Submission"
Then I should not be offered the decisions "Accept Submission"
And I should be offered the decisions "Request Revisions, Accept Submission"
Then we should be offered the decisions "Send for Review"
And I should not be offered the decisions "Send for Review"
```

Pattern: `/^(I |we )*should( not)* be offered the decisions "([^"]*)"$/`

### When I record the decision "Send for Review"

Record a decision from the workflow dialog ("Send for Review", "Accept Submission", "Accept and Skip Review", "Decline Submission", "Request Revisions"): the decision's pages (the mails to the author and the reviewers, then the files), "Record Decision", and its confirmation, which the step keeps for "the decision should be recorded with ...". Ends back on the submission's workflow.

```gherkin
When I record the decision "Send for Review"
When we record the decision "Accept Submission"
And I record the decision "Decline Submission"
When I record the decision "Accept and Skip Review"
And I record the decision "Send for Review"
```

Pattern: `/^(I |we )*record the decision "([^"]*)"$/`

### Then the decision should be recorded with "has been sent to the review stage"

Assert the confirmation of the last decision recorded.

```gherkin
Then the decision should be recorded with "has been sent to the review stage"
Then the decision should be recorded with "has been accepted for publication and sent to the copyediting stage"
And the decision should be recorded with "has been declined and sent to the archives"
Then the decision should be recorded with "Sent for Review"
And the decision should be recorded with "Submission Accepted"
```

Pattern: `/^the decision should be recorded with "([^"]*)"$/`

### When I assign "Rae Reviewer" as a reviewer

Assign a reviewer to the submission open in its review stage, by the reviewer's name: "Add Reviewer", the reviewer chosen from the list, the request sent with its default dates and review type. Waits for the notice "... was assigned to review this submission".

```gherkin
When I assign "Rae Reviewer" as a reviewer
When we assign "Rae Reviewer" as a reviewer
And I assign "Rae Reviewer" as a reviewer
Then I assign "Rae Reviewer" as a reviewer
Given I assign "Rae Reviewer" as a reviewer
```

Pattern: `/^(I |we )*assign "([^"]*)" as a reviewer$/`

### Then the reviewers should list "Rae Reviewer"

Assert that the reviewers of the submission open in its review stage list a reviewer, optionally with a status of the review ("Review Submitted").

```gherkin
Then the reviewers should list "Rae Reviewer"
Then the reviewers should list "Rae Reviewer" with "Review Submitted"
And the reviewers should list "Rae Reviewer" with "Recommendation: Accept Submission"
Then the reviewers should not list "Rae Reviewer"
And the reviewers should list "Rae Reviewer" with "Read Review"
```

Pattern: `/^the reviewers should( not)* list "([^"]*)"(?: with "([^"]*)")*$/`

### When I open the review request for "Webship test: A Study of Waiting"

Open a review request of the signed-in reviewer from the dashboard's list, by the submission's title, and wait for the review's first page.

```gherkin
When I open the review request for "Webship test: A Study of Waiting"
When we open the review request for "Webship test: A Study of Waiting"
And I open the review request for "Webship test: A Study of Waiting"
Then I open the review request for "Webship test: A Study of Waiting"
Given I open the review request for "Webship test: A Study of Waiting"
```

Pattern: `/^(I |we )*open the review request for "([^"]*)"$/`

### When I accept the review request

Accept the review request open on the page: the privacy statement, "Accept Review, Continue to Step #2", then "Continue to Step #3", where the review form waits.

```gherkin
When I accept the review request
When we accept the review request
And I accept the review request
Then I accept the review request
Given I accept the review request
```

Pattern: `/^(I |we )*accept the review request$/`

### When I submit the review "Made-up comments: the study is clear." with the recommendation "Accept Submission"

Write the review on the review form, choose a recommendation, submit it and confirm. Ends on "Review Submitted".

```gherkin
When I submit the review "Made-up comments: the study is clear." with the recommendation "Accept Submission"
When we submit the review "Made-up comments." with the recommendation "Revisions Required"
And I submit the review "Made-up comments: please shorten it." with the recommendation "Decline Submission"
When I submit the review "Made-up comments." with the recommendation "See Comments"
And I submit the review "Made-up comments." with the recommendation "Accept Submission"
```

Pattern: `/^(I |we )*submit the review "([^"]*)" with the recommendation "([^"]*)"$/`

### Then the review should be submitted

Assert that the review was submitted: the reviewer's page says "Review Submitted".

```gherkin
Then the review should be submitted
And the review should be submitted
Then the review should be submitted
And the review should be submitted
Then the review should be submitted
```

Pattern: `/^the review should be submitted$/`

### When I remove the submission "Webship test: A Study of Waiting"

Remove the submission a scenario made, by its exact title, as the signed-in journal editor or manager (the site's own removal, as the submission's "Delete" does). The step fails when there is none.

```gherkin
When I remove the submission "Webship test: A Study of Waiting"
When we remove the submission "Webship test: A Study of Waiting"
And I remove the submission "Webship test: Roles"
Then I remove the submission "Webship test: Clean Data"
And I remove the submission "Webship test: Draft"
```

Pattern: `/^(I |we )*remove the submission "([^"]*)"$/`

### Given there is no submission titled "Webship test: A Study of Waiting"

Make sure no submission has a title (one a stopped run left behind is removed), as the signed-in journal editor or manager; or, as a "Then", assert that none has.

```gherkin
Given there is no submission titled "Webship test: A Study of Waiting"
Then there should be no submission titled "Webship test: A Study of Waiting"
And there is no submission titled "Webship test: Roles"
Then there should be no submission titled "Webship test: Roles"
Given there is no submission titled "Webship test: Draft"
```

Pattern: `/^there (is|should be) no submission titled "([^"]*)"$/`

### Then a mail "Thank you for your submission" should reach "author"

Assert that a mail whose subject contains a text reached an address (or an account of the users registry, by its handle) in the mail catcher of the site, in this scenario. Mail leaves the site through its job queue, so the step waits for it.

```gherkin
Then a mail "Thank you for your submission" should reach "author"
Then a mail "Invitation to review" should reach "reviewer@example.com"
And a mail "Thank you for your review" should reach "reviewer"
Then a mail "Your submission has been sent for review" should reach "author"
And a mail "Invitation to review" should reach "reviewer"
```

Pattern: `/^a mail "([^"]*)" should reach "([^"]*)"$/`
