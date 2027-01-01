# @webship-js/jira-steps

> Source: @webship-js/jira-steps 2.0.5 (npm, MIT), https://github.com/webship/jira-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I create the dashboard "Suite dashboard"
- When I open the dashboard "Suite dashboard"
- Then the dashboard title should be "System Dashboard"
- Then I should see the "Assigned to Me" gadget
- Then the "Assigned to Me" gadget should contain "Fix the login redirect"
- Then I should see the dashboard "Suite dashboard" in my dashboards
- When I delete the dashboard "Suite dashboard"
- Given the dashboard "Suite dashboard" is removed
- Given I am on the "summary" settings of the "SCRUM" project
- Then I should see the settings of the "Scrum Sample" project
- Then I should be refused the project settings
- Then I should see the account "developer" in the user list
- Then I should be in the administration area
- Given I am on the board of the "KAN" project
- Given I am on the backlog of the "SCRUM" project
- Then the board should have the "In Progress" column
- Then the board columns should be "Backlog, Selected for Development, In Progress, Done"
- Then I should see the card "KAN-1" on the board
- Then the card "KAN-1" should be in the "Backlog" column
- When I move the card "KAN-1" to the "Selected for Development" column
- Then the board should have no active sprint
- Then the board should show the sprint "Suite Sprint"
- When I create the sprint "Suite Sprint"
- Then I should see the sprint "Suite Sprint" in the backlog
- Then the sprint "Suite Sprint" should be active
- When I add the issue "SCRUM-3" to the sprint "Suite Sprint"
- Then the issue "SCRUM-3" should be in the sprint "Suite Sprint"
- Then the issue "SCRUM-3" should be in the backlog
- When I start the sprint "Suite Sprint"
- When I complete the active sprint
- When I delete the sprint "Suite Sprint"
- Given the sprint "Suite Sprint" is removed from the "SCRUM" project
- When I open the create issue dialog
- When I create a "Task" issue in the "Scrum Sample" project with the summary "Check the footer links"
- When I open the issue I created
- When I open the issue "SCRUM-1"
- Then the issue "Check the footer links" should exist
- Then I should see that the issue cannot be viewed
- Then the issue status should be "To Do"
- Then the issue description should contain "Seeded by the site build script"
- When I open the edit issue dialog
- When I change the issue summary to "Check every footer link"
- When I move the issue to "In Progress"
- Then the issue should offer the "In Progress" transition
- When I comment "Checked on the staging site." on the issue
- Then I should see the comment "Checked on the staging site." on the issue
- Then the comment "Checked on the staging site." should be by "Developer Test"
- When I delete the comment "Checked on the staging site." from the issue
- When I assign the issue to "Reporter Test"
- When I assign the issue to me
- Then the issue should offer the "Delete" operation
- When I delete the issue
- Given the issue "Check the footer links" is removed
- When I search for issues with the query "project = KAN ORDER BY key ASC"
- Given I am on the issue search for "project = KAN ORDER BY key ASC"
- When I search for issues containing "release notes"
- When I switch the issue search to the advanced mode
- Then the issue search should be in the advanced mode
- When I switch the search results to the list view
- Then the search should find 3 issues
- Then the search should find at least 1 issue
- Then the search should find no issues
- Then I should see the issue "KAN-1" in the search results
- Then I should see the search error "Field 'projectt' does not exist or you do not have permission to view it."
- When I open the issue "KAN-2" from the search results
- When I save the search as the filter "Open footer work"
- Then the search should be the filter "Sample open issues"
- When I open the filter "Sample open issues"
- Then I should see the filter "Open footer work" in my filters
- When I delete the filter "Open footer work"
- Given the filter "Open footer work" is removed
- Given I am signed in as "developer"
- When I sign in with the "developer" account
- When I sign in as "developer" with the password "not-the-right-password"
- Given I am not signed in
- Given I am on the sign-in page
- When I sign out
- Then I should be signed in
- Then I should be signed in as "developer"
- Then I should see the sign-in form
- Then I should see the sign-in error "Incorrect username or password."
- Then I should be asked to sign in
- When I open the "Projects" menu of the top navigation
- When I choose "View All Projects" from the "Projects" menu of the top navigation
- Then I should see "Manage filters" in the "Issues" menu of the top navigation
- Then I should see the "Administration" menu in the top navigation
- When I search the site for "release notes"
- Given I am on the "projects" screen
- Given I am on the "SCRUM" project
- When I open "Backlog" in the project sidebar
- Then I should see "Backlog" in the project sidebar
- Then the project sidebar should be of "Scrum Sample"
- Then I should see the success message "has been successfully created"
- When I close the messages on top of the page
- Then I should see the field error "You must specify a summary of the issue."
- Then the "Create Issue" dialog should be open
- When I submit the dialog
- When I submit the dialog expecting errors
- When I cancel the dialog
- When I pick "Scrum Sample" in the "Project" field
- When I fill in the "Summary" field of the dialog with "Check the footer links"
- Then I should see the dead link page
- Then the application version should start with "11."

Cucumber step definitions for testing Jira Software Data Center sites with webship-js.

- Install: `npm install --save-dev @webship-js/jira-steps`
- npm: https://www.npmjs.com/package/@webship-js/jira-steps
- Source: https://github.com/webship/jira-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions
- Load it: add `'node_modules/@webship-js/jira-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (103)

### When I create the dashboard "Suite dashboard"

Create a dashboard with the given name: open the Manage Dashboards page, press "Create new dashboard", type the name, press "Add" and wait for the dashboard to be in the list.

```gherkin
When I create the dashboard "Suite dashboard"
When I create the dashboard "Release overview"
When we create the dashboard "Team board"
And I create the dashboard "My work"
And we create the dashboard "Suite dashboard"
```

Pattern: `/^(I |we )*create the dashboard "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-create-the-dashboard

### When I open the dashboard "Suite dashboard"

Open a dashboard by its name: one of the favourite dashboards of the account, one of its own, or the "System Dashboard".

```gherkin
When I open the dashboard "Suite dashboard"
When I open the dashboard "System Dashboard"
When we open the dashboard "Release overview"
And I open the dashboard "Team board"
Given I open the dashboard "System Dashboard"
```

Pattern: `/^(I |we )*open the dashboard "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-open-the-dashboard

### Then the dashboard title should be "System Dashboard"

Assert the dashboard on the page has (or has not) the given title.

```gherkin
Then the dashboard title should be "System Dashboard"
Then the dashboard title should be "Suite dashboard"
And the dashboard title should be "Release overview"
Then the dashboard title should not be "System Dashboard"
And the dashboard title should not be "Team board"
```

Pattern: `/^the dashboard title should( not)* be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-the-dashboard-title-should-be

### Then I should see the "Assigned to Me" gadget

Assert the dashboard on the page shows (or does not show) a gadget with the given title.

```gherkin
Then I should see the "Assigned to Me" gadget
Then I should see the "Introduction" gadget
Then I should not see the "Pie Chart" gadget
And we should see the "Activity Stream" gadget
And I should not see the "Assigned to Me" gadget
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)" gadget$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-i-should-see-the-gadget

### Then the "Assigned to Me" gadget should contain "Fix the login redirect"

Assert a gadget of the dashboard on the page contains (or does not contain) a text, once its content has loaded.

```gherkin
Then the "Assigned to Me" gadget should contain "Fix the login redirect"
Then the "Introduction" gadget should contain "Welcome to"
And the "Assigned to Me" gadget should contain "Update the contact page"
Then the "Assigned to Me" gadget should not contain "Write the release notes"
And the "Introduction" gadget should not contain "Goodbye"
```

Pattern: `/^the "([^"]*)" gadget should( not)* contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-the-gadget-should-contain

### Then I should see the dashboard "Suite dashboard" in my dashboards

Assert the account owns (or does not own) a dashboard with the given name, on the "My" tab of the Manage Dashboards page.

```gherkin
Then I should see the dashboard "Suite dashboard" in my dashboards
Then I should not see the dashboard "Suite dashboard" in my dashboards
Then we should see the dashboard "Release overview" in our dashboards
And I should see the dashboard "Team board" in my dashboards
And we should not see the dashboard "My work" in our dashboards
```

Pattern: `/^(I |we )*should( not)* see the dashboard "([^"]*)" in (my|our) dashboards$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-i-should-see-the-dashboard-in-my-dashboards

### When I delete the dashboard "Suite dashboard"

Delete a dashboard the account owns, by its name, through the Operations menu of its row on the Manage Dashboards page and the confirmation dialog.

```gherkin
When I delete the dashboard "Suite dashboard"
When I delete the dashboard "Release overview"
When we delete the dashboard "Team board"
And I delete the dashboard "My work"
And we delete the dashboard "Suite dashboard"
```

Pattern: `/^(I |we )*delete the dashboard "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-delete-the-dashboard

### Given the dashboard "Suite dashboard" is removed

Make sure the account owns no dashboard with the given name: each one is deleted. Used at the start and the end of a scenario that creates a dashboard; it does nothing when there is none.

```gherkin
Given the dashboard "Suite dashboard" is removed
Given the dashboard "Release overview" is removed
And the dashboard "Team board" is removed
Then the dashboard "My work" is removed
And the dashboard "Suite dashboard" is removed
```

Pattern: `/^the dashboard "([^"]*)" is removed$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/given-the-dashboard-is-removed

### Given I am on the "summary" settings of the "SCRUM" project

Open a section of the settings of a project, by the key of the project: summary, users and roles, workflows, issue types, screens, fields, versions, components, permissions, notifications. It asserts nothing about the outcome: an account that is not an administrator of the project is refused, which "I should be refused the project settings" asserts.

```gherkin
Given I am on the "summary" settings of the "SCRUM" project
Given I am on the "users and roles" settings of the "SCRUM" project
When I go to the "workflows" settings of the "KAN" project
Given we are on the "permissions" settings of the "SCRUM" project
When we go to the "issue types" settings of the "KAN" project
```

Pattern: `/^(I am on|we are on|I go to|we go to) the "([^"]*)" settings of the "([^"]*)" project$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/given-i-am-on-the-settings-of-the-project

### Then I should see the settings of the "Scrum Sample" project

Assert the page is the settings of the project with the given name: the project header and the settings navigation show.

```gherkin
Then I should see the settings of the "Scrum Sample" project
Then I should see the settings of the "Kanban Sample" project
Then we should see the settings of the "Scrum Sample" project
And I should see the settings of the "Kanban Sample" project
And we should see the settings of the "Scrum Sample" project
```

Pattern: `/^(I |we )*should see the settings of the "([^"]*)" project$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-i-should-see-the-settings-of-the-project

### Then I should be refused the project settings

Assert the application refuses the settings of a project to the signed-in account ("You cannot edit the configuration of this project.").

```gherkin
Then I should be refused the project settings
Then we should be refused the project settings
And I should be refused the project settings
Then I should be refused the settings of the project
And we should be refused the settings of the project
```

Pattern: `/^(I |we )*should be refused the (project settings|settings of the project)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-i-should-be-refused-the-project-settings

### Then I should see the account "developer" in the user list

Assert the list of accounts on the User management page shows (or does not show) an account, by its username. The list is filtered by the username first, so the account is found whatever the size of the list. The suite only reads this list: accounts are never created or deleted by a step.

```gherkin
Then I should see the account "developer" in the user list
Then I should see the account "reporter" in the user list
Then I should not see the account "nobody" in the user list
And we should see the account "admin" in the user list
And I should not see the account "nobody" in the user list
```

Pattern: `/^(I |we )*should( not)* see the account "([^"]*)" in the user list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-i-should-see-the-account-in-the-user-list

### Then I should be in the administration area

Assert the page is (or is not) a page of the administration area: its header shows the "Administration" heading with the search for settings.

```gherkin
Then I should be in the administration area
Then I should not be in the administration area
Then we should be in the administration area
And I should be in the administration area
And we should not be in the administration area
```

Pattern: `/^(I |we )*should( not)* be in the administration area$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-i-should-be-in-the-administration-area

### Given I am on the board of the "KAN" project

Open the board of a project, by the key of the project: the Kanban board, or the active sprints of a Scrum board.

```gherkin
Given I am on the board of the "KAN" project
Given I am on the board of the "SCRUM" project
When I go to the board of the "KAN" project
Given we are on the board of the "SCRUM" project
When we go to the board of the "KAN" project
```

Pattern: `/^(I am on|we are on|I go to|we go to) the board of the "([^"]*)" project$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/given-i-am-on-the-board-of-the-project

### Given I am on the backlog of the "SCRUM" project

Open the backlog of the board of a project, by the key of the project.

```gherkin
Given I am on the backlog of the "SCRUM" project
When I go to the backlog of the "SCRUM" project
Given we are on the backlog of the "SCRUM" project
And I am on the backlog of the "SCRUM" project
When we go to the backlog of the "SCRUM" project
```

Pattern: `/^(I am on|we are on|I go to|we go to) the backlog of the "([^"]*)" project$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/given-i-am-on-the-backlog-of-the-project

### Then the board should have the "In Progress" column

Assert the board has (or has not) a column with the given name.

```gherkin
Then the board should have the "In Progress" column
Then the board should have the "Selected for Development" column
Then the board should not have the "Review" column
And the board should have the "Done" column
And the board should not have the "Backlog" column
```

Pattern: `/^the board should( not)* have the "([^"]*)" column$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-the-board-should-have-the-column

### Then the board columns should be "Backlog, Selected for Development, In Progress, Done"

Assert the columns of the board, in order, as a comma separated list.

```gherkin
Then the board columns should be "Backlog, Selected for Development, In Progress, Done"
Then the board columns should be "To Do, In Progress, Done"
And the board columns should be "To Do, In Progress, Done"
And the board columns should be "Backlog, Selected for Development, In Progress, Done"
Then the board columns should be "To Do, Done"
```

Pattern: `/^the board columns should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-the-board-columns-should-be

### Then I should see the card "KAN-1" on the board

Assert the board shows (or does not show) the card of an issue, by key or by exact summary.

```gherkin
Then I should see the card "KAN-1" on the board
Then I should see the card "Review the style guide" on the board
Then I should not see the card "SCRUM-1" on the board
And we should see the card "Broken link in the footer" on the board
And I should not see the card "Tidy the board" on the board
```

Pattern: `/^(I |we )*should( not)* see the card "([^"]*)" on the board$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-i-should-see-the-card-on-the-board

### Then the card "KAN-1" should be in the "Backlog" column

Assert the card of an issue is (or is not) in the column with the given name.

```gherkin
Then the card "KAN-1" should be in the "Backlog" column
Then the card "Review the style guide" should be in the "Selected for Development" column
Then the card "KAN-2" should not be in the "Done" column
And the card "Tidy the board" should be in the "In Progress" column
And the card "SCRUM-3" should be in the "To Do" column
```

Pattern: `/^the card "([^"]*)" should( not)* be in the "([^"]*)" column$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-the-card-should-be-in-the-column

### When I move the card "KAN-1" to the "Selected for Development" column

Move the card of an issue to another column by dragging it with the mouse, as a person does: press on the card, move to the column, release. The issue goes through the transition to the status of that column; the step waits for the card to be in the column.

```gherkin
When I move the card "KAN-1" to the "Selected for Development" column
When I move the card "Review the style guide" to the "In Progress" column
When we move the card "KAN-2" to the "Done" column
And I move the card "Tidy the board" to the "Backlog" column
And we move the card "SCRUM-3" to the "In Progress" column
```

Pattern: `/^(I |we )*move the card "([^"]*)" to the "([^"]*)" column$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-move-the-card-to-the-column

### Then the board should have no active sprint

Assert the board says it has no active sprint ("There are no active sprints"), as a Scrum board does between sprints.

```gherkin
Then the board should have no active sprint
And the board should have no active sprint
Then the board should have no active sprints
And the board should have no active sprints
But the board should have no active sprint
```

Pattern: `/^the board should have no active sprints?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-the-board-should-have-no-active-sprint

### Then the board should show the sprint "Suite Sprint"

Assert the sprint the board is showing is (or is not) the one with the given name: the heading of an active sprints board names the sprint.

```gherkin
Then the board should show the sprint "Suite Sprint"
Then the board should show the sprint "Sprint 1"
And the board should show the sprint "Suite Sprint"
Then the board should not show the sprint "Sprint 2"
And the board should not show the sprint "Old Sprint"
```

Pattern: `/^the board should( not)* show the sprint "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-the-board-should-show-the-sprint

### When I create the sprint "Suite Sprint"

Create a sprint in the backlog on the page: press "Create sprint", type the name, press "Create" and wait for the sprint to show above the backlog.

```gherkin
When I create the sprint "Suite Sprint"
When I create the sprint "Sprint 7"
When we create the sprint "Release sprint"
And I create the sprint "Hardening"
And we create the sprint "Suite Sprint"
```

Pattern: `/^(I |we )*create the sprint "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-create-the-sprint

### Then I should see the sprint "Suite Sprint" in the backlog

Assert the backlog shows (or does not show) a sprint with the given name.

```gherkin
Then I should see the sprint "Suite Sprint" in the backlog
Then I should not see the sprint "Suite Sprint" in the backlog
Then we should see the sprint "Sprint 7" in the backlog
And I should see the sprint "Hardening" in the backlog
And we should not see the sprint "Release sprint" in the backlog
```

Pattern: `/^(I |we )*should( not)* see the sprint "([^"]*)" in the backlog$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-i-should-see-the-sprint-in-the-backlog

### Then the sprint "Suite Sprint" should be active

Assert the sprint with the given name is (or is not) the active one in the backlog.

```gherkin
Then the sprint "Suite Sprint" should be active
Then the sprint "Suite Sprint" should not be active
And the sprint "Sprint 7" should be active
And the sprint "Hardening" should not be active
Then the sprint "Release sprint" should be active
```

Pattern: `/^the sprint "([^"]*)" should( not)* be active$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-the-sprint-should-be-active

### When I add the issue "SCRUM-3" to the sprint "Suite Sprint"

Send an issue of the backlog to a sprint, through the context menu of the issue (right-click → the sprint), and wait for it to be in the sprint.

```gherkin
When I add the issue "SCRUM-3" to the sprint "Suite Sprint"
When I add the issue "Write the release notes" to the sprint "Suite Sprint"
When we add the issue "SCRUM-1" to the sprint "Sprint 7"
And I add the issue "Export the report" to the sprint "Hardening"
And we add the issue "SCRUM-2" to the sprint "Release sprint"
```

Pattern: `/^(I |we )*add the issue "([^"]*)" to the sprint "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-add-the-issue-to-the-sprint

### Then the issue "SCRUM-3" should be in the sprint "Suite Sprint"

Assert an issue is (or is not) in the sprint with the given name, in the backlog on the page.

```gherkin
Then the issue "SCRUM-3" should be in the sprint "Suite Sprint"
Then the issue "Write the release notes" should be in the sprint "Suite Sprint"
Then the issue "SCRUM-1" should not be in the sprint "Suite Sprint"
And the issue "Export the report" should be in the sprint "Hardening"
And the issue "SCRUM-2" should not be in the sprint "Sprint 7"
```

Pattern: `/^the issue "([^"]*)" should( not)* be in the sprint "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-the-issue-should-be-in-the-sprint

### Then the issue "SCRUM-3" should be in the backlog

Assert an issue is (or is not) in the backlog itself, below the sprints.

```gherkin
Then the issue "SCRUM-3" should be in the backlog
Then the issue "Write the release notes" should be in the backlog
Then the issue "SCRUM-1" should not be in the backlog
And the issue "Export the report" should be in the backlog
And the issue "SCRUM-2" should not be in the backlog
```

Pattern: `/^the issue "([^"]*)" should( not)* be in the backlog$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-the-issue-should-be-in-the-backlog

### When I start the sprint "Suite Sprint"

Start a planned sprint from the backlog: press its "Start sprint" button, keep the dates the dialog proposes, press "Start". The active sprints board opens. A sprint without an issue cannot be started, and a board runs one sprint at a time unless parallel sprints are turned on.

```gherkin
When I start the sprint "Suite Sprint"
When I start the sprint "Sprint 7"
When we start the sprint "Release sprint"
And I start the sprint "Hardening"
And we start the sprint "Suite Sprint"
```

Pattern: `/^(I |we )*start the sprint "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-start-the-sprint

### When I complete the active sprint

Complete the active sprint from the board: press "Complete sprint", keep the proposal for the open issues (back to the backlog) and confirm. The sprint report opens.

```gherkin
When I complete the active sprint
When we complete the active sprint
And I complete the active sprint
When I complete the sprint on the board
And we complete the sprint on the board
```

Pattern: `/^(I |we )*complete the (active sprint|sprint on the board)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-complete-the-active-sprint

### When I delete the sprint "Suite Sprint"

Delete a planned sprint from the backlog through its menu ("Delete sprint") and the confirmation dialog. Its issues go back to the backlog.

```gherkin
When I delete the sprint "Suite Sprint"
When I delete the sprint "Sprint 7"
When we delete the sprint "Release sprint"
And I delete the sprint "Hardening"
And we delete the sprint "Suite Sprint"
```

Pattern: `/^(I |we )*delete the sprint "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-delete-the-sprint

### Given the sprint "Suite Sprint" is removed from the "SCRUM" project

Make sure the board of a project has no sprint with the given name, in any state. Used at the start and the end of a scenario that creates a sprint. A completed sprint has no delete in the screens, so this step removes the sprint through the sprint resource of the application, with the session of the signed-in account (it needs the Manage Sprints permission); it does nothing when there is no such sprint.

```gherkin
Given the sprint "Suite Sprint" is removed from the "SCRUM" project
Given the sprint "Sprint 7" is removed from the "SCRUM" project
And the sprint "Release sprint" is removed from the "SCRUM" project
Then the sprint "Hardening" is removed from the "SCRUM" project
And the sprint "Suite Sprint" is removed from the "SCRUM" project
```

Pattern: `/^the sprint "([^"]*)" is removed from the "([^"]*)" project$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/given-the-sprint-is-removed-from-the-project

### When I open the create issue dialog

Open the Create dialog from the "Create" button of the top navigation. Fill it with the field steps ("I pick ... in the "Project" field", "I fill in the "Summary" field of the dialog with") and submit it with "I submit the dialog".

```gherkin
When I open the create issue dialog
When we open the create issue dialog
And I open the create issue dialog
Given I open the create issue dialog
When open the create issue dialog
```

Pattern: `/^(I |we )*open the create issue dialog$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-open-the-create-issue-dialog

### When I create a "Task" issue in the "Scrum Sample" project with the summary "Check the footer links"

Create an issue in one step: open the Create dialog, pick the project (by its name or key) and the issue type, type the summary, press "Create" and wait for the flag that names the new issue. The key of the new issue is remembered for "I open the issue I created".

```gherkin
When I create a "Task" issue in the "Scrum Sample" project with the summary "Check the footer links"
When I create a "Bug" issue in the "Kanban Sample" project with the summary "Search box loses focus"
When we create a "Story" issue in the "SCRUM" project with the summary "Export the report"
And I create an "Epic" issue in the "Scrum Sample" project with the summary "Checkout"
Given I create a "Task" issue in the "KAN" project with the summary "Tidy the board"
```

Pattern: `/^(I |we )*create (a|an) "([^"]*)" issue in the "([^"]*)" project with the summary "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-create-a-issue-in-the-project-with-the-summary

### When I open the issue I created

Open the issue the last "I create ... issue" step made.

```gherkin
When I open the issue I created
When we open the issue we created
And I open the issue I created
Then I open the issue I created
And we open the issue we created
```

Pattern: `/^(I |we )*open the issue (I|we) created$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-open-the-issue-i-created

### When I open the issue "SCRUM-1"

Open the page of an issue, by its key or by its exact summary.

```gherkin
When I open the issue "SCRUM-1"
Given I open the issue "KAN-2"
When we open the issue "Write the release notes"
And I open the issue "Broken link in the footer"
Given I am on the issue "SCRUM-1"
```

Pattern: `/^(I open|we open|I am on|we are on) the issue "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-open-the-issue

### Then the issue "Check the footer links" should exist

Assert an issue is (or is not) there for the signed-in account, by key or by exact summary: a deleted issue, and one the account may not browse, are not there.

```gherkin
Then the issue "Check the footer links" should exist
Then the issue "Check the footer links" should not exist
Then the issue "SCRUM-1" should exist
And the issue "NOPE-1" should not exist
And the issue "Write the release notes" should exist
```

Pattern: `/^the issue "([^"]*)" should( not)* exist$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-the-issue-should-exist

### Then I should see that the issue cannot be viewed

Assert the page says the issue cannot be viewed, as for a deleted issue or one the account may not browse ("You can't view this issue").

```gherkin
Then I should see that the issue cannot be viewed
Then we should see that the issue cannot be viewed
And I should see that the issue cannot be viewed
Then I should not see that the issue cannot be viewed
And we should not see that the issue cannot be viewed
```

Pattern: `/^(I |we )*should( not)* see that the issue cannot be viewed$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-i-should-see-that-the-issue-cannot-be-viewed

### Then the issue status should be "To Do"

Assert a field of the issue on the page is (or is not) the given text. The fields are key, summary, project, type, status, priority, resolution, assignee, reporter, labels and description.

```gherkin
Then the issue status should be "To Do"
Then the issue summary should be "Write the release notes"
Then the issue assignee should be "Developer Test"
And the issue type should not be "Bug"
And the issue resolution should be "Unresolved"
```

Pattern: `/^the issue (key|summary|project|type|status|priority|resolution|assignee|reporter|labels|description) should( not)* be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-the-issue-status-should-be

### Then the issue description should contain "Seeded by the site build script"

Assert a field of the issue on the page contains (or does not contain) the given text.

```gherkin
Then the issue description should contain "Seeded by the site build script"
Then the issue key should contain "SCRUM-"
Then the issue summary should contain "release notes"
And the issue description should not contain "secret"
And the issue assignee should contain "Developer"
```

Pattern: `/^the issue (key|summary|project|type|status|priority|resolution|assignee|reporter|labels|description) should( not)* contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-the-issue-description-should-contain

### When I open the edit issue dialog

Open the Edit dialog of the issue on the page. Change its fields with the field steps and save with "I submit the dialog".

```gherkin
When I open the edit issue dialog
When we open the edit issue dialog
And I open the edit issue dialog
Given I open the edit issue dialog
When open the edit issue dialog
```

Pattern: `/^(I |we )*open the edit issue dialog$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-open-the-edit-issue-dialog

### When I change the issue summary to "Check every footer link"

Change the summary or the description of the issue on the page through the Edit dialog: open it, replace the text, press "Update" and wait for the issue view to show the change.

```gherkin
When I change the issue summary to "Check every footer link"
When I change the issue description to "The footer has four links."
When we change the issue summary to "Export the report as PDF"
And I change the issue description to "Updated by the suite"
And we change the issue summary to "Tidy the Kanban board"
```

Pattern: `/^(I |we )*change the issue (summary|description) to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-change-the-issue-summary-to

### When I move the issue to "In Progress"

Move the issue on the page through its workflow: open the workflow button (it shows the current status) and choose the transition by its name, or by the name of the status it leads to (in the default workflows the two are the same). Waits for the status of the issue to change.

```gherkin
When I move the issue to "In Progress"
When I move the issue to "Done"
When we move the issue to "To Do"
And I move the issue to "Selected for Development"
And we move the issue to "Backlog"
```

Pattern: `/^(I |we )*move the issue to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-move-the-issue-to

### Then the issue should offer the "In Progress" transition

Assert the workflow button of the issue offers (or does not offer) a transition. The menu is opened to look, and closed again.

```gherkin
Then the issue should offer the "In Progress" transition
Then the issue should offer the "Done" transition
Then the issue should not offer the "To Do" transition
And the issue should offer the "Selected for Development" transition
And the issue should not offer the "Reopen" transition
```

Pattern: `/^the issue should( not)* offer the "([^"]*)" transition$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-the-issue-should-offer-the-transition

### When I comment "Checked on the staging site." on the issue

Add a comment to the issue on the page: press "Add comment", type the text into the editor, press "Add" and wait for the comment to show.

```gherkin
When I comment "Checked on the staging site." on the issue
When I comment "Needs a second look" on the issue
When we comment "Done in the last release" on the issue
And I comment "Waiting for the design" on the issue
And we comment "Thanks!" on the issue
```

Pattern: `/^(I |we )*comment "([^"]*)" on the issue$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-comment-on-the-issue

### Then I should see the comment "Checked on the staging site." on the issue

Assert the issue on the page has (or has not) a comment with the given text.

```gherkin
Then I should see the comment "Checked on the staging site." on the issue
Then I should not see the comment "Checked on the staging site." on the issue
Then we should see the comment "Needs a second look" on the issue
And I should see the comment "Thanks!" on the issue
And we should not see the comment "Waiting for the design" on the issue
```

Pattern: `/^(I |we )*should( not)* see the comment "([^"]*)" on the issue$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-i-should-see-the-comment-on-the-issue

### Then the comment "Checked on the staging site." should be by "Developer Test"

Assert the comment with the given text was written by the person with the given display name.

```gherkin
Then the comment "Checked on the staging site." should be by "Developer Test"
Then the comment "Needs a second look" should be by "Reporter Test"
And the comment "Thanks!" should be by "Site Administrator"
Then the comment "Checked on the staging site." should not be by "Reporter Test"
And the comment "Done in the last release" should not be by "Developer Test"
```

Pattern: `/^the comment "([^"]*)" should( not)* be by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-the-comment-should-be-by

### When I delete the comment "Checked on the staging site." from the issue

Delete the comment with the given text from the issue on the page, through its "Delete" action and the confirmation dialog. An account deletes its own comments; deleting the comments of others needs a permission.

```gherkin
When I delete the comment "Checked on the staging site." from the issue
When I delete the comment "Needs a second look" from the issue
When we delete the comment "Thanks!" from the issue
And I delete the comment "Waiting for the design" from the issue
And we delete the comment "Done in the last release" from the issue
```

Pattern: `/^(I |we )*delete the comment "([^"]*)" from the issue$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-delete-the-comment-from-the-issue

### When I assign the issue to "Reporter Test"

Assign the issue on the page to a person through the Assign dialog: the person is typed (display name or username) and picked from the suggestions.

```gherkin
When I assign the issue to "Reporter Test"
When I assign the issue to "Developer Test"
When we assign the issue to "reporter"
And I assign the issue to "Site Administrator"
And we assign the issue to "developer"
```

Pattern: `/^(I |we )*assign the issue to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-assign-the-issue-to

### When I assign the issue to me

Assign the issue on the page to the signed-in account with the "Assign to me" link of the People section.

```gherkin
When I assign the issue to me
When we assign the issue to us
And I assign the issue to me
When I assign the issue to myself
And I assign the issue to myself
```

Pattern: `/^(I |we )*assign the issue to (me|us|myself)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-assign-the-issue-to-me

### Then the issue should offer the "Delete" operation

Assert the issue on the page offers (or does not offer) an operation, by its text: the buttons of the issue (Edit, Add comment, Assign) and the items of the "More" menu (Log work, Clone, Move, Delete, ...). What an account is offered follows from its permissions.

```gherkin
Then the issue should offer the "Delete" operation
Then the issue should not offer the "Delete" operation
Then the issue should offer the "Edit" operation
And the issue should offer the "Clone" operation
And the issue should not offer the "Move" operation
```

Pattern: `/^the issue should( not)* offer the "([^"]*)" operation$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-the-issue-should-offer-the-operation

### When I delete the issue

Delete the issue on the page through More → Delete and the confirmation dialog. It needs the Delete Issues permission (in the default permission scheme: the administrators of the project).

```gherkin
When I delete the issue
When we delete the issue
And I delete the issue
When I delete the issue on the page
And we delete the issue on the page
```

Pattern: `/^(I |we )*delete the issue( on the page)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-delete-the-issue

### Given the issue "Check the footer links" is removed

Make sure no issue with the given summary is left: every issue with exactly this summary is opened and deleted through More → Delete. Used at the start and the end of a scenario that creates an issue, so a run that failed does not stop the next one. The signed-in account needs the Delete Issues permission; it does nothing when there is no such issue.

```gherkin
Given the issue "Check the footer links" is removed
Given the issue "Search box loses focus" is removed
And the issue "Export the report" is removed
Then the issue "Tidy the board" is removed
And the issue "Checkout" is removed
```

Pattern: `/^the issue "([^"]*)" is removed$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/given-the-issue-is-removed

### When I search for issues with the query "project = KAN ORDER BY key ASC"

Run a query (JQL) in the issue search, the way a person does: open the search, switch to the advanced mode, type the query and press Enter. The step waits for the outcome: results, the "no issues" message or an error under the query.

```gherkin
When I search for issues with the query "project = KAN ORDER BY key ASC"
When I search for issues with the query "project = SCRUM AND type = Bug"
When we search for issues with the query "assignee = currentUser() AND resolution = Unresolved"
And I search for issues with the query "status = Done"
When I search for issues with the query "projectt = KAN"
```

Pattern: `/^(I |we )*search for issues with the query "(.*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-search-for-issues-with-the-query

### Given I am on the issue search for "project = KAN ORDER BY key ASC"

Open the issue search for a query by its address, as a saved link to a search does (`/issues/?jql=...`). A query takes single or double quotes around its texts.

```gherkin
Given I am on the issue search for "project = KAN ORDER BY key ASC"
Given I am on the issue search for "project = SCRUM"
Given we are on the issue search for "summary ~ 'release notes'"
When I go to the issue search for "status = 'To Do'"
When we go to the issue search for "reporter = currentUser()"
```

Pattern: `/^(I am on|we are on|I go to|we go to) the issue search for "(.*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/given-i-am-on-the-issue-search-for

### When I search for issues containing "release notes"

Search in the basic mode of the issue search: type words into the "Contains text" box and press Enter.

```gherkin
When I search for issues containing "release notes"
When I search for issues containing "footer"
When we search for issues containing "pipeline"
And I search for issues containing "contact"
When search for issues containing "nothing-like-this"
```

Pattern: `/^(I |we )*search for issues containing "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-search-for-issues-containing

### When I switch the issue search to the advanced mode

Switch the issue search between its basic mode (the criteria buttons) and its advanced mode (the query box).

```gherkin
When I switch the issue search to the advanced mode
When I switch the issue search to the basic mode
When we switch the issue search to the advanced mode
And I switch the issue search to the basic mode
And we switch the issue search to the advanced mode
```

Pattern: `/^(I |we )*switch the issue search to the (basic|advanced) mode$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-switch-the-issue-search-to-the-advanced-mode

### Then the issue search should be in the advanced mode

Assert the issue search is in the basic or in the advanced mode.

```gherkin
Then the issue search should be in the advanced mode
Then the issue search should be in the basic mode
And the issue search should be in the advanced mode
And the issue search should be in the basic mode
Then the issue search should not be in the basic mode
```

Pattern: `/^the issue search should( not)* be in the (basic|advanced) mode$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-the-issue-search-should-be-in-the-advanced-mode

### When I switch the search results to the list view

Switch the results of the issue search between the list view (a table) and the detail view (a list next to the selected issue).

```gherkin
When I switch the search results to the list view
When I switch the search results to the detail view
When we switch the search results to the list view
And I switch the search results to the detail view
And we switch the search results to the list view
```

Pattern: `/^(I |we )*switch the search results to the (list|detail) view$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-switch-the-search-results-to-the-list-view

### Then the search should find 3 issues

Assert the number of issues the search found (the total it reports, not only the rows on the page).

```gherkin
Then the search should find 3 issues
Then the search should find 1 issue
Then the search should find 7 issues
And the search should find 4 issues
And the search should find 0 issues
```

Pattern: `/^the search should find (\d+) issues?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-the-search-should-find-3-issues

### Then the search should find at least 1 issue

Assert the search found at least the given number of issues.

```gherkin
Then the search should find at least 1 issue
Then the search should find at least 3 issues
And the search should find at least 2 issues
And the search should find at least 7 issues
Then the search should find at least 4 issues
```

Pattern: `/^the search should find at least (\d+) issues?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-the-search-should-find-at-least-1-issue

### Then the search should find no issues

Assert the search found nothing and says so ("No issues were found to match your search").

```gherkin
Then the search should find no issues
And the search should find no issues
Then the search should find no issue
And the search should find no issue
Then the search should find no issues at all
```

Pattern: `/^the search should find no issues?( at all)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-the-search-should-find-no-issues

### Then I should see the issue "KAN-1" in the search results

Assert the results of the search list (or do not list) an issue, by its key or by its exact summary.

```gherkin
Then I should see the issue "KAN-1" in the search results
Then I should see the issue "Write the release notes" in the search results
Then I should not see the issue "SCRUM-1" in the search results
And we should see the issue "Broken link in the footer" in the search results
And I should not see the issue "Review the style guide" in the search results
```

Pattern: `/^(I |we )*should( not)* see the issue "([^"]*)" in the search results$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-i-should-see-the-issue-in-the-search-results

### Then I should see the search error "Field 'projectt' does not exist or you do not have permission to view it."

Assert the search reports an error with the given text under the query, as for a field that does not exist.

```gherkin
Then I should see the search error "Field 'projectt' does not exist or you do not have permission to view it."
Then I should see the search error "does not exist"
Then we should see the search error "Error in the JQL Query"
And I should see the search error "does not exist or you do not have permission"
Then I should not see the search error "does not exist"
```

Pattern: `/^(I |we )*should( not)* see the search error "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-i-should-see-the-search-error

### When I open the issue "KAN-2" from the search results

Open an issue from the results of the search, by its key or by its exact summary.

```gherkin
When I open the issue "KAN-2" from the search results
When I open the issue "Write the release notes" from the search results
When we open the issue "SCRUM-1" from the search results
And I open the issue "Broken link in the footer" from the search results
And we open the issue "KAN-3" from the search results
```

Pattern: `/^(I |we )*open the issue "([^"]*)" from the search results$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-open-the-issue-from-the-search-results

### When I save the search as the filter "Open footer work"

Save the search on the page as a new filter with the given name: press "Save as", type the name, press "Save" and wait for the search to carry the name.

```gherkin
When I save the search as the filter "Open footer work"
When I save the search as the filter "My Kanban issues"
When we save the search as the filter "Bugs to fix"
And I save the search as the filter "Release notes"
And we save the search as the filter "Unassigned work"
```

Pattern: `/^(I |we )*save the search as the filter "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-save-the-search-as-the-filter

### Then the search should be the filter "Sample open issues"

Assert the search on the page is (or is not) the saved filter with the given name: the title of the search is the name of the filter.

```gherkin
Then the search should be the filter "Sample open issues"
Then the search should be the filter "Open footer work"
And the search should be the filter "My Kanban issues"
Then the search should not be the filter "Bugs to fix"
And the search should not be the filter "Sample open issues"
```

Pattern: `/^the search should( not)* be the filter "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-the-search-should-be-the-filter

### When I open the filter "Sample open issues"

Open a saved filter by its name: one of the favourite filters of the account, or one of its own.

```gherkin
When I open the filter "Sample open issues"
When I open the filter "Open footer work"
When we open the filter "My Kanban issues"
And I open the filter "Bugs to fix"
Given I open the filter "Sample open issues"
```

Pattern: `/^(I |we )*open the filter "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-open-the-filter

### Then I should see the filter "Open footer work" in my filters

Assert the account owns (or does not own) a filter with the given name, on the "My" tab of the Manage Filters page.

```gherkin
Then I should see the filter "Open footer work" in my filters
Then I should not see the filter "Open footer work" in my filters
Then we should see the filter "Bugs to fix" in our filters
And I should see the filter "Sample open issues" in my filters
And we should not see the filter "Release notes" in our filters
```

Pattern: `/^(I |we )*should( not)* see the filter "([^"]*)" in (my|our) filters$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-i-should-see-the-filter-in-my-filters

### When I delete the filter "Open footer work"

Delete a filter the account owns, by its name, through the Operations menu of its row on the Manage Filters page and the confirmation dialog.

```gherkin
When I delete the filter "Open footer work"
When I delete the filter "My Kanban issues"
When we delete the filter "Bugs to fix"
And I delete the filter "Release notes"
And we delete the filter "Unassigned work"
```

Pattern: `/^(I |we )*delete the filter "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-delete-the-filter

### Given the filter "Open footer work" is removed

Make sure the account owns no filter with the given name: each one is deleted. Used at the start and the end of a scenario that saves a filter; it does nothing when there is none.

```gherkin
Given the filter "Open footer work" is removed
Given the filter "My Kanban issues" is removed
And the filter "Bugs to fix" is removed
Then the filter "Release notes" is removed
And the filter "Unassigned work" is removed
```

Pattern: `/^the filter "([^"]*)" is removed$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/given-the-filter-is-removed

### Given I am signed in as "developer"

Sign in with an account of the users registry in cucumber.js (`worldParameters.users`), by its handle, and make sure the session is that account's. An account that is already signed in is kept. The first time in a run the account goes through the sign-in form; after that its session is put back, so switching accounts inside a scenario is quick. The help tips and flags that cover the page after signing in are closed.

```gherkin
Given I am signed in as "developer"
Given I am signed in as "admin"
Given we are signed in as "reporter"
And I am signed in as "developer"
Given I am signed in with the "admin" account
```

Pattern: `/^(I am|we are) signed in (as|with the) "([^"]*)"( account)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/given-i-am-signed-in-as

### When I sign in with the "developer" account

Sign in through the form with the password of an account of the users registry, without the checks of "I am signed in as": the step to use when the scenario is about the sign-in itself.

```gherkin
When I sign in with the "developer" account
When I sign in with the "admin" account
When we sign in with the "reporter" account
And I sign in with the "developer" account
When sign in with the "reporter" account
```

Pattern: `/^(I |we )*sign in with the "([^"]*)" account$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-sign-in-with-the-account

### When I sign in as "developer" with the password "not-the-right-password"

Fill in the sign-in form with a username and a password as typed in the step, and submit it. It asserts nothing: follow it with a step that says what should happen (signed in, or a sign-in error). For the accounts of the registry use "I am signed in as".

```gherkin
When I sign in as "developer" with the password "not-the-right-password"
When I sign in as "nobody" with the password "whatever"
When we sign in as "reporter" with the password "wrong"
And I sign in as "admin" with the password "wrong-password"
When I sign in as "developer" with the password ""
```

Pattern: `/^(I |we )*sign in as "([^"]*)" with the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-sign-in-as-with-the-password

### Given I am not signed in

Make sure nobody is signed in: the browser forgets its session. (To end a session through the screens, use "I sign out".)

```gherkin
Given I am not signed in
Given we are not signed in
And I am not signed in
Given I am signed out
Given we are signed out
```

Pattern: `/^(I am|we are) (not signed in|signed out)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/given-i-am-not-signed-in

### Given I am on the sign-in page

Open the sign-in page and wait for its form.

```gherkin
Given I am on the sign-in page
Given we are on the sign-in page
When I go to the sign-in page
And I am on the sign-in page
When we go to the sign-in page
```

Pattern: `/^(I am on|we are on|I go to|we go to) the sign-in page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/given-i-am-on-the-sign-in-page

### When I sign out

Sign out through the profile menu of the top navigation: open the menu and choose "Log Out".

```gherkin
When I sign out
When we sign out
And I sign out
When I sign out of the site
And we sign out of the site
```

Pattern: `/^(I |we )*sign out( of the site)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-sign-out

### Then I should be signed in

Assert somebody is (or nobody is) signed in: the site is asked whose session the browser holds.

```gherkin
Then I should be signed in
Then I should not be signed in
Then we should be signed in
And I should not be signed in
And we should not be signed in
```

Pattern: `/^(I |we )*should( not)* be signed in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-i-should-be-signed-in

### Then I should be signed in as "developer"

Assert the session belongs to an account: the argument is a handle of the users registry, or a username as the site knows it.

```gherkin
Then I should be signed in as "developer"
Then I should be signed in as "admin"
Then we should be signed in as "reporter"
And I should be signed in as "developer"
Then I should not be signed in as "admin"
```

Pattern: `/^(I |we )*should( not)* be signed in as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-i-should-be-signed-in-as

### Then I should see the sign-in form

Assert the sign-in form is (or is not) on the page.

```gherkin
Then I should see the sign-in form
Then I should not see the sign-in form
Then we should see the sign-in form
And I should see the sign-in form
And we should not see the sign-in form
```

Pattern: `/^(I |we )*should( not)* see the sign-in form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-i-should-see-the-sign-in-form

### Then I should see the sign-in error "Incorrect username or password."

Assert the sign-in form reports an error with the given text, as after a wrong password.

```gherkin
Then I should see the sign-in error "Incorrect username or password."
Then I should see the sign-in error "Incorrect username or password"
Then we should see the sign-in error "Incorrect username"
And I should see the sign-in error "Incorrect username or password."
Then I should not see the sign-in error "Incorrect username or password."
```

Pattern: `/^(I |we )*should( not)* see the sign-in error "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-i-should-see-the-sign-in-error

### Then I should be asked to sign in

Assert the site asks to sign in before it shows the page: the sign-in form with the notice a visitor (or an account without the permission) gets.

```gherkin
Then I should be asked to sign in
Then we should be asked to sign in
And I should be asked to sign in
Then I should be asked to sign in first
And we should be asked to sign in first
```

Pattern: `/^(I |we )*should be asked to sign in( first)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-i-should-be-asked-to-sign-in

### When I open the "Projects" menu of the top navigation

Open a menu of the top navigation: Dashboards, Projects, Issues, Boards, Help, Administration or Profile (the menu behind the avatar).

```gherkin
When I open the "Projects" menu of the top navigation
When I open the "Issues" menu of the top navigation
When we open the "Boards" menu of the top navigation
And I open the "Profile" menu of the top navigation
When I open the "Administration" menu of the top navigation
```

Pattern: `/^(I |we )*open the "([^"]*)" menu of the top navigation$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-open-the-menu-of-the-top-navigation

### When I choose "View All Projects" from the "Projects" menu of the top navigation

Open a menu of the top navigation and choose one of its items by its text.

```gherkin
When I choose "View All Projects" from the "Projects" menu of the top navigation
When I choose "Search for issues" from the "Issues" menu of the top navigation
When we choose "Manage filters" from the "Issues" menu of the top navigation
And I choose "Manage Dashboards" from the "Dashboards" menu of the top navigation
When I choose "View all boards" from the "Boards" menu of the top navigation
```

Pattern: `/^(I |we )*choose "([^"]*)" from the "([^"]*)" menu of the top navigation$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-choose-from-the-menu-of-the-top-navigation

### Then I should see "Manage filters" in the "Issues" menu of the top navigation

Assert a menu of the top navigation has (or has not) an item with the given text. The menu is opened to look, and closed again.

```gherkin
Then I should see "Manage filters" in the "Issues" menu of the top navigation
Then I should see "Sample open issues" in the "Issues" menu of the top navigation
Then I should not see "Create project" in the "Projects" menu of the top navigation
And we should see "Log Out" in the "Profile" menu of the top navigation
Then I should see "User management" in the "Administration" menu of the top navigation
```

Pattern: `/^(I |we )*should( not)* see "([^"]*)" in the "([^"]*)" menu of the top navigation$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-i-should-see-in-the-menu-of-the-top-navigation

### Then I should see the "Administration" menu in the top navigation

Assert the top navigation has (or has not) a menu: an ordinary account has no Administration menu, a visitor has no Projects, Issues or Boards menu.

```gherkin
Then I should see the "Administration" menu in the top navigation
Then I should not see the "Administration" menu in the top navigation
Then we should see the "Projects" menu in the top navigation
And I should not see the "Boards" menu in the top navigation
Then I should see the "Dashboards" menu in the top navigation
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)" menu in the top navigation$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-i-should-see-the-menu-in-the-top-navigation

### When I search the site for "release notes"

Type words into the search box of the top navigation and press Enter: the issue search opens with the issues that contain the words.

```gherkin
When I search the site for "release notes"
When I search the site for "footer"
When we search the site for "pipeline"
And I search the site for "contact page"
When search the site for "login"
```

Pattern: `/^(I |we )*search the site for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-search-the-site-for

### Given I am on the "projects" screen

Open a page of the application by its name: system dashboard, projects, issue search, filters, favourite filters, dashboards, boards, profile, and for an administrator user management, system settings, project administration, issue types, applications.

```gherkin
Given I am on the "projects" screen
Given I am on the "system dashboard" screen
When I go to the "issue search" screen
Given we are on the "filters" screen
When I go to the "user management" screen
```

Pattern: `/^(I am on|we are on|I go to|we go to) the "([^"]*)" screen$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/given-i-am-on-the-screen

### Given I am on the "SCRUM" project

Open the page of a project, by its key.

```gherkin
Given I am on the "SCRUM" project
Given I am on the "KAN" project
When I go to the "SCRUM" project
Given we are on the "KAN" project
When we go to the "SCRUM" project
```

Pattern: `/^(I am on|we are on|I go to|we go to) the "([^"]*)" project$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/given-i-am-on-the-project

### When I open "Backlog" in the project sidebar

Open an item of the project sidebar by its text: Backlog, Active sprints, Kanban board, Releases, Reports, Issues, Components, and for a project administrator "Project settings".

```gherkin
When I open "Backlog" in the project sidebar
When I open "Issues" in the project sidebar
When we open "Active sprints" in the project sidebar
And I open "Kanban board" in the project sidebar
When I open "Project settings" in the project sidebar
```

Pattern: `/^(I |we )*open "([^"]*)" in the project sidebar$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-open-in-the-project-sidebar

### Then I should see "Backlog" in the project sidebar

Assert the project sidebar has (or has not) an item with the given text.

```gherkin
Then I should see "Backlog" in the project sidebar
Then I should see "Kanban board" in the project sidebar
Then I should not see "Project settings" in the project sidebar
And we should see "Reports" in the project sidebar
And I should not see "Backlog" in the project sidebar
```

Pattern: `/^(I |we )*should( not)* see "([^"]*)" in the project sidebar$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-i-should-see-in-the-project-sidebar

### Then the project sidebar should be of "Scrum Sample"

Assert the project sidebar is that of the project with the given name.

```gherkin
Then the project sidebar should be of "Scrum Sample"
Then the project sidebar should be of "Kanban Sample"
And the project sidebar should be of "Scrum Sample"
Then the project sidebar should not be of "Kanban Sample"
And the project sidebar should not be of "Scrum Sample"
```

Pattern: `/^the project sidebar should( not)* be of "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-the-project-sidebar-should-be-of

### Then I should see the success message "has been successfully created"

Assert a message of a type shows (or does not show) with the given text: the flags in the top right corner ("SCRUM-5 has been updated.") and the messages inside a page or a dialog. The types are success, error, warning and info.

```gherkin
Then I should see the success message "has been successfully created"
Then I should see the success message "has been updated."
Then I should see the error message "There is 1 error in this form."
And we should not see the error message "does not exist"
Then I should see the info message "time zone"
```

Pattern: `/^(I |we )*should( not)* see the (success|error|warning|info) message "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-i-should-see-the-success-message

### When I close the messages on top of the page

Close what sits on top of the page: the flags in the top right corner and the help tips. They take the clicks meant for the page; the steps of this pack close them where needed, this step does it for the generic webship-js click steps.

```gherkin
When I close the messages on top of the page
When we close the messages on top of the page
And I close the messages on top of the page
When I close the flags and help tips
And we close the flags and help tips
```

Pattern: `/^(I |we )*close the (messages on top of the page|flags and help tips)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-close-the-messages-on-top-of-the-page

### Then I should see the field error "You must specify a summary of the issue."

Assert a field of the form or dialog reports an error with the given text (the red text under the field).

```gherkin
Then I should see the field error "You must specify a summary of the issue."
Then I should see the field error "You must specify a summary"
Then we should see the field error "You must specify a summary of the issue."
And I should not see the field error "You must specify a summary of the issue."
Then I should see the field error "A sprint name is required"
```

Pattern: `/^(I |we )*should( not)* see the field error "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-i-should-see-the-field-error

### Then the "Create Issue" dialog should be open

Assert a dialog with the given title is (or is not) open. The title is compared from its start, so "Delete Issue" matches "Delete Issue: SCRUM-5".

```gherkin
Then the "Create Issue" dialog should be open
Then the "Delete Issue" dialog should be open
Then the "Create Issue" dialog should not be open
And the "Assign" dialog should be open
And the "Create sprint" dialog should not be open
```

Pattern: `/^the "([^"]*)" dialog should( not)* be open$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-the-dialog-should-be-open

### When I submit the dialog

Press the main button of the open dialog (Create, Update, Assign, Delete, Save, Start, Complete) and wait for the dialog to close. When it stays open the failure lists the errors the dialog shows.

```gherkin
When I submit the dialog
When we submit the dialog
And I submit the dialog
When I confirm the dialog
And we confirm the dialog
```

Pattern: `/^(I |we )*(submit|confirm) the dialog$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-submit-the-dialog

### When I submit the dialog expecting errors

Press the main button of the open dialog without expecting it to close: for a scenario about the errors of the dialog.

```gherkin
When I submit the dialog expecting errors
When we submit the dialog expecting errors
And I submit the dialog expecting errors
When I try to submit the dialog
And we try to submit the dialog
```

Pattern: `/^(I |we )*(submit the dialog expecting errors|try to submit the dialog)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-submit-the-dialog-expecting-errors

### When I cancel the dialog

Cancel the open dialog and wait for it to close. A dialog with changes asks the browser to confirm leaving: that question is accepted.

```gherkin
When I cancel the dialog
When we cancel the dialog
And I cancel the dialog
When I close the dialog without saving
And we close the dialog without saving
```

Pattern: `/^(I |we )*(cancel the dialog|close the dialog without saving)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-cancel-the-dialog

### When I pick "Scrum Sample" in the "Project" field

Pick a value in a single-select field of the open dialog or form: Project, Issue Type, Assignee, Priority. The value is typed and its suggestion is picked, as a person does. Text fields are filled with "I fill in the "Summary" field of the dialog with".

```gherkin
When I pick "Scrum Sample" in the "Project" field
When I pick "Bug" in the "Issue Type" field
When we pick "Reporter Test" in the "Assignee" field
And I pick "High" in the "Priority" field
When I pick "Kanban Sample" in the "Project" field
```

Pattern: `/^(I |we )*pick "([^"]*)" in the "(Project|Issue Type|Assignee|Priority)" field$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-pick-in-the-field

### When I fill in the "Summary" field of the dialog with "Check the footer links"

Fill in a text field of the open dialog, by its label: Summary, Description, Environment, Sprint Name, Filter Name, Name. A rich text field (Description) is typed into its editor. The generic `I fill in "Summary" with` of webship-js cannot be used in the issue dialogs: their field picker has a checkbox with the same label as each field.

```gherkin
When I fill in the "Summary" field of the dialog with "Check the footer links"
When I fill in the "Description" field of the dialog with "The footer has four links."
When we fill in the "Summary" field of the dialog with "Search box loses focus"
And I fill in the "Sprint Name" field of the dialog with "Sprint 7"
And we fill in the "Environment" field of the dialog with "Staging"
```

Pattern: `/^(I |we )*fill in the "([^"]*)" field of the dialog with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/when-i-fill-in-the-field-of-the-dialog-with

### Then I should see the dead link page

Assert the page is the one the application shows for an address that does not exist ("Oops, you've found a dead link.").

```gherkin
Then I should see the dead link page
Then we should see the dead link page
And I should see the dead link page
Then I should not see the dead link page
And we should not see the dead link page
```

Pattern: `/^(I |we )*should( not)* see the dead link page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-i-should-see-the-dead-link-page

### Then the application version should start with "11."

Assert the version of the application the page reports (`meta ajs-version-number`) starts with the given text, so a suite written for one release line says so.

```gherkin
Then the application version should start with "11."
Then the application version should start with "11.3"
And the application version should start with "11.3.13"
Then the application version should not start with "9."
And the application version should not start with "10."
```

Pattern: `/^the application version should( not)* start with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jira-step-definitions/then-the-application-version-should-start-with
