# @webship-js/backdrop-cms-steps

> Source: @webship-js/backdrop-cms-steps 2.0.6 (npm, MIT), https://github.com/webship/backdrop-cms-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then I should see the administration bar
- Then the administration bar should list "Content"
- When I open "Structure > Layouts" from the administration bar
- Then the administration bar should fold its tasks
- When I search the administration bar for "Layouts"
- Then the administration bar search should suggest "Structure: Layouts"
- When I choose "Structure: Layouts" from the administration bar search
- Then the administration bar should show the account "editor"
- When I flush all caches from the administration bar
- When I log out from the administration bar
- Given I am on the "content" administration page
- When I go to the "content" administration page
- When I filter the listing by "Type" with "Post"
- When I sort the listing by "Title"
- Then the listing should list "Field note 01"
- Then the listing should start with "Field note 01"
- Then the listing should have 3 rows
- When I select the row "Field note 01" of the listing
- When I apply the "Unpublish content" action to the selected rows
- When I choose the "Edit" operation of the "Field note 01" row
- Then the "Field note 01" row should offer the "Edit" operation
- Then I should see the dialog "Add block"
- When I press "Add block" in the dialog
- When I close the dialog
- Then I should be asked to confirm "Are you sure you want to delete"
- When I confirm with "Delete"
- When I cancel the confirmation
- Then the "Editor" role should have the permission "Access the content overview page"
- Then the account "editor" should have the "Editor" role
- Then the account "editor" should be active
- Then the site should have the role "Editor"
- Then the status report should not show errors
- Then the status report entry "PHP" should contain "8."
- Then the status report entry "PHP" should be ok
- When I run cron
- When I export the configuration "system.core" of the group "System configuration"
- Then the exported configuration should contain "site_name"
- Then the configuration should not have staged changes
- When I start a new "Post"
- When I save the content form
- When I enter "A note from the suite" in the "Title" field
- When I pick "System configuration" in the "Configuration group" field
- Then the "Title" field should have the value "Field note 01"
- When I write "<p>Hello <strong>bees</strong></p>" in the "Body" editor
- When I type "bold words" into the "Body" editor
- When I press the "Bold" button of the "Body" editor
- Then the "Body" editor should have the "Bold" button
- Then the "Body" editor should contain "<strong>bold words</strong>"
- When I set the content to be published
- When I set the content to be promoted
- When I schedule the content for "2031-05-01" at "09:30"
- When I give the content the menu link "Hive tour"
- When I switch to the "URL settings" vertical tab
- Then I should see the "Menu settings" vertical tab
- Then the "Publishing options" vertical tab summary should contain "Published"
- When I expand the "Formatting options" fieldset
- When I view the content "Field note 12"
- When I delete the content "A note from the suite"
- Given the content "A note from the suite" does not exist
- Then the content "Field note 01" should exist
- Then the content "Field note 01" should have the status "Published"
- When I upload the file "pixel.png" to the "Image" field
- Then the "Image" field should hold the file "pixel.png"
- When I remove the file of the "Image" field
- Given the file "pixel.png" does not exist
- Then the file "pixel.png" should exist
- When I add the term "Wax" to the "Tags" vocabulary
- When I delete the term "Wax" from the "Tags" vocabulary
- Given the term "Wax" does not exist in the "Tags" vocabulary
- Then the "Tags" vocabulary should have the term "Bees"
- When I type "Hon" into the "Tags" field and pick the suggestion "Honey"
- When I add the link "Notes" to "about" in the "Primary navigation" menu
- When I delete the link "Notes" from the "Primary navigation" menu
- Given the link "Notes" does not exist in the "Primary navigation" menu
- When I disable the link "Notes" of the "Primary navigation" menu
- Then the "Primary navigation" menu should have the link "Home"
- Given I am editing the "Default Layout" layout
- Given the "Default Layout" layout has no unsaved changes
- When I save the layout changes
- When I cancel the layout changes
- Then the layout should have unsaved changes
- Then the layout should have the "Sidebar" region
- When I open the block list of the "Sidebar" region
- When I search the block list for "Search"
- Then the block list should offer "Search form"
- When I choose "Syndicate" from the block list
- When I add the "Syndicate" block to the "Sidebar" region
- When I configure the "Syndicate" block of the "Sidebar" region
- When I remove the "Syndicate" block from the "Sidebar" region
- When I disable the "Syndicate" block of the "Sidebar" region
- Then the "Syndicate" block of the "Sidebar" region should be disabled
- When I move the "Syndicate" block of the "Sidebar" region to the "Footer" region
- When I move the "Syndicate" block of the "Sidebar" region up
- Then the "Sidebar" region should have the "Syndicate" block
- Then the "Sidebar" region should have 0 blocks
- Then the "Syndicate" block of the "Sidebar" region should have a condition containing "Editor"
- Then the "Header block" block should come before the "Primary navigation" block in the "Header" region
- When I start the visibility condition "User account: Role" in the dialog
- Then the dialog should list a visibility condition containing "Editor"
- Then the "Default Layout" layout should use the "Moscone Flipped" template
- Then the "Dashboard" layout should have a condition containing "Access Dashboard"
- Then the "Home page" layout should apply to the path "home"
- Given I am logged in as "admin"
- When I log in as "admin"
- When I submit the log in form with the username "admin" and the password "wrong"
- When I log out of the site
- Then I should be logged in as "editor"
- Then I should be logged out
- Then I should have a session cookie
- When I ask for a password reset for "editor"
- Then the status message should contain "has been created"
- Then there should be no error messages
- When I dismiss the status message
- Then the "Title" field should be marked as an error
- Then the primary navigation should list "Home"
- When I click "About" in the primary navigation
- Then the primary navigation should mark "Home" as the current page
- When I toggle the primary navigation
- Then the primary navigation should be open
- Then the account menu should list "Log out"
- When I click "My account" in the account menu
- Then the breadcrumb trail should be "Home"
- Then the page heading should be "Field note 12"
- Then I should see the "Edit" page tab
- When I open the "Edit" page tab
- Then the "View" page tab should be active
- When I follow the "Add content" action link
- Then I should see a pager
- When I go to the next page of the pager
- Then the pager should be on page 1
- When I search the site for "apiary"
- Then the search results should list "Visit the apiary"
- Then the search should find 2 results
- Then I should see the teaser "Field note 12"
- When I open the teaser "Field note 12"
- Then the content on the page should be published
- Then the content on the page should be tagged "Hives"
- Then the content on the page should show the image "pixel.png"
- Then I should see the block titled "Search"
- Then the page should use the "Boxton" layout template
- Then the page should use the "basis" theme
- Then the page should be an access denied page
- Then I should have access to "admin/content"
- When I open my account page

Cucumber step definitions for testing Backdrop CMS sites with webship-js.

- Install: `npm install --save-dev @webship-js/backdrop-cms-steps`
- npm: https://www.npmjs.com/package/@webship-js/backdrop-cms-steps
- Source: https://github.com/webship/backdrop-cms-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions
- Load it: add `'node_modules/@webship-js/backdrop-cms-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (144)

### Then I should see the administration bar

Assert the page shows (or does not show) the administration bar.

```gherkin
Then I should see the administration bar
Then I should not see the administration bar
And we should see the administration bar
Then we should not see the administration bar
And I should see the administration bar
```

Pattern: `/^(I |we )*should( not)* see the administration bar$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-i-should-see-the-administration-bar

### Then the administration bar should list "Content"

Assert the administration menu of the bar lists (or does not list) a top-level item, such as "Content" or "Structure".

```gherkin
Then the administration bar should list "Content"
Then the administration bar should list "Structure"
And the administration bar should not list "Configuration"
Then the administration bar should not list "User accounts"
And the administration bar should list "Dashboard"
```

Pattern: `/^the administration bar should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-administration-bar-should-list

### When I open "Structure > Layouts" from the administration bar

Open a page from the administration menu of the bar, by the path of its items ("Structure > Layouts"): each item is hovered to open its menu, the last one is clicked.

```gherkin
When I open "Structure > Layouts" from the administration bar
When I open "Content" from the administration bar
When we open "Structure > Taxonomy" from the administration bar
And I open "Reports > Status report" from the administration bar
When open "Configuration > Development > Configuration manager" from the administration bar
```

Pattern: `/^(I |we )*open "([^"]*)" from the administration bar$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-open-from-the-administration-bar

### Then the administration bar should fold its tasks

Assert the administration bar folds (or does not fold) a part of itself. The bar measures the window: when its items do not fit, the search, the account link and "Log out" fold behind "More tasks"; on a narrower window the administration menu folds behind "Menu". The steps of the bar open a folded part themselves; this step states which case a scenario covers.

```gherkin
Then the administration bar should fold its tasks
Then the administration bar should not fold its tasks
And the administration bar should fold its menu
Then the administration bar should not fold its menu
And the administration bar should fold the tasks
```

Pattern: `/^the administration bar should( not)* fold (?:its|the) (menu|tasks)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-administration-bar-should-fold-its-tasks

### When I search the administration bar for "Layouts"

Type into the menu search of the administration bar. The bar suggests the administration pages whose title contains the text.

```gherkin
When I search the administration bar for "Layouts"
When I search the administration bar for "Status report"
When we search the administration bar for "Taxonomy"
And I search the administration bar for "Permissions"
When search the administration bar for "Menus"
```

Pattern: `/^(I |we )*search the administration bar for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-search-the-administration-bar-for

### Then the administration bar search should suggest "Structure: Layouts"

Assert the menu search of the administration bar suggests (or does not suggest) a page. Suggestions read "Parent: Page" ("Structure: Layouts").

```gherkin
Then the administration bar search should suggest "Structure: Layouts"
Then the administration bar search should suggest "Reports: Status report"
And the administration bar search should not suggest "Structure: Menus"
Then the administration bar search should suggest "Structure: Taxonomy"
And the administration bar search should not suggest "User accounts: Permissions"
```

Pattern: `/^the administration bar search should( not)* suggest "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-administration-bar-search-should-suggest

### When I choose "Structure: Layouts" from the administration bar search

Open a suggestion of the menu search of the administration bar.

```gherkin
When I choose "Structure: Layouts" from the administration bar search
When I choose "Reports: Status report" from the administration bar search
When we choose "Structure: Taxonomy" from the administration bar search
And I choose "Structure: Menus" from the administration bar search
When choose "Content: Manage files" from the administration bar search
```

Pattern: `/^(I |we )*choose "([^"]*)" from the administration bar search$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-choose-from-the-administration-bar-search

### Then the administration bar should show the account "editor"

Assert the administration bar shows (or does not show) the account link of a username.

```gherkin
Then the administration bar should show the account "editor"
Then the administration bar should show the account "admin"
And the administration bar should not show the account "admin"
Then the administration bar should not show the account "member"
And the administration bar should show the account "editor"
```

Pattern: `/^the administration bar should( not)* show the account "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-administration-bar-should-show-the-account

### When I flush all caches from the administration bar

Flush every cache of the site with the "Flush all caches" link of the home icon menu of the administration bar, and wait for the confirmation.

```gherkin
When I flush all caches from the administration bar
When we flush all caches from the administration bar
And I flush all caches from the administration bar
When I flush every cache from the administration bar
And we flush every cache from the administration bar
```

Pattern: `/^(I |we )*flush (?:all caches|every cache) from the administration bar$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-flush-all-caches-from-the-administration-bar

### When I log out from the administration bar

Log out with the "Log out" link of the administration bar.

```gherkin
When I log out from the administration bar
When we log out from the administration bar
And I log out from the administration bar
When I sign out from the administration bar
And we sign out from the administration bar
```

Pattern: `/^(I |we )*(?:log|sign) out from the administration bar$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-log-out-from-the-administration-bar

### Given I am on the "content" administration page

Open an administration page by its name: dashboard, content, files, comments, add content, user accounts, roles, permissions, layouts, custom blocks, menus, taxonomy, content types, views, site information, status report, configuration manager, single configuration import, single configuration export, recent log messages and more; or by its path ("admin/structure/menu/settings"). Fails when the page answers "Access denied" or "Page not found".

```gherkin
Given I am on the "content" administration page
Given I am on the "layouts" administration page
Given we are on the "status report" administration page
And I am on the "admin/structure/menu/settings" administration page
Given on the "taxonomy" administration page
```

Pattern: `/^(I am |we are )*on the "([^"]*)" administration page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/given-i-am-on-the-administration-page

### When I go to the "content" administration page

Go to an administration page by its name or its path: the same as "I am on the ... administration page", worded as an action.

```gherkin
When I go to the "content" administration page
When I go to the "permissions" administration page
When we go to the "menus" administration page
And I go to the "single configuration export" administration page
When go to the "user accounts" administration page
```

Pattern: `/^(I |we )*go to the "([^"]*)" administration page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-go-to-the-administration-page

### When I filter the listing by "Type" with "Post"

Set an exposed filter of the listing, by its label, and apply it with the "Filter" button. A select takes the text of an option; a text filter takes the text to look for.

```gherkin
When I filter the listing by "Type" with "Post"
When I filter the listing by "Published" with "No"
When we filter the listing by "Title contains" with "Field note"
And I filter the listing by "Type" with "Page"
When filter the listing by "Role" with "Editor"
```

Pattern: `/^(I |we )*filter the listing by "([^"]*)" with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-filter-the-listing-by-with

### When I sort the listing by "Title"

Sort the listing by a column, with the link of its header. A second click on the same column reverses the order.

```gherkin
When I sort the listing by "Title"
When I sort the listing by "Updated"
When we sort the listing by "Content type"
And I sort the listing by "Username"
When sort the listing by "Size"
```

Pattern: `/^(I |we )*sort the listing by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-sort-the-listing-by

### Then the listing should list "Field note 01"

Assert the listing lists (or does not list) a row, by the text of its name column (a title, a username, a file name, a term).

```gherkin
Then the listing should list "Field note 01"
Then the listing should not list "Unpublished field note"
And the listing should list "editor"
Then the listing should list "Primary navigation"
And the listing should not list "pixel.png"
```

Pattern: `/^the listing should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-listing-should-list

### Then the listing should start with "Field note 01"

Assert the first row of the listing, by the text of its name column: for the order after sorting.

```gherkin
Then the listing should start with "Field note 01"
Then the listing should start with "Visit the apiary"
And the listing should start with "admin"
Then the listing should start with "About"
And the listing should start with "Editor field note"
```

Pattern: `/^the listing should start with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-listing-should-start-with

### Then the listing should have 3 rows

Assert how many rows the listing shows on the page: an exact number, at least a number, or none (the "empty" row of the table).

```gherkin
Then the listing should have 3 rows
Then the listing should have at least 10 rows
And the listing should have no rows
Then the listing should have 1 row
And the listing should have at least 1 row
```

Pattern: `/^the listing should have (no|at least \d+|\d+) rows?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-listing-should-have-3-rows

### When I select the row "Field note 01" of the listing

Tick the checkbox of a row of the listing, for a bulk action.

```gherkin
When I select the row "Field note 01" of the listing
When I select the row "Field note 02" of the listing
When we select the row "pixel.png" of the listing
And I select the row "Opening hours" of the listing
When select the row "Editor field note" of the listing
```

Pattern: `/^(I |we )*select the row "([^"]*)" of the listing$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-select-the-row-of-the-listing

### When I apply the "Unpublish content" action to the selected rows

Apply a bulk action to the selected rows of the listing: choose it in the action select and press "Execute". An action that asks for confirmation (deleting) stops on its confirmation form.

```gherkin
When I apply the "Unpublish content" action to the selected rows
When I apply the "Publish content" action to the selected rows
When we apply the "Promote content" action to the selected rows
And I apply the "Delete content" action to the selected rows
When apply the "Make content sticky" action to the selected rows
```

Pattern: `/^(I |we )*apply the "([^"]*)" action to the selected rows$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-apply-the-action-to-the-selected-rows

### When I choose the "Edit" operation of the "Field note 01" row

Choose an operation of a row of a listing, from its drop button ("Edit", "Delete", "Manage blocks", "List terms"). The arrow of the drop button is opened when the operation is behind it.

```gherkin
When I choose the "Edit" operation of the "Field note 01" row
When I choose the "Delete" operation of the "Opening hours" row
When we choose the "Manage blocks" operation of the "Home page" row
And I choose the "List terms" operation of the "Tags" row
When choose the "Manage links" operation of the "Primary navigation" row
```

Pattern: `/^(I |we )*choose the "([^"]*)" operation of the "([^"]*)" row$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-choose-the-operation-of-the-row

### Then the "Field note 01" row should offer the "Edit" operation

Assert a row of a listing offers (or does not offer) an operation in its drop button.

```gherkin
Then the "Field note 01" row should offer the "Edit" operation
Then the "Field note 01" row should offer the "Delete" operation
And the "Tags" row should not offer the "Delete vocabulary" operation
Then the "Home page" row should offer the "Configure layout" operation
And the "admin" row should not offer the "Cancel account" operation
```

Pattern: `/^the "([^"]*)" row should( not)* offer the "([^"]*)" operation$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-row-should-offer-the-operation

### Then I should see the dialog "Add block"

Assert a dialog with a title is (or is not) open. The title only needs to contain the text ("Add block" matches the dialog of any region).

```gherkin
Then I should see the dialog "Add block"
Then I should not see the dialog "Add block"
And I should see the dialog "Configure block"
Then we should see the dialog "Add condition"
And should not see the dialog "Configure region"
```

Pattern: `/^(I |we )*should( not)* see the dialog "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-i-should-see-the-dialog

### When I press "Add block" in the dialog

Press a button of the open dialog, by its text.

```gherkin
When I press "Add block" in the dialog
When I press "Update block" in the dialog
When we press "Cancel" in the dialog
And I press "Add condition" in the dialog
When press "Save configuration" in the dialog
```

Pattern: `/^(I |we )*press "([^"]*)" in the dialog$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-press-in-the-dialog

### When I close the dialog

Close the open dialog with the close button of its title bar, without saving what it holds.

```gherkin
When I close the dialog
When we close the dialog
And I close the dialog
When I close the open dialog
And we close the open dialog
```

Pattern: `/^(I |we )*close the (?:open )?dialog$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-close-the-dialog

### Then I should be asked to confirm "Are you sure you want to delete"

Assert the page asks for confirmation with a question (the heading of the confirmation form). The heading only needs to contain the text.

```gherkin
Then I should be asked to confirm "Are you sure you want to delete"
Then I should be asked to confirm "Are you sure you want to delete Opening hours?"
And we should be asked to confirm "Are you sure you want to delete the term"
Then I should be asked to confirm "Are you sure you want to delete these content items?"
And should be asked to confirm "Are you sure"
```

Pattern: `/^(I |we )*should be asked to confirm "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-i-should-be-asked-to-confirm

### When I confirm with "Delete"

Answer a confirmation form with its button, by the text of the button ("Delete", "Confirm", "Cancel account"), and wait for the next page.

```gherkin
When I confirm with "Delete"
When I confirm with "Confirm"
When we confirm with "Delete"
And I confirm with "Revert"
When confirm with "Delete"
```

Pattern: `/^(I |we )*confirm with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-confirm-with

### When I cancel the confirmation

Leave a confirmation form with its "Cancel" link: nothing is changed.

```gherkin
When I cancel the confirmation
When we cancel the confirmation
And I cancel the confirmation
When I cancel the confirmation form
And we cancel the confirmation form
```

Pattern: `/^(I |we )*cancel the confirmation(?: form)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-cancel-the-confirmation

### Then the "Editor" role should have the permission "Access the content overview page"

Assert a role has (or does not have) a permission, read from the permissions page: the checkbox of the permission in the column of the role. The permission is named as the page shows it ("Administer content"). Needs an account that may open the permissions page.

```gherkin
Then the "Editor" role should have the permission "Access the content overview page"
Then the "Editor" role should not have the permission "Administer Layouts"
And the "Anonymous" role should have the permission "View published content"
Then the "Authenticated" role should not have the permission "Administer menus and menu items"
And the "Administrator" role should have the permission "Administer user accounts"
```

Pattern: `/^the "([^"]*)" role should( not)* have the permission "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-role-should-have-the-permission

### Then the account "editor" should have the "Editor" role

Assert an account has (or does not have) a role, read from the listing of user accounts. Needs an account that may manage user accounts.

```gherkin
Then the account "editor" should have the "Editor" role
Then the account "admin" should have the "Administrator" role
And the account "member" should not have the "Editor" role
Then the account "editor" should not have the "Administrator" role
And the account "member" should not have the "Administrator" role
```

Pattern: `/^the account "([^"]*)" should( not)* have the "([^"]*)" role$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-account-should-have-the-role

### Then the account "editor" should be active

Assert the status of an account, read from the listing of user accounts.

```gherkin
Then the account "editor" should be active
Then the account "member" should be active
And the account "admin" should be active
Then the account "spammer" should be blocked
And the account "member" should be active
```

Pattern: `/^the account "([^"]*)" should be (active|blocked)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-account-should-be-active

### Then the site should have the role "Editor"

Assert the site has (or does not have) a role, read from the roles page.

```gherkin
Then the site should have the role "Editor"
Then the site should have the role "Administrator"
And the site should not have the role "Moderator"
Then the site should have the role "Authenticated"
And the site should not have the role "Publisher"
```

Pattern: `/^the site should( not)* have the role "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-site-should-have-the-role

### Then the status report should not show errors

Assert the status report shows (or does not show) errors or warnings.

```gherkin
Then the status report should not show errors
Then the status report should show warnings
And the status report should not show warnings
Then the status report should show errors
And the status report should not show errors
```

Pattern: `/^the status report should( not)* show (errors|warnings)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-status-report-should-not-show-errors

### Then the status report entry "PHP" should contain "8."

Assert an entry of the status report contains (or does not contain) a text in its value, by the title of the entry ("PHP", "Web server").

```gherkin
Then the status report entry "PHP" should contain "8."
Then the status report entry "MySQL Database" should contain "MariaDB"
And the status report entry "Cron maintenance tasks" should contain "Last run"
Then the status report entry "Web server" should not contain "Apache"
And the status report entry "File system" should contain "Writable"
```

Pattern: `/^the status report entry "([^"]*)" should( not)* contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-status-report-entry-should-contain

### Then the status report entry "PHP" should be ok

Assert the kind of an entry of the status report: info, ok, a warning or an error.

```gherkin
Then the status report entry "PHP" should be ok
Then the status report entry "MySQL Database" should be info
And the status report entry "Cron maintenance tasks" should be ok
Then the status report entry "Trusted Host Setting" should be a warning
And the status report entry "File system" should be an error
```

Pattern: `/^the status report entry "([^"]*)" should be (?:an? )?(info|ok|warning|error)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-status-report-entry-should-be-ok

### When I run cron

Run cron from the administration ("Run cron" of the status report) and wait for the confirmation. Cron publishes scheduled content and indexes new content for the search.

```gherkin
When I run cron
When we run cron
And I run cron
When I run the cron tasks
And we run the cron tasks
```

Pattern: `/^(I |we )*run (?:cron|the cron tasks)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-run-cron

### When I export the configuration "system.core" of the group "System configuration"

Export one configuration file with the "Single import/export" form of the configuration manager: choose its group, then its name, and wait for the exported text. The name is the label of the option or the name of the file ("system.core"). Nothing is changed on the site.

```gherkin
When I export the configuration "system.core" of the group "System configuration"
When I export the configuration "Tags" of the group "Vocabularies"
When we export the configuration "Post" of the group "Content types"
And I export the configuration "Primary navigation" of the group "Menus"
When export the configuration "Default Layout" of the group "Layouts"
```

Pattern: `/^(I |we )*export the configuration "([^"]*)" of the group "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-export-the-configuration-of-the-group

### Then the exported configuration should contain "site_name"

Assert the text of the single configuration export contains (or does not contain) a text.

```gherkin
Then the exported configuration should contain "site_name"
Then the exported configuration should contain "\"_config_name\": \"system.core\""
And the exported configuration should not contain "password"
Then the exported configuration should contain "main-menu"
And the exported configuration should not contain "no-such-key"
```

Pattern: `/^the exported configuration should( not)* contain "(.*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-exported-configuration-should-contain

### Then the configuration should not have staged changes

Assert the configuration manager has (or does not have) staged changes waiting to be imported, read from its "Synchronize" page.

```gherkin
Then the configuration should not have staged changes
Then the configuration should have staged changes
And the configuration should not have staged changes
Then the site configuration should not have staged changes
And the site configuration should have staged changes
```

Pattern: `/^the (?:site )?configuration should( not)* have staged changes$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-configuration-should-not-have-staged-changes

### When I start a new "Post"

Start a piece of content of a type, by the name of the type as the "Add content" page lists it ("Post", "Page", "Card"): opens the page and follows the type. Fails when the account may not create that type.

```gherkin
When I start a new "Post"
When I start a new "Page"
When we start a new "Card"
And I start a new "Post"
When start a new "Page"
```

Pattern: `/^(I |we )*start a new "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-start-a-new

### When I save the content form

Save the content form with its "Save" button and wait for the confirmation. Fails with the error messages of the site when the content is refused, so a scenario does not go on with content that was not saved.

```gherkin
When I save the content form
When we save the content form
And I save the content form
When I save the form of the content
And we save the form of the content
```

Pattern: `/^(I |we )*save the (?:content form|form of the content)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-save-the-content-form

### When I enter "A note from the suite" in the "Title" field

Fill in a text field or a text area of a form, by its label as it reads: the star of a required field is not part of the label.

```gherkin
When I enter "A note from the suite" in the "Title" field
When I enter "A single pixel" in the "Alternate text" field
When we enter "Wax, Honey" in the "Tags" field
And I enter "Hours" in the "Menu link title" field
When enter "opening-hours" in the "Path" field
```

Pattern: `/^(I |we )*enter "(.*)" in the "([^"]*)" field$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-enter-in-the-field

### When I pick "System configuration" in the "Configuration group" field

Choose an option of a select list of a form, by the label of the field as it reads and the text of the option.

```gherkin
When I pick "System configuration" in the "Configuration group" field
When I pick "Custom" in the "Block title type" field
When we pick "Primary navigation" in the "Menu" field
And I pick "5" in the "Weight" field
When pick "Vocabularies" in the "Configuration group" field
```

Pattern: `/^(I |we )*pick "([^"]*)" in the "([^"]*)" field$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-pick-in-the-field

### Then the "Title" field should have the value "Field note 01"

Assert the value of a text field, a text area or a select list of a form (the text of its selected option), by the label of the field as it reads.

```gherkin
Then the "Title" field should have the value "Field note 01"
Then the "Title" field should not have the value "Another title"
And the "Menu link title" field should have the value "Hive tour"
Then the "Configuration group" field should have the value "Vocabularies"
And the "Tags" field should have the value "Bees"
```

Pattern: `/^the "([^"]*)" field should( not)* have the value "(.*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-field-should-have-the-value

### When I write "<p>Hello <strong>bees</strong></p>" in the "Body" editor

Set the content of the rich text editor of a formatted text field, by the label of the field. HTML is taken as it is; plain text becomes a paragraph. What the field held before is replaced.

```gherkin
When I write "<p>Hello <strong>bees</strong></p>" in the "Body" editor
When I write "A plain sentence." in the "Body" editor
When we write "<h2>Hours</h2><p>Nine to five.</p>" in the "Body" editor
And I write "<ul><li>One</li><li>Two</li></ul>" in the "Body" editor
When write "Short note" in the "Description" editor
```

Pattern: `/^(I |we )*write "(.*)" in the "([^"]*)" editor$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-write-in-the-editor

### When I type "bold words" into the "Body" editor

Type text into the rich text editor of a field with the keyboard, at the end of what the field holds: the way a person writes, so the toolbar buttons pressed before apply to the text.

```gherkin
When I type "bold words" into the "Body" editor
When I type " and more" into the "Body" editor
When we type "First line" into the "Body" editor
And I type "A typed sentence." into the "Body" editor
When type "typed" into the "Description" editor
```

Pattern: `/^(I |we )*type "(.*)" into the "([^"]*)" editor$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-type-into-the-editor

### When I press the "Bold" button of the "Body" editor

Press a button of the toolbar of the rich text editor of a field, by the name of the button ("Bold", "Italic", "Bulleted List").

```gherkin
When I press the "Bold" button of the "Body" editor
When I press the "Italic" button of the "Body" editor
When we press the "Bulleted List" button of the "Body" editor
And I press the "Block quote" button of the "Body" editor
When press the "Bold" button of the "Description" editor
```

Pattern: `/^(I |we )*press the "([^"]*)" button of the "([^"]*)" editor$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-press-the-button-of-the-editor

### Then the "Body" editor should have the "Bold" button

Assert the toolbar of the rich text editor of a field has (or does not have) a button.

```gherkin
Then the "Body" editor should have the "Bold" button
Then the "Body" editor should have the "Italic" button
And the "Body" editor should not have the "Source" button
Then the "Body" editor should have the "Link" button
And the "Body" editor should not have the "Underline" button
```

Pattern: `/^the "([^"]*)" editor should( not)* have the "([^"]*)" button$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-editor-should-have-the-button

### Then the "Body" editor should contain "<strong>bold words</strong>"

Assert the HTML of the rich text editor of a field contains (or does not contain) a text.

```gherkin
Then the "Body" editor should contain "<strong>bold words</strong>"
Then the "Body" editor should contain "A plain sentence."
And the "Body" editor should not contain "<script>"
Then the "Body" editor should contain "<h2>Hours</h2>"
And the "Body" editor should not contain "<em>"
```

Pattern: `/^the "([^"]*)" editor should( not)* contain "(.*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-editor-should-contain

### When I set the content to be published

Set the published state of the content form: published now, or kept as a draft (unpublished). The state is saved with the form.

```gherkin
When I set the content to be published
When I set the content to be a draft
When we set the content to be published
And I set the content to be a draft
When set the content to be published
```

Pattern: `/^(I |we )*set the content to be (published|a draft)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-set-the-content-to-be-published

### When I set the content to be promoted

Promote the content of the form to the lists of promoted content (the home page of a standard site) or keep it out of them, and make it sticky at the top of lists or not: the "Promote" and "Make sticky at top of lists" checkboxes of the publishing options. The two checkboxes share one accessible name ("Additional actions"), so a step that ticks a checkbox by its label does not find them.

```gherkin
When I set the content to be promoted
When I set the content to be not promoted
And I set the content to be sticky
When we set the content to be not sticky
And set the content to be not promoted
```

Pattern: `/^(I |we )*set the content to be (not )?(promoted|sticky)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-set-the-content-to-be-promoted

### When I schedule the content for "2031-05-01" at "09:30"

Schedule the content form for publication at a date ("2031-05-01") and a time ("09:30"): the content is saved as a draft and published by cron once the time has come.

```gherkin
When I schedule the content for "2031-05-01" at "09:30"
When I schedule the content for "2030-12-31" at "23:59"
When we schedule the content for "2032-01-15" at "08:00"
And I schedule the content for "2031-06-30" at "12:00"
When schedule the content for "2033-03-03" at "03:03"
```

Pattern: `/^(I |we )*schedule the content for "(\d{4}-\d{2}-\d{2})" at "(\d{2}:\d{2}(?::\d{2})?)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-schedule-the-content-for-at

### When I give the content the menu link "Hive tour"

Give the content form a link in a menu: tick "Provide a menu link" in the "Menu settings" vertical tab and fill in the title of the link.

```gherkin
When I give the content the menu link "Hive tour"
When I give the content the menu link "Opening hours"
When we give the content the menu link "Contact"
And I give the content the menu link "Prices"
When give the content the menu link "Find us"
```

Pattern: `/^(I |we )*give the content the menu link "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-give-the-content-the-menu-link

### When I switch to the "URL settings" vertical tab

Switch to a vertical tab of the form, by its title ("URL settings", "Authoring information", "Menu settings").

```gherkin
When I switch to the "URL settings" vertical tab
When I switch to the "Authoring information" vertical tab
When we switch to the "Menu settings" vertical tab
And I switch to the "Publishing options" vertical tab
When switch to the "Comment settings" vertical tab
```

Pattern: `/^(I |we )*switch to the "([^"]*)" vertical tab$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-switch-to-the-vertical-tab

### Then I should see the "Menu settings" vertical tab

Assert the form offers (or does not offer) a vertical tab, by its title.

```gherkin
Then I should see the "Menu settings" vertical tab
Then I should not see the "Menu settings" vertical tab
And I should see the "URL settings" vertical tab
Then we should see the "Publishing options" vertical tab
And should not see the "Authoring information" vertical tab
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)" vertical tab$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-i-should-see-the-vertical-tab

### Then the "Publishing options" vertical tab summary should contain "Published"

Assert the summary of a vertical tab (the line under its title) contains (or does not contain) a text: the summary follows the fields of the tab.

```gherkin
Then the "Publishing options" vertical tab summary should contain "Published"
Then the "Publishing options" vertical tab summary should contain "Draft"
And the "Menu settings" vertical tab summary should contain "Not in menu"
Then the "URL settings" vertical tab summary should not contain "No alias"
And the "Publishing actions" vertical tab summary should contain "Publish now"
```

Pattern: `/^the "([^"]*)" vertical tab summary should( not)* contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-vertical-tab-summary-should-contain

### When I expand the "Formatting options" fieldset

Expand or collapse a collapsible fieldset of a form, by its legend ("Formatting options", "Visibility conditions"). A fieldset that is already in the wanted state is left alone.

```gherkin
When I expand the "Formatting options" fieldset
When I collapse the "Formatting options" fieldset
When we expand the "Visibility conditions" fieldset
And I expand the "Style settings" fieldset
When collapse the "Admin label" fieldset
```

Pattern: `/^(I |we )*(expand|collapse) the "([^"]*)" fieldset$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-expand-the-fieldset

### When I view the content "Field note 12"

View, or open the edit form of, a piece of content, by its exact title. The content is found in the content listing, so the account of the session must be allowed to open that listing.

```gherkin
When I view the content "Field note 12"
When I edit the content "Opening hours"
When we view the content "Unpublished field note"
And I edit the content "Editor field note"
When view the content "Visit the apiary"
```

Pattern: `/^(I |we )*(view|edit) the content "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-view-the-content

### When I delete the content "A note from the suite"

Delete a piece of content, by its exact title: the "Delete" operation of its row in the content listing, then the confirmation. Fails when no content has that title.

```gherkin
When I delete the content "A note from the suite"
When I delete the content "Scheduled note"
When we delete the content "Page with an image"
And I delete the content "Draft from the suite"
When delete the content "Tagged note"
```

Pattern: `/^(I |we )*delete the content "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-delete-the-content

### Given the content "A note from the suite" does not exist

Make sure no content has a title: every piece of content with exactly that title is deleted. For the start or the end of a scenario that creates content, so it can run again after a failed run.

```gherkin
Given the content "A note from the suite" does not exist
Given the content "Scheduled note" does not exist
And the content "Page with an image" does not exist
Given the content "Draft from the suite" does not exist
And the content "Tagged note" does not exist
```

Pattern: `/^the content "([^"]*)" does not exist$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/given-the-content-does-not-exist

### Then the content "Field note 01" should exist

Assert content with a title exists (or does not exist), read from the content listing.

```gherkin
Then the content "Field note 01" should exist
Then the content "A note from the suite" should not exist
And the content "Opening hours" should exist
Then the content "Scheduled note" should exist
And the content "Deleted note" should not exist
```

Pattern: `/^the content "([^"]*)" should( not)* exist$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-content-should-exist

### Then the content "Field note 01" should have the status "Published"

Assert the status the content listing shows for a piece of content: "Published", "Not published" or "Not published (Scheduled)".

```gherkin
Then the content "Field note 01" should have the status "Published"
Then the content "Unpublished field note" should have the status "Not published"
And the content "Scheduled note" should have the status "Not published (Scheduled)"
Then the content "Opening hours" should have the status "Published"
And the content "Draft from the suite" should have the status "Not published"
```

Pattern: `/^the content "([^"]*)" should have the status "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-content-should-have-the-status

### When I upload the file "pixel.png" to the "Image" field

Upload a file to an image or file field of a form, by the label of the field, and wait until the site has taken it (the field then shows the file with a "Remove" button). The file comes from tests/fixtures.

```gherkin
When I upload the file "pixel.png" to the "Image" field
When I upload the file "hive.jpg" to the "Image" field
When we upload the file "pixel.png" to the "Picture" field
And I upload the file "report.pdf" to the "Attachment" field
When upload the file "pixel.png" to the "Image" field
```

Pattern: `/^(I |we )*upload the file "([^"]*)" to the "([^"]*)" field$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-upload-the-file-to-the-field

### Then the "Image" field should hold the file "pixel.png"

Assert an image or file field of a form holds (or does not hold) a file, by its name. A name that was taken is stored with a number ("pixel_0.png"): it counts as the same file.

```gherkin
Then the "Image" field should hold the file "pixel.png"
Then the "Image" field should not hold the file "pixel.png"
And the "Image" field should hold the file "hive.jpg"
Then the "Attachment" field should hold the file "report.pdf"
And the "Picture" field should not hold the file "old.png"
```

Pattern: `/^the "([^"]*)" field should( not)* hold the file "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-field-should-hold-the-file

### When I remove the file of the "Image" field

Remove the file an image or file field of a form holds, with its "Remove" button, and wait until the field is empty again.

```gherkin
When I remove the file of the "Image" field
When we remove the file of the "Image" field
And I remove the file of the "Attachment" field
When I remove the file of the "Picture" field
When remove the file of the "Image" field
```

Pattern: `/^(I |we )*remove the file of the "([^"]*)" field$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-remove-the-file-of-the-field

### Given the file "pixel.png" does not exist

Make sure the site stores no file with a name: every file of that name is deleted from the file listing (Content > Manage files). For the start or the end of a scenario that uploads a file.

```gherkin
Given the file "pixel.png" does not exist
Given the file "hive.jpg" does not exist
And the file "report.pdf" does not exist
Given the file "upload-test.png" does not exist
And the file "pixel.png" does not exist
```

Pattern: `/^the file "([^"]*)" does not exist$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/given-the-file-does-not-exist

### Then the file "pixel.png" should exist

Assert the site stores (or does not store) a file with a name, read from the file listing.

```gherkin
Then the file "pixel.png" should exist
Then the file "pixel.png" should not exist
And the file "card1-layout.png" should exist
Then the file "hive.jpg" should not exist
And the file "report.pdf" should exist
```

Pattern: `/^the file "([^"]*)" should( not)* exist$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-file-should-exist

### When I add the term "Wax" to the "Tags" vocabulary

Add a term to a vocabulary, by the name of the vocabulary, through its "Add term" form.

```gherkin
When I add the term "Wax" to the "Tags" vocabulary
When I add the term "Pollen" to the "Tags" vocabulary
When we add the term "Smoke" to the "Tags" vocabulary
And I add the term "Nectar" to the "Tags" vocabulary
When add the term "Brood" to the "Tags" vocabulary
```

Pattern: `/^(I |we )*add the term "([^"]*)" to the "([^"]*)" vocabulary$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-add-the-term-to-the-vocabulary

### When I delete the term "Wax" from the "Tags" vocabulary

Delete a term of a vocabulary, by its name: the "Delete" operation of its row, then the confirmation. Fails when the vocabulary has no such term.

```gherkin
When I delete the term "Wax" from the "Tags" vocabulary
When I delete the term "Pollen" from the "Tags" vocabulary
When we delete the term "Smoke" from the "Tags" vocabulary
And I delete the term "Nectar" from the "Tags" vocabulary
When delete the term "Brood" from the "Tags" vocabulary
```

Pattern: `/^(I |we )*delete the term "([^"]*)" from the "([^"]*)" vocabulary$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-delete-the-term-from-the-vocabulary

### Given the term "Wax" does not exist in the "Tags" vocabulary

Make sure a vocabulary has no term with a name: every term of that name is deleted. For the start or the end of a scenario that creates a term.

```gherkin
Given the term "Wax" does not exist in the "Tags" vocabulary
Given the term "Pollen" does not exist in the "Tags" vocabulary
And the term "Smoke" does not exist in the "Tags" vocabulary
Given the term "Nectar" does not exist in the "Tags" vocabulary
And the term "Brood" does not exist in the "Tags" vocabulary
```

Pattern: `/^the term "([^"]*)" does not exist in the "([^"]*)" vocabulary$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/given-the-term-does-not-exist-in-the-vocabulary

### Then the "Tags" vocabulary should have the term "Bees"

Assert a vocabulary has (or does not have) a term, read from its list of terms.

```gherkin
Then the "Tags" vocabulary should have the term "Bees"
Then the "Tags" vocabulary should have the term "Honey"
And the "Tags" vocabulary should not have the term "Wax"
Then the "Tags" vocabulary should have the term "Hives"
And the "Tags" vocabulary should not have the term "Pollen"
```

Pattern: `/^the "([^"]*)" vocabulary should( not)* have the term "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-vocabulary-should-have-the-term

### When I type "Hon" into the "Tags" field and pick the suggestion "Honey"

Type the start of a term into an autocomplete field (such as "Tags") and pick a suggestion from the list the site offers.

```gherkin
When I type "Hon" into the "Tags" field and pick the suggestion "Honey"
When I type "Bee" into the "Tags" field and pick the suggestion "Bees"
When we type "Hiv" into the "Tags" field and pick the suggestion "Hives"
And I type "adm" into the "Authored by" field and pick the suggestion "admin"
When type "edi" into the "Authored by" field and pick the suggestion "editor"
```

Pattern: `/^(I |we )*type "([^"]*)" into the "([^"]*)" field and pick the suggestion "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-type-into-the-field-and-pick-the-suggestion

### When I add the link "Notes" to "about" in the "Primary navigation" menu

Add a link to a menu, by the name of the menu, through its "Add link" form: the title of the link and the path it leads to ("about", "node/5", "<front>" or a full address).

```gherkin
When I add the link "Notes" to "about" in the "Primary navigation" menu
When I add the link "Hours" to "opening-hours" in the "Primary navigation" menu
When we add the link "Start" to "<front>" in the "Primary navigation" menu
And I add the link "Project" to "https://example.com" in the "Primary navigation" menu
When add the link "Account" to "user" in the "Account menu" menu
```

Pattern: `/^(I |we )*add the link "([^"]*)" to "([^"]*)" in the "([^"]*)" menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-add-the-link-to-in-the-menu

### When I delete the link "Notes" from the "Primary navigation" menu

Delete a link of a menu, by its title: the "Delete" operation of its row, then the confirmation. Fails when the menu has no such link.

```gherkin
When I delete the link "Notes" from the "Primary navigation" menu
When I delete the link "Hours" from the "Primary navigation" menu
When we delete the link "Start" from the "Primary navigation" menu
And I delete the link "Project" from the "Primary navigation" menu
When delete the link "Account" from the "Account menu" menu
```

Pattern: `/^(I |we )*delete the link "([^"]*)" from the "([^"]*)" menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-delete-the-link-from-the-menu

### Given the link "Notes" does not exist in the "Primary navigation" menu

Make sure a menu has no link with a title: every link of that title is deleted. For the start or the end of a scenario that creates a link.

```gherkin
Given the link "Notes" does not exist in the "Primary navigation" menu
Given the link "Hours" does not exist in the "Primary navigation" menu
And the link "Start" does not exist in the "Primary navigation" menu
Given the link "Hive tour" does not exist in the "Primary navigation" menu
And the link "Account" does not exist in the "Account menu" menu
```

Pattern: `/^the link "([^"]*)" does not exist in the "([^"]*)" menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/given-the-link-does-not-exist-in-the-menu

### When I disable the link "Notes" of the "Primary navigation" menu

Enable or disable a link of a menu, by its title: its "Enabled" checkbox in the list of links, saved with "Save configuration". A disabled link stays in the menu but is not shown.

```gherkin
When I disable the link "Notes" of the "Primary navigation" menu
When I enable the link "Notes" of the "Primary navigation" menu
When we disable the link "Hours" of the "Primary navigation" menu
And I enable the link "Hours" of the "Primary navigation" menu
When disable the link "Start" of the "Primary navigation" menu
```

Pattern: `/^(I |we )*(enable|disable) the link "([^"]*)" of the "([^"]*)" menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-disable-the-link-of-the-menu

### Then the "Primary navigation" menu should have the link "Home"

Assert a menu has (or does not have) a link, read from its list of links in the administration (enabled or not).

```gherkin
Then the "Primary navigation" menu should have the link "Home"
Then the "Primary navigation" menu should have the link "About"
And the "Primary navigation" menu should not have the link "Notes"
Then the "Account menu" menu should have the link "Log out"
And the "Primary navigation" menu should not have the link "Hive tour"
```

Pattern: `/^the "([^"]*)" menu should( not)* have the link "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-menu-should-have-the-link

### Given I am editing the "Default Layout" layout

Open the layout editor ("Manage blocks") of a layout, by the name the list of layouts shows.

```gherkin
Given I am editing the "Default Layout" layout
Given I am editing the "Home page" layout
Given we are editing the "Dashboard" layout
And I am editing the "Default Administrative Layout" layout
Given editing the "Home page" layout
```

Pattern: `/^(I am |we are )*editing the "([^"]*)" layout$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/given-i-am-editing-the-layout

### Given the "Default Layout" layout has no unsaved changes

Make sure a layout has no unsaved changes left in its editor by an earlier scenario: when the editor reports unsaved changes, they are cancelled. For the start of a scenario that edits a layout, so it can run again after a failed run.

```gherkin
Given the "Default Layout" layout has no unsaved changes
Given the "Home page" layout has no unsaved changes
And the "Dashboard" layout has no unsaved changes
Given the "Default Administrative Layout" layout has no unsaved changes
And the "Home page" layout has no unsaved changes
```

Pattern: `/^the "([^"]*)" layout has no unsaved changes$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/given-the-layout-has-no-unsaved-changes

### When I save the layout changes

Save the changes of the layout in the editor with "Save layout" and wait for the confirmation: the changes then apply to the site.

```gherkin
When I save the layout changes
When we save the layout changes
And I save the layout changes
When I save the changes of the layout
And we save the changes of the layout
```

Pattern: `/^(I |we )*save the (?:layout changes|changes of the layout)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-save-the-layout-changes

### When I cancel the layout changes

Drop the changes of the layout in the editor with "Cancel": the layout stays as it was last saved.

```gherkin
When I cancel the layout changes
When we cancel the layout changes
And I cancel the layout changes
When I cancel the changes of the layout
And we cancel the changes of the layout
```

Pattern: `/^(I |we )*cancel the (?:layout changes|changes of the layout)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-cancel-the-layout-changes

### Then the layout should have unsaved changes

Assert the layout editor reports (or does not report) unsaved changes: the warning it shows from the first change until "Save layout" or "Cancel".

```gherkin
Then the layout should have unsaved changes
Then the layout should not have unsaved changes
And the layout should have unsaved changes
Then the layout editor should have unsaved changes
And the layout editor should not have unsaved changes
```

Pattern: `/^the layout(?: editor)? should( not)* have unsaved changes$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-layout-should-have-unsaved-changes

### Then the layout should have the "Sidebar" region

Assert the layout in the editor has (or does not have) a region, by its label.

```gherkin
Then the layout should have the "Sidebar" region
Then the layout should have the "Header" region
And the layout should not have the "Sidebar" region
Then the layout should have the "Footer" region
And the layout should not have the "Drawer" region
```

Pattern: `/^the layout should( not)* have the "([^"]*)" region$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-layout-should-have-the-region

### When I open the block list of the "Sidebar" region

Open the list of blocks that can be added to a region of the layout: the "Add block" dialog of the region.

```gherkin
When I open the block list of the "Sidebar" region
When I open the block list of the "Footer" region
When we open the block list of the "Header" region
And I open the block list of the "Content" region
When open the block list of the "Top" region
```

Pattern: `/^(I |we )*open the block list of the "([^"]*)" region$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-open-the-block-list-of-the-region

### When I search the block list for "Search"

Type into the search field of the block list, to narrow the blocks it shows.

```gherkin
When I search the block list for "Search"
When I search the block list for "menu"
When we search the block list for "Syndicate"
And I search the block list for "login"
When search the block list for "content"
```

Pattern: `/^(I |we )*search the block list for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-search-the-block-list-for

### Then the block list should offer "Search form"

Assert the block list offers (or does not offer) a block, by its name: the blocks the list shows, after its search narrowed them.

```gherkin
Then the block list should offer "Search form"
Then the block list should offer "Syndicate"
And the block list should not offer "User login"
Then the block list should offer "Primary navigation"
And the block list should not offer "Syndicate"
```

Pattern: `/^the block list should( not)* offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-block-list-should-offer

### When I choose "Syndicate" from the block list

Choose a block from the open block list, by its name: its configuration form opens in the dialog, where the block is added with "Add block".

```gherkin
When I choose "Syndicate" from the block list
When I choose "Search form" from the block list
When we choose "User login" from the block list
And I choose "Custom block" from the block list
When choose "Primary navigation" from the block list
```

Pattern: `/^(I |we )*choose "([^"]*)" from the block list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-choose-from-the-block-list

### When I add the "Syndicate" block to the "Sidebar" region

Add a block to a region of the layout in one step: open the block list of the region, choose the block and confirm with "Add block". With a title, the block gets that custom title. The layout is not saved yet.

```gherkin
When I add the "Syndicate" block to the "Sidebar" region
When I add the "Search form" block to the "Footer" region
When we add the "User login" block to the "Sidebar" region
And I add the "Syndicate" block to the "Footer" region with the title "Feeds"
When add the "Recent comments" block to the "Sidebar" region with the title "Latest replies"
```

Pattern: `/^(I |we )*add the "([^"]*)" block to the "([^"]*)" region(?: with the title "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-add-the-block-to-the-region

### When I configure the "Syndicate" block of the "Sidebar" region

Open the configuration dialog of a block of a region of the layout.

```gherkin
When I configure the "Syndicate" block of the "Sidebar" region
When I configure the "Search form" block of the "Header" region
When we configure the "Breadcrumb" block of the "Top" region
And I configure the "Feeds" block of the "Footer" region
When configure the "Header block" block of the "Header" region
```

Pattern: `/^(I |we )*configure the "([^"]*)" block of the "([^"]*)" region$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-configure-the-block-of-the-region

### When I remove the "Syndicate" block from the "Sidebar" region

Remove a block from a region of the layout, with the "Remove" entry of its drop button. The layout is not saved yet.

```gherkin
When I remove the "Syndicate" block from the "Sidebar" region
When I remove the "Feeds" block from the "Footer" region
When we remove the "User login" block from the "Sidebar" region
And I remove the "Search form" block from the "Footer" region
When remove the "Latest replies" block from the "Sidebar" region
```

Pattern: `/^(I |we )*remove the "([^"]*)" block from the "([^"]*)" region$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-remove-the-block-from-the-region

### When I disable the "Syndicate" block of the "Sidebar" region

Disable or enable a block of a region of the layout, with the entry of its drop button. A disabled block stays in the layout but is not shown.

```gherkin
When I disable the "Syndicate" block of the "Sidebar" region
When I enable the "Syndicate" block of the "Sidebar" region
When we disable the "Breadcrumb" block of the "Top" region
And I enable the "Breadcrumb" block of the "Top" region
When disable the "Feeds" block of the "Footer" region
```

Pattern: `/^(I |we )*(disable|enable) the "([^"]*)" block of the "([^"]*)" region$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-disable-the-block-of-the-region

### Then the "Syndicate" block of the "Sidebar" region should be disabled

Assert a block of a region of the layout is enabled or disabled in the editor.

```gherkin
Then the "Syndicate" block of the "Sidebar" region should be disabled
Then the "Syndicate" block of the "Sidebar" region should be enabled
And the "Breadcrumb" block of the "Top" region should be enabled
Then the "Feeds" block of the "Footer" region should be disabled
And the "Search form" block of the "Header" region should be enabled
```

Pattern: `/^the "([^"]*)" block of the "([^"]*)" region should be (enabled|disabled)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-block-of-the-region-should-be-disabled

### When I move the "Syndicate" block of the "Sidebar" region to the "Footer" region

Move a block to another region of the layout with the keyboard, the way the editor supports it: the block is focused and the right or left arrow key moves it one region at a time. The layout is not saved yet.

```gherkin
When I move the "Syndicate" block of the "Sidebar" region to the "Footer" region
When I move the "Feeds" block of the "Footer" region to the "Sidebar" region
When we move the "Search form" block of the "Header" region to the "Sidebar" region
And I move the "User login" block of the "Sidebar" region to the "Bottom" region
When move the "Syndicate" block of the "Footer" region to the "Top" region
```

Pattern: `/^(I |we )*move the "([^"]*)" block of the "([^"]*)" region to the "([^"]*)" region$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-move-the-block-of-the-region-to-the-region

### When I move the "Syndicate" block of the "Sidebar" region up

Move a block up or down among the blocks of its region with the keyboard (the up and down arrow keys of the editor). The layout is not saved yet.

```gherkin
When I move the "Syndicate" block of the "Sidebar" region up
When I move the "Syndicate" block of the "Sidebar" region down
When we move the "Search form" block of the "Header" region up
And I move the "Breadcrumb" block of the "Top" region down
When move the "Feeds" block of the "Footer" region up
```

Pattern: `/^(I |we )*move the "([^"]*)" block of the "([^"]*)" region (up|down)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-move-the-block-of-the-region-up

### Then the "Sidebar" region should have the "Syndicate" block

Assert a region of the layout in the editor has (or does not have) a block, by the title the editor shows.

```gherkin
Then the "Sidebar" region should have the "Syndicate" block
Then the "Sidebar" region should not have the "Syndicate" block
And the "Header" region should have the "Search form" block
Then the "Footer" region should have the "Feeds" block
And the "Content" region should have the "Main page content" block
```

Pattern: `/^the "([^"]*)" region should( not)* have the "([^"]*)" block$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-region-should-have-the-block

### Then the "Sidebar" region should have 0 blocks

Assert how many blocks a region of the layout has in the editor.

```gherkin
Then the "Sidebar" region should have 0 blocks
Then the "Sidebar" region should have 1 block
And the "Header" region should have 3 blocks
Then the "Top" region should have 2 blocks
And the "Footer" region should have 1 block
```

Pattern: `/^the "([^"]*)" region should have (\d+) blocks?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-region-should-have-0-blocks

### Then the "Syndicate" block of the "Sidebar" region should have a condition containing "Editor"

Assert a block of a region of the layout shows (or does not show) a visibility condition in the editor: the "Conditions" list under the block ("User has the role Editor"). The condition only needs to contain the text.

```gherkin
Then the "Syndicate" block of the "Sidebar" region should have a condition containing "Editor"
Then the "Syndicate" block of the "Sidebar" region should not have a condition containing "Administrator"
And the "Search form" block of the "Header" region should not have a condition containing "role"
Then the "Syndicate" block of the "Footer" region should have a condition containing "User has the role Editor"
And the "Primary navigation" block of the "Header" region should not have a condition containing "Home page"
```

Pattern: `/^the "([^"]*)" block of the "([^"]*)" region should( not)* have a condition containing "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-block-of-the-region-should-have-a-condition-containing

### Then the "Header block" block should come before the "Primary navigation" block in the "Header" region

Assert the order of two blocks of a region of the layout in the editor.

```gherkin
Then the "Header block" block should come before the "Primary navigation" block in the "Header" region
Then the "Breadcrumb" block should come before the "Page title combo" block in the "Top" region
And the "Syndicate" block should come before the "Feeds" block in the "Sidebar" region
Then the "Primary navigation" block should come before the "Search form" block in the "Header" region
And the "Feeds" block should come before the "Syndicate" block in the "Footer" region
```

Pattern: `/^the "([^"]*)" block should come before the "([^"]*)" block in the "([^"]*)" region$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-block-should-come-before-the-block-in-the-region

### When I start the visibility condition "User account: Role" in the dialog

Start a visibility condition for the block whose configuration dialog is open: open "Visibility conditions", follow "Add condition" and choose the kind of condition ("User account: Role", "URL path", "Home page"). The settings of the condition then show in the dialog; fill them in and press "Add condition" in the dialog.

```gherkin
When I start the visibility condition "User account: Role" in the dialog
When I start the visibility condition "URL path" in the dialog
When we start the visibility condition "Home page" in the dialog
And I start the visibility condition "User account: Permission" in the dialog
When start the visibility condition "Site language" in the dialog
```

Pattern: `/^(I |we )*start the visibility condition "([^"]*)" in the dialog$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-start-the-visibility-condition-in-the-dialog

### Then the dialog should list a visibility condition containing "Editor"

Assert the block configuration dialog lists (or does not list) a visibility condition, by a text of its summary ("Editor", "is one of").

```gherkin
Then the dialog should list a visibility condition containing "Editor"
Then the dialog should list a visibility condition containing "Home page"
And the dialog should not list a visibility condition containing "Administrator"
Then the dialog should list a visibility condition containing "role"
And the dialog should not list a visibility condition containing "URL path"
```

Pattern: `/^the dialog should( not)* list a visibility condition containing "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-dialog-should-list-a-visibility-condition-containing

### Then the "Default Layout" layout should use the "Moscone Flipped" template

Assert the layout template the list of layouts shows for a layout.

```gherkin
Then the "Default Layout" layout should use the "Moscone Flipped" template
Then the "Home page" layout should use the "Boxton" template
And the "Dashboard" layout should use the "Sutro" template
Then the "Default Administrative Layout" layout should use the "Boxton" template
And the "Home page" layout should use the "Boxton" template
```

Pattern: `/^the "([^"]*)" layout should use the "([^"]*)" template$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-layout-should-use-the-template

### Then the "Dashboard" layout should have a condition containing "Access Dashboard"

Assert the list of layouts shows (or does not show) a visibility condition for a layout, by a text of the condition.

```gherkin
Then the "Dashboard" layout should have a condition containing "Access Dashboard"
Then the "Home page" layout should not have a condition containing "role"
And the "Default Layout" layout should not have a condition containing "permission"
Then the "Dashboard" layout should have a condition containing "permission"
And the "Home page" layout should not have a condition containing "Access Dashboard"
```

Pattern: `/^the "([^"]*)" layout should( not)* have a condition containing "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-layout-should-have-a-condition-containing

### Then the "Home page" layout should apply to the path "home"

Assert the list of layouts groups (or does not group) a layout under a path: the path the layout applies to ("home", "admin/dashboard").

```gherkin
Then the "Home page" layout should apply to the path "home"
Then the "Dashboard" layout should apply to the path "admin/dashboard"
And the "Home page" layout should not apply to the path "node/%"
Then the "Dashboard" layout should not apply to the path "home"
And the "Home page" layout should apply to the path "home"
```

Pattern: `/^the "([^"]*)" layout should( not)* apply to the path "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-layout-should-apply-to-the-path

### Given I am logged in as "admin"

Log in with an account of the users registry (`worldParameters.users` in cucumber.js), by its handle. Any session of the browser is ended first. The step fails with the message of the site when the session does not start.

```gherkin
Given I am logged in as "admin"
Given I am logged in as "editor"
Given we are logged in as "member"
And I am logged in as "editor"
Given logged in as "admin"
```

Pattern: `/^(I am |we are )*logged in as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/given-i-am-logged-in-as

### When I log in as "admin"

Log in through the log in form with an account of the users registry, by its handle: the same as "I am logged in as", worded as an action.

```gherkin
When I log in as "admin"
When I log in as "editor"
When we log in as "member"
And I sign in as "editor"
When we sign in as "admin"
```

Pattern: `/^(I |we )*(?:log in|sign in) as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-log-in-as

### When I submit the log in form with the username "admin" and the password "wrong"

Submit the log in form with a username and a password as they are typed, without judging the outcome: for wrong passwords and unknown accounts. Assert the outcome with the message and session steps.

```gherkin
When I submit the log in form with the username "admin" and the password "wrong"
When I submit the log in form with the username "nobody" and the password "secret"
When we submit the log in form with the username "editor" and the password ""
And I submit the log in form with the username "member" and the password "not-this"
When submit the log in form with the username "admin@example.com" and the password "wrong"
```

Pattern: `/^(I |we )*submit the log in form with the username "([^"]*)" and the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-submit-the-log-in-form-with-the-username-and-the-password

### When I log out of the site

Log out through the log out address of the site (`/user/logout`) and check the session ended.

```gherkin
When I log out of the site
When we log out of the site
And I log out of the site
When I sign out of the site
And we sign out of the site
```

Pattern: `/^(I |we )*(?:log|sign) out of the site$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-log-out-of-the-site

### Then I should be logged in as "editor"

Assert the session of the browser belongs (or does not belong) to an account of the users registry. The username is read from the account page with the cookies of the browser; the current page stays where it is.

```gherkin
Then I should be logged in as "editor"
Then I should be logged in as "admin"
And I should not be logged in as "admin"
Then we should be logged in as "member"
And should not be logged in as "editor"
```

Pattern: `/^(I |we )*should( not)* be logged in as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-i-should-be-logged-in-as

### Then I should be logged out

Assert nobody is logged in: the page is not a signed-in page and the browser holds no session cookie.

```gherkin
Then I should be logged out
Then we should be logged out
And I should be logged out
Then I should be signed out
And we should be signed out
```

Pattern: `/^(I |we )*should be (?:logged|signed) out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-i-should-be-logged-out

### Then I should have a session cookie

Assert the browser holds (or does not hold) the session cookie of the site: `SESS` or, over HTTPS, `SSESS` followed by a hash.

```gherkin
Then I should have a session cookie
Then I should not have a session cookie
And we should have a session cookie
Then we should not have a session cookie
And I should have a session cookie
```

Pattern: `/^(I |we )*should( not)* have a session cookie$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-i-should-have-a-session-cookie

### When I ask for a password reset for "editor"

Ask for a password reset through the "Reset password" form (`/user/password`) for a username or an email address. The site answers with a status message and sends an email; the account is not changed. An unknown name is answered with an error message, which the scenario asserts. The step fails when the site refuses the request because of its flood limit (too many requests for one account or from one address), and says how to lift it on a test site.

```gherkin
When I ask for a password reset for "editor"
When I ask for a password reset for "member@example.com"
When we ask for a password reset for "member"
And I ask for a password reset for "nobody"
When ask for a password reset for "editor@example.com"
```

Pattern: `/^(I |we )*ask for a password reset for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-ask-for-a-password-reset-for

### Then the status message should contain "has been created"

Assert a message of a type contains (or equals) a text, or that no message of that type does. The types are the ones the site renders: status, info, warning and error.

```gherkin
Then the status message should contain "has been created"
Then the error message should be "Title field is required."
And the warning message should contain "unsaved changes"
Then the error message should not contain "password"
And the status message should be "The changes have been saved."
```

Pattern: `/^the (status|info|warning|error) message should( not)* (be|contain) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-status-message-should-contain

### Then there should be no error messages

Assert the page shows no message, or at least one message, of a type.

```gherkin
Then there should be no error messages
Then there should be a status message
And there should be an error message
Then there should be no warning messages
And there should be a warning message
```

Pattern: `/^there should be (no|a|an) (status|info|warning|error) messages?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-there-should-be-no-error-messages

### When I dismiss the status message

Close the messages of a type with their "Dismiss" link and wait until they are gone.

```gherkin
When I dismiss the status message
When I dismiss the error messages
And I dismiss the warning message
When we dismiss the status messages
And dismiss the info message
```

Pattern: `/^(I |we )*dismiss the (status|info|warning|error) messages?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-dismiss-the-status-message

### Then the "Title" field should be marked as an error

Assert a field of a form is (or is not) marked as an error after a failed submission: the control carries the `error` class.

```gherkin
Then the "Title" field should be marked as an error
Then the "Body" field should not be marked as an error
And the "Name" field should be marked as an error
Then the "Menu link title" field should be marked as an error
And the "Path" field should not be marked as an error
```

Pattern: `/^the "([^"]*)" field should( not)* be marked as an error$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-field-should-be-marked-as-an-error

### Then the primary navigation should list "Home"

Assert the primary navigation lists (or does not list) a link, by its text.

```gherkin
Then the primary navigation should list "Home"
Then the primary navigation should list "About"
And the primary navigation should not list "Dashboard"
Then the primary navigation should contain "Visit the apiary"
And the primary navigation should not contain "Log out"
```

Pattern: `/^the primary navigation should( not)* (?:list|contain) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-primary-navigation-should-list

### When I click "About" in the primary navigation

Click a link of the primary navigation, by its text.

```gherkin
When I click "About" in the primary navigation
When I click "Home" in the primary navigation
When we click "Visit the apiary" in the primary navigation
And I click "About" in the primary navigation
When click "Home" in the primary navigation
```

Pattern: `/^(I |we )*click "([^"]*)" in the primary navigation$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-click-in-the-primary-navigation

### Then the primary navigation should mark "Home" as the current page

Assert the primary navigation marks (or does not mark) a link as the current page (`aria-current="page"`).

```gherkin
Then the primary navigation should mark "Home" as the current page
Then the primary navigation should mark "About" as the current page
And the primary navigation should not mark "Home" as the current page
Then the primary navigation should mark "Visit the apiary" as the current page
And the primary navigation should not mark "About" as the current page
```

Pattern: `/^the primary navigation should( not)* mark "([^"]*)" as the current page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-primary-navigation-should-mark-as-the-current-page

### When I toggle the primary navigation

Open or close the primary navigation on a narrow screen with its "Menu" toggle. Fails with a hint on a wide screen, where the toggle does not show.

```gherkin
When I toggle the primary navigation
When we toggle the primary navigation
And I toggle the primary navigation
When I toggle the primary navigation menu
And we toggle the primary navigation menu
```

Pattern: `/^(I |we )*toggle the primary navigation(?: menu)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-toggle-the-primary-navigation

### Then the primary navigation should be open

Assert the links of the primary navigation are (or are not) open to the visitor: visible on the screen, not folded behind the toggle.

```gherkin
Then the primary navigation should be open
Then the primary navigation should not be open
And the primary navigation should be open
Then the primary navigation links should be open
And the primary navigation links should not be open
```

Pattern: `/^the primary navigation(?: links)? should( not)* be open$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-primary-navigation-should-be-open

### Then the account menu should list "Log out"

Assert the account menu of the header lists (or does not list) a link, by its text: "Login" for a visitor, "My account" and "Log out" for a signed-in account.

```gherkin
Then the account menu should list "Log out"
Then the account menu should list "My account"
And the account menu should not list "Login"
Then the account menu should contain "Login"
And the account menu should not contain "Log out"
```

Pattern: `/^the account menu should( not)* (?:list|contain) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-account-menu-should-list

### When I click "My account" in the account menu

Click a link of the account menu of the header, by its text.

```gherkin
When I click "My account" in the account menu
When I click "Log out" in the account menu
When we click "Login" in the account menu
And I click "Log out" in the account menu
When click "My account" in the account menu
```

Pattern: `/^(I |we )*click "([^"]*)" in the account menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-click-in-the-account-menu

### Then the breadcrumb trail should be "Home"

Assert the breadcrumb trail equals (or does not equal) a "Home > Section" path. The breadcrumb is the `nav.breadcrumb` of the "Breadcrumb" block.

```gherkin
Then the breadcrumb trail should be "Home"
Then the breadcrumb trail should be "Home > Administration > Structure"
And the breadcrumb trail should not be "Home > Administration"
Then the breadcrumb trail should be "Home > Administration > Structure > Menus"
And the breadcrumb trail should be "Home > Administration > Content"
```

Pattern: `/^the breadcrumb trail should( not)* be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-breadcrumb-trail-should-be

### Then the page heading should be "Field note 12"

Assert the heading of the page (the `h1.page-title` of the "Page title" block) equals (or does not equal) a text.

```gherkin
Then the page heading should be "Field note 12"
Then the page heading should be "Access denied"
And the page heading should not be "Page not found"
Then the page heading should be "Layouts"
And the page heading should be "Create Post"
```

Pattern: `/^the page heading should( not)* be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-page-heading-should-be

### Then I should see the "Edit" page tab

Assert the page offers (or does not offer) a page tab: the local tasks of the page, such as "View" and "Edit" on a content page.

```gherkin
Then I should see the "Edit" page tab
Then I should not see the "Edit" page tab
And I should see the "View" page tab
Then we should see the "Manage blocks" page tab
And should not see the "Configure layout" page tab
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)" page tab$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-i-should-see-the-page-tab

### When I open the "Edit" page tab

Open a page tab (a local task such as "Edit"), by its text.

```gherkin
When I open the "Edit" page tab
When I open the "View" page tab
When we open the "Configure layout" page tab
And I open the "Export" page tab
When open the "Single import/export" page tab
```

Pattern: `/^(I |we )*open the "([^"]*)" page tab$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-open-the-page-tab

### Then the "View" page tab should be active

Assert a page tab is (or is not) the active one: the tab of the page in the browser, which the site marks with `aria-current="page"` and a hidden "(active tab)".

```gherkin
Then the "View" page tab should be active
Then the "Edit" page tab should be active
And the "Edit" page tab should not be active
Then the "Manage content" page tab should be active
And the "Manage files" page tab should not be active
```

Pattern: `/^the "([^"]*)" page tab should( not)* be active$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-page-tab-should-be-active

### When I follow the "Add content" action link

Follow an action link of the page: the links above a listing, such as "Add content", "Add term" or "Add link".

```gherkin
When I follow the "Add content" action link
When I follow the "Add term" action link
When we follow the "Add link" action link
And I follow the "Add layout" action link
When follow the "Add role" action link
```

Pattern: `/^(I |we )*follow the "([^"]*)" action link$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-follow-the-action-link

### Then I should see a pager

Assert the page shows (or does not show) a pager.

```gherkin
Then I should see a pager
Then I should not see a pager
And we should see a pager
Then we should not see a pager
And I should see the pager
```

Pattern: `/^(I |we )*should( not)* see (?:a|the) pager$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-i-should-see-a-pager

### When I go to the next page of the pager

Follow a link of the pager: the next, previous, first or last page, or a page by its number.

```gherkin
When I go to the next page of the pager
When I go to the previous page of the pager
When we go to the last page of the pager
And I go to the first page of the pager
When I go to page 2 of the pager
```

Pattern: `/^(I |we )*go to (?:the (next|previous|first|last) page|page (\d+)) of the pager$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-go-to-the-next-page-of-the-pager

### Then the pager should be on page 1

Assert the pager is (or is not) on a page, by its number.

```gherkin
Then the pager should be on page 1
Then the pager should be on page 2
And the pager should not be on page 1
Then the pager should be on page 3
And the pager should not be on page 2
```

Pattern: `/^the pager should( not)* be on page (\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-pager-should-be-on-page-1

### When I search the site for "apiary"

Search the site: with the "Search form" block of the page when the page has one, otherwise with the form of the search page (`/search`).

```gherkin
When I search the site for "apiary"
When I search the site for "queen cells"
When we search the site for "veil"
And I search the site for "no-such-word"
When search the site for "weekends"
```

Pattern: `/^(I |we )*search the site for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-search-the-site-for

### Then the search results should list "Visit the apiary"

Assert the search results list (or do not list) a title.

```gherkin
Then the search results should list "Visit the apiary"
Then the search results should list "Editor field note"
And the search results should not list "Unpublished field note"
Then the search results should list "Field note 12"
And the search results should not list "Opening hours"
```

Pattern: `/^the search results should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-search-results-should-list

### Then the search should find 2 results

Assert how many results the search page lists: an exact number, at least a number, or none (the "Your search yielded no results" page).

```gherkin
Then the search should find 2 results
Then the search should find at least 3 results
And the search should find no results
Then the search should find 1 result
And the search should find at least 1 result
```

Pattern: `/^the search should find (no|at least \d+|\d+) results?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-search-should-find-2-results

### Then I should see the teaser "Field note 12"

Assert a listing of the page shows (or does not show) the teaser of a piece of content, by its title.

```gherkin
Then I should see the teaser "Field note 12"
Then I should not see the teaser "Field note 01"
And I should see the teaser "Editor field note"
Then we should not see the teaser "Unpublished field note"
And should see the teaser "Field note 03"
```

Pattern: `/^(I |we )*should( not)* see the teaser "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-i-should-see-the-teaser

### When I open the teaser "Field note 12"

Open a piece of content from its teaser, through the "Read more" link when the teaser has one and through its title otherwise.

```gherkin
When I open the teaser "Field note 12"
When I open the teaser "Editor field note"
When we open the teaser "Field note 03"
And I open the teaser "Field note 11"
When open the teaser "Field note 05"
```

Pattern: `/^(I |we )*open the teaser "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-open-the-teaser

### Then the content on the page should be published

Assert the content on the page is (or is not) published. Unpublished content carries the `unpublished` class and an "is unpublished" notice.

```gherkin
Then the content on the page should be published
Then the content on the page should be unpublished
And the content on the page should not be published
Then the content on the page should not be unpublished
And the content on the page should be published
```

Pattern: `/^the content on the page should( not)* be (published|unpublished)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-content-on-the-page-should-be-published

### Then the content on the page should be tagged "Hives"

Assert the content on the page is (or is not) tagged with a term: the tag shows as a link in a term reference field.

```gherkin
Then the content on the page should be tagged "Hives"
Then the content on the page should be tagged "Bees"
And the content on the page should not be tagged "Honey"
Then the content on the page should be tagged "Wax"
And the content on the page should not be tagged "Hives"
```

Pattern: `/^the content on the page should( not)* be tagged "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-content-on-the-page-should-be-tagged

### Then the content on the page should show the image "pixel.png"

Assert the content on the page shows (or does not show) an image of an image field, by its file name, and that the image loaded.

```gherkin
Then the content on the page should show the image "pixel.png"
Then the content on the page should not show the image "pixel.png"
And the content on the page should show the image "hive.jpg"
Then the content on the page should not show the image "logo.svg"
And the content on the page should show the image "frame.webp"
```

Pattern: `/^the content on the page should( not)* show the image "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-content-on-the-page-should-show-the-image

### Then I should see the block titled "Search"

Assert the page shows (or does not show) a block with a title.

```gherkin
Then I should see the block titled "Search"
Then I should not see the block titled "User login"
And I should see the block titled "Create content"
Then we should see the block titled "Content overview"
And should not see the block titled "Syndicate"
```

Pattern: `/^(I |we )*should( not)* see the block titled "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-i-should-see-the-block-titled

### Then the page should use the "Boxton" layout template

Assert the page is (or is not) rendered with a layout template, by its machine name (`boxton`, `moscone_flipped`) or its name ("Moscone Flipped").

```gherkin
Then the page should use the "Boxton" layout template
Then the page should use the "Moscone Flipped" layout template
And the page should not use the "Boxton" layout template
Then the page should use the "sutro" layout template
And the page should not use the "moscone_flipped" layout template
```

Pattern: `/^the page should( not)* use the "([^"]*)" layout template$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-page-should-use-the-layout-template

### Then the page should use the "basis" theme

Assert the page is (or is not) rendered with a theme, by its machine name: the theme the page itself reports in its JavaScript settings.

```gherkin
Then the page should use the "basis" theme
Then the page should use the "seven" theme
And the page should not use the "seven" theme
Then the page should not use the "basis" theme
And the page should use the "bartik" theme
```

Pattern: `/^the page should( not)* use the "([^"]*)" theme$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-page-should-use-the-theme

### Then the page should be an access denied page

Assert the page is (or is not) the "Access denied" or the "Page not found" page of the site: its heading and the HTTP status of its address for the session of the browser (403 or 404).

```gherkin
Then the page should be an access denied page
Then the page should be a page not found page
And the page should not be an access denied page
Then the page should not be a page not found page
And the page should be an access denied page
```

Pattern: `/^the page should( not)* be an? (access denied|page not found) page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-the-page-should-be-an-access-denied-page

### Then I should have access to "admin/content"

Assert the account of the session has (or does not have) access to a path: the path is asked for with the cookies of the browser and must not (or must) answer "Access denied" (HTTP 403). The current page stays where it is.

```gherkin
Then I should have access to "admin/content"
Then I should not have access to "admin/structure/layouts"
And I should not have access to "admin/people"
Then we should have access to "node/add/post"
And should not have access to "admin/config"
```

Pattern: `/^(I |we )*should( not)* have access to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/then-i-should-have-access-to

### When I open my account page

Open the account page of the session (`/user`).

```gherkin
When I open my account page
When we open our account page
And I open my account page
When I open my account
And we open our account
```

Pattern: `/^(I |we )*open (?:my|our) account(?: page)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/backdrop-cms-step-definitions/when-i-open-my-account-page
