# @webship-js/wordpress-steps

> Source: @webship-js/wordpress-steps 2.3.2 (npm, MIT), https://github.com/webship/wordpress-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then I should see the "At a Glance" dashboard widget
- Then the admin menu should list "Posts"
- Then the "Settings" admin submenu should list "Permalinks"
- When I click "Posts" in the admin menu
- When I click "Permalinks" under "Settings" in the admin menu
- Then the admin bar should list "Edit Post"
- When I click "Edit Post" in the admin bar
- Then I should see a success notice
- Then the "Hello Dolly" plugin should be installed
- When I activate the "Hello Dolly" plugin
- Then the "Twenty Twenty-Five" theme should be active
- Then the active theme should be a block theme
- When I save the settings
- Then the "Site Title" setting should be "My Site"
- When I change the "Site Title" setting to "My Site"
- When I restore the "Site Title" setting
- When I choose the "Post name" permalink structure
- When I restore the permalink structure
- Then the permalink structure should be "Post name"
- Then the site health test "Scheduled events are running" should pass
- Then the cron should respond
- Then the REST API should be available
- Then the REST route "/wp/v2/posts" should respond with status 200
- Then the REST route "/wp/v2/users/me" should require authentication
- Then the REST route "/wp/v2/posts?status=draft" should be refused
- Then the REST route "/wp/v2/posts" should list at least 1 item
- Then the REST route "/wp/v2/posts/1" should have "slug" equal to "hello-world"
- Then the site feed should be a valid RSS feed
- Then the site feed should list "Hello world!"
- Then the robots.txt file should be served
- Then robots.txt should disallow "/wp-admin/"
- Then robots.txt should list the sitemap
- Then the XML sitemap should be served
- When I submit the comment "Thank you for the article."
- Then I should see the comment "Thank you for the article."
- Then the comment "Thank you for the article." should be awaiting moderation
- When I approve the comment "Thank you for the article."
- Then the comment "Thank you for the article." should be pending
- Given I am on the new post screen
- When I open the post "Hello world!" in the editor
- When I set the post title to "A new post"
- When I write "Hello from the test." in the post content
- When I publish the post
- When I update the post
- When I save the post as a draft
- When I submit the post for review
- When I move the post to the trash
- Then the editor should offer "Publish"
- Then the post should be published in the editor
- Then I should see the editor notice "Post published."
- When I view the post
- Then the posts list should include "Hello world!"
- Then the post "Hello world!" should be published
- When I move the post "Review post" to the trash from the list
- When I restore the post "Review post" from the trash
- When I delete the post "Review post" permanently
- When I add the category "Reports"
- Then the category "Reports" should exist
- When I delete the category "Reports"
- When I file the post under the category "Reports"
- When I tag the post with "webship"
- Then the post should be in the category "Reports"
- When I upload the media file "webshipco.png"
- Then the media library should list "webshipco"
- When I delete the media file "webshipco" permanently
- Given I am a logged in user with the "admin" user
- When I log in as "admin" with password "secret"
- When I log in as the "admin" user with password "not-the-password"
- Given I am on the login page
- Then I should see the login form
- Then I should see a login error
- Then I should see a login message
- Given I am on the lost password page
- When I request a password reset for the "subscriber" user
- Given I am not logged in
- When I log out
- Then I should be logged in
- Then my account should have the "editor" role
- Then the admin bar should show the account "webmaster"
- Given I am on the "Plugins" admin screen
- Then I should be on the "Dashboard" admin screen
- Then I should be on the login page
- Then I should see the access denied screen
- Then the page should return HTTP status 200
- Then the navigation menu should list "Sample Page"
- When I open the navigation menu
- When I click "Sample Page" in the navigation menu
- Then I should see the "Search" block
- Then I should see the header template part
- Then the page should advertise the REST API
- Then the page should link to the site feed
- Then I should see the site title
- Then I should see the admin bar
- Then I should see the comment form
- Given I am on a page
- Given I am on a post
- Given I am on a category archive
- Then I should see the post title
- Then I should see post entries
- When I search the site for "hello world"
- When I search the site for existing content
- Then I should see the search form
- When I use the search form to search for "hello"
- Then I should see search results for "hello world"
- Then I should see no search results for "qzxjvwk"
- Then the search results should include "Hello world!"

WordPress step definitions for webship-js (Playwright and Cucumber): sessions and roles, the administration area, the block editor, comments, search, the REST API, feeds and accessibility.

- Install: `npm install --save-dev @webship-js/wordpress-steps`
- npm: https://www.npmjs.com/package/@webship-js/wordpress-steps
- Source: https://github.com/webship/wordpress-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions
- Load it: add `'node_modules/@webship-js/wordpress-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (106)

### Then I should see the "At a Glance" dashboard widget

Assert a dashboard widget is on the Dashboard, by its title: "At a Glance", "Activity", "Quick Draft", "Site Health Status", "WordPress Events and News". The Dashboard must be open: it is where a role lands after login.

```gherkin
Then I should see the "At a Glance" dashboard widget
And we should see the "Activity" dashboard widget
Then I should not see the "Quick Draft" dashboard widget
And I should see the "Site Health Status" dashboard widget
But we should not see the "Plugins" dashboard widget
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)" dashboard widget$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-i-should-see-the-dashboard-widget

### Then the admin menu should list "Posts"

Assert the admin menu has, or does not have, a top-level entry. The match is a substring of the label, so a count bubble ("Plugins 2") does not matter. The menu shows what the role may use.

```gherkin
Then the admin menu should list "Posts"
And the admin menu should list "Plugins"
Then the admin menu should not list "Plugins"
And the admin menu should not list "Users"
Then the admin menu should list "Settings"
```

Pattern: `/^the admin menu should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-admin-menu-should-list

### Then the "Settings" admin submenu should list "Permalinks"

Assert a submenu has, or does not have, an entry: the links under a top-level item such as Settings (General, Writing, Reading, Discussion, Media, Permalinks, Privacy) or Posts (All Posts, Add Post, Categories, Tags).

```gherkin
Then the "Settings" admin submenu should list "Permalinks"
And the "Posts" admin submenu should list "Categories"
Then the "Tools" admin submenu should list "Site Health"
And the "Settings" admin submenu should not list "Hello"
Then the "Users" admin submenu should list "Profile"
```

Pattern: `/^the "([^"]*)" admin submenu should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-admin-submenu-should-list

### When I click "Posts" in the admin menu

Follow a top-level entry of the admin menu.

```gherkin
When I click "Posts" in the admin menu
When we click "Plugins" in the admin menu
And I click "Media" in the admin menu
When I click "Users" in the admin menu
And we click "Settings" in the admin menu
```

Pattern: `/^(I |we )*click "([^"]*)" in the admin menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-click-in-the-admin-menu

### When I click "Permalinks" under "Settings" in the admin menu

Follow a submenu entry of the admin menu: the menu is opened by pointing at its top-level entry, as a user does.

```gherkin
When I click "Permalinks" under "Settings" in the admin menu
When we click "Categories" under "Posts" in the admin menu
And I click "Site Health" under "Tools" in the admin menu
When I click "Add Post" under "Posts" in the admin menu
And we click "Profile" under "Users" in the admin menu
```

Pattern: `/^(I |we )*click "([^"]*)" under "([^"]*)" in the admin menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-click-under-in-the-admin-menu

### Then the admin bar should list "Edit Post"

Assert the admin bar, the toolbar on top of the site and of the dashboard, has, or does not have, an item. For a visitor who may edit, it offers "Edit Post" or "Edit Page" on the entry being viewed.

```gherkin
Then the admin bar should list "Edit Post"
And the admin bar should list "New"
Then the admin bar should not list "Edit Page"
And the admin bar should list "Dashboard"
Then the admin bar should not list "Customize"
```

Pattern: `/^the admin bar should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-admin-bar-should-list

### When I click "Edit Post" in the admin bar

Follow an item of the admin bar, for example "Edit Post".

```gherkin
When I click "Edit Post" in the admin bar
When we click "Dashboard" in the admin bar
And I click "Visit Site" in the admin bar
When I click "Edit Page" in the admin bar
And we click "Edit Site" in the admin bar
```

Pattern: `/^(I |we )*click "([^"]*)" in the admin bar$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-click-in-the-admin-bar

### Then I should see a success notice

Assert the screen shows, or does not show, an administration notice of a kind, optionally containing a text. Notices are what a screen answers after an action: "Settings saved.", "Plugin activated.", "1 post moved to the Trash.". The kinds are success, error, warning and info.

```gherkin
Then I should see a success notice
And we should see a success notice "Settings saved."
Then I should see an error notice "could not"
And I should not see an error notice
But we should not see a warning notice "Update"
```

Pattern: `/^(I |we )*should( not)* see an? (success|error|warning|info) notice(?: "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-i-should-see-a-success-notice

### Then the "Hello Dolly" plugin should be installed

Assert a plugin is installed, active or inactive, as the Plugins screen lists it. The plugin is named as the screen shows it.

```gherkin
Then the "Hello Dolly" plugin should be installed
And the "Akismet Anti-spam: Spam Protection" plugin should be inactive
Then the "Hello Dolly" plugin should be active
And the "Some Plugin" plugin should not be installed
Then the "Hello Dolly" plugin should not be active
```

Pattern: `/^the "([^"]*)" plugin should( not)* be (installed|active|inactive)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-plugin-should-be-installed

### When I activate the "Hello Dolly" plugin

Activate or deactivate a plugin on the Plugins screen, with its row action. WordPress answers with the notice "Plugin activated." or "Plugin deactivated."

```gherkin
When I activate the "Hello Dolly" plugin
When we deactivate the "Hello Dolly" plugin
And I activate the "Akismet Anti-spam: Spam Protection" plugin
When I deactivate the "Akismet Anti-spam: Spam Protection" plugin
And we activate the "Hello Dolly" plugin
```

Pattern: `/^(I |we )*(activate|deactivate) the "([^"]*)" plugin$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-activate-the-plugin

### Then the "Twenty Twenty-Five" theme should be active

Assert a theme is installed, or is the active theme, as the Themes screen lists it. The theme is named as the screen shows it.

```gherkin
Then the "Twenty Twenty-Five" theme should be active
And the "Twenty Twenty-Four" theme should be installed
Then the "Twenty Twenty-Four" theme should not be active
And the "Some Theme" theme should not be installed
Then the "Twenty Twenty-Five" theme should be installed
```

Pattern: `/^the "([^"]*)" theme should( not)* be (installed|active)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-theme-should-be-active

### Then the active theme should be a block theme

Assert the active theme is a block theme (with the Site Editor and block templates) or a classic theme (with PHP templates, widget areas and menus). It asks the REST API, as an administrator. It tells which screens exist: Appearance > Editor and Navigation for a block theme, Widgets and Menus for a classic theme.

```gherkin
Then the active theme should be a block theme
And the active theme should be a block theme
Then the active theme should not be a classic theme
And the active theme should be a classic theme
Then the active theme should not be a block theme
```

Pattern: `/^the active theme should( not)* be a (block|classic) theme$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-active-theme-should-be-a-block-theme

### When I save the settings

Save the settings form of the screen that is open, with its "Save Changes" button, and wait for WordPress's answer: the notice "Settings saved." or "Permalink structure updated." It fails with the error notice when WordPress shows one.

```gherkin
When I save the settings
When we save the settings
And I save the settings
When we save the changes
And I save the changes
```

Pattern: `/^(I |we )*save the (?:settings|changes)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-save-the-settings

### Then the "Site Title" setting should be "My Site"

Assert a field on the open settings screen holds a value, by its label: "Site Title", "Tagline", "Administration Email Address", "New User Default Role" and the others of Settings > General, Reading and Discussion.

```gherkin
Then the "Site Title" setting should be "My Site"
And the "Tagline" setting should be "Just another site"
Then the "Site Title" setting should not be "Other"
And the "New User Default Role" setting should be "subscriber"
Then the "Tagline" setting should not be "Old tagline"
```

Pattern: `/^the "([^"]*)" setting should( not)* be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-setting-should-be

### When I change the "Site Title" setting to "My Site"

Change a setting on the open settings screen, by its label, without saving. Follow it with "I save the settings". A select takes the option's value or its text.

```gherkin
When I change the "Site Title" setting to "My Site"
When we change the "Tagline" setting to "A new tagline"
And I change the "Site Title" setting to "Webship"
When I change the "New User Default Role" setting to "Subscriber"
And we change the "Tagline" setting to ""
```

Pattern: `/^(I |we )*change the "([^"]*)" setting to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-change-the-setting-to

### When I restore the "Site Title" setting

Put a setting back to the value it had before the first "I change the ... setting to ..." of the scenario, on the screen that is open. Follow it with "I save the settings". Use it at the end of a scenario that changed a setting, so the site is left as it was found.

```gherkin
When I restore the "Site Title" setting
When we restore the "Tagline" setting
And I restore the "Site Title" setting
When I restore the "New User Default Role" setting
And we restore the "Tagline" setting
```

Pattern: `/^(I |we )*restore the "([^"]*)" setting$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-restore-the-setting

### When I choose the "Post name" permalink structure

Choose a permalink structure on Settings > Permalinks, by the name the screen gives it: Plain, Day and name, Month and name, Numeric, Post name. Follow it with "I save the settings". The structure before the change is remembered for "I restore the permalink structure".

```gherkin
When I choose the "Post name" permalink structure
When we choose the "Day and name" permalink structure
And I choose the "Plain" permalink structure
When I choose the "Numeric" permalink structure
And we choose the "Month and name" permalink structure
```

Pattern: `/^(I |we )*choose the "([^"]*)" permalink structure$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-choose-the-permalink-structure

### When I restore the permalink structure

Restore the permalink structure that was selected before the last "I choose the ... permalink structure", and save it. Use it at the end of a scenario that changed it.

```gherkin
When I restore the permalink structure
When we restore the permalink structure
And I restore the permalink structure
Then we restore the permalink structure
And we restore the permalink structure
```

Pattern: `/^(I |we )*restore the permalink structure$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-restore-the-permalink-structure

### Then the permalink structure should be "Post name"

Assert the permalink structure selected on Settings > Permalinks, by its name.

```gherkin
Then the permalink structure should be "Post name"
And the permalink structure should be "Day and name"
Then the permalink structure should not be "Plain"
And the permalink structure should not be "Numeric"
Then the permalink structure should be "Month and name"
```

Pattern: `/^the permalink structure should( not)* be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-permalink-structure-should-be

### Then the site health test "Scheduled events are running" should pass

Assert a Site Health test has a result, by the title the screen gives it: passed, recommended (should be improved) or critical. Site Health runs its tests in the page, so the step waits for them. The Site Health screen must be open. Tests that matter for operation include "Scheduled events are running" (cron), "The REST API is available", "Your site can perform loopback requests" and "Your website is using an active HTTPS connection".

```gherkin
Then the site health test "Scheduled events are running" should pass
And the site health test "The REST API is available" should pass
Then the site health test "You should remove inactive plugins" should be recommended
And the site health test "Your site is set to display errors to site visitors" should be critical
Then the site health test "Search engine indexing is enabled." should pass
```

Pattern: `/^the site health test "([^"]*)" should (pass|be recommended|be critical)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-site-health-test-should-pass

### Then the cron should respond

Assert the WordPress cron endpoint, `wp-cron.php`, answers without error. It runs the scheduled events that are due, so a fatal error in a plugin's event shows here. A site that runs cron from the system still answers.

```gherkin
Then the cron should respond
And the cron should respond
Then the scheduled tasks should respond
And the cron should respond
Then the cron should respond without errors
```

Pattern: `/^the (?:scheduled tasks|cron) should respond(?: without errors)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-cron-should-respond

### Then the REST API should be available

Assert the REST API is available at `/wp-json/` and serves the core namespace `wp/v2`. It is what the block editor and every headless client depend on.

```gherkin
Then the REST API should be available
And the REST API should be available
Then the REST API should not be available
And the REST API should not be available
But the REST API should be available
```

Pattern: `/^the REST API should( not)* be available$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-rest-api-should-be-available

### Then the REST route "/wp/v2/posts" should respond with status 200

Assert a REST route answers with a status code. The route is the part after `/wp-json`, with its query string, and the request is made as the logged-in user, or as a visitor.

```gherkin
Then the REST route "/wp/v2/posts" should respond with status 200
And the REST route "/wp/v2/pages?per_page=1" should respond with status 200
Then the REST route "/wp/v2/posts/999999999" should respond with status 404
And the REST route "/wp/v2/users/me" should respond with status 401
Then the REST route "/wp/v2/settings" should respond with status 401
```

Pattern: `/^the REST route "([^"]*)" should respond with status (\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-rest-route-should-respond-with-status-200

### Then the REST route "/wp/v2/users/me" should require authentication

Assert a REST route asks for authentication, or does not: it answers a visitor with 401 (or 403) when it does. It is the check that private routes, such as the current user and the settings, stay private.

```gherkin
Then the REST route "/wp/v2/users/me" should require authentication
And the REST route "/wp/v2/settings" should require authentication
Then the REST route "/wp/v2/posts" should not require authentication
And the REST route "/wp/v2/posts?status=draft" should require authentication
But the REST route "/wp/v2/pages" should not require authentication
```

Pattern: `/^the REST route "([^"]*)" should( not)* require authentication$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-rest-route-should-require-authentication

### Then the REST route "/wp/v2/posts?status=draft" should be refused

Assert a REST route is refused to the session: it answers 400, 401 or 403. WordPress answers 401 when a login would help, 403 when the account lacks the capability and 400 when a parameter is not allowed for the account, as for `status=draft` asked by a visitor. Use it for content a visitor must not be given.

```gherkin
Then the REST route "/wp/v2/posts?status=draft" should be refused
And the REST route "/wp/v2/posts?status=private" should be refused
Then the REST route "/wp/v2/users/me" should be refused
And the REST route "/wp/v2/settings" should not be refused
But the REST route "/wp/v2/posts" should not be refused
```

Pattern: `/^the REST route "([^"]*)" should( not)* be refused$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-rest-route-should-be-refused

### Then the REST route "/wp/v2/posts" should list at least 1 item

Assert a REST route lists at least a number of items. The route must answer with a JSON list, as `/wp/v2/posts`, `/wp/v2/pages` and `/wp/v2/categories` do.

```gherkin
Then the REST route "/wp/v2/posts" should list at least 1 item
And the REST route "/wp/v2/pages" should list at least 1 item
Then the REST route "/wp/v2/categories" should list at least 1 items
And the REST route "/wp/v2/posts?search=hello" should list at least 1 item
Then the REST route "/wp/v2/tags" should list at least 0 items
```

Pattern: `/^the REST route "([^"]*)" should list at least (\d+) items?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-rest-route-should-list-at-least-1-item

### Then the REST route "/wp/v2/posts/1" should have "slug" equal to "hello-world"

Assert a value in the JSON a REST route returns, by its path: `slug`, `title.rendered`, `status`, or `0.slug` for the first item of a list.

```gherkin
Then the REST route "/wp/v2/posts/1" should have "slug" equal to "hello-world"
And the REST route "/wp/v2/posts/1" should have "status" equal to "publish"
Then the REST route "/wp/v2/posts/1" should have "title.rendered" equal to "Hello world!"
And the REST route "/wp/v2/posts?per_page=1" should have "0.type" equal to "post"
Then the REST route "/wp/v2/users/me" should have "slug" equal to "admin"
```

Pattern: `/^the REST route "([^"]*)" should have "([^"]*)" equal to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-rest-route-should-have-equal-to

### Then the site feed should be a valid RSS feed

Assert a feed is valid RSS or Atom: the site feed, the comments feed or a feed at a path, such as a category feed, an author feed or the Atom feed at `/feed/atom/`. It checks the status, the XML content type, the root element of the format (`rss` with a `channel`, or `feed` in the Atom namespace) and the feed title, and optionally that the feed has at least a number of items.

```gherkin
Then the site feed should be a valid RSS feed
And the comments feed should be a valid RSS feed
Then the feed "/category/uncategorized/feed/" should be a valid RSS feed
And the site feed should be a valid RSS feed with at least 1 item
Then the feed "/feed/atom/" should be a valid Atom feed with at least 1 item
```

Pattern: `/^the (?:(site|comments) feed|feed "([^"]*)") should be a valid (RSS|Atom) feed(?: with at least (\d+) items?)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-site-feed-should-be-a-valid-rss-feed

### Then the site feed should list "Hello world!"

Assert the site feed lists an entry by its title, or does not.

```gherkin
Then the site feed should list "Hello world!"
And the site feed should list "Sample"
Then the site feed should not list "Privacy Policy"
And the comments feed should not list "Secret"
Then the comments feed should list "WordPress Commenter"
```

Pattern: `/^the (site|comments) feed should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-site-feed-should-list

### Then the robots.txt file should be served

Assert the site serves `robots.txt` as plain text. WordPress generates a virtual one when no file exists. A web server that does not hand the request to WordPress, such as the stock DDEV nginx configuration, answers 404.

```gherkin
Then the robots.txt file should be served
And the robots.txt file should be served
Then robots.txt should be served
And robots.txt should be served
But the robots.txt file should be served
```

Pattern: `/^(?:the )?robots\.txt(?: file)? should be served$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-robots-txt-file-should-be-served

### Then robots.txt should disallow "/wp-admin/"

Assert `robots.txt` disallows, or allows, a path. The path is matched as a `Disallow` rule: `/wp-admin/` is the rule WordPress writes for the administration area.

```gherkin
Then robots.txt should disallow "/wp-admin/"
And robots.txt should not disallow "/"
Then the robots.txt file should disallow "/wp-admin/"
And the robots.txt file should not disallow "/wp-content/uploads/"
But robots.txt should not disallow "/feed/"
```

Pattern: `/^(?:the )?robots\.txt(?: file)? should( not)* disallow "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-robots-txt-should-disallow

### Then robots.txt should list the sitemap

Assert `robots.txt` points to the XML sitemap with a `Sitemap` line.

```gherkin
Then robots.txt should list the sitemap
And robots.txt should list the sitemap
Then the robots.txt file should list the sitemap
And the robots.txt file should list the sitemap
But robots.txt should not list the sitemap
```

Pattern: `/^(?:the )?robots\.txt(?: file)? should( not)* list the sitemap$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-robots-txt-should-list-the-sitemap

### Then the XML sitemap should be served

Assert the XML sitemap is served at `/wp-sitemap.xml`, the index core generates, and optionally that it lists a kind of sitemap or a URL part.

```gherkin
Then the XML sitemap should be served
And the XML sitemap should be served
Then the XML sitemap should list "wp-sitemap-posts-post-1.xml"
And the XML sitemap should list "wp-sitemap-posts-page-1.xml"
Then the XML sitemap should list "wp-sitemap-users-1.xml"
```

Pattern: `/^the XML sitemap should (?:be served|list "([^"]*)")$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-xml-sitemap-should-be-served

### When I submit the comment "Thank you for the article."

Submit a comment on the post that is open, through its comment form. A visitor gives a name and an email, which default to a test commenter; a logged-in user does not. The step fails with WordPress's own message when it refuses the comment (a duplicate, comments too fast, comments closed).

```gherkin
When I submit the comment "Thank you for the article."
When we submit the comment "A question about the page."
And I submit the comment "Good point." as "Visitor" with the email "subscriber@example.com"
When I submit the comment "Hello." as "Reader" with the email "info@webship.co"
And we submit the comment "Second thoughts."
```

Pattern: `/^(I |we )*submit the comment "([^"]*)"(?: as "([^"]*)" with the email "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-submit-the-comment

### Then I should see the comment "Thank you for the article."

Assert the post on screen lists a comment, by its text. A comment held for moderation is listed only to the visitor who sent it, with a note, on the address WordPress returns after sending.

```gherkin
Then I should see the comment "Thank you for the article."
And we should see the comment "A question about the page."
Then I should not see the comment "Held back."
And I should not see the comment "Spam text."
Then we should see the comment "Good point."
```

Pattern: `/^(I |we )*should( not)* see the comment "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-i-should-see-the-comment

### Then the comment "Thank you for the article." should be awaiting moderation

Assert a comment on the post that is open is shown as awaiting moderation: WordPress returns the sender to the post with a preview and the note "Your comment is awaiting moderation."

```gherkin
Then the comment "Thank you for the article." should be awaiting moderation
And the comment "A question about the page." should be awaiting moderation
Then the comment "Published right away." should not be awaiting moderation
And the comment "Good point." should not be awaiting moderation
Then the comment "Held back." should be awaiting moderation
```

Pattern: `/^the comment "([^"]*)" should( not)* be awaiting moderation$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-comment-should-be-awaiting-moderation

### When I approve the comment "Thank you for the article."

Moderate a comment on the Comments screen, by its text, with the row action: approve, unapprove, trash, spam, restore (from the trash) or delete (from the trash or the spam view, for good). The screen updates the row without leaving the page.

```gherkin
When I approve the comment "Thank you for the article."
When we unapprove the comment "Good point."
And I trash the comment "Spam text."
When I restore the comment "Spam text."
And we delete the comment "Spam text." permanently
```

Pattern: `/^(I |we )*(approve|unapprove|trash|spam|restore|delete) the comment "([^"]*)"(?: permanently)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-approve-the-comment

### Then the comment "Thank you for the article." should be pending

Assert a comment is in a status on the Comments screen, by its text: pending, approved, spam or in the trash.

```gherkin
Then the comment "Thank you for the article." should be pending
And the comment "Good point." should be approved
Then the comment "Spam text." should be in the trash
And the comment "Held back." should not be approved
Then the comment "Buy now." should be spam
```

Pattern: `/^the comment "([^"]*)" should( not)* be (pending|approved|spam|in the trash)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-comment-should-be-pending

### Given I am on the new post screen

Open the block editor on a new post or page.

```gherkin
Given I am on the new post screen
Given we are on the new page screen
When I go to the new post screen
And I am on the new page screen
When we go to the new page screen
```

Pattern: `/^(?:(?:I am |we are )*on|(?:I |we )*go to) the new (post|page) screen$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/given-i-am-on-the-new-post-screen

### When I open the post "Hello world!" in the editor

Open an existing post or page in the block editor, found by its title in the list. Drafts and pending entries are found too.

```gherkin
When I open the post "Hello world!" in the editor
When we open the page "Sample Page" in the editor
And I open the post "My draft" in the editor
When I open the page "About" in the editor
And we open the post "News" in the editor
```

Pattern: `/^(I |we )*open the (post|page) "([^"]*)" in the editor$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-open-the-post-in-the-editor

### When I set the post title to "A new post"

Set the title of the post or page in the editor.

```gherkin
When I set the post title to "A new post"
When we set the page title to "About us"
And I set the post title to "Edited title"
When I set the page title to "Contact"
And we set the post title to "News"
```

Pattern: `/^(I |we )*set the (post|page) title to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-set-the-post-title-to

### When I write "Hello from the test." in the post content

Write a paragraph at the end of the content in the editor, by typing, as an author does.

```gherkin
When I write "Hello from the test." in the post content
When we write "About this site." in the page content
And I write "A second paragraph." in the post content
When I write "Contact us by mail." in the page content
And we write "The end." in the post content
```

Pattern: `/^(I |we )*write "([^"]*)" in the (post|page) content$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-write-in-the-post-content

### When I publish the post

Publish the post or page in the editor: the Publish button and, when WordPress asks, the confirmation of its pre-publish panel. It waits until the status is "publish".

```gherkin
When I publish the post
When we publish the page
And I publish the post
When I publish the page
And we publish the post
```

Pattern: `/^(I |we )*publish the (post|page)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-publish-the-post

### When I update the post

Update a published post or page in the editor, with the Save (or Update) button, and wait for the save.

```gherkin
When I update the post
When we update the page
And I update the post
When I update the page
And we update the post
```

Pattern: `/^(I |we )*update the (post|page)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-update-the-post

### When I save the post as a draft

Save the post or page as a draft, with the editor's "Save draft" button.

```gherkin
When I save the post as a draft
When we save the page as a draft
And I save the post as a draft
When I save the page as a draft
And we save the post as a draft
```

Pattern: `/^(I |we )*save the (post|page) as a draft$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-save-the-post-as-a-draft

### When I submit the post for review

Submit the post or page for review, the Submit for Review button a contributor has in place of Publish. The status becomes "pending".

```gherkin
When I submit the post for review
When we submit the page for review
And I submit the post for review
When I submit the page for review
And we submit the post for review
```

Pattern: `/^(I |we )*submit the (post|page) for review$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-submit-the-post-for-review

### When I move the post to the trash

Move the post or page that is open in the editor to the trash: the "Move to trash" button of the sidebar and its confirmation. WordPress returns to the list with a notice.

```gherkin
When I move the post to the trash
When we move the page to the trash
And I move the post to the trash
When I move the page to the trash
And we move the post to the trash
```

Pattern: `/^(I |we )*move the (post|page) to the trash$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-move-the-post-to-the-trash

### Then the editor should offer "Publish"

Assert the main button of the editor header offers an action, by its label: "Publish" for an editor or an author, "Submit for Review" for a contributor, "Save" or "Update" for an entry that is published already.

```gherkin
Then the editor should offer "Publish"
And the editor should offer "Submit for Review"
Then the editor should not offer "Publish"
And the editor should not offer "Submit for Review"
Then the editor should offer "Save"
```

Pattern: `/^the editor should( not)* offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-editor-should-offer

### Then the post should be published in the editor

Assert the status of the entry in the editor, as saved: published, a draft, pending review or scheduled.

```gherkin
Then the post should be published in the editor
And the page should be a draft in the editor
Then the post should be pending review in the editor
And the post should not be published in the editor
Then the page should be scheduled in the editor
```

Pattern: `/^the (post|page) should( not)* be (published|a draft|pending review|scheduled) in the editor$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-post-should-be-published-in-the-editor

### Then I should see the editor notice "Post published."

Assert the editor shows a notice (a snackbar) such as "Post published.", "Post updated." or "Draft saved.", or showed it when the last save of the editor finished: a snackbar goes after a few seconds, which can be sooner than the step that follows the save reads it. The negative form fails on a notice that is shown or that the last save showed.

```gherkin
Then I should see the editor notice "Post published."
And we should see the editor notice "Post updated."
Then I should see the editor notice "Page published."
And I should not see the editor notice "Post updated."
Then we should see the editor notice "Draft saved."
```

Pattern: `/^(I |we )*should( not)* see the editor notice "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-i-should-see-the-editor-notice

### When I view the post

Open the post or page that was last saved in the editor, on the public site, through its `?p=` address (which follows the permalink).

```gherkin
When I view the post
When we view the page
And I view the post
When I view the page
And we view the post
```

Pattern: `/^(I |we )*view the (post|page)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-view-the-post

### Then the posts list should include "Hello world!"

Assert the list of posts or pages shows an entry, by its title, in any state except the trash.

```gherkin
Then the posts list should include "Hello world!"
And the pages list should include "Sample Page"
Then the posts list should not include "Some old title"
And the pages list should not include "No such page"
Then the posts list should include "My draft"
```

Pattern: `/^the (post|page)s list should( not)* include "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-posts-list-should-include

### Then the post "Hello world!" should be published

Assert the status of an entry, by its title, as the list's status views show it: published, a draft, pending review, scheduled, private or in the trash.

```gherkin
Then the post "Hello world!" should be published
And the page "My page" should be a draft
Then the post "Old news" should be in the trash
And the post "Awaiting" should be pending review
Then the post "Hello world!" should not be in the trash
```

Pattern: `/^the (post|page) "([^"]*)" should( not)* be (published|a draft|pending review|scheduled|private|in the trash)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-post-should-be-published

### When I move the post "Review post" to the trash from the list

Move an entry to the trash from the list, by its title.

```gherkin
When I move the post "Review post" to the trash from the list
When we move the page "Old page" to the trash from the list
And I move the post "Draft one" to the trash from the list
When I move the page "About" to the trash from the list
And we move the post "News" to the trash from the list
```

Pattern: `/^(I |we )*move the (post|page) "([^"]*)" to the trash from the list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-move-the-post-to-the-trash-from-the-list

### When I restore the post "Review post" from the trash

Restore an entry from the trash, by its title.

```gherkin
When I restore the post "Review post" from the trash
When we restore the page "Old page" from the trash
And I restore the post "Draft one" from the trash
When I restore the page "About" from the trash
And we restore the post "News" from the trash
```

Pattern: `/^(I |we )*restore the (post|page) "([^"]*)" from the trash$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-restore-the-post-from-the-trash

### When I delete the post "Review post" permanently

Delete an entry from the trash for good, by its title. The entry must be in the trash already. Use it at the end of a scenario that created content.

```gherkin
When I delete the post "Review post" permanently
When we delete the page "Old page" permanently
And I delete the post "Draft one" permanently
When I delete the page "About" permanently
And we delete the post "News" permanently
```

Pattern: `/^(I |we )*delete the (post|page) "([^"]*)" permanently$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-delete-the-post-permanently

### When I add the category "Reports"

Add a category or a tag on its screen, by name.

```gherkin
When I add the category "Reports"
When we add the tag "webship"
And I add the category "News"
When I add the tag "release"
And we add the category "Events"
```

Pattern: `/^(I |we )*add the (category|tag) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-add-the-category

### Then the category "Reports" should exist

Assert a category or a tag exists, by name.

```gherkin
Then the category "Reports" should exist
And the tag "webship" should exist
Then the category "Removed" should not exist
And the tag "gone" should not exist
Then the category "Uncategorized" should exist
```

Pattern: `/^the (category|tag) "([^"]*)" should( not)* exist$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-category-should-exist

### When I delete the category "Reports"

Delete a category or a tag, by name, from its screen. The row action asks the browser to confirm, and the step accepts it.

```gherkin
When I delete the category "Reports"
When we delete the tag "webship"
And I delete the category "News"
When I delete the tag "release"
And we delete the category "Events"
```

Pattern: `/^(I |we )*delete the (category|tag) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-delete-the-category

### When I file the post under the category "Reports"

File the post under a category, in the editor sidebar. The category must exist already (see "I add the category").

```gherkin
When I file the post under the category "Reports"
When we file the post under the category "News"
And I file the post under the category "Events"
When I file the post under the category "Uncategorized"
And we file the post under the category "Releases"
```

Pattern: `/^(I |we )*file the post under the category "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-file-the-post-under-the-category

### When I tag the post with "webship"

Tag the post in the editor sidebar. A tag that does not exist is created by WordPress when the post is saved.

```gherkin
When I tag the post with "webship"
When we tag the post with "release"
And I tag the post with "testing"
When I tag the post with "news"
And we tag the post with "events"
```

Pattern: `/^(I |we )*tag the post with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-tag-the-post-with

### Then the post should be in the category "Reports"

Assert the post on the public site lists a category or a tag, by name: the links of the theme's category list and of its tag list, told apart (a block theme's Post Terms block of each taxonomy, a classic theme's `rel="category"` and `rel="tag"` links).

```gherkin
Then the post should be in the category "Reports"
And the post should be in the tag "webship"
Then the post should not be in the category "News"
And the post should not be in the tag "release"
Then the post should be in the category "Uncategorized"
```

Pattern: `/^the post should( not)* be in the (category|tag) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-post-should-be-in-the-category

### When I upload the media file "webshipco.png"

Upload a file to the media library, on the Add Media File screen: the file is given to the uploader and the step waits until WordPress lists it.

```gherkin
When I upload the media file "webshipco.png"
When we upload the media file "test-document.pdf"
And I upload the media file "webshipco.png"
When I upload the media file "/tmp/photo.jpg"
And we upload the media file "test-document.pdf"
```

Pattern: `/^(I |we )*upload the media file "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-upload-the-media-file

### Then the media library should list "webshipco"

Assert the media library lists a file, by its title (the file name without its extension).

```gherkin
Then the media library should list "webshipco"
And the media library should list "test-document"
Then the media library should not list "deleted-file"
And the media library should not list "no-such-file"
And the media library should list "photo"
```

Pattern: `/^the media library should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-media-library-should-list

### When I delete the media file "webshipco" permanently

Delete a media file for good, by its title, with the "Delete Permanently" row action of the library. The browser's confirmation is accepted. Use it at the end of a scenario that uploaded a file.

```gherkin
When I delete the media file "webshipco" permanently
When we delete the media file "test-document" permanently
And I delete the media file "webshipco" permanently
When I delete the media file "photo" permanently
And we delete the media file "test-document" permanently
```

Pattern: `/^(I |we )*delete the media file "([^"]*)" permanently$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-delete-the-media-file-permanently

### Given I am a logged in user with the "admin" user

Log in as an account from the users registry, `worldParameters.users` in `cucumber.js`, so no password appears in a feature file. The handle is the registry key ("admin", "editor", "author", "contributor", "subscriber"). It opens the login screen, submits the form and fails with the screen's own message when WordPress refuses the credentials.

```gherkin
Given I am a logged in user with the "admin" user
Given we are a logged in user with username "editor"
Given I am a logged in user with "author"
And a logged in user with the username "admin"
Given I am a logged in user with the username "subscriber" user
```

Pattern: `/^(I am |we are )*a logged in user with( the)*( username)* "([^"]*)?"( user)*$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/given-i-am-a-logged-in-user-with-the-user

### When I log in as "admin" with password "secret"

Log in with explicit credentials, for scenarios where the credentials are the subject. The login screen must be open already.

```gherkin
When I log in as "admin" with password "secret"
When we sign in as "editor" with password "p@ssw0rd"
And log in as "author" with password "letmein"
And we log in as "reviewer" with password "hunter2"
When I sign in as "admin" with password "wrong-password"
```

Pattern: `/^(I |we )*(?:log in|sign in) as "([^"]*)?" with password "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-log-in-as-with-password

### When I log in as the "admin" user with password "not-the-password"

Log in as a configured account, with another password: the handle gives the username, so the feature file names no account either. The login screen must be open already. Use it for a wrong password.

```gherkin
When I log in as the "admin" user with password "not-the-password"
When we sign in as the "editor" user with password "wrong"
And log in as the "subscriber" user with password "wrong-password"
When I log in as the "author" user with password ""
And we sign in as the "contributor" user with password "nope"
```

Pattern: `/^(I |we )*(?:log in|sign in) as the "([^"]*)" user with password "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-log-in-as-the-user-with-password

### Given I am on the login page

Open the core login screen, `/wp-login.php`.

```gherkin
Given I am on the login page
Given we are on the sign in page
And on the login page
Given we are on the sign-in page
And I am on the signin page
```

Pattern: `/^(I am |we are )*on the (?:sign[- ]?in|login) page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/given-i-am-on-the-login-page

### Then I should see the login form

Assert the login form, its username field and its password field are rendered. Each is checked separately, so a failure names the missing one.

```gherkin
Then I should see the login form
And we should see the sign in form
Then should see the sign-in form
Then I should not see the login form
But we should not see the sign in form
```

Pattern: `/^(I |we )*should( not)* see the (?:sign[- ]?in|login) form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-i-should-see-the-login-form

### Then I should see a login error

Assert the login screen shows, or does not show, its error notice (`#login_error`), optionally containing a text such as "incorrect" or "not registered". A wrong password, an unknown user and an empty form each produce it.

```gherkin
Then I should see a login error
And we should see a sign-in error message
Then should see a login error "incorrect"
Then I should not see a login error
But we should not see an error message "incorrect"
```

Pattern: `/^(I |we )*should( not)* see an? (?:login |sign[- ]?in )?error(?: message)?(?: "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-i-should-see-a-login-error

### Then I should see a login message

Assert the login screen shows, or does not show, an informational message (`#login .message`), optionally containing a text. WordPress uses it for "You are now logged out." and "Check your email for the confirmation link."

```gherkin
Then I should see a login message
And we should see a login message "logged out"
Then should see a sign-in message "Check your email"
Then I should not see a login message
But we should not see a login message "logged out"
```

Pattern: `/^(I |we )*should( not)* see an? (?:login|sign[- ]?in) message(?: "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-i-should-see-a-login-message

### Given I am on the lost password page

Open the lost password screen.

```gherkin
Given I am on the lost password page
Given we are on the lost password page
And on the lost password page
Given we are on the reset password page
And I am on the forgot password screen
```

Pattern: `/^(I am |we are )*on the (?:lost|forgot|reset) password (?:page|screen)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/given-i-am-on-the-lost-password-page

### When I request a password reset for the "subscriber" user

Request a password reset for a configured account, from the lost password screen. WordPress answers with "Check your email for the confirmation link." and sends the mail; the account is looked up by its handle.

```gherkin
When I request a password reset for the "subscriber" user
When we request a password reset for the "editor" user
And request a password reset for the "author" user
When I request a password reset for the "admin" user
And we request a password reset for the "contributor" user
```

Pattern: `/^(I |we )*request a password reset for the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-request-a-password-reset-for-the-user

### Given I am not logged in

End any authenticated session and land on the login screen as a visitor: cookies and web storage are cleared, the login page is opened and the core login form is confirmed. Use it at the start of a scenario that must run anonymously after an earlier one logged in. To end a session the way a user does, use "I log out".

```gherkin
Given I am not logged in
Given we are not logged in
And I am not logged in
Given not logged in
But I am not logged in
```

Pattern: `/^(I am |we are )*not logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/given-i-am-not-logged-in

### When I log out

Log out the way a user does: the "Log Out" link of the admin bar, which carries the nonce WordPress asks for. Without an admin bar on the page it opens `/wp-login.php?action=logout` and confirms. It ends on the login screen with "You are now logged out."

```gherkin
When I log out
When we log out
And I sign out
When we sign out
And log out
```

Pattern: `/^(I |we )*(?:log|sign) out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-log-out

### Then I should be logged in

Assert the browser session is authenticated, or not, as the server sees it (not by the admin bar or a cookie). With "as the ... user" it also checks that the session is that registry account.

```gherkin
Then I should be logged in
And we should be logged in
Then I should not be logged in
And I should be logged in as the "editor" user
Then we should be logged in as the "admin" user
```

Pattern: `/^(I |we )*should( not)* be logged in(?: as the "([^"]*)" user)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-i-should-be-logged-in

### Then my account should have the "editor" role

Assert the logged-in account has, or does not have, a role. The role is its slug: administrator, editor, author, contributor, subscriber, or one a plugin adds.

```gherkin
Then my account should have the "editor" role
And my account should have the "administrator" role
Then my account should not have the "administrator" role
And my account should not have the "editor" role
Then my account should have the "subscriber" role
```

Pattern: `/^my account should( not)* have the "([^"]*)" role$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-my-account-should-have-the-role

### Then the admin bar should show the account "webmaster"

Assert the admin bar shows the account's display name in its account menu.

```gherkin
Then the admin bar should show the account "webmaster"
And the admin bar should show the account "Jane Editor"
Then the admin bar should not show the account "someone else"
And the admin bar should show the account "editor"
Then the admin bar should show the account "admin"
```

Pattern: `/^the admin bar should( not)* show the account "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-admin-bar-should-show-the-account

### Given I am on the "Plugins" admin screen

Open an administration screen by its name: Dashboard, Posts, Pages, Media Library, Comments, Themes, Plugins, Users, Profile, Tools, Site Health, General Settings, Permalinks and the other screens of the dashboard menu.

```gherkin
Given I am on the "Plugins" admin screen
Given we are on the "Posts" admin screen
When I go to the "Dashboard" admin screen
And I am on the "Site Health" admin screen
When we go to the "Permalinks" admin screen
```

Pattern: `/^(?:(?:I am |we are )*on|(?:I |we )*go to) the "([^"]*)" admin screen$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/given-i-am-on-the-admin-screen

### Then I should be on the "Dashboard" admin screen

Assert the browser is on a named administration screen, or not. It is the check of a role's landing page: after login every role lands on the Dashboard, except a subscriber, who lands on the Profile.

```gherkin
Then I should be on the "Dashboard" admin screen
And we should be on the "Profile" admin screen
Then I should not be on the "Dashboard" admin screen
And I should be on the "Posts" admin screen
Then we should not be on the "Plugins" admin screen
```

Pattern: `/^(I |we )*should( not)* be on the "([^"]*)" admin screen$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-i-should-be-on-the-admin-screen

### Then I should be on the login page

Assert the browser is on the login page, or not. An anonymous visitor who opens an administration screen is redirected there.

```gherkin
Then I should be on the login page
And we should be on the login page
Then I should not be on the login page
And we should not be on the sign in page
Then I should be on the sign-in page
```

Pattern: `/^(I |we )*should( not)* be on the (?:sign[- ]?in|login) page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-i-should-be-on-the-login-page

### Then I should see the access denied screen

Assert the page is WordPress's refusal for a missing capability: the "Sorry, you are not allowed to access this page." screen. It is what a role sees on an administration screen it may not use.

```gherkin
Then I should see the access denied screen
And we should see the access denied screen
Then should see the access denied screen
Then I should not see the access denied screen
But we should not see the access denied screen
```

Pattern: `/^(I |we )*should( not)* see the access denied screen$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-i-should-see-the-access-denied-screen

### Then the page should return HTTP status 200

Assert the HTTP status of the page the browser is on, as the session received it. Unlike webship-js's "response status code" step, which asks again without the session, this reads the response the logged-in browser got, so it is the check for administration screens and refusals.

```gherkin
Then the page should return HTTP status 200
And the page should return HTTP status 403
Then the page should not return HTTP status 500
And the page should return status 404
Then the page should not return status 403
```

Pattern: `/^the page should( not)* return (?:HTTP )?status (\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-page-should-return-http-status-200

### Then the navigation menu should list "Sample Page"

Assert the site's navigation menu has, or does not have, a link by its text. It covers the Navigation block (block themes) and the primary menu of a classic theme, in the header and the footer.

```gherkin
Then the navigation menu should list "Sample Page"
And the navigation menu should list "Blog"
Then the navigation menu should not list "Privacy Policy"
And the navigation menu should not list "Admin"
Then the navigation menu should list "About"
```

Pattern: `/^the navigation menu should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-navigation-menu-should-list

### When I open the navigation menu

Open the navigation menu of a small screen: the menu button the Navigation block shows below its breakpoint. Resize first, for example with: When I set the viewport to the "xs" breakpoint.

```gherkin
When I open the navigation menu
When we open the navigation menu
And I open the navigation menu
When I open the mobile menu
And we open the mobile menu
```

Pattern: `/^(I |we )*open the (?:navigation|mobile) menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-open-the-navigation-menu

### When I click "Sample Page" in the navigation menu

Follow a link of the navigation menu, by its text. On a small screen it opens the menu first.

```gherkin
When I click "Sample Page" in the navigation menu
When we click "Blog" in the navigation menu
And I click "About" in the navigation menu
When I click "Privacy Policy" in the navigation menu
And we click "Contact" in the navigation menu
```

Pattern: `/^(I |we )*click "([^"]*)" in the navigation menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-click-in-the-navigation-menu

### Then I should see the "Search" block

Assert the page renders a core block, by its name: "Search", "Navigation", "Site Title", "Post Title", "Query Loop", "Comments", "Latest Posts" and the others. A core block renders with the class `wp-block-` and its name in lower case with hyphens ("Post Title" is `.wp-block-post-title`; "Query Loop" is `.wp-block-query`). The class is in the page of a block theme and of a classic theme that uses the block.

```gherkin
Then I should see the "Search" block
And we should see the "Navigation" block
Then I should see the "Post Title" block
And I should not see the "Latest Posts" block
But we should not see the "Calendar" block
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)" block$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-i-should-see-the-block

### Then I should see the header template part

Assert the page renders a template part of a block theme: the header or the footer. A template part renders as `<header class="wp-block-template-part">` or `<footer class="wp-block-template-part">`.

```gherkin
Then I should see the header template part
And we should see the footer template part
Then I should not see the header template part
And I should not see the footer template part
But we should not see the header template part
```

Pattern: `/^(I |we )*should( not)* see the (header|footer) template part$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-i-should-see-the-header-template-part

### Then the page should advertise the REST API

Assert the page head advertises the REST API: the `<link rel="https://api.w.org/">` that WordPress prints, which clients use to discover the API.

```gherkin
Then the page should advertise the REST API
And the page should advertise the REST API
But the page should advertise the REST API
Then the page should not advertise the REST API
But the page should not advertise the REST API
```

Pattern: `/^the page should( not)* advertise the REST API$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-page-should-advertise-the-rest-api

### Then the page should link to the site feed

Assert the page head links to the site's RSS feed: the `<link rel="alternate" type="application/rss+xml">` WordPress prints for feed readers.

```gherkin
Then the page should link to the site feed
And the page should link to the site feed
But the page should link to the site feed
Then the page should not link to the site feed
But the page should not link to the site feed
```

Pattern: `/^the page should( not)* link to the site feed$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-page-should-link-to-the-site-feed

### Then I should see the site title

Assert the site title is rendered, optionally matching its text. Covers `.site-title` (classic themes) and `.wp-block-site-title` (block themes).

```gherkin
Then I should see the site title
And we should see the site title "Sample Site"
Then should see the site title
Then I should not see the site title
But we should not see the site title "Sample Site"
```

Pattern: `/^(I |we )*should( not)* see the site title(?: "([^"]*)?")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-i-should-see-the-site-title

### Then I should see the admin bar

Assert the admin toolbar is rendered. It is the cheapest signal that the session is, or is not, authenticated on the public site.

```gherkin
Then I should see the admin bar
And we should see the admin toolbar
Then should see the toolbar
Then I should not see the admin bar
But we should not see the toolbar
```

Pattern: `/^(I |we )*should( not)* see the (?:admin (?:bar|toolbar)|toolbar)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-i-should-see-the-admin-bar

### Then I should see the comment form

Assert the comment form is rendered. It matches `#commentform` and the `.comment-form` class, which the core comment form carries in classic and block themes alike.

```gherkin
Then I should see the comment form
And we should see a comment form
Then should see the comments form
Then I should not see a comment form
But we should not see the comment form
```

Pattern: `/^(I |we )*should( not)* see (?:a|the) comments? form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-i-should-see-the-comment-form

### Given I am on a page

Open a real published page, discovered through the REST API at run time.

```gherkin
Given I am on a page
Given we are on a static page
And on a page
Given we are on a page
And I am on a static page
```

Pattern: `/^(I am |we are )*on a (?:static )?page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/given-i-am-on-a-page

### Given I am on a post

Open a real published post, discovered through the REST API at run time.

```gherkin
Given I am on a post
Given we are on a blog post
And on a post
Given we are on a post
And I am on a blog post
```

Pattern: `/^(I am |we are )*on a (?:blog )?post$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/given-i-am-on-a-post

### Given I am on a category archive

Open a real non-empty category archive, discovered through the REST API at run time.

```gherkin
Given I am on a category archive
Given we are on a taxonomy archive
And on a category archive
Given we are on a category archive
And I am on a taxonomy archive
```

Pattern: `/^(I am |we are )*on a (?:category|taxonomy) archive$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/given-i-am-on-a-category-archive

### Then I should see the post title

Assert the title found by an earlier "on a page", "on a post" or "on a category archive" step is in a heading of the page. The headings are the level-one heading and the theme's title elements, so a title that only appears in a "more posts" list does not count.

```gherkin
Then I should see the post title
And we should see the page title
Then should see the content title
Then I should not see the post title
But we should not see the content title
```

Pattern: `/^(I |we )*should( not)* see the (?:post|page|content) title$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-i-should-see-the-post-title

### Then I should see post entries

Assert the page lists post entries: the archive or search loop rendered rows. Classic themes wrap each entry in `<article>`; block themes render the Post Template block as `<li class="wp-block-post ...">`. Both carry the classes `post_class()` emits, so `.post` catches what the tag names miss.

```gherkin
Then I should see post entries
And we should see post entries
Then should see post entries
Then I should not see any post entries
But we should not see any post entries
```

Pattern: `/^(I |we )*should( not)* see (?:any )?post entries$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-i-should-see-post-entries

### When I search the site for "hello world"

Open the search results for a term, through the site's own search URL (`/?s=term`). It tests the results template and the search itself on any theme, with or without a search form on the page. To test the form, use "I use the search form to search for".

```gherkin
When I search the site for "hello world"
When we search for "contact"
And search the site for "example"
When we search the site for "Sample title"
And I search for "widgets"
```

Pattern: `/^(I |we )*search (?:the site )?for "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-search-the-site-for

### When I search the site for existing content

Search for a term taken from a real published post title, so the search is guaranteed to match without naming content in the feature file.

```gherkin
When I search the site for existing content
When we search for existing content
And search for some existing content
When we search the site for some existing content
And I search for existing content
```

Pattern: `/^(I |we )*search (?:the site )?for (?:some )?existing content$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-search-the-site-for-existing-content

### Then I should see the search form

Assert the page offers a search form: the Search block on a block theme, `searchform` on a classic theme.

```gherkin
Then I should see the search form
And we should see a search form
Then should see the search form
Then I should not see the search form
But we should not see a search form
```

Pattern: `/^(I |we )*should( not)* see (?:a|the) search form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-i-should-see-the-search-form

### When I use the search form to search for "hello"

Search through the search form on the current page: the term is typed in the form's field and the form is submitted. It fails when the page has no search form.

```gherkin
When I use the search form to search for "hello"
When we use the search form to search for "contact"
And use the search form to search for "example"
When I use the search form to search for "Sample title"
And we use the search form to search for "widgets"
```

Pattern: `/^(I |we )*use the search form to search for "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/when-i-use-the-search-form-to-search-for

### Then I should see search results for "hello world"

Assert the page is the search results template with at least one match for the term, named inline or taken from the search before it. The body class is `search-results`: block themes also list "more posts" under an empty result, so counting entries could not tell a match from none.

```gherkin
Then I should see search results for "hello world"
And we should see search results for that content
Then should see search results for the content
And should see search results for "contact"
Then we should see search results for "example"
```

Pattern: `/^(I |we )*should see search results for (?:"([^"]*)?"|(?:that|the) content)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-i-should-see-search-results-for

### Then I should see no search results for "qzxjvwk"

Assert the search found nothing for the term: the results template with the `search-no-results` body class.

```gherkin
Then I should see no search results for "qzxjvwk"
And we should see no search results for that content
Then should see no search results for the content
And should see no search results for "nothing like this"
Then we should see no search results for "zzz"
```

Pattern: `/^(I |we )*should see no search results for (?:"([^"]*)?"|(?:that|the) content)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-i-should-see-no-search-results-for

### Then the search results should include "Hello world!"

Assert a search result lists an entry whose title contains the text.

```gherkin
Then the search results should include "Hello world!"
And the search results should include "Sample Page"
Then the search results should not include "Privacy Policy"
But the search results should not include "Draft title"
And the search results should include "News"
```

Pattern: `/^the search results should( not)* include "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wordpress-step-definitions/then-the-search-results-should-include
