# @webship-js/django-steps

> Source: @webship-js/django-steps 2.0.3 (npm, MIT), https://github.com/webship/django-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I change my password to "Changed-pass-2026!"
- When I try to change my password with the old password "Not-the-password-1" and the new passwords "Changed-pass-2026!" and "Changed-pass-2026!"
- Then my password should be changed
- Then the password change should be refused with "Your old password was entered incorrectly. Please enter it again."
- Then the user "editor" should be staff
- Then the user "editor" should be in the "Editors" group
- Then the "Editors" group should have the "Polls | question | Can change question" permission
- Given I am on the admin index
- Then the admin index should list the app "Polls"
- Then the app "Polls" should list the model "Questions"
- Then I should be able to add "Questions"
- When I open the "Questions" list
- Then I should be on the "Questions" list
- Then my recent actions should list "Recent action question"
- Then the breadcrumbs should read "Home › Polls › Questions"
- When I follow "Polls" in the breadcrumbs
- When I filter the navigation sidebar with "quest"
- Then the navigation sidebar should show "Questions"
- When I open "Tags" from the navigation sidebar
- When I switch the admin theme to "dark"
- Then the admin theme should be "dark"
- Then I should not be allowed to open "/admin/auth/user/"
- Given there is no "Data step question" in the "Questions" list
- Given there is a "Data step question" in the "Questions" list with:
- Then there should be a "Data step question" in the "Questions" list
- When I open the add form of "Questions"
- When I open "Which river is the longest?" from the list
- When I open "What's up?" in the "Questions" list
- When I set "Question text" to "Who is there?"
- When I set these fields:
- Then "Question text" should be set to "Who is there?"
- Then "Total votes" should be read-only
- Then the form should have the section "Classification"
- Then the section "Classification" should have the field "Category"
- When I open the section "Date information"
- Then the section "Date information" should be closed
- When I type "Sci" in the "Category" autocomplete
- Then the "Category" autocomplete should offer "Science"
- When I choose "Science" in the "Category" autocomplete
- When I choose "Fun" in the "Tags" selector
- When I choose all in the "Tags" selector
- When I filter the available "Tags" with "Fu"
- Then the "Tags" selector should have "Fun" chosen
- When I save the form
- Then the form should be saved
- Then I should see the success message "The question “What is new?” was added successfully."
- Then the field "Question text" should have the error "This field is required."
- Then the form should show the error "Please correct the errors below."
- Then the form should have no errors
- Then I should see the "Add question" form
- Then the form should be read-only
- Then the delete confirmation should list "Question: Delete test question"
- Then the delete confirmation should count "Questions: 1"
- When I confirm the deletion
- When I cancel the deletion
- Then the deletion should be refused
- When I delete "Delete test question" from the "Questions" list
- When I open the history
- Then the history should list "Added."
- Then the history should have 1 entry
- Then the "Choices" inline should have 3 rows
- When I add a row to the "Choices" inline
- When I remove row 4 of the "Choices" inline
- Then row 2 of the "Choices" inline should be marked for deletion
- When I set "Choice text" to "Yes" in row 1 of the "Choices" inline
- When I fill in the "Choices" inline:
- Then row 1 of the "Choices" inline should have "Yes" in "Choice text"
- Then the "Choices" inline should list "Yes"
- When I search the list for "train"
- Then the search should find 2 results
- Then the list should show "Which river is the longest?"
- Then the list should have 10 rows
- Then the list should count 24 questions
- Then the list columns should be "Question text", "Date published", "Category", "Published recently?"
- Then the "Which river is the longest?" row should show "Science" in the "Category" column
- Then the first row of the list should be "What's up?"
- Then "What's up?" should come before "Which fruit do you eat most?" in the list
- When I sort the list by "Date published"
- Then the list should be sorted by "Date published" in ascending order
- When I choose "Science" in the "By category" filter
- Then the "By category" filter should be set to "Science"
- When I clear all filters
- When I show the filter counts
- Then the "By category" filter should count 5 for "Science"
- When I choose "2025" in the date drill-down
- Then the date drill-down should offer "2025"
- When I go to page 2 of the list
- Then the list should be on page 2
- Then the list should have 3 pages
- When I show all rows of the list
- When I select "Which river is the longest?" in the list
- When I select all rows on the page
- When I select everything in the list
- When I clear the selection
- Then the selection should read "2 of 10 selected"
- Then the list should offer the action "Delete selected questions"
- When I run the action "Delete selected questions"
- Given I am a logged in user with the "editor" user
- When I log in as "editor" with the login form
- When I log in with the user name "nobody" and the password "Wrong-password-1"
- Then the login should be refused with "Please enter the correct username and password for a staff account."
- Given I am not logged in
- When I log out
- Then I should be logged in as "editor"
- Then I should be logged in
- Then I should be on the admin login page

Cucumber step definitions for the Django admin, a plugin for webship-js (Playwright and Cucumber): the admin login and logout; the index with its apps and models; the change list with its search, filters, sorting, date drill-down, pagination, selection across pages, actions and the "Delete selected" confirmation; the add and change forms with their fieldsets, read-only fields, autocomplete and two-list selectors, inline rows, validation errors, messages and save buttons; the delete confirmation with its related objects and the history page; the password change; users and groups; and view-only access.

- Install: `npm install --save-dev @webship-js/django-steps`
- npm: https://www.npmjs.com/package/@webship-js/django-steps
- Source: https://github.com/webship/django-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/django-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (106)

### When I change my password to "Changed-pass-2026!"

Change the password of the account that is logged in, through the admin's own form ("Change password" in the user tools): its password from the users registry, then the new one twice. The step sets the password of the registry back after the scenario, as the data administrator.

```gherkin
When I change my password to "Changed-pass-2026!"
When I change my password to "Another-pass-2026?"
And I change my password to "Changed-pass-2026!"
When I change my password to "Third-pass-2026#"
Given I change my password to "Changed-pass-2026!"
```

Pattern: `/^(I |we )*change my password to "([^"]*)"$/`

### When I try to change my password with the old password "Not-the-password-1" and the new passwords "Changed-pass-2026!" and "Changed-pass-2026!"

Send the password change form with values that the admin should refuse: an old password, and the new password and its confirmation. "with my old password" types the password of the users registry. Assert the refusal with the next step; a password the admin accepts is set back after the scenario.

```gherkin
When I try to change my password with the old password "Not-the-password-1" and the new passwords "Changed-pass-2026!" and "Changed-pass-2026!"
When I try to change my password with my old password and the new passwords "Changed-pass-2026!" and "Changed-pass-2026?"
And we try to change my password with my old password and the new passwords "password" and "password"
When I try to change my password with my old password and the new passwords "12345678901" and "12345678901"
And I try to change my password with the old password "" and the new passwords "" and ""
```

Pattern: `/^(I |we )*try to change my password with (?:the old password "([^"]*)"|my old password) and the new passwords "([^"]*)" and "([^"]*)"$/`

### Then my password should be changed

Assert that the password change went through: the admin's "Password change successful" page.

```gherkin
Then my password should be changed
And my password should be changed
Then my password should be changed
And my password should be changed
Then my password should be changed
```

Pattern: `/^my password should be changed$/`

### Then the password change should be refused with "Your old password was entered incorrectly. Please enter it again."

Assert that the admin refused the password change with an error (or a part of it), on the form or on one of its fields.

```gherkin
Then the password change should be refused with "Your old password was entered incorrectly. Please enter it again."
Then the password change should be refused with "The two password fields didn’t match."
And the password change should be refused with "This password is too common."
Then the password change should be refused with "This password is entirely numeric."
And the password change should be refused with "This field is required."
```

Pattern: `/^the password change should be refused with "([^"]*)"$/`

### Then the user "editor" should be staff

Assert an account's status on its page in the admin: staff (it may log in to the admin), a superuser (every permission), active. The account that is logged in must be allowed to see users.

```gherkin
Then the user "editor" should be staff
Then the user "editor" should not be a superuser
And the user "administrator" should be a superuser
Then the user "viewer" should be active
And the user "viewer" should not be a superuser
```

Pattern: `/^the user "([^"]*)" should( not)* be (staff|a superuser|active)$/`

### Then the user "editor" should be in the "Editors" group

Assert that an account is (or is not) in a group, as its page in the admin shows it.

```gherkin
Then the user "editor" should be in the "Editors" group
Then the user "viewer" should be in the "Viewers" group
And the user "editor" should not be in the "Viewers" group
Then the user "administrator" should not be in the "Editors" group
And the user "viewer" should not be in the "Editors" group
```

Pattern: `/^the user "([^"]*)" should( not)* be in the "([^"]*)" group$/`

### Then the "Editors" group should have the "Polls | question | Can change question" permission

Assert that a group has (or does not have) a permission, as the group's page in the admin shows it: the permission as the selector lists it ("Polls | question | Can change question"), or its last part ("Can change question").

```gherkin
Then the "Editors" group should have the "Polls | question | Can change question" permission
Then the "Viewers" group should have the "Can view question" permission
And the "Viewers" group should not have the "Can change question" permission
Then the "Editors" group should not have the "Can delete user" permission
And the "Editors" group should have the "Can add choice" permission
```

Pattern: `/^the "([^"]*)" group should( not)* have the "([^"]*)" permission$/`

### Given I am on the admin index

Open the admin index (the site administration page), or be on it.

```gherkin
Given I am on the admin index
When I open the admin index
Given we are on the admin index
And I open the admin index
When we open the admin index
```

Pattern: `/^(?:I am on|we are on|(?:I |we )?open) the admin index$/`

### Then the admin index should list the app "Polls"

Assert that the admin index lists (or does not list) an app, by its name as the index shows it. An account sees only the apps it has a permission in.

```gherkin
Then the admin index should list the app "Polls"
Then the admin index should not list the app "Authentication and Authorization"
And the admin index should list the app "Authentication and Authorization"
Then the admin index should list the app "Polls"
And the admin index should not list the app "Polls"
```

Pattern: `/^the admin index should( not)* list the app "([^"]*)"$/`

### Then the app "Polls" should list the model "Questions"

Assert that an app of the admin index lists (or does not list) a model, by the model's plural name as the index shows it.

```gherkin
Then the app "Polls" should list the model "Questions"
Then the app "Authentication and Authorization" should list the model "Users"
And the app "Polls" should list the model "Tags"
Then the app "Polls" should not list the model "Choices"
And the app "Authentication and Authorization" should not list the model "Questions"
```

Pattern: `/^the app "([^"]*)" should( not)* list the model "([^"]*)"$/`

### Then I should be able to add "Questions"

Assert what the account may do with a model, as the admin index shows it: "add" (the "Add" link), "change" (the "Change" link) or "view" (the "View" link, or "Change", which includes viewing).

```gherkin
Then I should be able to add "Questions"
Then I should not be able to add "Questions"
And we should be able to change "Tags"
Then I should not be able to change "Categories"
And I should be able to view "Questions"
```

Pattern: `/^(I |we )*should( not)* be able to (add|change|view) "([^"]*)"$/`

### When I open the "Questions" list

Open the list of a model (its change list), by the model's plural name as the admin index shows it; with "of", the app's name too, when two apps have a model of that name.

```gherkin
When I open the "Questions" list
Given I am on the "Users" list
When we open the "Tags" list of "Polls"
Given we are on the "Questions" list
And I open the "Groups" list
```

Pattern: `/^(?:I am on|we are on|(?:I |we )?open) the "([^"]*)" list(?: of "([^"]*)")?$/`

### Then I should be on the "Questions" list

Assert that the page is the list of a model: the admin's change list, with the model's name at the end of its breadcrumbs.

```gherkin
Then I should be on the "Questions" list
Then we should be on the "Users" list
And I should be on the "Tags" list
Then I should be on the "Categories" list
And we should be on the "Questions" list
```

Pattern: `/^(I |we )*should be on the "([^"]*)" list$/`

### Then my recent actions should list "Recent action question"

Assert that the recent actions of the admin index ("My actions") list (or do not list) an object; "as added", "as changed" or "as deleted" says what the account did with it.

```gherkin
Then my recent actions should list "Recent action question"
Then my recent actions should list "Recent action question" as added
And my recent actions should list "Recent action question" as deleted
Then my recent actions should not list "Recent action question"
And my recent actions should list "Recent action question" as changed
```

Pattern: `/^my recent actions should( not)* list "([^"]*)"(?: as (added|changed|deleted))?$/`

### Then the breadcrumbs should read "Home › Polls › Questions"

Assert the breadcrumbs of an admin page, from "Home" to the page: the crumbs separated by "›" (or ">").

```gherkin
Then the breadcrumbs should read "Home › Polls › Questions"
Then the breadcrumbs should read "Home › Polls › Questions › Add question"
And the breadcrumbs should read "Home > Authentication and Authorization > Users"
Then the breadcrumbs should read "Home › Polls"
And the breadcrumbs should read "Home › Change password"
```

Pattern: `/^the breadcrumbs should read "([^"]*)"$/`

### When I follow "Polls" in the breadcrumbs

Follow a crumb of the breadcrumbs, by its text.

```gherkin
When I follow "Polls" in the breadcrumbs
When I follow "Home" in the breadcrumbs
And we follow "Questions" in the breadcrumbs
When we follow "Authentication and Authorization" in the breadcrumbs
And I follow "Users" in the breadcrumbs
```

Pattern: `/^(I |we )*follow "([^"]*)" in the breadcrumbs$/`

### When I filter the navigation sidebar with "quest"

Filter the navigation sidebar of the admin's pages (the box "Start typing to filter…"): it shows only the models whose name has the text.

```gherkin
When I filter the navigation sidebar with "quest"
When we filter the navigation sidebar with "user"
And I filter the navigation sidebar with "Tag"
When I filter the navigation sidebar with ""
And we filter the navigation sidebar with "no such model"
```

Pattern: `/^(I |we )*filter the navigation sidebar with "([^"]*)"$/`

### Then the navigation sidebar should show "Questions"

Assert that the navigation sidebar shows (or does not show) a model, by its plural name: after a filter, only the models whose name has the text show.

```gherkin
Then the navigation sidebar should show "Questions"
Then the navigation sidebar should not show "Tags"
And the navigation sidebar should show "Users"
Then the navigation sidebar should not show "Groups"
And the navigation sidebar should show "Categories"
```

Pattern: `/^the navigation sidebar should( not)* show "([^"]*)"$/`

### When I open "Tags" from the navigation sidebar

Open the list of a model from the navigation sidebar, by its plural name.

```gherkin
When I open "Tags" from the navigation sidebar
When we open "Questions" from the navigation sidebar
And I open "Users" from the navigation sidebar
When I open "Categories" from the navigation sidebar
And we open "Groups" from the navigation sidebar
```

Pattern: `/^(I |we )*open "([^"]*)" from the navigation sidebar$/`

### When I switch the admin theme to "dark"

Switch the admin's colour theme with the theme button of its header, to "light", "dark" or "auto" (the browser's own choice). The admin keeps the choice for the next pages.

```gherkin
When I switch the admin theme to "dark"
When I switch the admin theme to "light"
And we switch the admin theme to "auto"
When we switch the admin theme to "dark"
And I switch the admin theme to "light"
```

Pattern: `/^(I |we )*switch the admin theme to "(light|dark|auto)"$/`

### Then the admin theme should be "dark"

Assert the admin's colour theme: "light", "dark" or "auto".

```gherkin
Then the admin theme should be "dark"
Then the admin theme should be "light"
And the admin theme should be "auto"
Then the admin theme should be "auto"
And the admin theme should be "dark"
```

Pattern: `/^the admin theme should be "(light|dark|auto)"$/`

### Then I should not be allowed to open "/admin/auth/user/"

Assert that the account that is logged in may (or may not) open an address of the site: a refused page answers 403 (or sends a visitor to the login page); an allowed one is the page itself.

```gherkin
Then I should not be allowed to open "/admin/auth/user/"
Then I should be allowed to open "/admin/polls/question/"
And we should not be allowed to open "/admin/polls/question/add/"
Then I should be allowed to open "/admin/"
And I should not be allowed to open "/admin/auth/group/"
```

Pattern: `/^(I |we )*should( not)* be allowed to open "([^"]*)"$/`

### Given there is no "Data step question" in the "Questions" list

Make sure a model's list has no object with that text: delete it, as the data administrator, when it is there (a run stopped half way can leave one), and again after the scenario, whatever happens in it.

```gherkin
Given there is no "Data step question" in the "Questions" list
Given there is no "Reviewers" in the "Groups" list
And there is no "Delete test question" in the "Questions" list
Given there is no "Test tag" in the "Tags" list
And there is no "Inline test question" in the "Questions" list
```

Pattern: `/^there is no "([^"]*)" in the "([^"]*)" list$/`

### Given there is a "Data step question" in the "Questions" list with:

Make an object through its model's add form, as the data administrator, in a browser page of its own, from a table of labels and values (see "I set "…" to "…"" for the values each kind of field takes). An object of that text that a stopped run left is deleted first; the new one is deleted after the scenario.

```gherkin
Given there is a "Data step question" in the "Questions" list with:
Given there is a "Test tag" in the "Tags" list with:
And there is a "History test question" in the "Questions" list with:
Given there is a "Reviewers" in the "Groups" list with:
And there is a "Delete test question" in the "Questions" list with:
```

Pattern: `/^there is an? "([^"]*)" in the "([^"]*)" list with:$/`

### Then there should be a "Data step question" in the "Questions" list

Assert, as the data administrator, that a model's list has (or has no) object with that text, whatever the account on screen may see.

```gherkin
Then there should be a "Data step question" in the "Questions" list
Then there should be no "Delete test question" in the "Questions" list
And there should be an "Inline test question" in the "Questions" list
Then there should be no "Reviewers" in the "Groups" list
And there should be a "Test tag" in the "Tags" list
```

Pattern: `/^there should be (a|an|no) "([^"]*)" in the "([^"]*)" list$/`

### When I open the add form of "Questions"

Open the add form of a model, by the model's plural name as the admin index shows it ("Questions").

```gherkin
When I open the add form of "Questions"
When we open the add form of "Tags"
And I open the add form of "Groups"
When I open the add form of "Categories"
Given I open the add form of "Questions"
```

Pattern: `/^(I |we )*open the add form of "([^"]*)"$/`

### When I open "Which river is the longest?" from the list

Open an object's page from the change list on screen: its link in the first column (the change form, or the view form for an account that may only view).

```gherkin
When I open "Which river is the longest?" from the list
When we open "editor" from the list
And I open "What's up?" from the list
When I open "Science" from the list
And we open "Which breakfast keeps you going?" from the list
```

Pattern: `/^(I |we )*open "([^"]*)" from the list$/`

### When I open "What's up?" in the "Questions" list

Open an object's page from a model's list, by the object's text: the list is searched for it as a person would, then its link followed.

```gherkin
When I open "What's up?" in the "Questions" list
When we open "editor" in the "Users" list
And I open "Editors" in the "Groups" list
Given I open "Science" in the "Categories" list
When I open "Which river is the longest?" in the "Questions" list
```

Pattern: `/^(I |we )*open "([^"]*)" in the "([^"]*)" list$/`

### When I set "Question text" to "Who is there?"

Set a field of the form, found by its label as the form shows it (the colon left out), whatever its kind: a text; a list (the option's text); a box ("yes" or "no"); a date ("2026-01-15", "today"); a time ("10:30:00", "now"); a date and time ("2026-01-15 10:30:00", or "now" for the shortcuts "Today" and "Now"); an autocomplete field (the object's text: the step types it and chooses the answer); a two-list selector ("Fun, Serious": exactly those chosen).

```gherkin
When I set "Question text" to "Who is there?"
When I set "Date published" to "2026-01-15 10:30:00"
And I set "Category" to "Science"
And we set "Tags" to "Fun, Serious"
When I set "Date published" to "now"
```

Pattern: `/^(I |we )*set "([^"]*)" to "([^"]*)"$/`

### When I set these fields:

Set several fields of the form at once, from a table of labels and values (see "I set "…" to "…"" for the values each kind of field takes).

```gherkin
When I set these fields:
And I set these fields:
When we set these fields:
And we set these fields:
Given I set these fields:
```

Pattern: `/^(I |we )*set these fields:$/`

### Then "Question text" should be set to "Who is there?"

Assert what a field of the form holds, found by its label: the text, the chosen option, "yes" or "no" for a box, "2026-01-15 10:30:00" for a date and time, the chosen object of an autocomplete field, "Fun, Serious" for a selector's chosen options, the text of a read-only field.

```gherkin
Then "Question text" should be set to "Who is there?"
Then "Category" should be set to "Science"
And "Tags" should be set to "Fun, Serious"
Then "Staff status" should be set to "yes"
And "Date published" should be set to "2025-01-06 09:00:00"
```

Pattern: `/^"([^"]*)" should be set to "([^"]*)"$/`

### Then "Total votes" should be read-only

Assert that a field of the form is read-only (the admin shows its value as text, with no input), and with "and show" what it shows.

```gherkin
Then "Total votes" should be read-only
Then "Total votes" should be read-only and show "0"
And "Total votes" should be read-only and show "8"
Then "Question text" should be read-only and show "What's up?"
And "Category" should be read-only and show "Food"
```

Pattern: `/^"([^"]*)" should be read-only(?: and show "([^"]*)")?$/`

### Then the form should have the section "Classification"

Assert that the form has (or does not have) a section, by its heading.

```gherkin
Then the form should have the section "Classification"
Then the form should have the section "Date information"
And the form should not have the section "Advanced options"
Then the form should have the section "Personal info"
And the form should have the section "Permissions"
```

Pattern: `/^the form should( not)* have the section "([^"]*)"$/`

### Then the section "Classification" should have the field "Category"

Assert that a section of the form has (or does not have) a field, by its label.

```gherkin
Then the section "Classification" should have the field "Category"
Then the section "Date information" should have the field "Date published"
And the section "Classification" should not have the field "Question text"
Then the section "Permissions" should have the field "Groups"
And the section "Results" should have the field "Total votes"
```

Pattern: `/^the section "([^"]*)" should( not)* have the field "([^"]*)"$/`

### When I open the section "Date information"

Open or close a section of the form that folds (a fieldset with the class "collapse"), with its heading, as a person does.

```gherkin
When I open the section "Date information"
When I close the section "Date information"
And we open the section "Date information"
When we close the section "Date information"
And I open the section "Date information"
```

Pattern: `/^(I |we )*(open|close) the section "([^"]*)"$/`

### Then the section "Date information" should be closed

Assert that a section of the form that folds is open or closed.

```gherkin
Then the section "Date information" should be closed
Then the section "Date information" should be open
And the section "Date information" should be closed
Then the section "Classification" should be open
And the section "Date information" should be open
```

Pattern: `/^the section "([^"]*)" should be (open|closed)$/`

### When I type "Sci" in the "Category" autocomplete

Type a text in an autocomplete field, without choosing: the field opens its list of answers and the step waits for the admin's answer to that text. Check the answers with the next step.

```gherkin
When I type "Sci" in the "Category" autocomplete
When we type "Tra" in the "Category" autocomplete
And I type "zzz" in the "Category" autocomplete
When I type "S" in the "Category" autocomplete
And we type "Food" in the "Category" autocomplete
```

Pattern: `/^(I |we )*type "([^"]*)" in the "([^"]*)" autocomplete$/`

### Then the "Category" autocomplete should offer "Science"

Assert that the open autocomplete field offers (or does not offer) an answer, after "I type "…" in the "…" autocomplete".

```gherkin
Then the "Category" autocomplete should offer "Science"
Then the "Category" autocomplete should not offer "Travel"
And the "Category" autocomplete should offer "Travel"
Then the "Category" autocomplete should not offer "Science"
And the "Category" autocomplete should offer "Food"
```

Pattern: `/^the "([^"]*)" autocomplete should( not)* offer "([^"]*)"$/`

### When I choose "Science" in the "Category" autocomplete

Choose an object in an autocomplete field, by its text: the step opens the field, types the text, waits for the admin's answer and chooses the answer that is exactly that text.

```gherkin
When I choose "Science" in the "Category" autocomplete
When we choose "Travel" in the "Category" autocomplete
And I choose "Food" in the "Category" autocomplete
When I choose "Music" in the "Category" autocomplete
And we choose "Sport" in the "Category" autocomplete
```

Pattern: `/^(I |we )*choose "([^"]*)" in the "([^"]*)" autocomplete$/`

### When I choose "Fun" in the "Tags" selector

Move options of a two-list selector, by their texts ("Fun", or "Fun, Serious"): "choose" from the available list to the chosen one with the "Choose" button, "remove" from the chosen list with the "Remove" button.

```gherkin
When I choose "Fun" in the "Tags" selector
When I remove "Fun" from the "Tags" selector
And we choose "Fun, Serious" in the "Tags" selector
When I choose "Polls | question | Can change question" in the "Permissions" selector
And I remove "Serious" from the "Tags" selector
```

Pattern: `/^(I |we )*(?:choose "([^"]*)" in|remove "([^"]*)" from) the "([^"]*)" selector$/`

### When I choose all in the "Tags" selector

Move every option of a two-list selector at once, with its "Choose all" or "Remove all" button.

```gherkin
When I choose all in the "Tags" selector
When I remove all from the "Tags" selector
And we choose all in the "Tags" selector
When we remove all from the "Tags" selector
And I remove all from the "Tags" selector
```

Pattern: `/^(I |we )*(choose all in|remove all from) the "([^"]*)" selector$/`

### When I filter the available "Tags" with "Fu"

Filter the available list of a two-list selector with its filter box: it shows only the options with the text.

```gherkin
When I filter the available "Tags" with "Fu"
When we filter the available "Permissions" with "question"
And I filter the available "Tags" with ""
When I filter the available "Groups" with "Edit"
And we filter the available "Tags" with "Ser"
```

Pattern: `/^(I |we )*filter the available "([^"]*)" with "([^"]*)"$/`

### Then the "Tags" selector should have "Fun" chosen

Assert where an option of a two-list selector is: in the "chosen" list or the "available" one (as its filter shows it).

```gherkin
Then the "Tags" selector should have "Fun" chosen
Then the "Tags" selector should have "Long" available
And the "Tags" selector should not have "Fun" available
Then the "Permissions" selector should have "Polls | question | Can change question" chosen
And the "Tags" selector should not have "Serious" chosen
```

Pattern: `/^the "([^"]*)" selector should( not)* have "([^"]*)" (chosen|available)$/`

### When I save the form

Save the form with one of its three buttons: "Save" (back to the list), "Save and add another" (a new add form) or "Save and continue editing" (the same form again). The step waits for the next page; a form the admin refuses comes back with its errors (check them with the error steps).

```gherkin
When I save the form
When I save the form and add another
When I save the form and continue editing
And we save the form
And we save the form and continue editing
```

Pattern: `/^(I |we )*save the form( and add another| and continue editing)?$/`

### Then the form should be saved

Assert that the last save went through: the admin shows its success message and no error.

```gherkin
Then the form should be saved
And the form should be saved
Then the form should be saved
And the form should be saved
Then the form should be saved
```

Pattern: `/^the form should be saved$/`

### Then I should see the success message "The question “What is new?” was added successfully."

Assert the messages the admin shows above a page after an action: success, warning, error or info, by their text or a part of it (straight quotes match the admin's typographic ones).

```gherkin
Then I should see the success message "The question “What is new?” was added successfully."
Then I should see the success message "was changed successfully"
And I should see the warning message "No action selected."
Then I should not see the error message "Please correct the error below."
And we should see the success message "Successfully deleted 2 questions."
```

Pattern: `/^(I |we )*should( not)* see the (success|warning|error|info) message "([^"]*)"$/`

### Then the field "Question text" should have the error "This field is required."

Assert the error of one field of a refused form, by the field's label (or a part of the error).

```gherkin
Then the field "Question text" should have the error "This field is required."
Then the field "Date published" should have the error "This field is required."
And the field "Name" should have the error "Group with this Name already exists."
Then the field "Question text" should not have the error "This field is required."
And the field "New password confirmation" should have the error "The two password fields didn’t match."
```

Pattern: `/^the field "([^"]*)" should( not)* have the error "([^"]*)"$/`

### Then the form should show the error "Please correct the errors below."

Assert the error the admin writes above a refused form (its error note, "Please correct the error below.", or an error of the whole form).

```gherkin
Then the form should show the error "Please correct the errors below."
Then the form should show the error "Please correct the error below."
And the form should show the error "Please correct"
Then the form should not show the error "Please correct the errors below."
And the form should show the error "Please correct the errors below."
```

Pattern: `/^the form should( not)* show the error "([^"]*)"$/`

### Then the form should have no errors

Assert that the form on screen has no error at all.

```gherkin
Then the form should have no errors
And the form should have no errors
Then the form should have no errors
And the form should have no errors
Then the form should have no errors
```

Pattern: `/^the form should have no errors$/`

### Then I should see the "Add question" form

Assert which form of the admin the page is, by its heading ("Add question", "Change question", "View question"), and with "for" the object it is the form of.

```gherkin
Then I should see the "Add question" form
Then I should see the "Change question" form for "What's up?"
And I should see the "View question" form for "What's up?"
Then we should see the "Change user" form for "editor"
And I should see the "Add group" form
```

Pattern: `/^(I |we )*should see the "([^"]*)" form(?: for "([^"]*)")?$/`

### Then the form should be read-only

Assert that the form on screen is (or is not) read-only: a form the account may only view shows its values as text and has no save buttons.

```gherkin
Then the form should be read-only
Then the form should not be read-only
And the form should be read-only
Then the form should not be read-only
And the form should be read-only
```

Pattern: `/^the form should( not)* be read-only$/`

### Then the delete confirmation should list "Question: Delete test question"

Assert that the delete confirmation lists (or does not list) an object, as it writes it: the model's name, a colon and the object ("Choice: Yes"). The related objects the deletion takes with it are listed under the object.

```gherkin
Then the delete confirmation should list "Question: Delete test question"
Then the delete confirmation should list "Choice: Yes"
And the delete confirmation should not list "Choice: Maybe"
Then the delete confirmation should list "Question: Action test question one"
And the delete confirmation should list "Choice: No"
```

Pattern: `/^the delete confirmation should( not)* list "([^"]*)"$/`

### Then the delete confirmation should count "Questions: 1"

Assert a line of the delete confirmation's summary: how many objects of a model the deletion takes ("Choices: 2").

```gherkin
Then the delete confirmation should count "Questions: 1"
Then the delete confirmation should count "Choices: 2"
And the delete confirmation should count "Questions: 2"
Then the delete confirmation should count "Choices: 4"
And the delete confirmation should count "Choices: 3"
```

Pattern: `/^the delete confirmation should count "([^"]*)"$/`

### When I confirm the deletion

Confirm the deletion on the delete confirmation ("Yes, I’m sure").

```gherkin
When I confirm the deletion
When we confirm the deletion
And I confirm the deletion
Then I confirm the deletion
And we confirm the deletion
```

Pattern: `/^(I |we )*confirm the deletion$/`

### When I cancel the deletion

Go back from the delete confirmation without deleting ("No, take me back").

```gherkin
When I cancel the deletion
When we cancel the deletion
And I cancel the deletion
Then I cancel the deletion
And we cancel the deletion
```

Pattern: `/^(I |we )*cancel the deletion$/`

### Then the deletion should be refused

Assert that the admin refuses to delete the object because a protected relation keeps it (the page "Cannot delete …"), and with "because of" one object it names as keeping it.

```gherkin
Then the deletion should be refused
Then the deletion should be refused because of "Question: Which river is the longest?"
And the deletion should be refused because of "Question: How far is the nearest star?"
Then the deletion should be refused because of "Question: Delete test question"
And the deletion should be refused
```

Pattern: `/^the deletion should be refused(?: because of "([^"]*)")?$/`

### When I delete "Delete test question" from the "Questions" list

Delete an object of a model's list, by its text, the way a person does: open it, press "Delete", then confirm.

```gherkin
When I delete "Delete test question" from the "Questions" list
When we delete "Inline test question" from the "Questions" list
And I delete "Reviewers" from the "Groups" list
When I delete "Test tag" from the "Tags" list
And we delete "History test question" from the "Questions" list
```

Pattern: `/^(I |we )*delete "([^"]*)" from the "([^"]*)" list$/`

### When I open the history

Open the history of the object whose form is on screen (its "History" link), or of an object of a model's list, by its text.

```gherkin
When I open the history
When I open the history of "History test question" in the "Questions" list
And we open the history
When we open the history of "editor" in the "Users" list
And I open the history of "What's up?" in the "Questions" list
```

Pattern: `/^(I |we )*open the history(?: of "([^"]*)" in the "([^"]*)" list)?$/`

### Then the history should list "Added."

Assert that the history lists (or does not list) an entry: what was done, as the admin writes it ("Added.", "Changed Question text."), and with "by" the account (a handle of the users registry or a user name).

```gherkin
Then the history should list "Added."
Then the history should list "Changed Question text." by "editor"
And the history should list "Added choice “Yes”." by "administrator"
Then the history should not list "Deleted choice"
And the history should list "Added." by "editor"
```

Pattern: `/^the history should( not)* list "([^"]*)"(?: by "([^"]*)")?$/`

### Then the history should have 1 entry

Assert how many entries the history of an object has.

```gherkin
Then the history should have 1 entry
Then the history should have 2 entries
And the history should have 3 entries
Then the history should have 2 entries
And the history should have 1 entry
```

Pattern: `/^the history should have (\d+) entr(?:y|ies)$/`

### Then the "Choices" inline should have 3 rows

Assert how many rows an inline shows, by its heading ("Choices"): the saved rows and the new ones, the template the admin copies new rows from left out.

```gherkin
Then the "Choices" inline should have 3 rows
Then the "Choices" inline should have 4 rows
And the "Questions" inline should have 1 row
Then the "Choices" inline should have 2 rows
And the "Questions" inline should have 5 rows
```

Pattern: `/^the "([^"]*)" inline should have (\d+) rows?$/`

### When I add a row to the "Choices" inline

Add a row to an inline with its "Add another …" link, as a person does.

```gherkin
When I add a row to the "Choices" inline
When we add a row to the "Choices" inline
And I add a row to the "Questions" inline
When I add a row to the "Choices" inline
And we add a row to the "Questions" inline
```

Pattern: `/^(I |we )*add a row to the "([^"]*)" inline$/`

### When I remove row 4 of the "Choices" inline

Remove a row of an inline, by its number from 1: a new row goes away with its "Remove" link; a saved row is marked for deletion with its "Delete" box (it is deleted when the form is saved).

```gherkin
When I remove row 4 of the "Choices" inline
When I remove row 2 of the "Choices" inline
And we remove row 1 of the "Questions" inline
When we remove row 3 of the "Choices" inline
And I remove row 1 of the "Choices" inline
```

Pattern: `/^(I |we )*remove row (\d+) of the "([^"]*)" inline$/`

### Then row 2 of the "Choices" inline should be marked for deletion

Assert whether a saved row of an inline is marked for deletion (its "Delete" box ticked).

```gherkin
Then row 2 of the "Choices" inline should be marked for deletion
Then row 1 of the "Choices" inline should not be marked for deletion
And row 1 of the "Questions" inline should be marked for deletion
Then row 3 of the "Choices" inline should not be marked for deletion
And row 2 of the "Choices" inline should not be marked for deletion
```

Pattern: `/^row (\d+) of the "([^"]*)" inline should( not)* be marked for deletion$/`

### When I set "Choice text" to "Yes" in row 1 of the "Choices" inline

Set a field of one row of an inline: by its column in a table, by its label in a stacked row (see "I set "…" to "…"" for the values each kind takes).

```gherkin
When I set "Choice text" to "Yes" in row 1 of the "Choices" inline
When I set "Votes" to "5" in row 1 of the "Choices" inline
And we set "Choice text" to "No" in row 2 of the "Choices" inline
When I set "Question text" to "Inline question" in row 1 of the "Questions" inline
And I set "Date published" to "2026-01-15 10:30:00" in row 1 of the "Questions" inline
```

Pattern: `/^(I |we )*set "([^"]*)" to "([^"]*)" in row (\d+) of the "([^"]*)" inline$/`

### When I fill in the "Choices" inline:

Fill the rows of an inline from a table: its first row names the columns (the fields), each next row fills one inline row, from the first; the step adds rows when the inline has too few.

```gherkin
When I fill in the "Choices" inline:
And I fill in the "Choices" inline:
When we fill in the "Questions" inline:
And we fill in the "Choices" inline:
Given I fill in the "Choices" inline:
```

Pattern: `/^(I |we )*fill in the "([^"]*)" inline:$/`

### Then row 1 of the "Choices" inline should have "Yes" in "Choice text"

Assert what a field of one row of an inline holds (see "… should be set to …" for how each kind reads).

```gherkin
Then row 1 of the "Choices" inline should have "Yes" in "Choice text"
Then row 1 of the "Choices" inline should have "5" in "Votes"
And row 2 of the "Choices" inline should have "No" in "Choice text"
Then row 1 of the "Questions" inline should have "Inline question" in "Question text"
And row 2 of the "Choices" inline should have "0" in "Votes"
```

Pattern: `/^row (\d+) of the "([^"]*)" inline should have "([^"]*)" in "([^"]*)"$/`

### Then the "Choices" inline should list "Yes"

Assert that some row of an inline holds (or no row holds) a value, in any of its fields.

```gherkin
Then the "Choices" inline should list "Yes"
Then the "Choices" inline should not list "Maybe"
And the "Questions" inline should list "Which instrument would you learn?"
Then the "Choices" inline should list "No"
And the "Choices" inline should not list "Yes"
```

Pattern: `/^the "([^"]*)" inline should( not)* list "([^"]*)"$/`

### When I search the list for "train"

Search the change list with its search box (the model's search fields), as a person does: type, then "Search".

```gherkin
When I search the list for "train"
When we search the list for "Which"
And I search the list for "editor"
When I search the list for ""
And we search the list for "no such question at all"
```

Pattern: `/^(I |we )*search the list for "([^"]*)"$/`

### Then the search should find 2 results

Assert what the last search found: the count the list writes beside the search box ("2 results (24 total)"), with the total when the step gives it.

```gherkin
Then the search should find 2 results
Then the search should find 2 results of 24
And the search should find 1 result
Then the search should find 0 results of 24
And the search should find 12 results
```

Pattern: `/^the search should find (\d+) results?(?: of (\d+))?$/`

### Then the list should show "Which river is the longest?"

Assert that the change list shows (or does not show) a row, by the object's text in its first column (the link to its page).

```gherkin
Then the list should show "Which river is the longest?"
Then the list should not show "What's up?"
And the list should show "editor"
Then the list should show "Do you travel by train or by plane?"
And the list should not show "Which train journey is the most beautiful?"
```

Pattern: `/^the list should( not)* show "([^"]*)"$/`

### Then the list should have 10 rows

Assert how many rows the change list shows on its current page.

```gherkin
Then the list should have 10 rows
Then the list should have 2 rows
And the list should have 1 row
Then the list should have 4 rows
And the list should have 0 rows
```

Pattern: `/^the list should have (\d+) rows?$/`

### Then the list should count 24 questions

Assert the count the change list gives below its rows for all its pages ("24 questions"): the number, and the name the list counts in.

```gherkin
Then the list should count 24 questions
Then the list should count 1 question
And the list should count 3 users
Then the list should count 12 questions
And the list should count 0 questions
```

Pattern: `/^the list should count (\d+) ([^"]+)$/`

### Then the list columns should be "Question text", "Date published", "Category", "Published recently?"

Assert the headings of the change list's columns, in order (the column of the selection boxes left out).

```gherkin
Then the list columns should be "Question text", "Date published", "Category", "Published recently?"
Then the list columns should be "Username", "Email address", "First name", "Last name", "Staff status"
And the list columns should be "Name"
Then the list columns should be "Category"
And the list columns should be "Tag"
```

Pattern: `/^the list columns should be ("[^"]*"(?:,\s*"[^"]*")*)$/`

### Then the "Which river is the longest?" row should show "Science" in the "Category" column

Assert the text of one cell of the change list: the row of an object, the column of a heading. A yes/no column shows an icon: write "yes" or "no".

```gherkin
Then the "Which river is the longest?" row should show "Science" in the "Category" column
Then the "editor" row should show "editor@example.com" in the "Email address" column
And the "viewer" row should show "yes" in the "Staff status" column
Then the "What's up?" row should show "no" in the "Published recently?" column
And the "What's up?" row should show "Jan. 6, 2025, 9 a.m." in the "Date published" column
```

Pattern: `/^the "([^"]*)" row should show "([^"]*)" in the "([^"]*)" column$/`

### Then the first row of the list should be "What's up?"

Assert which row comes first, or last, on the current page of the list.

```gherkin
Then the first row of the list should be "What's up?"
Then the last row of the list should be "Which breakfast keeps you going?"
And the first row of the list should be "administrator"
Then the first row of the list should be "Which breakfast keeps you going?"
And the last row of the list should be "viewer"
```

Pattern: `/^the (first|last) row of the list should be "([^"]*)"$/`

### Then "What's up?" should come before "Which fruit do you eat most?" in the list

Assert that one row comes before another on the current page of the list.

```gherkin
Then "What's up?" should come before "Which fruit do you eat most?" in the list
Then "administrator" should come before "viewer" in the list
And "Which river is the longest?" should come before "Which season do you like best?" in the list
Then "Which breakfast keeps you going?" should come before "What's up?" in the list
And "editor" should come before "viewer" in the list
```

Pattern: `/^"([^"]*)" should come before "([^"]*)" in the list$/`

### When I sort the list by "Date published"

Sort the change list by a column, with the column's heading as a person does: a first click sorts ascending, a second descending.

```gherkin
When I sort the list by "Date published"
When I sort the list by "Date published" in descending order
And we sort the list by "Question text" in ascending order
When I sort the list by "Username"
And I sort the list by "Category" in descending order
```

Pattern: `/^(I |we )*sort the list by "([^"]*)"(?: in (ascending|descending) order)?$/`

### Then the list should be sorted by "Date published" in ascending order

Assert the order the change list is sorted in by a column, as the column's heading shows it.

```gherkin
Then the list should be sorted by "Date published" in ascending order
Then the list should be sorted by "Date published" in descending order
And the list should be sorted by "Question text" in ascending order
Then the list should be sorted by "Username" in descending order
And the list should be sorted by "Category" in ascending order
```

Pattern: `/^the list should be sorted by "([^"]*)" in (ascending|descending) order$/`

### When I choose "Science" in the "By category" filter

Choose a value in a filter of the list's sidebar ("By category"), by the value's text as the filter shows it ("Science", "Any date", "All").

```gherkin
When I choose "Science" in the "By category" filter
When I choose "All" in the "By category" filter
And we choose "Yes" in the "By staff status" filter
When I choose "Editors" in the "By groups" filter
And I choose "Any date" in the "By date published" filter
```

Pattern: `/^(I |we )*choose "([^"]*)" in the "([^"]*)" filter$/`

### Then the "By category" filter should be set to "Science"

Assert the value a filter of the sidebar is set to (the one it marks as chosen).

```gherkin
Then the "By category" filter should be set to "Science"
Then the "By category" filter should be set to "All"
And the "By staff status" filter should be set to "Yes"
Then the "By date published" filter should be set to "Any date"
And the "By groups" filter should be set to "Editors"
```

Pattern: `/^the "([^"]*)" filter should be set to "([^"]*)"$/`

### When I clear all filters

Clear every filter of the list with the sidebar's "Clear all filters" link (the list then shows all its rows again).

```gherkin
When I clear all filters
When we clear all filters
And I clear all filters
When I clear all the filters
And we clear all the filters
```

Pattern: `/^(I |we )*clear all (?:the )?filters$/`

### When I show the filter counts

Show the counts of the filters' values ("Show counts" in the sidebar): each value then says how many rows it keeps, "Science (5)".

```gherkin
When I show the filter counts
When we show the filter counts
And I show the filter counts
Then I show the filter counts
Given I show the filter counts
```

Pattern: `/^(I |we )*show the filter counts$/`

### Then the "By category" filter should count 5 for "Science"

Assert the count a filter's value shows once the counts are on (see "I show the filter counts"): "Science (5)".

```gherkin
Then the "By category" filter should count 5 for "Science"
Then the "By category" filter should count 4 for "Travel"
And the "By category" filter should count 2 for "-"
Then the "By staff status" filter should count 3 for "Yes"
And the "By groups" filter should count 1 for "Viewers"
```

Pattern: `/^the "([^"]*)" filter should count (\d+) for "([^"]*)"$/`

### When I choose "2025" in the date drill-down

Choose a date in the list's date drill-down above the rows: a year, then a month ("January 2025"), then a day; "All dates" goes back to every date.

```gherkin
When I choose "2025" in the date drill-down
When I choose "January 2025" in the date drill-down
And we choose "All dates" in the date drill-down
When I choose "2026" in the date drill-down
And I choose "June 2026" in the date drill-down
```

Pattern: `/^(I |we )*choose "([^"]*)" in the date drill-down$/`

### Then the date drill-down should offer "2025"

Assert that the date drill-down offers (or does not offer) a date.

```gherkin
Then the date drill-down should offer "2025"
Then the date drill-down should offer "January 2025"
And the date drill-down should not offer "2024"
Then the date drill-down should offer "All dates"
And the date drill-down should not offer "July 2026"
```

Pattern: `/^the date drill-down should( not)* offer "([^"]*)"$/`

### When I go to page 2 of the list

Go to a page of the list with its paginator.

```gherkin
When I go to page 2 of the list
When we go to page 3 of the list
And I go to page 1 of the list
When I go to page 2 of the list
And we go to page 1 of the list
```

Pattern: `/^(I |we )*go to page (\d+) of the list$/`

### Then the list should be on page 2

Assert the page of the list on screen.

```gherkin
Then the list should be on page 2
Then the list should be on page 1
And the list should be on page 3
Then the list should be on page 1
And the list should be on page 2
```

Pattern: `/^the list should be on page (\d+)$/`

### Then the list should have 3 pages

Assert how many pages the list has.

```gherkin
Then the list should have 3 pages
Then the list should have 1 page
And the list should have 2 pages
Then the list should have 3 pages
And the list should have 1 page
```

Pattern: `/^the list should have (\d+) pages?$/`

### When I show all rows of the list

Show every row of the list on one page, with the paginator's "Show all" link (offered while the list is short enough: list_max_show_all).

```gherkin
When I show all rows of the list
When we show all rows of the list
And I show all rows of the list
When I show all the rows of the list
And we show all the rows of the list
```

Pattern: `/^(I |we )*show all (?:the )?rows of the list$/`

### When I select "Which river is the longest?" in the list

Tick (or clear) the selection box of a row of the list, by the object's text, for an action.

```gherkin
When I select "Which river is the longest?" in the list
When I unselect "Which river is the longest?" in the list
And we select "Action test question one" in the list
When I select "What's up?" in the list
And I unselect "What's up?" in the list
```

Pattern: `/^(I |we )*(select|unselect) "([^"]*)" in the list$/`

### When I select all rows on the page

Tick the box above the list that selects every row of the page.

```gherkin
When I select all rows on the page
When we select all rows on the page
And I select all the rows on the page
When I select all rows on the page
And we select all the rows on the page
```

Pattern: `/^(I |we )*select all (?:the )?rows on the page$/`

### When I select everything in the list

Select every row of the list, on all its pages: the rows of the page, then the link "Select all 24 questions" the admin offers then.

```gherkin
When I select everything in the list
When we select everything in the list
And I select everything in the list
Then I select everything in the list
Given we select everything in the list
```

Pattern: `/^(I |we )*select everything in the list$/`

### When I clear the selection

Clear the selection of the list with the admin's "Clear selection" link (after selecting across pages), or by clearing every box.

```gherkin
When I clear the selection
When we clear the selection
And I clear the selection
Then I clear the selection
Given we clear the selection
```

Pattern: `/^(I |we )*clear the selection$/`

### Then the selection should read "2 of 10 selected"

Assert what the action bar says about the selection: "2 of 10 selected", or "All 24 selected" after selecting across all pages.

```gherkin
Then the selection should read "2 of 10 selected"
Then the selection should read "All 24 selected"
And the selection should read "0 of 10 selected"
Then the selection should read "10 of 10 selected"
And the selection should read "1 of 3 selected"
```

Pattern: `/^the selection should read "([^"]*)"$/`

### Then the list should offer the action "Delete selected questions"

Assert that the action list of the change list offers (or does not offer) an action, by its text ("Delete selected questions").

```gherkin
Then the list should offer the action "Delete selected questions"
Then the list should offer the action "Reset the votes of the selected questions"
And the list should not offer the action "Delete selected questions"
Then the list should not offer the action "Reset the votes of the selected questions"
And the list should offer the action "Delete selected users"
```

Pattern: `/^the list should( not)* offer the action "([^"]*)"$/`

### When I run the action "Delete selected questions"

Run an action on the rows that are selected: choose it in the action list and press the button beside it ("Run", "Go" on older releases). An action that asks first (such as "Delete selected …") opens its confirmation.

```gherkin
When I run the action "Delete selected questions"
When I run the action "Reset the votes of the selected questions"
And we run the action "Delete selected questions"
When we run the action "Reset the votes of the selected questions"
And I run the action "Delete selected tags"
```

Pattern: `/^(I |we )*run the action "([^"]*)"$/`

### Given I am a logged in user with the "editor" user

Log in to the admin as an account of the users registry (`worldParameters.users` in cucumber.js), by its handle. An account that logged in earlier in the run takes its session over; otherwise the step logs in through the login form. The step ends on the admin index.

```gherkin
Given I am a logged in user with the "editor" user
Given we are a logged in user with the "administrator" user
Given I am a logged in user with "viewer"
And I am a logged in user with the "viewer" user
Given we are a logged in user with the "editor" user
```

Pattern: `/^(I am |we are )*a logged in user with( the)* "([^"]*)"( user)*$/`

### When I log in as "editor" with the login form

Log in through the admin login form as an account of the users registry, as a person does: a new session, never one taken over. For the scenarios that test the form itself; the step fails when the admin refuses the login.

```gherkin
When I log in as "editor" with the login form
When we log in as "viewer" with the login form
And I log in as "administrator" with the login form
When I log in as "viewer" with the login form
Then we log in as "editor" with the login form
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the login form$/`

### When I log in with the user name "nobody" and the password "Wrong-password-1"

Send the admin login form with a user name and a password. The step does not expect the login to succeed: assert the outcome with the next step. A new password (after a password change) logs in this way too.

```gherkin
When I log in with the user name "nobody" and the password "Wrong-password-1"
When we log in with the user name "viewer" and the password "Not-the-password-2"
And I log in with the user name "editor" and the password "Changed-pass-2026!"
When I log in with the user name "" and the password "Wrong-password-1"
When we log in with the user name "Someone unknown" and the password "x"
```

Pattern: `/^(I |we )*log in with the user name "([^"]*)" and the password "([^"]*)"$/`

### Then the login should be refused with "Please enter the correct username and password for a staff account."

Assert that the login page refused the login with an error (or a part of it), and that nobody is signed in. The admin writes one error for a wrong password, an unknown user name and an account that is not staff alike.

```gherkin
Then the login should be refused with "Please enter the correct username and password for a staff account."
Then the login should be refused with "Note that both fields may be case-sensitive."
And the login should be refused with "Please enter the correct username and password"
Then the login should be refused with "for a staff account"
Then the login should be refused with "Please enter the correct username and password for a staff account. Note that both fields may be case-sensitive."
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

### Given I am not logged in

Start as a visitor of the admin: no session (the cookies of the browser cleared), on the admin login page. webship-js's "I am an anonymous user" opens the site's root instead, which a plain project does not have (the browser then logs its 404).

```gherkin
Given I am not logged in
Given we are not logged in
And I am not logged in
Given I am not logged in
When we are not logged in
```

Pattern: `/^(I am |we are )*not logged in$/`

### When I log out

Log out as a person does: the "Log out" button of the user tools (a form the admin sends with POST), then the "Logged out" page. On a page that is not the admin's, the step opens the admin index first.

```gherkin
When I log out
When we log out
And I log out
Then I log out
Given I log out
```

Pattern: `/^(I |we )*log out$/`

### Then I should be logged in as "editor"

Assert who the admin greets in its user tools ("Welcome, editor."): a handle of the users registry or a user name. The admin greets an account by its first name when it has one, else by its user name.

```gherkin
Then I should be logged in as "editor"
Then we should be logged in as "administrator"
And I should be logged in as "viewer"
Then I should be logged in as "editor"
And we should be logged in as "viewer"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

### Then I should be logged in

Assert that someone is, or nobody is, logged in to the admin. On a page that is not the admin's, the step opens the admin index to see.

```gherkin
Then I should be logged in
Then I should not be logged in
And we should be logged in
And we should not be logged in
Then I should not be logged in
```

Pattern: `/^(I |we )*should( not)* be logged in$/`

### Then I should be on the admin login page

Assert that the page is (or is not) the admin login page: the form with "Username" and "Password" that a visitor is sent to.

```gherkin
Then I should be on the admin login page
Then I should not be on the admin login page
And we should be on the admin login page
Then we should not be on the admin login page
And I should be on the admin login page
```

Pattern: `/^(I |we )*should( not)* be on the admin login page$/`
