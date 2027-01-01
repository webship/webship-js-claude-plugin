# @webship-js/joomla-steps

> Source: @webship-js/joomla-steps 2.2.6 (npm, MIT), https://github.com/webship/joomla-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I log in to the administrator panel as "admin" with password "Admin123456789!"
- Given I am a logged in user with the "admin" user
- Given I am on the administrator login page
- Given I am not logged in
- When I log out of the administrator panel
- Then I should see the administrator dashboard
- Then I should see an invalid login error in the administrator panel
- Then I should be on the administrator login page
- Then I should be logged in to the administrator panel
- Given I am on the administrator "Articles" page
- Then I should be on the administrator "Articles" page
- Then I should see the administrator page title "Articles"
- Then I should see the administrator menu
- When I open the administrator menu item "Content > Articles"
- Then I should see the administrator menu item "Content > Articles"
- When I click the "New" toolbar button
- Then I should see the "New" toolbar button
- Then I should see the "Logged-in Users" dashboard module
- Then the CMS version should start with "6"
- When I search the list for "Welcome"
- When I filter the list by "Select Status" with "Trashed"
- When I select the row "Welcome to your blog"
- When I select all rows
- Then I should see the row "Typography" in the list
- Then I should see an empty list
- When I publish the article "Review article"
- When I delete the article "Review article" permanently
- When I open the article "Typography" for editing
- Then the article "Typography" should exist
- Given the article "Review article" is removed
- Then the article "Review article" should be published
- When I create an article titled "Review article"
- When I create a category titled "Review category"
- When I create a menu titled "Review menu"
- When I delete the menu "Review menu"
- When I create a menu item titled "Review item" in the "Main Menu Blog" menu of the type "Articles > Featured Articles"
- When I create a "Custom" site module titled "Review module" with the text "Review text." in the "sidebar-right" position
- When I fill in the rich text editor with "<p>Hello</p>"
- Then the rich text editor should contain "Hello"
- When I choose "Blog" in the "Category" field
- When I switch "Featured" to "Yes"
- When I open the "Publishing" tab
- Then the field labelled "Title" should have the value "Typography"
- When I set the field labelled "Site Name" to "Review Site"
- When I upload the file "tests/fixtures/pixel.png" to the media manager
- Then I should see the media file "pixel.png"
- When I delete the media file "pixel.png"
- Then the user "member" should be in the "Registered" group
- Then the access level "Registered" should include the "Registered" group
- Then the group "Registered" should have 1 enabled user
- When I clear all caches
- When I clear the expired cache
- When I check in all items
- Then there should be checked out items
- When I log in to the site as "member" with password "Member123456789!"
- Given I am logged in to the site with the "member" user
- When I log out of the site
- Then I should be logged in to the site
- Then I should see an invalid login error on the site
- When I open the "Blog" menu item
- When I open the mobile menu
- Then I should see the "Blog" menu item
- When I read more of "Joomla"
- Then I should be viewing the "Joomla" article
- Then the breadcrumb should show "Home > Blog"
- Given I am on the login page
- Then I should see the login form
- Then I should see a success message "Article saved."
- Then I should see no system messages
- When I search the site for "template"
- When I search the site for a word from the first article
- Then I should see that word in the search results
- Then I should see no search results
- Then I should see "Your Template" in the search results
- Then I should see at least 1 search result
- When I open the search result "Your Template"
- Then I should be on the 404 page
- Then the page generator should contain "Joomla"
- Then I should see the "Popular Tags" module
- Then I should see the language switcher
- When I switch the site language to "Français"

Cucumber step definitions for testing Joomla sites with webship-js.

- Install: `npm install --save-dev @webship-js/joomla-steps`
- npm: https://www.npmjs.com/package/@webship-js/joomla-steps
- Source: https://github.com/webship/joomla-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions
- Load it: add `'node_modules/@webship-js/joomla-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (81)

### When I log in to the administrator panel as "admin" with password "Admin123456789!"

Fill in and submit the Joomla administrator login form (`#form-login`) with the given username and password, then wait for the page to settle on either the Dashboard or the login error message.

```gherkin
When I log in to the administrator panel as "admin" with password "Admin123456789!"
When I log into the administrator panel as "admin" with password "Admin123456789!"
When we log in to the administrator panel as "manager" with password "Manager123456789!"
And I log in to the administrator panel as "admin" with password "wrong-password"
When I log into the administrator panel as "admin" with password "WrongPass1!"
```

Pattern: `/^(I |we )*log in(?:to| to) the administrator panel as "([^"]*)?" with password "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-log-in-to-the-administrator-panel-as-with-password

### Given I am a logged in user with the "admin" user

Log in to the administrator panel as an account of the `users` registry in cucumber.js `worldParameters` (`{ <handle>: { username, password } }`, with the password read from an environment variable so no credential lives in a feature file). Opens `/administrator` first, so no earlier "on the administrator login page" step is needed. The account must be allowed to log in to the administrator (Manager, Administrator or Super Users group); the accounts are created once with the Joomla CLI (`php cli/joomla.php user:add`), a feature never creates users.

```gherkin
Given I am a logged in user with the "admin" user
Given we are a logged in user with the username "admin"
Given I am a logged in user with "manager"
And a logged in user with username "admin"
Given I am a logged in user with the username "admin" user
```

Pattern: `/^(I am |we are )*a logged in user with( the)*( username)* "([^"]*)?"( user)*$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/given-i-am-a-logged-in-user-with-the-user

### Given I am on the administrator login page

Open the Joomla administrator login page (`/administrator`) as an anonymous visitor.

```gherkin
Given I am on the administrator login page
Given we are on the administrator login page
Given I am on the admin login page
Given on the administrator login page
Given we are on the admin login page
```

Pattern: `/^(I am |we are )*on the admin(?:istrator)* login page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/given-i-am-on-the-administrator-login-page

### Given I am not logged in

Make sure nobody is logged in, to the site or to the administrator: clear the cookies and the web storage of the browser. When the scenario is on the administrator, the login form is loaded again and asserted; on any other page the page is reloaded.

```gherkin
Given I am not logged in
Given we are not logged in
And not logged in
Given I am not logged in
And we are not logged in
```

Pattern: `/^(I am |we are )*not logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/given-i-am-not-logged-in

### When I log out of the administrator panel

Log out of the administrator panel: open the "User Menu" in the header and press "Log out", then wait for the login form to reappear.

```gherkin
When I log out of the administrator panel
When we log out of the administrator panel
And I log out of the administrator panel
When I log out of the admin panel
And we log out of the admin panel
```

Pattern: `/^(I |we )*log out of the admin(?:istrator)* panel$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-log-out-of-the-administrator-panel

### Then I should see the administrator dashboard

Assert the administrator Dashboard (`com_cpanel`) has (or has not) loaded, identified by its `#cpanel-modules` container. The page title is not used: whether it is prefixed with "Home Dashboard" varies by version and configuration, but the markup of the Dashboard does not.

```gherkin
Then I should see the administrator dashboard
And I should see the admin dashboard
Then we should not see the administrator dashboard
And should see the admin dashboard
Then I should be on the administrator dashboard
```

Pattern: `/^(I |we )*should( not)* (?:see|be on) the admin(?:istrator)* dashboard$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-i-should-see-the-administrator-dashboard

### Then I should see an invalid login error in the administrator panel

Assert the administrator login form rejected (or did not reject) the credentials with Joomla's standard "Username and password do not match" message.

```gherkin
Then I should see an invalid login error in the administrator panel
And I should see an invalid login error in the admin panel
Then we should see an invalid login error in the administrator panel
And should not see an invalid login error in the admin panel
Then I should see an invalid login error in the admin panel
```

Pattern: `/^(I |we )*should( not)* see an invalid login error in the admin(?:istrator)* panel$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-i-should-see-an-invalid-login-error-in-the-administrator-panel

### Then I should be on the administrator login page

Assert the administrator login form (`#form-login`) is (or is not) showing, that is, whether anyone is logged in to the control panel.

```gherkin
Then I should be on the administrator login page
And I should be on the admin login page
Then we should not be on the administrator login page
And should be on the admin login page
Then I should be on the administrator login page again
```

Pattern: `/^(I |we )*should( not)* be on the admin(?:istrator)* login page(?: again)*$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-i-should-be-on-the-administrator-login-page

### Then I should be logged in to the administrator panel

Assert the administrator panel shows a signed-in user (the "User Menu" of the header), optionally with the display name the menu announces ("Signed in as ...").

```gherkin
Then I should be logged in to the administrator panel
Then I should be logged in to the administrator panel as "Super User"
Then we should not be logged in to the administrator panel
And I should be logged in to the admin panel as "Test Manager"
Then should be logged in to the admin panel
```

Pattern: `/^(I |we )*should( not)* be logged in to the admin(?:istrator)* panel(?: as "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-i-should-be-logged-in-to-the-administrator-panel

### Given I am on the administrator "Articles" page

Open a named administrator page: the dashboard, articles, featured articles, categories, media, site modules, menus, menu items, users, groups, access levels, extensions, plugins, templates, languages, global configuration, system information, clear cache, global check-in, smart search index and others. A query string such as "option=com_tags&view=tags" works too. The session must be logged in to the administrator.

```gherkin
Given I am on the administrator "Articles" page
Given I am on the administrator "Global Configuration" page
Given we are on the administrator "Users" page
When I go to the administrator "Clear Cache" page
Given I am on the administrator "option=com_tags&view=tags" page
```

Pattern: `/^(I am |we are |I go |we go )*(?:on|to) the admin(?:istrator)* "([^"]*)?" page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/given-i-am-on-the-administrator-page

### Then I should be on the administrator "Articles" page

Assert the page is (or is not) the named administrator page, by the component and view in its address (`option=com_content&view=articles`); the dashboard by the `com_cpanel` body class.

```gherkin
Then I should be on the administrator "Articles" page
Then I should be on the administrator "Dashboard" page
Then we should be on the administrator "Users" page
And I should not be on the administrator "Articles" page
Then should be on the administrator "Global Configuration" page
```

Pattern: `/^(I |we )*should( not)* be on the admin(?:istrator)* "([^"]*)?" page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-i-should-be-on-the-administrator-page

### Then I should see the administrator page title "Articles"

Assert the title of the administrator page (the `h1.page-title` of the header) contains (or does not contain) the text. A form shows its action in the title ("Articles: New", "Articles: Edit").

```gherkin
Then I should see the administrator page title "Articles"
Then I should see the administrator page title "Articles: New"
Then we should see the administrator page title "Global Configuration"
And I should not see the administrator page title "Users"
Then should see the administrator page title "Maintenance: Clear Cache"
```

Pattern: `/^(I |we )*should( not)* see the admin(?:istrator)* page title "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-i-should-see-the-administrator-page-title

### Then I should see the administrator menu

Assert the administrator sidebar menu (`#sidebarmenu`, the Atum menu) is (or is not) showing.

```gherkin
Then I should see the administrator menu
Then I should not see the administrator menu
Then we should see the admin menu
And I should see the administrator menu
Then should not see the admin menu
```

Pattern: `/^(I |we )*should( not)* see the admin(?:istrator)* menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-i-should-see-the-administrator-menu

### When I open the administrator menu item "Content > Articles"

Follow an entry of the administrator sidebar menu by its path from the top entry, for example "Content > Articles" or "System".

```gherkin
When I open the administrator menu item "Content > Articles"
When I open the administrator menu item "Users > Manage"
When we open the administrator menu item "Menus > All Menu Items"
And I open the admin menu item "Home Dashboard"
When open the administrator menu item "Components > Smart Search > Index"
```

Pattern: `/^(I |we )*open the admin(?:istrator)* menu item "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-open-the-administrator-menu-item

### Then I should see the administrator menu item "Content > Articles"

Assert an entry of the administrator sidebar menu is (or is not) in the menu, by its path from the top entry. The check looks at the menu markup, so a collapsed parent entry does not hide its children from it.

```gherkin
Then I should see the administrator menu item "Content > Articles"
Then I should see the administrator menu item "Components > Smart Search"
Then we should not see the administrator menu item "System > Global Configuration"
And I should see the admin menu item "Users > Access Levels"
Then should see the administrator menu item "Home Dashboard"
```

Pattern: `/^(I |we )*should( not)* see the admin(?:istrator)* menu item "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-i-should-see-the-administrator-menu-item

### When I click the "New" toolbar button

Press a button of the administrator toolbar by its text ("New", "Save", "Save & Close", "Cancel", "Publish", "Trash", "Check-in", ...). Buttons inside the "Actions" dropdown are reached by opening it first. A disabled button (a list action with no row selected) fails with a hint.

```gherkin
When I click the "New" toolbar button
When I click the "Save & Close" toolbar button
When we click the "Cancel" toolbar button
And I click the "Publish" toolbar button
When click the "Trash" toolbar button
```

Pattern: `/^(I |we )*click the "([^"]*)?" toolbar button$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-click-the-toolbar-button

### Then I should see the "New" toolbar button

Assert a button with the given text is (or is not) in the administrator toolbar. A button inside the "Actions" dropdown counts; its markup is in the page even while the dropdown is closed.

```gherkin
Then I should see the "New" toolbar button
Then I should see the "Save & Close" toolbar button
Then we should not see the "Delete" toolbar button
And I should see the "Publish" toolbar button
Then should see the "Options" toolbar button
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)?" toolbar button$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-i-should-see-the-toolbar-button

### Then I should see the "Logged-in Users" dashboard module

Assert a module of the administrator Dashboard (a panel of `#cpanel-modules`, such as "Site Information", "Logged-in Users" or "Popular Articles") is (or is not) on the page.

```gherkin
Then I should see the "Logged-in Users" dashboard module
Then I should see the "Site Information" dashboard module
Then we should see the "Popular Articles" dashboard module
And I should not see the "Privacy Dashboard" dashboard module
Then should see the "Latest Actions" dashboard module
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)?" dashboard module$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-i-should-see-the-dashboard-module

### Then the CMS version should start with "6"

Assert the version of the CMS that the System Information page reports. "be" compares the whole version ("6.2.0"), "start with" a part of it ("6" or "6.2").

```gherkin
Then the CMS version should start with "6"
Then the CMS version should be "6.2.0"
Then the CMS version should start with "6.2"
And the CMS version should not start with "3"
Then the CMS version should not be "4.0.0"
```

Pattern: `/^the CMS version should( not)* (be|start with) "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-the-cms-version-should-start-with

### When I search the list for "Welcome"

Search the list on the page with the search box of the list tools (`#filter_search`), then wait for the list to reload.

```gherkin
When I search the list for "Welcome"
When I search the list for "Typography"
When we search the list for "member"
And I search the list for "Blog"
When search the list for "Main Menu"
```

Pattern: `/^(I |we )*search the list for "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-search-the-list-for

### When I filter the list by "Select Status" with "Trashed"

Filter the list on the page by one of its filters ("Select Status", "Select Category", "Select Access", ...): open the filter options and choose the option, then wait for the list to reload.

```gherkin
When I filter the list by "Select Status" with "Trashed"
When I filter the list by "Select Status" with "All"
When we filter the list by "Select Access" with "Public"
And I filter the list by "Select Featured" with "Featured"
When filter the list by "Select Status" with "Published"
```

Pattern: `/^(I |we )*filter the list by "([^"]*)?" with "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-filter-the-list-by-with

### When I select the row "Welcome to your blog"

Select the row of the list on the page with the given title (its checkbox), so a toolbar action applies to it. The exact title wins over a title that only contains the text.

```gherkin
When I select the row "Welcome to your blog"
When I select the row "Typography"
When we select the row "Main Menu"
And I select the row "member"
When select the row "Blog"
```

Pattern: `/^(I |we )*select the row "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-select-the-row

### When I select all rows

Select every row of the list on the page (the checkbox in the table head).

```gherkin
When I select all rows
When we select all rows
And I select all rows
When select all rows
And we select all rows
```

Pattern: `/^(I |we )*select all rows$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-select-all-rows

### Then I should see the row "Typography" in the list

Assert the list on the page has (or has not) a row with the given title.

```gherkin
Then I should see the row "Typography" in the list
Then I should see the row "Main Menu" in the list
Then we should not see the row "Spreadsheets" in the list
And I should see the row "member" in the list
Then should see the row "Blog" in the list
```

Pattern: `/^(I |we )*should( not)* see the row "([^"]*)?" in the list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-i-should-see-the-row-in-the-list

### Then I should see an empty list

Assert the list on the page is empty: Joomla shows its "No Matching Results" notice instead of rows (or, with "not", that the list has rows).

```gherkin
Then I should see an empty list
Then I should not see an empty list
Then we should see an empty list
And I should not see an empty list
Then should see an empty list
```

Pattern: `/^(I |we )*should( not)* see an empty list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-i-should-see-an-empty-list

### When I publish the article "Review article"

Apply a state action to an item: open the list of its kind filtered by its title, select its row and press the toolbar button. Fails with the message Joomla answers when the action is refused. When the list shows the item already in the state the action leads to (a plugin that is enabled, an article that is published), the step does nothing, so a scenario can start from either state.

```gherkin
When I publish the article "Review article"
When I unpublish the module "Review module"
When we trash the category "Review category"
And I feature the article "Review article"
When I enable the plugin "System - Page Cache"
```

Pattern: `/^(I |we )*(publish|unpublish|archive|trash|feature|unfeature|check in|enable|disable|activate|block|unblock) the (article|category|menu item|module|plugin|extension|user) "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-publish-the-article

### When I delete the article "Review article" permanently

Delete an item that is in the trash for good: open the trashed items of its kind, select the item, press "Delete" and confirm.

```gherkin
When I delete the article "Review article" permanently
When I delete the category "Review category" permanently
When we delete the module "Review module" permanently
And I delete the menu item "Review menu item" permanently
When I delete the article "Another article" permanently
```

Pattern: `/^(I |we )*delete the (article|category|menu item|module) "([^"]*)?" permanently$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-delete-the-article-permanently

### When I open the article "Typography" for editing

Open the form of an item to edit it: open the list of its kind filtered by the title and follow the title link. The item stays checked out until the form is saved or closed.

```gherkin
When I open the article "Typography" for editing
When I open the category "Blog" for editing
When we open the module "Login Form" for editing
And I open the menu item "Typography" for editing
When I open the plugin "System - Page Cache" for editing
```

Pattern: `/^(I |we )*open the (article|category|menu item|module|plugin|extension|user) "([^"]*)?" for editing$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-open-the-article-for-editing

### Then the article "Typography" should exist

Assert an item exists (or does not) in the list of its kind, in any state (the archived and trashed items count). The kinds are articles, categories, menu items, modules, plugins, extensions, users, menus, groups and access levels.

```gherkin
Then the article "Typography" should exist
Then the category "Blog" should exist
Then the article "Review article" should not exist
And the module "Login Form" should exist
Then the user "member" should exist
Then the menu "Main Menu Blog" should exist
```

Pattern: `/^the (article|category|menu item|module|plugin|extension|user|menu|group|access level|content language) "([^"]*)?" should( not)* exist$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-the-article-should-exist

### Given the article "Review article" is removed

Make sure an item is gone, whatever state it is in: when the list has it, it is trashed and deleted permanently; when it does not, nothing happens. Put it at the top of a scenario that creates the item, so the scenario can run again after a failed run left the item behind.

```gherkin
Given the article "Review article" is removed
Given the category "Review category" is removed
Given we have the module "Review module" removed
And the menu item "Review item" is removed
Given the menu "Review menu" is removed
```

Pattern: `/^(?:the |we have the )(article|category|menu item|module|menu|content language) "([^"]*)?"(?: is removed| removed)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/given-the-article-is-removed

### Then the article "Review article" should be published

Assert the state of an item: published, unpublished, archived, trashed, featured, unfeatured, enabled (a plugin, an extension or a user), disabled, blocked (a user) or checked out. The step opens the list of the kind filtered by the title, with every state shown, and reads the status icons of the row.

```gherkin
Then the article "Review article" should be published
Then the article "Review article" should not be published
Then the module "Review module" should be unpublished
And the article "Review article" should be featured
Then the plugin "System - Page Cache" should be disabled
```

Pattern: `/^the (article|category|menu item|module|plugin|extension|user) "([^"]*)?" should( not)* be (published|unpublished|archived|trashed|featured|unfeatured|enabled|disabled|blocked|checked out)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-the-article-should-be-published

### When I create an article titled "Review article"

Create an article through the administrator form: open the new article form, choose the category when one is given, fill the title and the text, set the status or the featured flag, then Save & Close. The default status is the one of Joomla, Published.

```gherkin
When I create an article titled "Review article"
When I create an article titled "Review article" in the "Blog" category
When I create a featured article titled "Review featured" in the "Blog" category with the text "Featured on the home page."
When we create an unpublished article titled "Review draft" with the text "Not yet."
When I create an article titled "Review text" with the text "Some text."
```

Pattern: `/^(I |we )*create (?:an? )?(featured |unpublished )?article titled "([^"]*)?"(?: in the "([^"]*)?" category)?(?: with the text "([^"]*)?")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-create-an-article-titled

### When I create a category titled "Review category"

Create a category of the articles through the administrator form, then Save & Close.

```gherkin
When I create a category titled "Review category"
When we create a category titled "Review reports"
And I create a category titled "Review archive"
When create a category titled "Review news"
And we create a category titled "Review drafts"
```

Pattern: `/^(I |we )*create a category titled "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-create-a-category-titled

### When I create a menu titled "Review menu"

Create a menu through the administrator form, then Save & Close. The menu type (its internal name) is made from the title.

```gherkin
When I create a menu titled "Review menu"
When we create a menu titled "Review footer"
And I create a menu titled "Review links"
When create a menu titled "Review top"
And we create a menu titled "Review side"
```

Pattern: `/^(I |we )*create a menu titled "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-create-a-menu-titled

### When I delete the menu "Review menu"

Delete a menu (with its menu items), from the Menus list: select the menu, press "Delete" and confirm.

```gherkin
When I delete the menu "Review menu"
When we delete the menu "Review footer"
And I delete the menu "Review links"
When delete the menu "Review top"
And we delete the menu "Review side"
```

Pattern: `/^(I |we )*delete the menu "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-delete-the-menu

### When I create a menu item titled "Review item" in the "Main Menu Blog" menu of the type "Articles > Featured Articles"

Create a menu item through the administrator form: open the new menu item form of the menu, choose the menu item type (a path of the type dialog, such as "Articles > Featured Articles"), fill the title, then Save & Close.

```gherkin
When I create a menu item titled "Review item" in the "Main Menu Blog" menu of the type "Articles > Featured Articles"
When we create a menu item titled "Review blog" in the "Main Menu Blog" menu of the type "Articles > Featured Articles"
And I create a menu item titled "Review link" in the "Special Menu" menu of the type "Articles > Featured Articles"
When create a menu item titled "Review home" in the "Bottom Menu" menu of the type "Articles > Featured Articles"
And we create a menu item titled "Review start" in the "Main Menu Blog" menu of the type "Articles > Featured Articles"
```

Pattern: `/^(I |we )*create a menu item titled "([^"]*)?" in the "([^"]*)?" menu of the type "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-create-a-menu-item-titled-in-the-menu-of-the-type

### When I create a "Custom" site module titled "Review module" with the text "Review text." in the "sidebar-right" position

Create a site module through the administrator form: pick the module type from the list of types, fill the title, the text of the editor (for a Custom module) and the position, then Save & Close. A new module is published on all pages.

```gherkin
When I create a "Custom" site module titled "Review module" with the text "Review text." in the "sidebar-right" position
When we create a "Custom" site module titled "Review notice" with the text "A notice." in the "sidebar-right" position
And I create a "Custom" site module titled "Review banner" with the text "A banner." in the "bottom-b" position
When create a "Custom" site module titled "Review panel" with the text "A panel." in the "sidebar-right" position
And we create a "Custom" site module titled "Review box" with the text "A box." in the "sidebar-right" position
```

Pattern: `/^(I |we )*create an? "([^"]*)?" site module titled "([^"]*)?"(?: with the text "([^"]*)?")?(?: in the "([^"]*)?" position)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-create-a-site-module-titled-with-the-text-in-the-position

### When I fill in the rich text editor with "<p>Hello</p>"

Write the content of an editor of the form (TinyMCE, CodeMirror or the plain editor) through Joomla's editor API, so the same step fits every editor. With no field named, the only editor of the page is used.

```gherkin
When I fill in the rich text editor with "<p>Hello</p>"
When I fill in the rich text editor field "Article Text" with "<p>Hello</p>"
When we fill in the rich text editor field "jform_articletext" with "Some text"
And I fill in the rich text editor field "Content" with "<p>Notice</p>"
When fill in the rich text editor with "Text"
```

Pattern: `/^(I |we )*fill in the rich text editor(?: field "([^"]*)?")? with "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-fill-in-the-rich-text-editor-with

### Then the rich text editor should contain "Hello"

Assert the content of an editor of the form contains (or does not contain) some text.

```gherkin
Then the rich text editor should contain "Hello"
Then the rich text editor field "Article Text" should contain "Hello"
Then the rich text editor field "jform_articletext" should not contain "Goodbye"
And the rich text editor should not contain "Draft"
Then the rich text editor field "Content" should contain "Notice"
```

Pattern: `/^the rich text editor(?: field "([^"]*)?")? should( not)* contain "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-the-rich-text-editor-should-contain

### When I choose "Blog" in the "Category" field

Choose an option in a select of the form, including the fancy selects Joomla shows as a search box (Category, Position, Tags): the step uses the widget the user sees, so the form reacts as it does for a person.

```gherkin
When I choose "Blog" in the "Category" field
When I choose "Unpublished" in the "Status" field
When we choose "Registered" in the "Access" field
And I choose "sidebar-right" in the "Position" field
When choose "Help" in the "Category" field
```

Pattern: `/^(I |we )*choose "([^"]*)?" in the "([^"]*)?" field$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-choose-in-the-field

### When I switch "Featured" to "Yes"

Set a switcher (Featured: No/Yes, Site Offline: No/Yes) or a radio group of the form to an option, by clicking the option the user sees.

```gherkin
When I switch "Featured" to "Yes"
When I switch "Site Offline" to "No"
When we switch "Featured" to "No"
And I switch "Show Title" to "Hide"
When switch "Featured" to "Yes"
```

Pattern: `/^(I |we )*switch "([^"]*)?" to "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-switch-to

### When I open the "Publishing" tab

Open a tab of the form on the page ("Publishing", "Options", "Images and Links", "Permissions").

```gherkin
When I open the "Publishing" tab
When I open the "Options" tab
When we open the "Images and Links" tab
And I open the "Permissions" tab
When open the "Publishing" tab
```

Pattern: `/^(I |we )*open the "([^"]*)?" tab$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-open-the-tab

### Then the field labelled "Title" should have the value "Typography"

Assert the field with the given label has (or does not have) a value. The field can be on a tab that is not open: the value is read from the form. A select is compared by the text of its selected option or by its value; a switcher by the label of its checked option.

```gherkin
Then the field labelled "Title" should have the value "Typography"
Then the field labelled "Alias" should have the value "typography"
Then the field labelled "Site Name" should not have the value "Other"
And the field labelled "jform_title" should have the value "Typography"
Then the field labelled "Site Offline" should have the value "No"
```

Pattern: `/^the field labelled "([^"]*)?" should( not)* have the value "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-the-field-labelled-should-have-the-value

### When I set the field labelled "Site Name" to "Review Site"

Set a field of the form by its label (or id): fill a text input or a textarea, choose the option of a select (the fancy selects included), or set a switcher (found by its legend) to an option. The field can be on a tab that is not open. Save the form afterwards with the toolbar.

```gherkin
When I set the field labelled "Site Name" to "Review Site"
When I set the field labelled "Site Offline" to "Yes"
When we set the field labelled "Default List Limit" to "25"
And I set the field labelled "Title" to "A new title"
When set the field labelled "Site Meta Description" to "A short description"
```

Pattern: `/^(I |we )*set the field labelled "([^"]*)?" to "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-set-the-field-labelled-to

### When I upload the file "tests/fixtures/pixel.png" to the media manager

Upload a file in the Media Manager folder that is open: give the file to the upload input of the manager (the same input the Upload button opens). The path is relative to the folder the suite runs in, or absolute.

```gherkin
When I upload the file "tests/fixtures/pixel.png" to the media manager
When we upload the file "tests/fixtures/pixel.png" to the media manager
And I upload the file "tests/fixtures/pixel.png" to the media manager
When upload the file "tests/fixtures/pixel.png" to the media manager
And we upload the file "/tmp/photo.jpg" to the media manager
```

Pattern: `/^(I |we )*upload the file "([^"]*)?" to the media manager$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-upload-the-file-to-the-media-manager

### Then I should see the media file "pixel.png"

Assert the Media Manager folder that is open has (or does not have) a file or a folder with the given name.

```gherkin
Then I should see the media file "pixel.png"
Then I should not see the media file "pixel.png"
Then we should see the media file "joomla_black.png"
And I should see the media file "banners"
Then should not see the media file "missing.png"
```

Pattern: `/^(I |we )*should( not)* see the media file "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-i-should-see-the-media-file

### When I delete the media file "pixel.png"

Delete a file of the Media Manager folder that is open: select it, press "Delete" and confirm in the dialog.

```gherkin
When I delete the media file "pixel.png"
When we delete the media file "pixel.png"
And I delete the media file "photo.jpg"
When delete the media file "pixel.png"
And we delete the media file "old.png"
```

Pattern: `/^(I |we )*delete the media file "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-delete-the-media-file

### Then the user "member" should be in the "Registered" group

Assert a user is (or is not) a member of a user group, read from the "User Groups" column of the Users list.

```gherkin
Then the user "member" should be in the "Registered" group
Then the user "admin" should be in the "Super Users" group
Then the user "manager" should be in the "Manager" group
And the user "member" should not be in the "Super Users" group
Then the user "editor" should be in the "Editor" group
```

Pattern: `/^the user "([^"]*)?" should( not)* be in the "([^"]*)?" group$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-the-user-should-be-in-the-group

### Then the access level "Registered" should include the "Registered" group

Assert the viewing access level includes (or does not include) a user group, read from the "User Groups With Viewing Access" column of the Viewing Access Levels list.

```gherkin
Then the access level "Registered" should include the "Registered" group
Then the access level "Public" should include the "Public" group
Then the access level "Special" should include the "Manager" group
And the access level "Registered" should not include the "Guest" group
Then the access level "Guest" should include the "Guest" group
```

Pattern: `/^the access level "([^"]*)?" should( not)* include the "([^"]*)?" group$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-the-access-level-should-include-the-group

### Then the group "Registered" should have 1 enabled user

Assert a user group has a number of enabled users, read from the "Enabled Users" column of the Groups list.

```gherkin
Then the group "Registered" should have 1 enabled user
Then the group "Super Users" should have 1 enabled user
Then the group "Manager" should have 1 enabled user
And the group "Guest" should have 0 enabled users
Then the group "Editor" should have 1 enabled user
```

Pattern: `/^the group "([^"]*)?" should have (\d+) enabled users?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-the-group-should-have-1-enabled-user

### When I clear all caches

Clear every cache group of the site: open "Maintenance: Clear Cache", press "Delete All" and wait for Joomla's confirmation.

```gherkin
When I clear all caches
When we clear all caches
And I clear all caches
When clear all caches
And we clear all caches
```

Pattern: `/^(I |we )*clear all caches$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-clear-all-caches

### When I clear the expired cache

Clear the expired cache entries only: open "Maintenance: Clear Cache", press "Clear Expired Cache" and wait for Joomla's confirmation.

```gherkin
When I clear the expired cache
When we clear the expired cache
And I clear the expired cache
When clear the expired cache
And we clear the expired cache
```

Pattern: `/^(I |we )*clear the expired cache$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-clear-the-expired-cache

### When I check in all items

Check in every item that is checked out: open "Maintenance: Global Check-in", select all the tables and press "Check-in". Fails when nothing is checked out, so a scenario that expects a locked item notices when it is not locked.

```gherkin
When I check in all items
When we check in all items
And I check in all items
When check in all items
And we check in all items
```

Pattern: `/^(I |we )*check in all items$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-check-in-all-items

### Then there should be checked out items

Assert the site has (or has no) checked out items, read from the Global Check-in page, which lists the tables that hold locked items.

```gherkin
Then there should be checked out items
Then there should not be checked out items
And there should not be checked out items
Then there should be checked out items
And there should be checked out items
```

Pattern: `/^there should( not)* be checked out items$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-there-should-be-checked-out-items

### When I log in to the site as "member" with password "Member123456789!"

Log in to the site with a username and a password, through the login form of the page (the login page or a login module). When no login form is on the page, the login page is opened first.

```gherkin
When I log in to the site as "member" with password "Member123456789!"
When I log in to the site as "editor" with password "Editor123456789!"
When we log in to the site as "member" with password "wrong-password"
And I log in to the site as "manager" with password "Manager123456789!"
When log in to the site as "member" with password "Member123456789!"
```

Pattern: `/^(I |we )*log in to the site as "([^"]*)?" with password "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-log-in-to-the-site-as-with-password

### Given I am logged in to the site with the "member" user

Log in to the site as an account of the `users` registry in cucumber.js (`worldParameters.users`), so no credential lives in a feature file. The login page is opened first; a session that is already open is closed before. The accounts are created once with the Joomla CLI (`php cli/joomla.php user:add`); a feature never creates users.

```gherkin
Given I am logged in to the site with the "member" user
Given we are logged in to the site with the "editor" user
Given I am logged in to the site with "member"
And logged in to the site with the username "manager"
Given I am logged in to the site with the username "member" user
```

Pattern: `/^(I am |we are )*logged in to the site with( the)*( username)* "([^"]*)?"( user)*$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/given-i-am-logged-in-to-the-site-with-the-user

### When I log out of the site

Log out of the site: open the login view, which shows the logout form to a logged in user, and press "Log out".

```gherkin
When I log out of the site
When we log out of the site
And I log out of the site
When log out of the site
And we log out of the site
```

Pattern: `/^(I |we )*log out of the site$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-log-out-of-the-site

### Then I should be logged in to the site

Assert a session is (or is not) open on the site, optionally for a given account (a username, or a handle of the users registry). The check asks the site with the browser's cookies, so the page the scenario is on stays where it is.

```gherkin
Then I should be logged in to the site
Then I should not be logged in to the site
Then we should be logged in to the site as "member"
And I should be logged in to the site as "editor"
Then should not be logged in to the site
```

Pattern: `/^(I |we )*should( not)* be logged in to the site(?: as "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-i-should-be-logged-in-to-the-site

### Then I should see an invalid login error on the site

Assert the login was refused with Joomla's "Username and password do not match" message on the site.

```gherkin
Then I should see an invalid login error on the site
Then we should see an invalid login error on the site
And I should not see an invalid login error on the site
Then should see an invalid login error on the site
And we should not see an invalid login error on the site
```

Pattern: `/^(I |we )*should( not)* see an invalid login error on the site$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-i-should-see-an-invalid-login-error-on-the-site

### When I open the "Blog" menu item

Click a top-level or nested link inside the Joomla menu modules (`.mod-menu`), by its visible text. Works for the desktop menu and for the mobile menu once it is open.

```gherkin
When I open the "Blog" menu item
When I open the "Help" menu item
When we open the "About your home page" menu item
And I open the "Typography" menu item
When open the "Home" menu item
```

Pattern: `/^(I |we )*open the "([^"]*)?" menu item$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-open-the-menu-item

### When I open the mobile menu

Expand the collapsed main menu on a narrow (mobile) viewport by pressing the navbar toggler. Fails with a hint when the toggler is not there, for example on a desktop viewport where the menu is already open.

```gherkin
When I open the mobile menu
When I open the mobile navigation menu
When we open the mobile menu
And I open the mobile menu
When I open the mobile navigation
```

Pattern: `/^(I |we )*open the mobile (navigation menu|navigation|menu)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-open-the-mobile-menu

### Then I should see the "Blog" menu item

Assert a menu item with the given text is (or is not) in a menu module of the page.

```gherkin
Then I should see the "Blog" menu item
Then I should see the "Help" menu item
And I should not see the "Checkout" menu item
Then we should see the "Login" menu item
And should see the "Typography" menu item
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)?" menu item$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-i-should-see-the-menu-item

### When I read more of "Joomla"

Open the article teaser with the given title. Joomla renders a dedicated "Read more" link (`aria-label="Read more: <title>"`) only when the intro text is split from the full article; otherwise the heading of the teaser is the link. The step tries the "Read more" link first and falls back to the heading link, the exact title before a title that contains the text.

```gherkin
When I read more of "Joomla"
When I read more of "Welcome to your blog"
When we read more of "Your Template"
And I read more of "About your home page"
When read more of "Your Modules"
```

Pattern: `/^(I |we )*read more of "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-read-more-of

### Then I should be viewing the "Joomla" article

Assert the article currently open has (or does not have) the given title. Joomla renders the title as the page `h1` for a standalone article, but as `.page-header h2` for an item in a blog or category view (where `h1` is the page heading), so both headings are checked.

```gherkin
Then I should be viewing the "Joomla" article
Then I should be viewing the "Love" article
And I should not be viewing the "Millions" article
Then we should be viewing the "Welcome to your blog" article
And should be viewing the "Your Template" article
```

Pattern: `/^(I |we )*should( not)* be viewing the "([^"]*)?" article$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-i-should-be-viewing-the-article

### Then the breadcrumb should show "Home > Blog"

Assert the breadcrumb trail equals the given "Home > Section > Page" path. The segments are compared in order after trimming space.

```gherkin
Then the breadcrumb should show "Home > Blog"
And the breadcrumb should show "Home > Sample Layouts > Articles > Joomla"
Then the breadcrumb should show "Home"
And breadcrumb should show "Home > Help"
Then the breadcrumb should show "Home > Sample Layouts > Articles > Love"
```

Pattern: `/^(the )*breadcrumb should show "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-the-breadcrumb-should-show

### Given I am on the login page

Open one of the core pages of the site by its name: the login page, the password reset page, the username reminder, the profile of the logged in user, or the Smart Search page.

```gherkin
Given I am on the login page
Given I am on the search page
Given we are on the password reset page
Given I am on the username reminder page
Given we are on the profile page
```

Pattern: `/^(I am |we are )*on the (login|sign-in|password reset|reset password|username reminder|profile|search|smart search) page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/given-i-am-on-the-login-page

### Then I should see the login form

Assert the form of a core page is (or is not) showing: the login form (the login page or a login module), the password reset form, the username reminder form or the Smart Search form.

```gherkin
Then I should see the login form
Then I should not see the login form
Then we should see the password reset form
And I should see the username reminder form
Then I should see the search form
```

Pattern: `/^(I |we )*should( not)* see the (login|password reset|username reminder|search) form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-i-should-see-the-login-form

### Then I should see a success message "Article saved."

Assert a system message (`joomla-alert`) is (or is not) showing, optionally of one type (success, info, notice, warning or error) and containing some text. The messages are the same on the site and in the administrator.

```gherkin
Then I should see a success message "Article saved."
Then I should see an error message "Save failed"
Then we should see a warning message "Username and password do not match"
And I should not see an info message
Then I should see the system message "saved"
```

Pattern: `/^(I |we )*should( not)* see (?:a|an|the) (?:(success|info|notice|warning|error) )?(?:system )?message(?: "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-i-should-see-a-success-message

### Then I should see no system messages

Assert the page shows no system message at all (or, with "not", at least one), whatever its type.

```gherkin
Then I should see no system messages
Then we should see no system messages
And I should see no system messages
Then should see no system messages
And we should see no system messages
```

Pattern: `/^(I |we )*should see no system messages$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-i-should-see-no-system-messages

### When I search the site for "template"

Submit the Smart Search form (`com_finder`) with the given search term, through whichever search box is visible: the search module of the page or the form of the search page.

```gherkin
When I search the site for "template"
When I search the site for "template"
When we search the site for "articles"
And I search the site for "blog"
When search the site for "modules"
```

Pattern: `/^(I |we )*search the site for "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-search-the-site-for

### When I search the site for a word from the first article

Search for a word taken from the first article title on the current page, so the search matches content the site really has without naming an article in the feature file. The word is kept for "I should see that word in the search results".

```gherkin
When I search the site for a word from the first article
When we search the site for a word from the first article
And I search the site for a word from the first article
When search the site for a word from the first article
And we search the site for a word from the first article
```

Pattern: `/^(I |we )*search the site for a word from the first article$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-search-the-site-for-a-word-from-the-first-article

### Then I should see that word in the search results

Assert the Smart Search result list holds (or does not hold) an entry that contains the word the step "search the site for a word from the first article" searched for. The words are matched in the entries of the list, not in the sentence that repeats the search term, so a search without results cannot pass.

```gherkin
Then I should see that word in the search results
And we should see that word in the search results
Then should see that word in the search results
Then I should not see that word in the search results
And we should not see that word in the search results
```

Pattern: `/^(I |we )*should( not)* see that word in the search results$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-i-should-see-that-word-in-the-search-results

### Then I should see no search results

Assert the Smart Search answered without any result: Joomla replaces the result list with its "No Results Found" block.

```gherkin
Then I should see no search results
And we should see no search results
Then should see no search results
And I should see no search results
Then we should see no search results
```

Pattern: `/^(I |we )*should see no search results$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-i-should-see-no-search-results

### Then I should see "Your Template" in the search results

Assert an entry of the Smart Search result list contains (or does not contain) the given text. The text is matched in the entries of the list (title, description, type, author, category), not in the sentence that repeats the search term.

```gherkin
Then I should see "Your Template" in the search results
And I should see "Template positions" in the search results
Then I should not see "Checkout" in the search results
And we should see "Blog" in the search results
Then should see "Welcome" in the search results
```

Pattern: `/^(I |we )*should( not)* see "([^"]*)?" in the search results$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-i-should-see-in-the-search-results

### Then I should see at least 1 search result

Assert the Smart Search result page lists (or, with "at least", lists at least) a number of results on the page.

```gherkin
Then I should see at least 1 search result
Then I should see at least 5 search results
Then we should see 12 search results
And I should see 1 search result
Then should see at least 2 search results
```

Pattern: `/^(I |we )*should see( at least)* (\d+) search results?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-i-should-see-at-least-1-search-result

### When I open the search result "Your Template"

Open an entry of the Smart Search result list: the one with the given title, or the first one.

```gherkin
When I open the search result "Your Template"
When I open the first search result
When we open the search result "Your Modules"
And we open the first search result
When open the search result "Typography"
```

Pattern: `/^(I |we )*open (?:the search result "([^"]*)"|the first search result)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-open-the-search-result

### Then I should be on the 404 page

Assert the page is (or is not) Joomla's answer to a missing page (404) or a refused one (403). The response status of the navigation must match, and the page must say so in one of the ways Joomla does: the error template of the site (`body.error_site`), the error template of the administrator (the error code in a badge), or, for a 403 that a component answers inside the normal template, the error message "You don't have permission to access this".

```gherkin
Then I should be on the 404 page
Then I should be on the page not found page
Then we should be on the 403 page
And I should not be on the 404 page
Then I should be on the access denied page
```

Pattern: `/^(I |we )*should( not)* be on the (404|page not found|403|access denied) page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-i-should-be-on-the-404-page

### Then the page generator should contain "Joomla"

Assert what the page's generator meta tag says: the whole content ("be"), its start ("start with") or a part of it ("contain"), without regard to case. The name of the generator is a value of the step.

```gherkin
Then the page generator should contain "Joomla"
Then the page generator should start with "Joomla!"
And the page generator should be "Joomla! - Open Source Content Management"
Then the page generator should not contain "Example"
And page generator should contain "Joomla"
```

Pattern: `/^(?:the )?page generator should( not)* (be|start with|contain) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-the-page-generator-should-contain

### Then I should see the "Popular Tags" module

Assert a module with the given title is (or is not) on the page. The title is the one the template shows above the module (`.card-header`, or `.module-title`), so the module must have its title shown.

```gherkin
Then I should see the "Popular Tags" module
Then I should see the "Latest Articles" module
Then we should not see the "Login Form" module
And I should see the "Who's Online" module
Then should see the "Main Menu" module
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)?" module$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-i-should-see-the-module

### Then I should see the language switcher

Assert the language switcher module (`.mod-languages`) is (or is not) on the page. It shows only on a multilingual site: the Language Filter plugin, at least two content languages and a published Language Switcher module.

```gherkin
Then I should see the language switcher
Then I should not see the language switcher
Then we should see the language switcher
And I should not see the language switcher
Then should see the language switcher
```

Pattern: `/^(I |we )*should( not)* see the language switcher$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/then-i-should-see-the-language-switcher

### When I switch the site language to "Français"

Switch the site language with the language switcher, by the name the switcher shows: the text of a link, or the title of its flag. When the switcher is a dropdown, the step opens it first.

```gherkin
When I switch the site language to "Français"
When I switch the site language to "English (United Kingdom)"
When we switch the site language to "Deutsch"
And I switch the site language to "Español"
When switch the site language to "Français (France)"
```

Pattern: `/^(I |we )*switch the site language to "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/joomla-step-definitions/when-i-switch-the-site-language-to
