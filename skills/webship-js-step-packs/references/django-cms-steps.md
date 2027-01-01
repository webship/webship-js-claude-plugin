# @webship-js/django-cms-steps

> Source: @webship-js/django-cms-steps 2.2.6 (npm, MIT), https://github.com/webship/django-cms-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given I am on the users list
- Then I should see "editor" in the admin list
- When I open "editor" in the admin list
- Then the user "editor" should be staff
- Then the user "editor" should be in the "Editors" group
- Then the "Editors" group should have the "Can change page" permission
- Then the administration should offer "Page contents"
- Given I am on the CMS page tree
- Then I should see the page tree
- Then I should see "Home" in the page tree
- Then the page "About" should be published in the page tree
- Then the page "Team" should be a sub page of "About" in the page tree
- Then the page "Home" should be the home page in the page tree
- When I open the page "Draft notes" from the page tree
- When I open the settings of the page "About" in the page tree
- When I publish the page "Draft notes" in the page tree
- When I delete the page "News" in the page tree
- When I move the page "Team" under the page "Contact" in the page tree
- When I open the create wizard
- Then the create wizard should offer "New page"
- When I create a page titled "News" with the wizard
- When I open the page for editing
- Then I should be in edit mode
- When I preview the page
- When I open the structure board
- Then I should see the structure board
- Then I should see the "Page Content" placeholder
- When I add a "Text" plugin to the "Page Content" placeholder
- When I add a text plugin with "Hello, world." to the "Page Content" placeholder
- When I fill in the text editor with "Hello, world."
- Then the text editor should contain "Hello, world."
- When I save the plugin
- When I edit the "Text" plugin in the "Page Content" placeholder
- When I delete the "Text" plugin in the "Page Content" placeholder
- Then the "Page Content" placeholder should have a "Text" plugin
- Then the "Page Content" placeholder should have 1 plugin
- When I publish the page
- When I unpublish the page
- Then the page version should be "Draft"
- Then the page should be at version 1
- Then the page should have editable plugins
- Given I am a logged in user with the "admin" user
- When I log in as "admin" with password "wrong-password"
- Then I should see a login error
- Given I am on the login page
- Then I should see the login form
- Given I am not logged in
- When I log out
- Then I should be logged in
- Then I should be allowed to open "/admin/cms/pagecontent/"
- Then the navigation menu should list "About"
- When I click "About" in the navigation menu
- Then "About" should be the active navigation menu entry
- Then I should see the breadcrumb
- Then the breadcrumb should contain "About"
- When I switch the language to "Deutsch"
- Then the language chooser should offer "Deutsch"
- Then the active language should be "English"
- Then I should be on the page not found page
- Then I should see the CMS welcome screen
- Then the CMS version should start with "5"
- Then I should see the CMS toolbar
- When I click "Pages" in the CMS toolbar menu
- When I click "Page settings" in the "Page" toolbar menu
- Then the toolbar should have the "Page" menu
- Then the "site" toolbar menu should list "Pages"
- When I click the "Create" toolbar button
- Then the toolbar should have the "Publish" button
- Then I should see the CMS message "Version published"
- Then the CMS modal should be open
- Then the CMS modal title should be "Create"
- Then the CMS sideframe should be showing "/admin/cms/pagecontent/"
- Then I should see "Provide a title for the new page." in the CMS modal
- When I fill in "Title" with "News" in the CMS modal
- When I click "Next" in the CMS modal
- When I close the CMS modal

webship-js step definitions for testing django CMS sites: login by registry handle, the toolbar and its menus, the modal and the sideframe, the create wizard, the structure board and plugins, versions, the page tree, users and permissions, languages, the navigation menu and the breadcrumb.

- Install: `npm install --save-dev @webship-js/django-cms-steps`
- npm: https://www.npmjs.com/package/@webship-js/django-cms-steps
- Source: https://github.com/webship/django-cms-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions
- Load it: add `'node_modules/@webship-js/django-cms-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (76)

### Given I am on the users list

Open an admin list: users, groups, sites, aliases or global page permissions.

```gherkin
Given I am on the users list
Given I am on the groups list
And we are on the users admin list
When I go to the sites list
When we go to the global page permissions list
```

Pattern: `/^(?:(?:I am |we are )*on|(?:I |we )*go to) the (users|groups|sites|aliases|global page permissions) (?:admin )?list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/given-i-am-on-the-users-list

### Then I should see "editor" in the admin list

Assert the admin list on the page has (or does not have) a row named exactly so: a username in the users list, a group name in the groups list.

```gherkin
Then I should see "editor" in the admin list
Then I should not see "nobody" in the admin list
And we should see "Editors" in the admin list
Then should see "admin" in the admin list
But we should not see "Publishers" in the admin list
```

Pattern: `/^(I |we )*should( not)* see "([^"]*)" in the admin list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-i-should-see-in-the-admin-list

### When I open "editor" in the admin list

Open a row of the admin list on the page, by its exact name: the change form of that user or group.

```gherkin
When I open "editor" in the admin list
When we open "Editors" in the admin list
And I open "admin" in the admin list
When open "example.com" in the admin list
And we open "editor" in the admin list
```

Pattern: `/^(I |we )*open "([^"]*)" in the admin list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/when-i-open-in-the-admin-list

### Then the user "editor" should be staff

Assert an account is (or is not) staff, a superuser or active, as its change form in the admin says. The step opens that form, so the page changes; it needs a logged-in user who may view users.

```gherkin
Then the user "editor" should be staff
Then the user "editor" should not be a superuser
And the user "admin" should be a superuser
Then the user "editor" should be active
But the user "former-editor" should not be active
```

Pattern: `/^the user "([^"]*)" should( not)* be (staff|a superuser|superuser|active)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-the-user-should-be-staff

### Then the user "editor" should be in the "Editors" group

Assert an account is (or is not) in a group, as its change form in the admin says. The step opens that form, so the page changes.

```gherkin
Then the user "editor" should be in the "Editors" group
Then the user "admin" should not be in the "Editors" group
And the user "editor" should not be in the "Publishers" group
Then the user "reviewer" should be in the "Reviewers" group
But the user "editor" should not be in the "Administrators" group
```

Pattern: `/^the user "([^"]*)" should( not)* be in the "([^"]*)" group$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-the-user-should-be-in-the-group

### Then the "Editors" group should have the "Can change page" permission

Assert a group has (or does not have) a permission, as its change form in the admin says. Name the permission as Django does ("Can change page"), or in full with its application and model ("django CMS | page | Can change page"). The step opens that form, so the page changes.

```gherkin
Then the "Editors" group should have the "Can change page" permission
Then the "Editors" group should not have the "Can add user" permission
And the "Editors" group should have the "Can publish page" permission
Then the "Editors" group should have the "django CMS | page | Can delete page" permission
But the "Editors" group should not have the "Can change group" permission
```

Pattern: `/^the "([^"]*)" group should( not)* have the "([^"]*)" permission$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-the-group-should-have-the-permission

### Then the administration should offer "Page contents"

Assert the administration index offers (or does not offer) a section to the current user: "Users", "Groups", "Page contents", "Aliases". Django lists the models the user may view or change. The step opens the administration index, so the page changes.

```gherkin
Then the administration should offer "Page contents"
Then the administration should not offer "Users"
And the administration should not offer "Groups"
Then the administration should offer "Aliases"
But the administration should not offer "Sites"
```

Pattern: `/^the administration should( not)* offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-the-administration-should-offer

### Given I am on the CMS page tree

Open the page tree, the admin list of pages (/admin/cms/pagecontent/).

```gherkin
Given I am on the CMS page tree
Given we are on the CMS page tree
And on the CMS page tree
Given I am on the CMS page tree
Given I am on the page tree
```

Pattern: `/^(I am |we are )*on the (?:CMS )?page tree$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/given-i-am-on-the-cms-page-tree

### Then I should see the page tree

Assert the page tree is (or is not) on the page, with pages or empty.

```gherkin
Then I should see the page tree
Then we should see the page tree
And should see the CMS page tree
Then I should not see the page tree
And we should see the CMS page tree
```

Pattern: `/^(I |we )*should( not)* see the (?:CMS )?page tree$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-i-should-see-the-page-tree

### Then I should see "Home" in the page tree

Assert the page tree lists (or does not list) a page with exactly this title. The step opens collapsed branches, so a sub page is found too.

```gherkin
Then I should see "Home" in the page tree
Then we should see "About" in the page tree
And should see "Team" in the page tree
Then I should not see "Old news" in the page tree
And we should see "Contact" in the CMS page tree
```

Pattern: `/^(I |we )*should( not)* see "([^"]*)" in the (?:CMS )?page tree$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-i-should-see-in-the-page-tree

### Then the page "About" should be published in the page tree

Assert the state the page tree shows for a page, in the language the tree shows: "published", "a draft" (never published, or a new draft with no published version), "unpublished", "archived", "changed" (published, with a newer draft) or "empty" (no content in this language).

```gherkin
Then the page "About" should be published in the page tree
Then the page "Draft notes" should be a draft in the page tree
And the page "Draft notes" should not be published in the page tree
Then the page "Old news" should be unpublished in the page tree
And the page "Home" should be changed in the CMS page tree
```

Pattern: `/^the page "([^"]*)" should( not)* be (published|a draft|draft|unpublished|archived|changed|empty) in the (?:CMS )?page tree$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-the-page-should-be-published-in-the-page-tree

### Then the page "Team" should be a sub page of "About" in the page tree

Assert a page is (or is not) a sub page of another page in the page tree.

```gherkin
Then the page "Team" should be a sub page of "About" in the page tree
Then the page "Team" should not be a sub page of "Contact" in the page tree
And the page "Board" should be a sub page of "Team" in the page tree
Then the page "Contact" should not be a sub page of "About" in the CMS page tree
But the page "Home" should not be a sub page of "About" in the page tree
```

Pattern: `/^the page "([^"]*)" should( not)* be a sub ?page of "([^"]*)" in the (?:CMS )?page tree$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-the-page-should-be-a-sub-page-of-in-the-page-tree

### Then the page "Home" should be the home page in the page tree

Assert a page is (or is not) the home page of the site, as the page tree marks it.

```gherkin
Then the page "Home" should be the home page in the page tree
Then the page "About" should not be the home page in the page tree
And the page "Start" should be the home page in the CMS page tree
Then the page "Contact" should not be the home page in the page tree
But the page "Team" should not be the home page in the page tree
```

Pattern: `/^the page "([^"]*)" should( not)* be the home ?page in the (?:CMS )?page tree$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-the-page-should-be-the-home-page-in-the-page-tree

### When I open the page "Draft notes" from the page tree

Open a page from the page tree, with the "view" link of its row. A draft opens in edit mode; this is the way to reach a draft that was never published, which has no public URL.

```gherkin
When I open the page "Draft notes" from the page tree
When we open the page "About" from the page tree
And I open the page "Team" from the page tree
When open the page "Contact" from the CMS page tree
And we open the page "Home" from the page tree
```

Pattern: `/^(I |we )*open the page "([^"]*)" from the (?:CMS )?page tree$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/when-i-open-the-page-from-the-page-tree

### When I open the settings of the page "About" in the page tree

Open the settings form of a page from the page tree: its title, slug, menu title and meta description; "advanced settings" opens the form with the template, the redirect and the application. The form is a Django admin form: fill it and save it with the webship-js form steps.

```gherkin
When I open the settings of the page "About" in the page tree
When I open the advanced settings of the page "About" in the page tree
And we open the settings of the page "Contact" in the page tree
When open the settings of the page "Team" in the CMS page tree
And we open the advanced settings of the page "Home" in the page tree
```

Pattern: `/^(I |we )*open the (advanced )?settings of the page "([^"]*)" in the (?:CMS )?page tree$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/when-i-open-the-settings-of-the-page-in-the-page-tree

### When I publish the page "Draft notes" in the page tree

Publish or unpublish a page from the page tree, with the menu of its state indicator (djangocms-versioning). "Publish" needs a draft; "Unpublish" needs a published version and asks for a confirmation, which the step gives.

```gherkin
When I publish the page "Draft notes" in the page tree
When I unpublish the page "Contact" in the page tree
And we publish the page "News" in the page tree
When unpublish the page "Team" in the CMS page tree
And we unpublish the page "Old news" in the page tree
```

Pattern: `/^(I |we )*(publish|unpublish) the page "([^"]*)" in the (?:CMS )?page tree$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/when-i-publish-the-page-in-the-page-tree

### When I delete the page "News" in the page tree

Delete a page from the page tree: "Delete" in the options of its row, then "Yes, I'm sure" on the confirmation page. Its sub pages are deleted with it.

```gherkin
When I delete the page "News" in the page tree
When we delete the page "Old news" in the page tree
And I delete the page "Events" from the page tree
When delete the page "Press" in the CMS page tree
And we delete the page "Board" from the page tree
```

Pattern: `/^(I |we )*delete the page "([^"]*)" (?:in|from) the (?:CMS )?page tree$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/when-i-delete-the-page-in-the-page-tree

### When I move the page "Team" under the page "Contact" in the page tree

Move a page in the page tree with "Cut" and "Paste" from the options of the rows: under another page (as its last sub page), or to the top level.

```gherkin
When I move the page "Team" under the page "Contact" in the page tree
When I move the page "Team" to the top level of the page tree
And we move the page "Board" under the page "About" in the page tree
When move the page "News" under the page "Home" in the CMS page tree
And we move the page "Board" to the top level of the page tree
```

Pattern: `/^(I |we )*move the page "([^"]*)" (?:under the page "([^"]*)" in|to the (top) level of) the (?:CMS )?page tree$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/when-i-move-the-page-under-the-page-in-the-page-tree

### When I open the create wizard

Open the create wizard with the toolbar's "Create" button. Its first step, in the CMS modal, offers what the user may create ("New page", "New sub page", "New alias").

```gherkin
When I open the create wizard
When we open the create wizard
And I open the page wizard
When open the create wizard
And we open the page wizard
```

Pattern: `/^(I |we )*open the (?:create|page) wizard$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/when-i-open-the-create-wizard

### Then the create wizard should offer "New page"

Assert the open create wizard offers (or does not offer) a choice.

```gherkin
Then the create wizard should offer "New page"
Then the create wizard should offer "New sub page"
And the page wizard should offer "New alias"
Then the create wizard should not offer "New sub page"
But the page wizard should not offer "New alias"
```

Pattern: `/^the (?:create|page) wizard should( not)* offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-the-create-wizard-should-offer

### When I create a page titled "News" with the wizard

Create a page with the create wizard: "Create" in the toolbar, "New page" (next to the current page) or "New sub page" (below it), the title, and optionally a first text. The wizard ends on the new page, in edit mode, as a draft.

```gherkin
When I create a page titled "News" with the wizard
When I create a sub page titled "Board" with the wizard
And we create a page titled "Events" with the text "Coming soon." with the wizard
When create a page with the title "Press" with the wizard
And I create a sub page titled "History" with the content "Founded in 1999." with the wizard
```

Pattern: `/^(I |we )*create a (sub ?page|page) (?:titled|with the title) "([^"]*)"(?: with the (?:text|content) "([^"]*)")? with the wizard$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/when-i-create-a-page-titled-with-the-wizard

### When I open the page for editing

Open the current page for editing. On a published page this is the toolbar's "New Draft" button (djangocms-versioning creates a draft from the published version); on a draft that is being previewed it is "Edit". The step does nothing when the page is already in edit mode.

```gherkin
When I open the page for editing
When we open the page for editing
And I edit the page
When I switch to edit mode
And we switch to edit mode
```

Pattern: `/^(I |we )*(?:open the page for editing|edit the page|switch to edit mode)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/when-i-open-the-page-for-editing

### Then I should be in edit mode

Assert the page is (or is not) in edit mode: django CMS reports the "draft" mode and serves the page from its edit endpoint.

```gherkin
Then I should be in edit mode
Then I should not be in edit mode
And we should be in edit mode
Then should be in edit mode
But we should not be in edit mode
```

Pattern: `/^(I |we )*should( not)* be in edit mode$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-i-should-be-in-edit-mode

### When I preview the page

Preview the page being edited with the toolbar's "Preview" button: the page as a visitor would see it, without the editing controls.

```gherkin
When I preview the page
When we preview the page
And I preview the page
When preview the page
And we preview the page
```

Pattern: `/^(I |we )*preview the page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/when-i-preview-the-page

### When I open the structure board

Open or close the structure board, the outline of the page's placeholders and plugins, with the toolbar's mode switcher. The board is only available in edit mode.

```gherkin
When I open the structure board
When I close the structure board
And we open the structure board
When open the structure board
And we close the structure board
```

Pattern: `/^(I |we )*(open|close) the structure board$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/when-i-open-the-structure-board

### Then I should see the structure board

Assert the structure board is (or is not) showing.

```gherkin
Then I should see the structure board
Then I should not see the structure board
And we should see the structure board
Then should see the structure board
But we should not see the structure board
```

Pattern: `/^(I |we )*should( not)* see the structure board$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-i-should-see-the-structure-board

### Then I should see the "Page Content" placeholder

Assert the structure board has (or does not have) a placeholder, by the name the page template gives it. The step opens the board when needed.

```gherkin
Then I should see the "Page Content" placeholder
Then I should not see the "Sidebar" placeholder
And we should see the "Page Content" placeholder
Then should see the "Footer" placeholder
But we should not see the "Header" placeholder
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)" placeholder$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-i-should-see-the-placeholder

### When I add a "Text" plugin to the "Page Content" placeholder

Start adding a plugin to a placeholder: open the plugin picker of the placeholder and choose the plugin type. The plugin's form opens in the CMS modal; fill it and finish with "I save the plugin".

```gherkin
When I add a "Text" plugin to the "Page Content" placeholder
When I add a "Link" plugin to the "Page Content" placeholder
And we add an "Alert" plugin to the "Page Content" placeholder
When add a "Card" plugin to the "Page Content" placeholder
And I add an "Accordion" plugin to the "Sidebar" placeholder
```

Pattern: `/^(I |we )*add an? "([^"]*)" plugin to the "([^"]*)" placeholder$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/when-i-add-a-plugin-to-the-placeholder

### When I add a text plugin with "Hello, world." to the "Page Content" placeholder

Add a text plugin with the given text to a placeholder, in one step: pick "Text" in the plugin picker, write in the editor and save.

```gherkin
When I add a text plugin with "Hello, world." to the "Page Content" placeholder
When we add a text plugin with "Opening hours" to the "Page Content" placeholder
And I add a text plugin with "Second paragraph." to the "Page Content" placeholder
When add a text plugin with "Contact us." to the "Sidebar" placeholder
And we add a text plugin with "Imprint" to the "Footer" placeholder
```

Pattern: `/^(I |we )*add a text plugin with "([^"]*)" to the "([^"]*)" placeholder$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/when-i-add-a-text-plugin-with-to-the-placeholder

### When I fill in the text editor with "Hello, world."

Replace the content of the text editor in the open plugin form (djangocms-text, inside the CMS modal) with the given text.

```gherkin
When I fill in the text editor with "Hello, world."
When we fill in the text editor with "Opening hours"
And I fill in the rich text editor with "A new paragraph."
When fill in the text editor with "Updated text."
And we fill in the rich text editor with "Imprint"
```

Pattern: `/^(I |we )*fill in the (?:rich )?text editor with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/when-i-fill-in-the-text-editor-with

### Then the text editor should contain "Hello, world."

Assert the text editor in the open plugin form contains (or does not contain) a text.

```gherkin
Then the text editor should contain "Hello, world."
Then the text editor should not contain "Lorem ipsum"
And the rich text editor should contain "Opening hours"
Then the text editor should contain "About this site."
But the rich text editor should not contain "Draft"
```

Pattern: `/^the (?:rich )?text editor should( not)* contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-the-text-editor-should-contain

### When I save the plugin

Save the plugin form open in the CMS modal and wait for the modal to close. When the form is not valid the modal stays open, and the step fails with the errors the form reports.

```gherkin
When I save the plugin
When we save the plugin
And I save the plugin
When save the plugin
And we save the plugin
```

Pattern: `/^(I |we )*save the plugin$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/when-i-save-the-plugin

### When I edit the "Text" plugin in the "Page Content" placeholder

Open the form of a plugin for editing, from the structure board. Name the plugin by its type; "first", "second", "third", "last" or a number picks one of several ("the second "Text" plugin", "the 4th "Text" plugin").

```gherkin
When I edit the "Text" plugin in the "Page Content" placeholder
When I edit the second "Text" plugin in the "Page Content" placeholder
And we edit the last "Text" plugin in the "Page Content" placeholder
When edit the first "Link" plugin in the "Page Content" placeholder
And I edit the 3rd "Text" plugin in the "Sidebar" placeholder
```

Pattern: `/^(I |we )*edit the (?:(first|second|third|fourth|fifth|last|\d+)(?:st|nd|rd|th)? )?"([^"]*)" plugin in the "([^"]*)" placeholder$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/when-i-edit-the-plugin-in-the-placeholder

### When I delete the "Text" plugin in the "Page Content" placeholder

Delete a plugin from the structure board: its actions menu, "Delete", and "Yes, I'm sure" in the confirmation the CMS modal shows.

```gherkin
When I delete the "Text" plugin in the "Page Content" placeholder
When I delete the last "Text" plugin in the "Page Content" placeholder
And we delete the second "Text" plugin in the "Page Content" placeholder
When delete the first "Link" plugin in the "Page Content" placeholder
And I delete the 2nd "Text" plugin in the "Sidebar" placeholder
```

Pattern: `/^(I |we )*delete the (?:(first|second|third|fourth|fifth|last|\d+)(?:st|nd|rd|th)? )?"([^"]*)" plugin in the "([^"]*)" placeholder$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/when-i-delete-the-plugin-in-the-placeholder

### Then the "Page Content" placeholder should have a "Text" plugin

Assert a placeholder has (or does not have) a plugin of a type, on the structure board. The step opens the board when needed.

```gherkin
Then the "Page Content" placeholder should have a "Text" plugin
Then the "Page Content" placeholder should not have a "Link" plugin
And the "Page Content" placeholder should contain an "Alert" plugin
Then the "Sidebar" placeholder should not contain a "Text" plugin
But the "Page Content" placeholder should not have a "Card" plugin
```

Pattern: `/^the "([^"]*)" placeholder should( not)* (?:have|contain) an? "([^"]*)" plugin$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-the-placeholder-should-have-a-plugin

### Then the "Page Content" placeholder should have 1 plugin

Assert how many plugins a placeholder holds, nested plugins included.

```gherkin
Then the "Page Content" placeholder should have 1 plugin
Then the "Page Content" placeholder should have 2 plugins
And the "Page Content" placeholder should have 0 plugins
Then the "Sidebar" placeholder should contain 3 plugins
And the "Footer" placeholder should contain 1 plugin
```

Pattern: `/^the "([^"]*)" placeholder should (?:have|contain) (\d+) plugins?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-the-placeholder-should-have-1-plugin

### When I publish the page

Publish the draft being edited with the toolbar's "Publish" button, and wait for the published page.

```gherkin
When I publish the page
When we publish the page
And I publish the page
When publish the page
And we publish the page
```

Pattern: `/^(I |we )*publish the page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/when-i-publish-the-page

### When I unpublish the page

Unpublish the page being viewed, through "Manage Versions" in the toolbar's "Version" menu: the versions list opens in the CMS sideframe, where the step chooses "Unpublish" for the published version and confirms.

```gherkin
When I unpublish the page
When we unpublish the page
And I unpublish the page
When unpublish the page
And we unpublish the page
```

Pattern: `/^(I |we )*unpublish the page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/when-i-unpublish-the-page

### Then the page version should be "Draft"

Assert the state of the version the toolbar shows: "Published", "Draft", "Unpublished" or "Archived" (the "Version" menu reads "Version #3 (Draft)").

```gherkin
Then the page version should be "Draft"
Then the page version should be "Published"
And the page version should not be "Published"
Then the page version should be "Unpublished"
But the page version should not be "Archived"
```

Pattern: `/^the page version should( not)* be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-the-page-version-should-be

### Then the page should be at version 1

Assert the number of the version the toolbar shows. Every new draft of a page gets the next number.

```gherkin
Then the page should be at version 1
Then the page should be at version 2
And the page should be at version 3
Then the page should not be at version 1
But the page should not be at version 2
```

Pattern: `/^the page should( not)* be at version (\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-the-page-should-be-at-version-1

### Then the page should have editable plugins

Assert the page shows (or does not show) the markers django CMS adds around editable plugins and placeholders (`template.cms-plugin`, `.cms-plugin`, `.cms-placeholder`). They exist in edit mode only: a published page must not carry them.

```gherkin
Then the page should have editable plugins
Then the page should not have editable plugins
And the page should have editable plugins
But the page should not have editable plugins
Then the page should not have editable plugins
```

Pattern: `/^the page should( not)* have editable plugins$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-the-page-should-have-editable-plugins

### Given I am a logged in user with the "admin" user

Log in through the Django admin login form as an account from the users registry in cucumber.js (worldParameters.users: `{ <handle>: { username, password } }`), so no credential lives in a feature file. The step lands on the front page, where the CMS toolbar shows, and fails with the form's own message when the site rejects the credentials. When another account is logged in, the step logs it out first, so a scenario can change accounts without a "log out" step in between.

```gherkin
Given I am a logged in user with the "admin" user
Given we are a logged in user with the username "editor"
Given I am a logged in user with "admin"
And a logged in user with username "editor"
Given I am a logged in user with the username "admin" user
```

Pattern: `/^(I am |we are )*a logged in user with( the)*( username)* "([^"]*)?"( user)*$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/given-i-am-a-logged-in-user-with-the-user

### When I log in as "admin" with password "wrong-password"

Fill the admin login form with a username and a password and submit it, without asserting the outcome: use it to test the form itself (a wrong password, an inactive account). To log in for a scenario, use the registry step above.

```gherkin
When I log in as "admin" with password "wrong-password"
When we log in as "editor" with password "not-the-password"
And I sign in as "nobody" with password "secret"
When log in as "admin" with the password "wrong-password"
And we sign in as "editor" with the password "editor"
```

Pattern: `/^(I |we )*(?:log in|sign in) as "([^"]*)" with (?:the )?password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/when-i-log-in-as-with-password

### Then I should see a login error

Assert the admin login form shows (or does not show) its error note (`.errornote`), optionally with a text it must contain.

```gherkin
Then I should see a login error
Then I should not see a login error
And we should see a login error "Please enter the correct username and password"
Then should see the login error "staff account"
But I should not see a login error "inactive"
```

Pattern: `/^(I |we )*should( not)* see (?:a|the) login error(?: "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-i-should-see-a-login-error

### Given I am on the login page

Open the Django admin login page.

```gherkin
Given I am on the login page
Given we are on the login page
And on the admin login page
When I go to the login page
When we go to the admin login page
```

Pattern: `/^(?:(?:I am |we are )*on|(?:I |we )*go to) the (?:admin )?login page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/given-i-am-on-the-login-page

### Then I should see the login form

Assert the Django admin login form (`#login-form`) is (or is not) on the page. An anonymous visitor who opens an admin page is sent to it.

```gherkin
Then I should see the login form
Then I should not see the login form
And we should see the admin login form
Then should see the login form
But we should not see the admin login form
```

Pattern: `/^(I |we )*should( not)* see the (?:admin )?login form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-i-should-see-the-login-form

### Given I am not logged in

Make sure nobody is logged in: clear the browser's cookies and web storage, open the admin login page and assert its form shows.

```gherkin
Given I am not logged in
Given we are not logged in
And not logged in
Given I am not logged in
And we are not logged in
```

Pattern: `/^(I am |we are )*not logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/given-i-am-not-logged-in

### When I log out

Log out. On a CMS page the step uses the toolbar's "Logout <username>" entry (an AJAX POST: Django's logout view rejects a GET); on a Django admin page, which has no CMS toolbar, it submits the admin's own logout form (`#logout-form`).

```gherkin
When I log out
When we log out
And I sign out
When log out
And we logout
```

Pattern: `/^(I |we )*(?:log ?out|sign out)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/when-i-log-out

### Then I should be logged in

Assert somebody is (or nobody is) logged in as a staff user: the admin index answers the session instead of sending it to the login form. The page in the browser does not change.

```gherkin
Then I should be logged in
Then I should not be logged in
And we should be logged in
Then should not be signed in
But we should not be logged in
```

Pattern: `/^(I |we )*should( not)* be (?:logged in|signed in)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-i-should-be-logged-in

### Then I should be allowed to open "/admin/cms/pagecontent/"

Assert the current user may (or may not) open a path. "Allowed" is a 200 answer; "denied" is a 403, or a redirect to the login form for a visitor who is not logged in. The step opens the path, so the page changes.

```gherkin
Then I should be allowed to open "/admin/cms/pagecontent/"
Then I should not be allowed to open "/admin/auth/user/"
And we should not be allowed to open "/admin/auth/group/"
Then should be allowed to open "/admin/"
But I should not be allowed to open "/admin/sites/site/"
```

Pattern: `/^(I |we )*should( not)* be allowed to open "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-i-should-be-allowed-to-open

### Then the navigation menu should list "About"

Assert the navigation menu lists (or does not list) a page, by its menu title. Entries of a sub-menu count, open or not. Only pages that are published and in the navigation show in the menu.

```gherkin
Then the navigation menu should list "About"
Then the navigation menu should not list "Draft notes"
And the navigation menu should list "Team"
Then the navigation menu should contain "Contact"
But the navigation menu should not contain "News"
```

Pattern: `/^the navigation menu should( not)* (?:list|contain) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-the-navigation-menu-should-list

### When I click "About" in the navigation menu

Click an entry of the navigation menu. An entry inside a closed sub-menu is reached by opening its parent first, as a visitor would.

```gherkin
When I click "About" in the navigation menu
When I click "Team" in the navigation menu
And we click "Contact" in the navigation menu
When click "Home" in the navigation menu
And we click "Team" in the navigation menu
```

Pattern: `/^(I |we )*click "([^"]*)" in the navigation menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/when-i-click-in-the-navigation-menu

### Then "About" should be the active navigation menu entry

Assert an entry of the navigation menu is (or is not) marked as the current page (the `active` or `selected` class, or `aria-current`).

```gherkin
Then "About" should be the active navigation menu entry
Then "Home" should not be the active navigation menu entry
And "Team" should be the active navigation menu entry
Then "Contact" should be the active navigation menu entry
But "About" should not be the active navigation menu entry
```

Pattern: `/^"([^"]*)" should( not)* be the active navigation menu entry$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-should-be-the-active-navigation-menu-entry

### Then I should see the breadcrumb

Assert the breadcrumb is (or is not) on the page.

```gherkin
Then I should see the breadcrumb
Then I should not see the breadcrumb
And we should see the breadcrumb
Then should see the breadcrumb trail
But we should not see the breadcrumbs
```

Pattern: `/^(I |we )*should( not)* see the breadcrumbs?(?: trail)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-i-should-see-the-breadcrumb

### Then the breadcrumb should contain "About"

Assert the breadcrumb contains (or does not contain) a page, by its menu title: a link for an ancestor, plain text for the current page.

```gherkin
Then the breadcrumb should contain "About"
Then the breadcrumb should not contain "Contact"
And the breadcrumb should contain "Team"
Then the breadcrumbs should contain "Home"
But the breadcrumb should not contain "Draft notes"
```

Pattern: `/^the breadcrumbs? should( not)* contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-the-breadcrumb-should-contain

### When I switch the language to "Deutsch"

Switch the page to another language, by the name the site shows ("Deutsch") or by its code ("de"). The step uses the language chooser of the page; when the page has none and the toolbar shows, it uses the toolbar's "Language" menu.

```gherkin
When I switch the language to "Deutsch"
When I switch the language to "English"
And we switch the language to "de"
When switch the page language to "Deutsch"
And we switch the site language to "en"
```

Pattern: `/^(I |we )*switch the (?:page |site )?language to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/when-i-switch-the-language-to

### Then the language chooser should offer "Deutsch"

Assert the language chooser of the page offers (or does not offer) a language, by the name the site shows.

```gherkin
Then the language chooser should offer "Deutsch"
Then the language chooser should offer "English"
And the language chooser should not offer "Français"
Then the language chooser should list "Deutsch"
But the language chooser should not list "Italiano"
```

Pattern: `/^the language chooser should( not)* (?:offer|list) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-the-language-chooser-should-offer

### Then the active language should be "English"

Assert which language the language chooser marks as the current one, by the name the site shows.

```gherkin
Then the active language should be "English"
Then the active language should be "Deutsch"
And the active language should not be "English"
Then the active language should be "Français"
But the active language should not be "Deutsch"
```

Pattern: `/^the active language should( not)* be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-the-active-language-should-be

### Then I should be on the page not found page

Assert the page in the browser is (or is not) a "page not found" page: the site answers its URL with the 404 status. A page that is not published answers 404 to a visitor.

```gherkin
Then I should be on the page not found page
Then I should not be on the page not found page
And we should be on the 404 page
Then should be on the 404 page
But we should not be on the page not found page
```

Pattern: `/^(I |we )*should( not)* be on the (?:404|page not found) page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-i-should-be-on-the-page-not-found-page

### Then I should see the CMS welcome screen

Assert the django CMS "no pages yet" welcome screen is (or is not) showing. django CMS renders it on the site root while the site has no page at all.

```gherkin
Then I should see the CMS welcome screen
Then we should see the CMS welcome screen
And should see the CMS welcome screen
Then I should see the welcome screen
Then I should not see the welcome screen
```

Pattern: `/^(I |we )*should( not)* see the (?:CMS )?welcome screen$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-i-should-see-the-cms-welcome-screen

### Then the CMS version should start with "5"

Assert the version of the CMS: "be" compares the whole version ("5.1.3"), "start with" a version line by whole parts ("5" or "5.1"). The version is the one the toolbar reports, so the step needs a logged-in staff user on a CMS page.

```gherkin
Then the CMS version should start with "5"
Then the CMS version should start with "5.1"
And the CMS version should be "5.1.3"
Then the CMS version should not start with "3"
But the CMS version should not be "4.1.0"
```

Pattern: `/^the CMS version should( not)* (be|start with) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-the-cms-version-should-start-with

### Then I should see the CMS toolbar

Assert the django CMS toolbar is (or is not) visible. It renders for a logged-in staff user on a page served through the CMS, never for an anonymous visitor and not on the Django admin's own pages.

```gherkin
Then I should see the CMS toolbar
Then I should not see the CMS toolbar
And we should see the CMS toolbar
But we should not see the CMS toolbar
Then should see the toolbar
```

Pattern: `/^(I |we )*should( not)* see the (?:CMS )?toolbar$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-i-should-see-the-cms-toolbar

### When I click "Pages" in the CMS toolbar menu

Click an entry of the toolbar's site menu (the first menu, named after the site): "Pages", "Users", "Administration", "Aliases", "User settings", "Disable toolbar". The trailing "..." of an entry is optional. Most of these entries open the CMS sideframe; assert on it with the sideframe steps, not with a page URL step.

```gherkin
When I click "Pages" in the CMS toolbar menu
When I click "Users" in the CMS toolbar menu
And we click "Administration" in the CMS toolbar menu
When I click "User settings" in the toolbar menu
And click "Aliases" in the CMS toolbar menu
```

Pattern: `/^(I |we )*click "([^"]*)" in the (?:CMS )?toolbar menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/when-i-click-in-the-cms-toolbar-menu

### When I click "Page settings" in the "Page" toolbar menu

Click an entry of a named toolbar menu: "Page", "Version", "Language", "Help", or "site" for the first menu. Write an entry of a sub-menu as "Parent > Child". "Version" matches the menu whatever its number and state ("Version #3 (Draft)").

```gherkin
When I click "Page settings" in the "Page" toolbar menu
When I click "Create Page > New Sub Page" in the "Page" toolbar menu
And we click "Manage Versions" in the "Version" CMS toolbar menu
When I click "Add Translation > Deutsch" in the "Language" toolbar menu
And click "Delete page" in the "Page" CMS toolbar menu
```

Pattern: `/^(I |we )*click "([^"]*)" in the "([^"]*)" (?:CMS )?toolbar menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/when-i-click-in-the-toolbar-menu

### Then the toolbar should have the "Page" menu

Assert the toolbar has (or does not have) a menu. The "Page", "Version" and "Language" menus only show on a CMS page; "Version" matches the menu whatever its number and state.

```gherkin
Then the toolbar should have the "Page" menu
Then the CMS toolbar should not have the "Page" menu
And the toolbar should have the "Language" menu
Then the CMS toolbar should have the "Version" menu
But the toolbar should not have the "Version" menu
```

Pattern: `/^the (?:CMS )?toolbar should( not)* have the "([^"]*)" menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-the-toolbar-should-have-the-menu

### Then the "site" toolbar menu should list "Pages"

Assert a toolbar menu lists (or does not list) an entry. Use "site" for the first menu; write an entry of a sub-menu as "Parent > Child". This is how a feature proves what a role may do: an editor's site menu has no "Users" entry.

```gherkin
Then the "site" toolbar menu should list "Pages"
Then the "site" toolbar menu should not list "Users"
And the "Page" CMS toolbar menu should list "Page settings"
Then the "Language" toolbar menu should list "Add Translation > Deutsch"
But the "Page" CMS toolbar menu should not list "Publish"
```

Pattern: `/^the "([^"]*)" (?:CMS )?toolbar menu should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-the-toolbar-menu-should-list

### When I click the "Create" toolbar button

Click a toolbar button by its label: "Create", "Edit", "New Draft", "Preview", "Publish", "View published". Buttons that post a form ("Publish", "New Draft") reload the page; the step waits for it.

```gherkin
When I click the "Create" toolbar button
When I click the "Preview" toolbar button
And we click the "New Draft" CMS toolbar button
When click the "Publish" toolbar button
And I click the "View published" CMS toolbar button
```

Pattern: `/^(I |we )*click the "([^"]*)" (?:CMS )?toolbar button$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/when-i-click-the-toolbar-button

### Then the toolbar should have the "Publish" button

Assert the toolbar has (or does not have) a button. The buttons tell the state of the page: a draft in edit mode offers "Publish", a published page offers "New Draft".

```gherkin
Then the toolbar should have the "Publish" button
Then the toolbar should not have the "Publish" button
And the CMS toolbar should have the "New Draft" button
Then the CMS toolbar should have the "Create" button
But the toolbar should not have the "New Draft" button
```

Pattern: `/^the (?:CMS )?toolbar should( not)* have the "([^"]*)" button$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-the-toolbar-should-have-the-button

### Then I should see the CMS message "Version published"

Assert a message with the given text was (or was not) shown: the toolbar's own message (`.cms-messages`, which fades after a few seconds but keeps its text) or a Django admin message (`ul.messagelist`).

```gherkin
Then I should see the CMS message "Version published"
Then I should not see the CMS message "Version published"
And we should see the CMS message "The page content"
Then should see the CMS message "was changed successfully"
But we should not see the CMS message "Error"
```

Pattern: `/^(I |we )*should( not)* see the CMS message "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-i-should-see-the-cms-message

### Then the CMS modal should be open

Assert the CMS modal is (or is not) open.

```gherkin
Then the CMS modal should be open
Then the CMS modal should not be open
And the CMS modal should be open
But the CMS modal should not be open
Then the CMS modal should not be open
```

Pattern: `/^the CMS modal should( not)* be open$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-the-cms-modal-should-be-open

### Then the CMS modal title should be "Create"

Assert the title of the open CMS modal: the text in its header, such as "Create", "Page settings" or "Text Add text".

```gherkin
Then the CMS modal title should be "Create"
Then the CMS modal title should contain "Page settings"
And the CMS modal title should contain "Text"
Then the CMS modal title should not contain "Delete"
But the CMS modal title should not be "Create"
```

Pattern: `/^the CMS modal title should( not)* (be|contain) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-the-cms-modal-title-should-be

### Then the CMS sideframe should be showing "/admin/cms/pagecontent/"

Assert the CMS sideframe is (or is not) open with its iframe showing a URL that contains the given part.

```gherkin
Then the CMS sideframe should be showing "/admin/cms/pagecontent/"
Then the CMS sideframe should be showing "/admin/auth/user/"
And the CMS sideframe should be showing "/admin/"
Then the sideframe should not be showing "/admin/auth/user/"
And the CMS sideframe should not be showing "/admin/cms/pagecontent/"
```

Pattern: `/^the (?:CMS )?sideframe should( not)* be showing "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-the-cms-sideframe-should-be-showing

### Then I should see "Provide a title for the new page." in the CMS modal

Assert a text is (or is not) shown inside the CMS modal or the CMS sideframe. The step reads the iframe the overlay loads.

```gherkin
Then I should see "Provide a title for the new page." in the CMS modal
Then I should see "Select page content to change" in the CMS sideframe
And we should not see "Error" in the CMS modal
Then should see "editor" in the CMS sideframe
But I should not see "Users" in the CMS sideframe
```

Pattern: `/^(I |we )*should( not)* see "([^"]*)" in the CMS (modal|sideframe)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/then-i-should-see-in-the-cms-modal

### When I fill in "Title" with "News" in the CMS modal

Fill in a form field inside the CMS modal or the CMS sideframe, by its label ("Title", "Slug"), its id, its name or its placeholder. The label matches exactly, so "Title" is not "Menu Title".

```gherkin
When I fill in "Title" with "News" in the CMS modal
When I fill in "Slug" with "news" in the CMS modal
And we fill in "Menu Title" with "Latest" in the CMS modal
When I fill in "q" with "editor" in the CMS sideframe
And fill in "Title" with "Neuigkeiten" in the CMS modal
```

Pattern: `/^(I |we )*fill in "([^"]*)" with "([^"]*)" in the CMS (modal|sideframe)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/when-i-fill-in-with-in-the-cms-modal

### When I click "Next" in the CMS modal

Click a button or a link in the CMS modal or the CMS sideframe. In the modal, the buttons of its footer ("Save", "Next", "Create", "Cancel", "Yes, I'm sure") are tried first, then the content of its iframe; in the sideframe, the content of its iframe.

```gherkin
When I click "Next" in the CMS modal
When I click "Save" in the CMS modal
And we click "Cancel" in the CMS modal
When I click "editor" in the CMS sideframe
And click "New sub page" in the CMS modal
```

Pattern: `/^(I |we )*click "([^"]*)" in the CMS (modal|sideframe)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/when-i-click-in-the-cms-modal

### When I close the CMS modal

Close the CMS modal or the CMS sideframe with its own close control.

```gherkin
When I close the CMS modal
When I close the CMS sideframe
And we close the CMS modal
When close the CMS sideframe
And we close the CMS sideframe
```

Pattern: `/^(I |we )*close the CMS (modal|sideframe)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/django-cms-step-definitions/when-i-close-the-cms-modal
