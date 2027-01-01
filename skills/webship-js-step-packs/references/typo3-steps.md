# @webship-js/typo3-steps

> Source: @webship-js/typo3-steps 2.2.6 (npm, MIT), https://github.com/webship/typo3-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I fill in the "Page Title" record field with "News"
- When I select "Center" in the "Alignment" record field
- When I open the "Access" record tab
- When I save the record
- When I close the record
- When I delete the record
- Then the "Page Title" record field should contain "News"
- Then the "Page Title" record field should be marked as invalid
- When I confirm the dialog
- When I press "Delete record (!)" in the dialog
- Then I should see the dialog "Delete this record?"
- When I add a "Header Only" content element to the "Normal" column
- Then I should see the "Welcome" content element in the page module
- When I edit the "Welcome" content element
- Then the "Welcome" content element should be hidden
- Then I should see the "Page Content" table in the list module
- Then I should see the record "Welcome" in the "Page Content" table
- When I edit the record "Welcome" in the "Page Content" table
- Then the record "Welcome" in the "Page Content" table should be hidden
- Given there is no "Congratulations > 404 > Webship test page" page
- Given I am a logged in user with the "admin" user
- When I log in to the backend as "admin" with password "wrong"
- When I log out
- Given I am not logged in
- Then I should be logged in
- Then I should see a login error
- When I open the "Page" module
- Then I should see the "Page" module
- Then the "Page" module should be active
- Then I should see "Please select a page" in the module
- Then the module heading should be "Congratulations"
- When I click "Edit page properties" in the module
- When I select the "Congratulations" page in the page tree
- When I expand the "Congratulations" page in the page tree
- Then I should see the "Congratulations" page in the page tree
- Then the "Congratulations > Features" page should not be hidden in the page tree
- When I search the page tree for "Rich Text"
- When I choose "New subpage" from the context menu of the "Congratulations > 404" page
- Then I should see the notification "Record saved"
- Then I should see the info message "Please select a page" in the module
- When I flush the frontend caches
- When I clear the cache of the page
- When I open the "Features" menu item
- Then I should see the "Features" menu item
- When I open the mega menu
- When I open the "Accordion" dropdown link
- Then I should see the "Accordion" dropdown link
- Then I should be viewing the "Accordions" page
- When I open the "Media Left" accordion panel
- Then the "Media Left" accordion panel should be open
- Then I should see "short video" in the "Media Left" accordion panel
- When I open the dropdown of the "Pages" menu item
- Then the "Features" menu item should be current
- When I open the "Login" subnavigation item
- Then I should see the "Forms" subnavigation item
- Then I should see the breadcrumb
- Then the breadcrumb should contain "Content Examples"
- When I switch to the "Deutsch" language
- Then the "Deutsch" language should be available
- Then I should see a "text" content element
- Then I should see 3 "texticon" content elements
- Then I should see "ready to use search" in the "Indexed Search" content element
- When I search the site for "extensions"
- Then I should see search results
- Then I should see "Features" in the search results
- When I submit the "introductionContactForm" form
- Then the "Email" field should be marked as invalid
- Then I should see the error "This field is mandatory." for the "Email" field
- Then I should be on the 404 page
- Then the page generator should start with "TYPO3"

Cucumber step definitions for testing TYPO3 sites with webship-js.

- Install: `npm install --save-dev @webship-js/typo3-steps`
- npm: https://www.npmjs.com/package/@webship-js/typo3-steps
- Source: https://github.com/webship/typo3-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions
- Load it: add `'node_modules/@webship-js/typo3-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (70)

### When I fill in the "Page Title" record field with "News"

Fill in a field of the record form by its label. Works for text inputs, text areas and the rich text editor (CKEditor 5). The field must be on the open tab.

```gherkin
When I fill in the "Page Title" record field with "News"
When I fill in the "Header" record field with "Welcome"
When we fill in the "Subheader" record field with "Latest updates"
And I fill in the "Text" record field with "A paragraph of text."
When fill in the "Page Title" record field with ""
```

Pattern: `/^(I |we )*fill in the "([^"]*)?" record field with "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/when-i-fill-in-the-record-field-with

### When I select "Center" in the "Alignment" record field

Choose an option of a select box of the record form by the label of the field and the visible text of the option. A field that changes which fields the form has ("Type", "Frame") opens the "Refresh required" dialog: answer it with "I press "Save and refresh" in the dialog".

```gherkin
When I select "Center" in the "Alignment" record field
When I select "H3" in the "Type" record field
When we select "No Frame" in the "Frame" record field
And I select "Small" in the "Space Before" record field
When select "Right" in the "Alignment" record field
```

Pattern: `/^(I |we )*select "([^"]*)?" in the "([^"]*)?" record field$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/when-i-select-in-the-record-field

### When I open the "Access" record tab

Open a tab of the record form by its label ("General", "Appearance", "Access", ...).

```gherkin
When I open the "Access" record tab
When I open the "Appearance" record tab
When we open the "General" record tab
And I open the "SEO" record tab
When open the "Language" record tab
```

Pattern: `/^(I |we )*open the "([^"]*)?" record tab$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/when-i-open-the-record-tab

### When I save the record

Save the record with the Save button of the button bar (`button[name="_savedok"]`). A valid record is saved and stays open, and the backend raises the "Record saved" notification; an invalid one is not sent, and its fields are marked.

```gherkin
When I save the record
When we save the record
And I save the record
When I save the page
And I save the content element
```

Pattern: `/^(I |we )*save the (?:record|page|content element)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/when-i-save-the-record

### When I close the record

Close the record form with the Close button of the button bar (`.t3js-editform-close`) and return to the module the record was opened from. Unsaved changes raise a dialog.

```gherkin
When I close the record
When we close the record
And I close the record
When I close the page
And I close the content element
```

Pattern: `/^(I |we )*close the (?:record|page|content element)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/when-i-close-the-record

### When I delete the record

Press the Delete button of the record form (`.t3js-editform-delete-record`). The backend asks for confirmation in a dialog: follow with "I confirm the dialog".

```gherkin
When I delete the record
When we delete the record
And I delete the record
When I delete the open record
When delete the record
```

Pattern: `/^(I |we )*delete the (?:open )?record$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/when-i-delete-the-record

### Then the "Page Title" record field should contain "News"

Assert the value a field of the record form shows does (or does not) contain a text: the value of an input or a text area, the text of the rich text editor, or the selected option of a select box.

```gherkin
Then the "Page Title" record field should contain "News"
And the "Header" record field should contain "Welcome"
Then the "Alignment" record field should contain "Center"
And the "Subheader" record field should not contain "Draft"
Then the "Page Title" record field should not contain "Checkout"
```

Pattern: `/^the "([^"]*)?" record field should( not)* contain "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-the-record-field-should-contain

### Then the "Page Title" record field should be marked as invalid

Assert a field of the record form is (or is not) marked as invalid: FormEngine adds `has-error` to the label and the input of a field that fails its validation, for example an empty required field.

```gherkin
Then the "Page Title" record field should be marked as invalid
And the "Page Title" record field should not be marked as invalid
Then the "Header" record field should not be marked as invalid
And the "Email" record field should be marked as invalid
Then the "Subheader" record field should not be marked as invalid
```

Pattern: `/^the "([^"]*)?" record field should( not)* be marked as invalid$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-the-record-field-should-be-marked-as-invalid

### When I confirm the dialog

Answer the open dialog: "confirm" presses the last button of its footer (the action, for example "Delete record (!)"), "cancel" the first.

```gherkin
When I confirm the dialog
When I cancel the dialog
And we confirm the dialog
And I cancel the dialog
When confirm the dialog
```

Pattern: `/^(I |we )*(confirm|cancel) the dialog$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/when-i-confirm-the-dialog

### When I press "Delete record (!)" in the dialog

Press a button of the open dialog by its label, for a dialog with more than two answers.

```gherkin
When I press "Delete record (!)" in the dialog
When I press "Cancel" in the dialog
And we press "Save and refresh" in the dialog
And I press "Keep editing" in the dialog
When press "Yes, discard my changes" in the dialog
```

Pattern: `/^(I |we )*press "([^"]*)?" in the dialog$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/when-i-press-in-the-dialog

### Then I should see the dialog "Delete this record?"

Assert a dialog with the given title is (or is not) open, for example "Delete this record?".

```gherkin
Then I should see the dialog "Delete this record?"
And I should not see the dialog "Delete this record?"
Then we should see the dialog "New Page Content"
And I should see the dialog "Refresh required"
Then should not see the dialog "New Page Content"
```

Pattern: `/^(I |we )*should( not)* see the dialog "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-i-should-see-the-dialog

### When I add a "Header Only" content element to the "Normal" column

Add a content element to a column of the Page module: press "Create new content" in the column, pick the element type in the wizard by its label ("Header Only", "Regular Text Element", "Text & Images", ...) and land in the record form of the new element. The column is named by its title ("Normal", "Border", ...). Select a page in the page tree first.

```gherkin
When I add a "Header Only" content element to the "Normal" column
When I add a "Regular Text Element" content element to the "Normal" column
When we add a "Bullet List" content element to the "Border" column
And I add a "Table" content element to the "Normal" column
When add a "Header Only" content element to the "Normal" column
```

Pattern: `/^(I |we )*add an? "([^"]*)?" content element to the "([^"]*)?" column$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/when-i-add-a-content-element-to-the-column

### Then I should see the "Welcome" content element in the page module

Assert the Page module shows (or does not show) a content element with the given header, on the whole page or in one column.

```gherkin
Then I should see the "Welcome" content element in the page module
And I should not see the "Draft" content element in the page module
Then I should see the "Welcome" content element in the "Normal" column
And we should not see the "Welcome" content element in the "Border" column
Then should see the "Welcome" content element in the page module
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)?" content element in the (?:page module|"([^"]*)" column)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-i-should-see-the-content-element-in-the-page-module

### When I edit the "Welcome" content element

Act on a content element of the Page module through the buttons of its header: "edit" opens its record form, "hide" and "unhide" switch its visibility, "delete" asks for confirmation in a dialog (follow with "I confirm the dialog").

```gherkin
When I edit the "Welcome" content element
When I hide the "Welcome" content element
When we unhide the "Welcome" content element
And I delete the "Welcome" content element
When edit the "Welcome" content element
```

Pattern: `/^(I |we )*(edit|hide|unhide|delete) the "([^"]*)?" content element$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/when-i-edit-the-content-element

### Then the "Welcome" content element should be hidden

Assert a content element of the Page module is (or is not) hidden: a hidden element carries `t3-page-ce-hidden`.

```gherkin
Then the "Welcome" content element should be hidden
And the "Welcome" content element should not be hidden
Then the "Draft" content element should be hidden
And the "Teaser" content element should not be hidden
Then the "Footer note" content element should not be hidden
```

Pattern: `/^the "([^"]*)?" content element should( not)* be hidden$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-the-content-element-should-be-hidden

### Then I should see the "Page Content" table in the list module

Assert the List module shows (or does not show) a table for the selected page. The table is named as the module heads it, without the number of records: "Page", "Page Content", "Backend user", ...

```gherkin
Then I should see the "Page Content" table in the list module
And I should see the "Page" table in the list module
Then I should not see the "Backend user" table in the list module
And we should see the "Page Content" table in the list module
Then should not see the "Website User" table in the list module
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)?" table in the list module$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-i-should-see-the-table-in-the-list-module

### Then I should see the record "Welcome" in the "Page Content" table

Assert a table of the List module lists (or does not list) a record with the given title.

```gherkin
Then I should see the record "Welcome" in the "Page Content" table
And I should not see the record "Draft" in the "Page Content" table
Then I should see the record "News" in the "Page" table
And we should not see the record "Checkout" in the "Page" table
Then should see the record "Welcome" in the "Page Content" table
```

Pattern: `/^(I |we )*should( not)* see the record "([^"]*)?" in the "([^"]*)?" table$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-i-should-see-the-record-in-the-table

### When I edit the record "Welcome" in the "Page Content" table

Act on a record of a table of the List module through the buttons of its row: "edit" opens its record form, "hide" and "unhide" switch its visibility, "delete" asks for confirmation in a dialog (follow with "I confirm the dialog").

```gherkin
When I edit the record "Welcome" in the "Page Content" table
When I hide the record "Welcome" in the "Page Content" table
When we unhide the record "Welcome" in the "Page Content" table
And I delete the record "Welcome" in the "Page Content" table
When edit the record "News" in the "Page" table
```

Pattern: `/^(I |we )*(edit|hide|unhide|delete) the record "([^"]*)?" in the "([^"]*)?" table$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/when-i-edit-the-record-in-the-table

### Then the record "Welcome" in the "Page Content" table should be hidden

Assert a record of a table of the List module is (or is not) hidden: the icon of a hidden record carries the `icon-overlay-hidden` overlay.

```gherkin
Then the record "Welcome" in the "Page Content" table should be hidden
And the record "Welcome" in the "Page Content" table should not be hidden
Then the record "News" in the "Page" table should be hidden
And the record "News" in the "Page" table should not be hidden
Then the record "Draft" in the "Page Content" table should be hidden
```

Pattern: `/^the record "([^"]*)?" in the "([^"]*)?" table should( not)* be hidden$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-the-record-in-the-table-should-be-hidden

### Given there is no "Congratulations > 404 > Webship test page" page

Make sure a page does not exist before a scenario creates it: while the page tree shows a page at the path, delete it through its context menu and confirm. Does nothing when there is no such page, so a scenario that was interrupted can run again. The page tree must be shown.

```gherkin
Given there is no "Congratulations > 404 > Webship test page" page
Given there is no "Congratulations > News" page
And there is no "Congratulations > 404 > Draft" page
Given there is no "Congratulations > Pages > Temporary" page
And there is no "Congratulations > Checkout" page
```

Pattern: `/^there is no "([^"]*)?" page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/given-there-is-no-page

### Given I am a logged in user with the "admin" user

Log in to the backend as a user from the `worldParameters.users` registry in cucumber.js, by its handle, so no feature file carries credentials:

```gherkin
Given I am a logged in user with the "admin" user
Given I am a logged in user with the username "editor"
Given we are a logged in user with "admin"
Given a logged in backend user with the "editor" user
And I am a logged in backend user with the "admin" user
```

Pattern: `/^(I am |we are )*a logged in( backend)* user with( the)*( username)* "([^"]*)?"( user)*$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/given-i-am-a-logged-in-user-with-the-user

### When I log in to the backend as "admin" with password "wrong"

Submit the backend login form with explicit credentials. Unlike the registry step above, this one does not fail when the login is refused, so it is the step for a scenario about a wrong password. Use the registry step for every other scenario.

```gherkin
When I log in to the backend as "admin" with password "wrong"
When we log in to the backend as "nobody" with password "secret"
And I log in to the backend as "editor" with password "wrong"
When I sign in to the backend as "admin" with password "wrong"
When log in to the backend as "admin" with password "wrong"
```

Pattern: `/^(I |we )*(?:log in|sign in) to the backend as "([^"]*)?" with password "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/when-i-log-in-to-the-backend-as-with-password

### When I log out

Log out of the backend through the user menu of the toolbar (`.toolbar-item-user`, the "Logout" button) and wait for the login form.

```gherkin
When I log out
When we log out
And I log out of the backend
When I sign out
When log out of the backend
```

Pattern: `/^(I |we )*(?:log ?out|sign out)(?: of the backend)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/when-i-log-out

### Given I am not logged in

Make sure the session is anonymous: drop the cookies of the browser, open `/typo3/` and confirm the login form is shown.

```gherkin
Given I am not logged in
Given we are not logged in
Given not logged in
And I am not logged in
But I am not logged in
```

Pattern: `/^(I am |we are )*not logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/given-i-am-not-logged-in

### Then I should be logged in

Assert the session is (or is not) logged in to the backend, optionally as a given user. Logged in means the backend shell (`.scaffold`) is shown; the user is read from the user menu of the toolbar (`.toolbar-item-user .toolbar-item-name`) and may be named by its handle in the users registry or by its username.

```gherkin
Then I should be logged in
Then I should not be logged in
And I should be logged in as "editor"
Then we should be logged in as "admin"
And I should not be logged in as "admin"
```

Pattern: `/^(I |we )*should( not)* be (?:logged in|signed in)(?: as "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-i-should-be-logged-in

### Then I should see a login error

Assert the login form shows (or does not show) its error, optionally with a given text. The error is `#t3-login-error` ("Your login attempt did not succeed").

```gherkin
Then I should see a login error
Then I should not see a login error
And I should see the login error "Your login attempt did not succeed"
Then we should see a login error
And I should not see the login error "Your login attempt did not succeed"
```

Pattern: `/^(I |we )*should( not)* see (?:a|the) login error(?: "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-i-should-see-a-login-error

### When I open the "Page" module

Open a module from the module menu and wait until it is loaded in the content frame. Name the module by its label ("Page", "List", "Forms"), by "Group > Label" when two modules share a label ("Admin Tools > Settings"), or by its identifier ("web_layout"). A collapsed group is expanded first.

```gherkin
When I open the "Page" module
When I open the "List" module
When we open the "Admin Tools > Settings" module
And I open the "web_layout" module
When open the "Forms" module
```

Pattern: `/^(I |we )*open the "([^"]*)?" module$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/when-i-open-the-module

### Then I should see the "Page" module

Assert the module menu lists (or does not list) a module: the proof that an account may or may not use it.

```gherkin
Then I should see the "Page" module
And I should see the "List" module
Then I should not see the "Extensions" module
And we should not see the "Backend Users" module
Then I should see the "Admin Tools > Settings" module
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)?" module$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-i-should-see-the-module

### Then the "Page" module should be active

Assert a module is (or is not) the active one: its link in the module menu carries `modulemenu-action-active`.

```gherkin
Then the "Page" module should be active
And the "List" module should not be active
Then the "List" module should be active
And the "Dashboard" module should not be active
Then the "web_layout" module should be active
```

Pattern: `/^the "([^"]*)?" module should( not)* be active$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-the-module-should-be-active

### Then I should see "Please select a page" in the module

Assert the module shows (or does not show) a phrase. The module is the document of the content frame (`iframe[name="list_frame"]`), which the step enters on its own; webship-js's "I should see" only reads the top document, that is the module menu, the toolbar and the page tree.

```gherkin
Then I should see "Please select a page" in the module
And I should see "Congratulations" in the module
Then we should see "Create new content" in the module
And I should not see "Access denied" in the module
Then should see "Page Content" in the module
```

Pattern: `/^(I |we )*should( not)* see "([^"]*)?" in the module$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-i-should-see-in-the-module

### Then the module heading should be "Congratulations"

Assert the heading of the module does (or does not) include a text. The heading is the `h1` of the content frame, or the editable page title (`typo3-backend-editable-page-title`) the Page and List modules show for a selected page.

```gherkin
Then the module heading should be "Congratulations"
And the module heading should be "Edit Page"
Then the module heading should not be "Features"
And the module heading should be "Webship Test Site"
Then the module heading should not be "Access denied"
```

Pattern: `/^the module heading should( not)* be "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-the-module-heading-should-be

### When I click "Edit page properties" in the module

Click a link or a button inside the module by its visible text, or by its title when it only shows an icon ("Edit page properties", "Clear cache for this page", "Reload"). The label is matched as a whole.

```gherkin
When I click "Edit page properties" in the module
When I click "Reload" in the module
When we click "Create new content" in the module
And I click "Clear cache for this page" in the module
When click "View webpage" in the module
```

Pattern: `/^(I |we )*click "([^"]*)?" in the module$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/when-i-click-in-the-module

### When I select the "Congratulations" page in the page tree

Select a page in the page tree and wait for the module to show it. Name the page by its title, or by its path from a page that is already shown ("Content Examples > Text > Rich Text"): every page on the path is expanded on the way. The title is matched as a whole.

```gherkin
When I select the "Congratulations" page in the page tree
When I select the "Congratulations > Features" page in the page tree
When we select the "Congratulations > Content Examples > Text > Rich Text" page in the page tree
And I select the "Features" page in the page tree
When select the "Congratulations > Pages" page in the page tree
```

Pattern: `/^(I |we )*select the "([^"]*)?" page in the page tree$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/when-i-select-the-page-in-the-page-tree

### When I expand the "Congratulations" page in the page tree

Expand or collapse a page in the page tree through its toggle (`.node-toggle`). Does nothing when the page is already in the wanted state. A path expands the pages before it first.

```gherkin
When I expand the "Congratulations" page in the page tree
When I collapse the "Congratulations" page in the page tree
When we expand the "Congratulations > Content Examples" page in the page tree
And I collapse the "Congratulations > Pages" page in the page tree
When expand the "Congratulations > Pages" page in the page tree
```

Pattern: `/^(I |we )*(expand|collapse) the "([^"]*)?" page in the page tree$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/when-i-expand-the-page-in-the-page-tree

### Then I should see the "Congratulations" page in the page tree

Assert the page tree shows (or does not show) a page. A path expands the pages before the last one first, so "Congratulations > Features" proves that Features is a subpage of Congratulations. The tree only renders the rows in view, so the step scrolls the tree while it looks.

```gherkin
Then I should see the "Congratulations" page in the page tree
And I should see the "Congratulations > Features" page in the page tree
Then I should not see the "Congratulations > Checkout" page in the page tree
And we should see the "Congratulations > Content Examples" page in the page tree
Then should not see the "Checkout" page in the page tree
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)?" page in the page tree$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-i-should-see-the-page-in-the-page-tree

### Then the "Congratulations > Features" page should not be hidden in the page tree

Assert a page is (or is not) hidden in the page tree: a hidden (disabled) page carries the `overlay-hidden` overlay on its icon. A new page is hidden until it is enabled.

```gherkin
Then the "Congratulations > Features" page should not be hidden in the page tree
And the "Congratulations > 404 > Draft" page should be hidden in the page tree
Then the "Draft" page should be hidden in the page tree
And the "Features" page should not be hidden in the page tree
Then the "Congratulations > Pages" page should not be hidden in the page tree
```

Pattern: `/^the "([^"]*)?" page should( not)* be hidden in the page tree$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-the-page-should-not-be-hidden-in-the-page-tree

### When I search the page tree for "Rich Text"

Filter the page tree with its search field (`#typo3-pagetree-toolbar input[type="search"]`), or clear the filter with an empty text. The tree then shows the matching pages with the pages above them.

```gherkin
When I search the page tree for "Rich Text"
When I search the page tree for "Accordion"
When we search the page tree for "Features"
And I search the page tree for ""
When search the page tree for "Quote"
```

Pattern: `/^(I |we )*search the page tree for "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/when-i-search-the-page-tree-for

### When I choose "New subpage" from the context menu of the "Congratulations > 404" page

Choose an action from the context menu of a page in the page tree: the step right-clicks the page and clicks the menu item with the given label ("New subpage", "Edit", "Enable", "Disable", "Delete", "Show", "Info", "Copy", "Cut", "History/Undo", "Clear cache for this page"). An action that asks for confirmation ("Delete") opens a dialog.

```gherkin
When I choose "New subpage" from the context menu of the "Congratulations > 404" page
When I choose "Enable" from the context menu of the "Congratulations > 404 > Draft" page
When we choose "Disable" from the context menu of the "Draft" page
And I choose "Delete" from the context menu of the "Draft" page
When choose "Edit" from the context menu of the "Congratulations > Features" page
```

Pattern: `/^(I |we )*choose "([^"]*)?" from the context menu of the "([^"]*)?" page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/when-i-choose-from-the-context-menu-of-the-page

### Then I should see the notification "Record saved"

Assert the backend raised (or did not raise) a notification with the given text in its title or its message, for example "Record saved" or "Successfully cleared page cache". Notifications leave the screen after one to five seconds, so the steps keep a log of every notification of the session since the login: a notification counts even when it is gone by the time the step runs. An assertion uses a notification up, so a second "I should see the notification" needs a second notification.

```gherkin
Then I should see the notification "Record saved"
And I should see the notification "has been successfully saved"
Then we should see the notification "Successfully cleared page cache"
And I should not see the notification "Error"
Then should see the notification "Record saved"
```

Pattern: `/^(I |we )*should( not)* see the notification "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-i-should-see-the-notification

### Then I should see the info message "Please select a page" in the module

Assert the module shows (or does not show) a message of a kind with the given text: the callouts and alerts a module prints in the content frame (`.callout-info`, `.alert-danger`, ...), such as "Please select a page in the page tree".

```gherkin
Then I should see the info message "Please select a page" in the module
And I should not see the error message "Access denied" in the module
Then we should see the warning message "No records" in the module
And I should see the success message "saved" in the module
Then I should not see the notice message "outdated" in the module
```

Pattern: `/^(I |we )*should( not)* see the (success|info|notice|warning|error) message "([^"]*)?" in the module$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-i-should-see-the-info-message-in-the-module

### When I flush the frontend caches

Flush caches through the "Clear cache" item of the toolbar: "frontend" is "Flush frontend caches" (pages and their content), "all" is "Flush all caches" (the system caches too, administrators only). The step waits for the request to finish.

```gherkin
When I flush the frontend caches
When I flush all caches
When we flush the frontend caches
And I flush all the caches
When flush the frontend caches
```

Pattern: `/^(I |we )*flush (the frontend|all|all the) caches$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/when-i-flush-the-frontend-caches

### When I clear the cache of the page

Clear the cache of the page shown in the Page module with the "Clear cache for this page" button of the module (`.t3js-clear-page-cache`). Select a page first.

```gherkin
When I clear the cache of the page
When we clear the cache of the page
And I clear the cache of this page
When I clear the cache of the current page
When clear the cache of the page
```

Pattern: `/^(I |we )*clear the cache of (?:the|this|the current) page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/when-i-clear-the-cache-of-the-page

### When I open the "Features" menu item

Click a top-level main navigation link (`.nav-link-main`) by its visible text, for example Home, Features, Customize, Pages or Content Examples. The label is matched as a whole. On a mobile viewport the collapsed navbar is expanded first.

```gherkin
When I open the "Features" menu item
When I open the "Customize" menu item
When we open the "Pages" menu item
And I open the "Content Examples" menu item
When open the "Home" menu item
```

Pattern: `/^(I |we )*open the "([^"]*)?" menu item$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/when-i-open-the-menu-item

### Then I should see the "Features" menu item

Assert a top-level main navigation link with the given text is (or is not) present in the main navigation. On a mobile viewport the collapsed navbar is expanded first so its links are rendered.

```gherkin
Then I should see the "Features" menu item
And I should see the "Content Examples" menu item
Then we should see the "Pages" menu item
And I should not see the "Checkout" menu item
Then should see the "Customize" menu item
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)?" menu item$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-i-should-see-the-menu-item

### When I open the mega menu

Open the mega menu of the main navigation ("Content Examples" on the Introduction site) by clicking its toggle button (`.nav-style-mega .nav-link-toggle`). Bootstrap opens the dropdown on a click, not on hover, so the click is needed before the nested links can be reached. On a mobile viewport the collapsed navbar is expanded first.

```gherkin
When I open the mega menu
When we open the mega menu
And I open the mega menu
When I open the content examples mega menu
And we open the mega menu
```

Pattern: `/^(I |we )*open the (content examples )*mega menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/when-i-open-the-mega-menu

### When I open the "Accordion" dropdown link

Click a nested link inside an open dropdown of the main navigation (`#mainnavigation .dropdown-menu a.nav-link-dropdown`) by its visible text, for example Quote, Accordion, Gallery or Table. Open the dropdown first with "I open the mega menu" or "I open the dropdown of the ... menu item".

```gherkin
When I open the "Accordion" dropdown link
When I open the "Quote" dropdown link
When we open the "Gallery" dropdown link
And I open the "Table" dropdown link
When open the "Carousel" dropdown link
```

Pattern: `/^(I |we )*open the "([^"]*)?" dropdown link$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/when-i-open-the-dropdown-link

### Then I should see the "Accordion" dropdown link

Assert a nested link with the given text is (or is not) visible in an open dropdown of the main navigation. Open the dropdown first.

```gherkin
Then I should see the "Accordion" dropdown link
And I should see the "Quote" dropdown link
Then we should see the "Gallery" dropdown link
And I should not see the "Recipes" dropdown link
Then should see the "Table" dropdown link
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)?" dropdown link$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-i-should-see-the-dropdown-link

### Then I should be viewing the "Accordions" page

Assert the page being viewed is (or is not) the one with the given title. A landing page renders its heading in the `h1.carousel-header` hero (one per slide) and a content page in `h1.element-header`; any `h1` of the page may carry the title. A page whose content starts at `h2` has no `h1`, and the document title is read instead.

```gherkin
Then I should be viewing the "Accordions" page
And I should be viewing the "Quote" page
Then we should be viewing the "Page Layouts" page
Then I should not be viewing the "Checkout" page
And should be viewing the "Content Management Made Easy" page
```

Pattern: `/^(I |we )*should( not)* be viewing the "([^"]*)?" page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-i-should-be-viewing-the-page

### When I open the "Media Left" accordion panel

Open or close an accordion panel (`.accordion-item`) through its header button (`.accordion-button`). The button is a toggle, so it is clicked only when the panel is not yet in the wanted state (`aria-expanded`), and the step waits until Bootstrap has finished the transition.

```gherkin
When I open the "Media Left" accordion panel
When I open the "Media Right" accordion panel
When we open the "Media Top" accordion panel
And I close the "No Media" accordion panel
When close the "Media Bottom" accordion panel
```

Pattern: `/^(I |we )*(open|close) the "([^"]*)?" accordion panel$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/when-i-open-the-accordion-panel

### Then the "Media Left" accordion panel should be open

Assert an accordion panel is (or is not) open: its header button carries `aria-expanded="true"` and its body is visible.

```gherkin
Then the "Media Left" accordion panel should be open
And the "Media Right" accordion panel should not be open
Then the "No Media" accordion panel should be open
And the "Media Top" accordion panel should not be open
Then the "Media Bottom" accordion panel should not be open
```

Pattern: `/^the "([^"]*)?" accordion panel should( not)* be open$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-the-accordion-panel-should-be-open

### Then I should see "short video" in the "Media Left" accordion panel

Assert the body of the accordion panel with the given label is visible and does (or does not) contain the given phrase. The panel is found by its header button and the phrase is read from the `.accordion-body` of its `.accordion-item`. Open the panel first with "I open the ... accordion panel".

```gherkin
Then I should see "short video" in the "Media Left" accordion panel
And I should see "meanest place" in the "Media Right" accordion panel
Then we should see "Lorem ipsum" in the "No Media" accordion panel
Then I should not see "larger version" in the "Media Top" accordion panel
And should see "TYPO3" in the "Media Left" accordion panel
```

Pattern: `/^(I |we )*should( not)* see "([^"]*)?" in the "([^"]*)?" accordion panel$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-i-should-see-in-the-accordion-panel

### When I open the dropdown of the "Pages" menu item

Open the dropdown of a top-level main navigation item by clicking its toggle button (`.nav-link-toggle`), whether the item is a simple dropdown (`.nav-style-simple`, "Pages" on the Introduction site) or a mega menu (`.nav-style-mega`, "Content Examples"). On a mobile viewport the collapsed navbar is expanded first.

```gherkin
When I open the dropdown of the "Pages" menu item
When I open the dropdown of the "Content Examples" menu item
When we open the dropdown of the "Pages" menu item
And I open the dropdown of the "Products" menu item
When open the dropdown of the "Pages" menu item
```

Pattern: `/^(I |we )*open the dropdown of the "([^"]*)?" menu item$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/when-i-open-the-dropdown-of-the-menu-item

### Then the "Features" menu item should be current

Assert the state of a top-level main navigation item. "current" is the link of the page being viewed, which the theme marks with `aria-current="true"`. "active" is every link on the path to that page, which carries the `active` class: the page itself, its top-level ancestor and the start page.

```gherkin
Then the "Features" menu item should be current
And the "Customize" menu item should not be current
Then the "Pages" menu item should be active
And the "Customize" menu item should not be active
Then the "Content Examples" menu item should be active
```

Pattern: `/^the "([^"]*)?" menu item should( not)* be (current|active)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-the-menu-item-should-be-current

### When I open the "Login" subnavigation item

Click a link of the subnavigation (`.subnav-nav a.subnav-link`) a page with a subnavigation layout renders beside its content.

```gherkin
When I open the "Login" subnavigation item
When I open the "Search" subnavigation item
When we open the "Forms" subnavigation item
And I open the "Media" subnavigation item
When open the "Text" subnavigation item
```

Pattern: `/^(I |we )*open the "([^"]*)?" subnavigation item$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/when-i-open-the-subnavigation-item

### Then I should see the "Forms" subnavigation item

Assert a subnavigation link with the given label is (or is not) shown.

```gherkin
Then I should see the "Forms" subnavigation item
And I should see the "Search" subnavigation item
Then we should see the "Login" subnavigation item
And I should not see the "Checkout" subnavigation item
Then should see the "Media" subnavigation item
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)?" subnavigation item$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-i-should-see-the-subnavigation-item

### Then I should see the breadcrumb

Assert the breadcrumb (`ol.breadcrumb`) is (or is not) shown. The start page of the Introduction site does not render one.

```gherkin
Then I should see the breadcrumb
Then I should not see the breadcrumb
And we should see the breadcrumb
Then I should see the breadcrumb trail
And I should not see the breadcrumbs
```

Pattern: `/^(I |we )*should( not)* see the breadcrumbs?(?: trail)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-i-should-see-the-breadcrumb

### Then the breadcrumb should contain "Content Examples"

Assert the breadcrumb does (or does not) contain an item with the given label. Each item is a `.breadcrumb-item`; the label is matched as a whole.

```gherkin
Then the breadcrumb should contain "Content Examples"
And the breadcrumb should not contain "Checkout"
Then "Congratulations" should be in the breadcrumb
And "Checkout" should not be in the breadcrumb
Then the breadcrumbs should contain "Languages and characters"
```

Pattern: `/^(?:"([^"]*)" should( not)* be in the breadcrumbs?|(?:the )?breadcrumbs? should( not)* contain "([^"]*)")$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-the-breadcrumb-should-contain

### When I switch to the "Deutsch" language

Switch the page to another language through the language menu (`#language_menu`). The language is named by its label in the menu ("Deutsch"), its title ("German") or its hreflang ("de-DE"). A language the current page is not translated into is plain text, not a link, and the step says so.

```gherkin
When I switch to the "Deutsch" language
When I switch to the "Dansk" language
When we switch to the "English" language
And I switch to the "de-DE" language
When switch to the "German" language
```

Pattern: `/^(I |we )*switch to the "([^"]*)?" language$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/when-i-switch-to-the-language

### Then the "Deutsch" language should be available

Assert a language of the language menu is (or is not) available for the current page: available means its entry is a link to the translation.

```gherkin
Then the "Deutsch" language should be available
And the "Dansk" language should be available
Then the "Deutsch" language should not be available
And the "de-DE" language should be available
Then the "English" language should be available
```

Pattern: `/^the "([^"]*)?" language should( not)* be available$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-the-language-should-be-available

### Then I should see a "text" content element

Assert the page shows (or does not show) a content element of a type. The type is the CType of the element, which the theme prints as `frame-type-<CType>`: text, textpic, textmedia, image, bullets, table, uploads, accordion, carousel, tab, form_formframework, felogin_login, indexedsearch_pi2, ...

```gherkin
Then I should see a "text" content element
And I should see a "form_formframework" content element
Then we should see an "accordion" content element
And I should not see a "felogin_login" content element
Then should see a "textpic" content element
```

Pattern: `/^(I |we )*should( not)* see an? "([^"]*)?" content element$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-i-should-see-a-content-element

### Then I should see 3 "texticon" content elements

Assert how many content elements of a type the page shows.

```gherkin
Then I should see 3 "texticon" content elements
And I should see 1 "form_formframework" content element
Then we should see 2 "text" content elements
And I should see 0 "felogin_login" content elements
Then should see 1 "accordion" content element
```

Pattern: `/^(I |we )*should see (\d+) "([^"]*)?" content elements?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-i-should-see-3-content-elements

### Then I should see "ready to use search" in the "Indexed Search" content element

Assert the content element with the given header does (or does not) contain a phrase. The element is the `.frame` whose header (`.element-header`) is the given text; the phrase is matched case-sensitively against the whole element.

```gherkin
Then I should see "ready to use search" in the "Indexed Search" content element
And I should see "Mandatory fields" in the "Contactform" content element
Then we should see "contact or mail form" in the "Powerful Form Handling" content element
Then I should not see "Lorem ipsum" in the "Indexed Search" content element
And should see "TYPO3" in the "Indexed Search" content element
```

Pattern: `/^(I |we )*should( not)* see "([^"]*)?" in the "([^"]*)?" content element$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-i-should-see-in-the-content-element

### When I search the site for "extensions"

Search the site with the Indexed Search form on the current page: type the words into the search field (`#tx-indexedsearch-searchbox-sword`) and submit. Open the page that carries the search form first.

```gherkin
When I search the site for "extensions"
When I search the site for "multisite"
When we search the site for "content management"
And I search the site for "no such word"
When search the site for "content"
```

Pattern: `/^(I |we )*search the site for "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/when-i-search-the-site-for

### Then I should see search results

Assert the search returned results (or returned none). A result is a `.tx-indexedsearch-res` block; an empty search shows `.tx-indexedsearch-info-noresult` ("No results found.").

```gherkin
Then I should see search results
Then I should not see search results
And we should see search results
Then I should see no search results
And should see search results
```

Pattern: `/^(I |we )*should( not)* see( no)* search results$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-i-should-see-search-results

### Then I should see "Features" in the search results

Assert a search result with the given title is (or is not) listed. The title is the linked page title of a result (`.tx-indexedsearch-title`), matched as a whole.

```gherkin
Then I should see "Features" in the search results
And I should see "Customize" in the search results
Then we should see "Quote" in the search results
And I should not see "Checkout" in the search results
Then should see "Features" in the search results
```

Pattern: `/^(I |we )*should( not)* see "([^"]*)?" in the search results$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-i-should-see-in-the-search-results

### When I submit the "introductionContactForm" form

Submit a form of the form framework by its identifier: the form is `form[id^="<identifier>"]` and its submit button sits in the form navigation (`.form-navigation`). On a multi-step form this is the "next step" button until the last step.

```gherkin
When I submit the "introductionContactForm" form
When we submit the "introductionContactForm" form
And I submit the "contact" form
When I submit the "newsletter" form
When submit the "introductionContactForm" form
```

Pattern: `/^(I |we )*submit the "([^"]*)?" form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/when-i-submit-the-form

### Then the "Email" field should be marked as invalid

Assert a field of a form is (or is not) marked as invalid after a failed submission. The field is found by its label; the form framework marks its wrapper with `.is-invalid` (Bootstrap 5 themes) or `.has-error`, and the input with `aria-invalid="true"`.

```gherkin
Then the "Email" field should be marked as invalid
And the "Full name and surname" field should be marked as invalid
Then the "Company" field should not be marked as invalid
And the "Message" field should be marked as invalid
Then the "Subject" field should not be marked as invalid
```

Pattern: `/^the "([^"]*)?" field should( not)* be marked as invalid$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-the-field-should-be-marked-as-invalid

### Then I should see the error "This field is mandatory." for the "Email" field

Assert the validation message shown (or not shown) for a field of a form. The message is the `.invalid-feedback` of the field (`.help-block` or `.error` on older themes), matched case-sensitively as a phrase.

```gherkin
Then I should see the error "This field is mandatory." for the "Email" field
And I should see the error "You must enter a valid email address." for the "Email" field
Then we should see the error "This field is mandatory." for the "Message" field
And I should not see the error "This field is mandatory." for the "Company" field
Then should see the error "This field is mandatory." for the "Subject" field
```

Pattern: `/^(I |we )*should( not)* see the error "([^"]*)?" for the "([^"]*)?" field$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-i-should-see-the-error-for-the-field

### Then I should be on the 404 page

Assert the current page is (or is not) the "page not found" answer of the site: the URL is requested again with the cookies of the session and must answer with HTTP status 404. This holds for the built-in error page and for an error page configured in the site configuration alike.

```gherkin
Then I should be on the 404 page
Then I should not be on the 404 page
And we should be on the 404 page
Then I should be on the page not found page
And I should not be on the page not found page
```

Pattern: `/^(I |we )*should( not)* be on the (?:404|page not found) page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-i-should-be-on-the-404-page

### Then the page generator should start with "TYPO3"

Assert what the page's generator meta tag says: the whole content ("be"), its start ("start with") or a part of it ("contain"), without regard to case. The name of the generator is a value of the step.

```gherkin
Then the page generator should start with "TYPO3"
And the page generator should be "TYPO3 CMS"
Then the page generator should not contain "Example"
But the page generator should not start with "Example"
Then page generator should contain "TYPO3"
```

Pattern: `/^(?:the )?page generator should( not)* (be|start with|contain) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/typo3-step-definitions/then-the-page-generator-should-start-with
