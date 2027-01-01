# @webship-js/drupal-core-steps

> Source: @webship-js/drupal-core-steps 2.3.3 (npm, MIT), https://github.com/webship/drupal-core-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then I should be denied access to "/admin/people"
- Then I should be allowed access to "/admin/content"
- Then the page should be access restricted
- Then I should be able to edit the content at "/sample-article"
- Then the page should not have PHP errors
- Then the "Article" content type should exist
- When I save the content
- When I try to save the content
- Then the "Title" field should block submission as required
- Then the "Title" field should be refused as required
- Then the content moderation state should be "Draft"
- When I change the moderation state to "Published"
- Given I am a logged in user with the "admin" user
- When I log in as "admin" with password "admin"
- When I log out
- Given I am not logged in
- Then I should be logged in
- When I request a new password for "admin"
- Given I am on the login page
- Then I should see the login form
- Then the site generator should be "Drupal"
- Then the core JavaScript settings should be initialized
- Then I should be on the front page
- Then I should be on an admin page
- Then I should see the toolbar
- Then I should see the navigation sidebar
- Then I should see the breadcrumb
- Then I should see the local tasks
- Then I should see the page title "Log in"
- Then I should see a status message
- Then I should see a warning message
- Then I should see an error message
- Then I should be on an "article" page
- When I create an "article" content item titled "Release notes"
- Then I should see an empty listing
- When I search for "webship"
- Then I should see search results
- When I submit the contact form with subject "Question" and message "Hello there"
- Then I should be on the access denied page
- Then the page should be served from the page cache
- Then the page should return HTTP status 200
- Then I should see the "Edit" operation for the "Sample article" content
- When I open the "Edit" link in the "Sample article" row
- Then "Home" should be in the breadcrumb
- Then the breadcrumb should start at the front page
- Then the checkbox labeled "Published" should be checked
- Then I should see an image with the "Sample image alt text" alt text
- When I fill in the rich text editor field "Body" with "Hello from the suite"
- When I append the rich text editor field "Body" with "<p>One more paragraph</p>"
- When I click on "Bold" command button in the rich text editor field "Body"
- When I open the "field_media" media library
- When I select the media "Sample image"
- When I insert the selected media
- Given I am adding an "article"
- Then the content item should be published
- When I delete the content item I am viewing
- When I flush all caches
- When I submit by id "edit-submit"
- When I open the "Menu settings" form section
- When I expand the "Menu settings" details
- When I open the "Promotion options" vertical tab
- When I wait out the form time limit
- Then the page should have been open for at least 2 seconds
- When I wait for the AJAX throbber to disappear
- When I confirm the deletion
- When I fill in the link URL "https://example.com"
- When I choose the "Sample article" autocomplete suggestion
- Then the rich text editor field "Body" should contain "Hello"
- Then the rich text editor toolbar should have the "Bold" button
- When I view the content item I created
- When I edit the content item I created
- When I delete the content item I created
- When I create a "tags" taxonomy term named "Playwright"
- When I add a menu link titled "Sample" to "/sample-article" in the "main" menu
- When I delete the "tags" taxonomy term named "Playwright"
- When I delete the menu link titled "Sample" from the "main" menu
- When I open the layout of the content item I am viewing
- When I add a "Two column" section at the end of the layout
- When I save the section
- When I save the layout
- Then the layout should have 1 section
- When I discard the layout changes
- When I revert the layout to the default
- Then the navigation toolbar should list "Content"
- When I click "Content" in the navigation toolbar
- When I open the top bar page actions
- Then the top bar should offer the "Edit" action
- When I choose the "Edit" action in the top bar
- Then the "node" module should be installed
- Then the default theme should be "Olivero"
- Given I am on the default theme settings page
- Then the "Content editor" role should exist
- Then the "Content editor" role should have the "access content overview" permission
- Then the status report should have no errors
- Then the status report should count 0 errors
- Then the status report should list the warning "Configuration files"
- Then the "Main navigation" menu should contain "Home"
- Then the front page path should be "/node"
- Then the page should have the canonical URL "/sample-article"
- Then the "description" meta tag should contain "Sample"
- Given I add the testing users
- Given I delete the testing users

Cucumber step definitions for Drupal core sites, a plugin for webship-js (Playwright and Cucumber): login, access control, content, forms, administration, search and the status report, on Drupal 11 and Drupal 12.

- Install: `npm install --save-dev @webship-js/drupal-core-steps`
- npm: https://www.npmjs.com/package/@webship-js/drupal-core-steps
- Source: https://github.com/webship/drupal-core-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions
- Load it: add `'node_modules/@webship-js/drupal-core-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (102)

### Then I should be denied access to "/admin/people"

Assert the current session is refused a path: a 403 or 404, a redirect to the login form, or core's "Access denied" page. One step for what otherwise takes a navigation, a status check and a title check.

```gherkin
Then I should be denied access to "/admin/people"
And I am denied access to "/admin/config"
Then we should be denied access to "/node/add/article"
And I should be refused "/admin/modules"
Then I am refused "/admin/reports/status"
```

Pattern: `/^(I |we )*(?:am|are|should be) (?:denied access to|refused) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-i-should-be-denied-access-to

### Then I should be allowed access to "/admin/content"

Assert the current session may open a path: a 2xx answer with none of the refusal markers (no 403, no login form, no "Access denied" title).

```gherkin
Then I should be allowed access to "/admin/content"
And I am allowed access to "/user"
Then we should be granted access to "/admin/people"
And I should be allowed "/node/add/article"
Then I am granted access to "/admin/reports/status"
```

Pattern: `/^(I |we )*(?:am|are|should be) (?:allowed access to|granted access to|allowed) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-i-should-be-allowed-access-to

### Then the page should be access restricted

Assert the page on screen is one the current session was refused: a 403 for the session, or core's "Access denied" page or the login form in place of the content. No navigation; use it after a navigation step.

```gherkin
Then the page should be access restricted
And the page should be access restricted
Then I should be denied access
And we should be denied access
Then page should be access restricted
```

Pattern: `/^(?:(?:I |we )*should be denied access|(?:the )?page should be access restricted)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-the-page-should-be-access-restricted

### Then I should be able to edit the content at "/sample-article"

Assert the current session may, or may not, edit or delete the content item at a path: the item's own edit or delete form (`/node/<nid>/edit`, `/node/<nid>/delete`) answers 200 for the session, or refuses it.

```gherkin
Then I should be able to edit the content at "/sample-article"
And I should be able to delete the content at "/sample-article"
Then we should not be able to edit the content at "/sample-article"
And I should not be able to delete the content at "/node/1"
Then I should be able to edit the content at "/node/1"
```

Pattern: `/^(I |we )*should( not)* be able to (edit|delete) the content at "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-i-should-be-able-to-edit-the-content-at

### Then the page should not have PHP errors

Assert the page shows no PHP error: a fatal error, warning, notice or deprecation printed in PHP's "in <file> on line <n>" form or in Drupal's "(line <n> of <file>)" form, an uncaught exception, or core's "The website encountered an unexpected error" page. The quick health check for every page a scenario lands on.

```gherkin
Then the page should not have PHP errors
And the page should not have PHP errors
Then the page should have no PHP errors
And the page should have no PHP errors
Then the page should not have any PHP errors
```

Pattern: `/^(?:the )?page should (?:not have(?: any)?|have no) PHP errors$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-the-page-should-not-have-php-errors

### Then the "Article" content type should exist

Assert a content type exists, or does not, by its label, as listed on the content types administration page (`/admin/structure/types`), which is fetched with the current session so the page on screen is left alone.

```gherkin
Then the "Article" content type should exist
And the "Basic page" content type should exist
Then the "Blog post" content type should not exist
And the "Event" content type should not exist
Then the "Utility page" content type should not exist
```

Pattern: `/^the "([^"]*)" content type should( not)* exist$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-the-content-type-should-exist

### When I save the content

Save the node form through the Save button a person sees. An administration theme may clone the form's Save into a sticky action bar on top of the original, so the sticky clone is submitted when present, the plain `#edit-submit` otherwise, both through an in-page click that waits for the navigation. The saved node becomes "the content item I created" for the steps that view, edit or delete it.

```gherkin
When I save the content
And I save the content item
When we save the content
And I save the node
When we save the node
```

Pattern: `/^(I |we )*save the (?:content|content item|node)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-save-the-content

### When I try to save the content

Press the node form's Save button in a scenario that expects the form not to go through: an empty required field, a value the browser rejects. The step passes whether or not the form was submitted; follow it with "the "..." field should block submission as required", or with an error message assertion when the server is the one that refuses.

```gherkin
When I try to save the content
And I try to save the content item
When we try to save the content
And I try to save the node
When we try to save the node
```

Pattern: `/^(I |we )*try to save the (?:content|content item|node)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-try-to-save-the-content

### Then the "Title" field should block submission as required

Assert the browser refused to submit a form because a required field is empty, naming the field: HTML5 constraint validation blocks the submit before any request is made, and the form stays on screen. The fields are those of the form a step just tried to submit ("I try to save the content", "I submit the contact form ...", "I submit by id ..."), else those of every form on the page.

```gherkin
Then the "Title" field should block submission as required
And the "Title" field should block submission as required
Then the "Body" field should block submission as required
And the "Email address" field should block submission as required
Then the "Summary" field should block submission as required
```

Pattern: `/^the "([^"]*)" field should block submission as required$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-the-field-should-block-submission-as-required

### Then the "Title" field should be refused as required

Assert a form was refused because a required field is empty, whoever refused it. A form the browser validates is held back before any request, with the field marked invalid; a form with the "novalidate" attribute goes to the server, which answers with the "<field> field is required." error. Which of the two happens depends on the version and the form, so this step reads the page and accepts either. Use "the ... field should block submission as required" to insist on the browser.

```gherkin
Then the "Title" field should be refused as required
And the "Subject" field should be refused as required
Then the "Message" field should be refused as required
And the "Email address" field should be reported as required
Then the "Name" field should be reported as required
```

Pattern: `/^the "([^"]*)" field should be (?:refused|reported) as required$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-the-field-should-be-refused-as-required

### Then the content moderation state should be "Draft"

Assert the moderation state shown for the content item on screen, through core content moderation's control form (the "Moderation state: Draft" block an editor sees under a moderated item), the state badge of the Navigation top bar, or, on the node form, the "Save as" selection.

```gherkin
Then the content moderation state should be "Draft"
And the moderation state should be "Published"
Then the content moderation state should not be "Published"
And the moderation state should be "In review"
Then the moderation state should not be "Archived"
```

Pattern: `/^the (?:content )?moderation state should( not)* be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-the-content-moderation-state-should-be

### When I change the moderation state to "Published"

Move the content item on screen to another moderation state through the content moderation control form: pick the state in "Change to" and apply. The transitions a role may take are the workflow's; an editor that may not publish will not find "Published" in the list.

```gherkin
When I change the moderation state to "Published"
And I change the moderation state to "Draft"
When we change the moderation state to "In review"
And I change the content moderation state to "Archived"
When I change the moderation state to "Published"
```

Pattern: `/^(I |we )*change the (?:content )?moderation state to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-change-the-moderation-state-to

### Given I am a logged in user with the "admin" user

Log in as a user from the `worldParameters.users` registry in cucumber.js, by its handle rather than by typing credentials into the feature file:

```gherkin
Given I am a logged in user with the "admin" user
Given I am a logged in user with the username "editor"
Given we are a logged in user with "admin"
Given a logged in user with the "editor" user
And I am a logged in user with the "content editor" user
```

Pattern: `/^(I am |we are )*a logged in user with( the)*( username)* "([^"]*)?"( user)*$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/given-i-am-a-logged-in-user-with-the-user

### When I log in as "admin" with password "admin"

Fill and submit the login form (`#edit-name`, `#edit-pass`, `#edit-submit`).

```gherkin
When I log in as "admin" with password "admin"
And we log in as "editor" with password "p@ssw0rd"
When log in as "reviewer" with password "hunter2"
And I sign in as "site_manager" with password "letmein"
When we sign in as "admin" with password "admin"
```

Pattern: `/^(I |we )*(?:log in|sign in) as "([^"]*)?" with password "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-log-in-as-with-password

### When I log out

Log the current session out via `/user/logout`.

```gherkin
When I log out
And we log out
When I logout
And I sign out
When we sign out
```

Pattern: `/^(I |we )*(?:log ?out|sign out)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-log-out

### Given I am not logged in

Make sure the session is anonymous: drop the browser's cookies and web storage, then confirm by opening `/user/login` and seeing the login form (an authenticated visitor is redirected to their profile instead).

```gherkin
Given I am not logged in
Given we are not logged in
Given not logged in
And I am not logged in
But I am not logged in
```

Pattern: `/^(I am |we are )*not logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/given-i-am-not-logged-in

### Then I should be logged in

Assert the session is, or is not, authenticated: the `user-logged-in` body class, `drupalSettings.user.uid` or a logout link on the page, and when a theme shows none of them, the site's own answer (an authenticated visitor is redirected away from `/user/login`). The negative form is what confirms a logout actually destroyed the session rather than merely redirecting.

```gherkin
Then I should be logged in
And we should be signed in
Then should be authenticated
And I should not be logged in
Then we should not be authenticated
```

Pattern: `/^(I |we )*should( not)* be (?:logged in|signed in|authenticated)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-i-should-be-logged-in

### When I request a new password for "admin"

Submit the one-time-login request form at `/user/password`, which core keys by either a username or an email address in the same `name` field.

```gherkin
When I request a new password for "admin"
And we request a new password for "editor"
When request a password reset for "admin@example.com"
And I request a password reset for "no-such-user"
When we request a new password for "site_manager"
```

Pattern: `/^(I |we )*request a (?:new password|password reset) for "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-request-a-new-password-for

### Given I am on the login page

Go to one of the site's built-in pages by name, without hard-coding its path in the feature file: login (`/user/login`), registration (`/user/register`), password reset (`/user/password`), search (`/search/node`), contact (`/contact`), the administration pages (`/admin`, `/admin/content`, `/admin/people`, `/admin/modules`, `/admin/appearance`, `/admin/reports/status`, `/admin/config/system/site-information`), content creation (`/node/add`) or the current user's profile (`/user`).

```gherkin
Given I am on the login page
Given we are on the sign-in page
Given on the sign up page
Given I am on the password reset page
Given we are on the content search page
Given I am on the administration page
```

Pattern: `/^(I am |we are )*on the (login|sign-?in|registration|register|sign[ -]?up|password reset|reset password|forgot password|content search|search|contact[ -]?us|contact|administration|admin|content overview|people|user administration|modules?|appearance|status report|add content|content creation|user profile|my account|site information) page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/given-i-am-on-the-login-page

### Then I should see the login form

Assert one of the site's built-in forms is, or is not, visible, by the `data-drupal-selector` and the id Form API derives from the form's machine name, whatever the theme. Forms with fields the page is useless without (the login form's username and password, the site information form's site name) additionally require those fields. The contact form is any form of the Contact module, not only the one named "feedback". On a site without the Contact or the Search module the step says so.

```gherkin
Then I should see the login form
And should see the sign-in form
Then we should see the registration form
And I should see the password reset form
Then we should see the contact us form
And I should not see the login form
```

Pattern: `/^(I |we )*should( not)* see the (login|sign-?in|registration|register|sign[ -]?up|password reset|reset password|forgot password|contact[ -]?us|contact|search|site information) form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-i-should-see-the-login-form

### Then the site generator should be "Drupal"

Assert what the site reports as its generator, by the `Generator` meta tag the System module prints: the name of the software, optionally with its major version, which turns a smoke test into an upgrade guard. The text is matched from the start of the tag, on whole words: "Drupal" and "Drupal 11" both match "Drupal 11 (https://www.drupal.org)", "Drupal 1" does not.

```gherkin
Then the site generator should be "Drupal"
Then the site generator should be "Drupal 10"
And the site generator should be "Drupal 11"
Then the site generator should not be "Drupal 9"
And the site generator should not be "Drupal 12"
```

Pattern: `/^the site generator should( not)* be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-the-site-generator-should-be

### Then the core JavaScript settings should be initialized

Assert core's asset pipeline delivered its settings payload: the `drupal-settings-json` script tag, and the `drupalSettings` object core's JavaScript builds from it. A page that renders without the object is a page whose aggregated JavaScript did not arrive or did not run.

```gherkin
Then the core JavaScript settings should be initialized
And the core JavaScript settings should be initialized
Then the core JavaScript settings should not be initialized
And the core JavaScript settings should not be initialized
Then the core javascript settings should be initialized
```

Pattern: `/^the core (?:JavaScript|javascript) settings should( not)* be initialized$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-the-core-javascript-settings-should-be-initialized

### Then I should be on the front page

Assert the current page is, or is not, the route configured as the site's front page. Core says so itself in `drupalSettings.path.isFront`, whatever the theme; where a page carries no settings, the `path-frontpage` body class of core's themes (the "front page" named selector) and then the URL decide.

```gherkin
Then I should be on the front page
And we should be on the front page
Then should be on the front page
And I should land on the front page
Then we should not be on the front page
```

Pattern: `/^(I |we )*should( not)* (?:be on|land on) the front page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-i-should-be-on-the-front-page

### Then I should be on an admin page

Assert the current page is, or is not, one of the site's administration pages. Core flags its admin routes and says so in `drupalSettings.path.currentPathIsAdmin`, whatever the theme; that flag, not the URL prefix, is what decides whether the administration theme is used. Where a page carries no settings, the `path-admin` body class of core's themes (the "admin page" named selector) and then the `/admin` URL prefix decide.

```gherkin
Then I should be on an admin page
And we should be on an administration page
Then should be on an admin page
And I should not be on an admin page
Then we should not be on an administration page
```

Pattern: `/^(I |we )*should( not)* be on an admin(?:istration)? page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-i-should-be-on-an-admin-page

### Then I should see the toolbar

Assert the Toolbar module's admin bar (`#toolbar-administration`) is, or is not, present.

```gherkin
Then I should see the toolbar
And we should see the admin toolbar
Then should see the administration toolbar
And I should not see the toolbar
Then we should not see the admin toolbar
```

Pattern: `/^(I |we )*should( not)* see the (?:admin |administration )?toolbar$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-i-should-see-the-toolbar

### Then I should see the navigation sidebar

Assert the Navigation module's admin sidebar (`#admin-toolbar`) is, or is not, present.

```gherkin
Then I should see the navigation sidebar
And we should see the admin navigation sidebar
Then should see the navigation sidebar
And I should not see the navigation sidebar
Then we should not see the admin navigation sidebar
```

Pattern: `/^(I |we )*should( not)* see the (?:admin )?navigation sidebar$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-i-should-see-the-navigation-sidebar

### Then I should see the breadcrumb

Assert the breadcrumb is, or is not, visible: the navigation landmark core labels "Breadcrumb" (`nav[aria-labelledby="system-breadcrumb"]`), or the `.breadcrumb` class of core's themes; the "breadcrumb" named selector overrides both. Core renders no breadcrumb where the trail would be empty, the front page being the usual case, which is what the negative form checks.

```gherkin
Then I should see the breadcrumb
And we should see the breadcrumbs
Then should see the breadcrumb trail
And I should not see the breadcrumb
Then we should not see the breadcrumbs
```

Pattern: `/^(I |we )*should( not)* see the breadcrumbs?(?: trail)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-i-should-see-the-breadcrumb

### Then I should see the local tasks

Assert the local tasks, the tab strip core builds from a module's `*.links.task.yml`, are or are not present: the navigation core labels with `primary-tabs-title`, or the `.tabs` classes of core's themes; the "local tasks" named selector overrides both.

```gherkin
Then I should see the local tasks
And we should see the tabs
Then should see the primary tabs
And I should see the local tasks
Then we should not see the local tasks
```

Pattern: `/^(I |we )*should( not)* see the (?:primary )?(?:local tasks|tabs)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-i-should-see-the-local-tasks

### Then I should see the page title "Log in"

Assert the title of the page contains, or does not contain, a text: the heading of the main region (the "page title" named selector: an `<h1>`, `h1.page-title` on core's themes). This is the title core renders in the page body, which is not the `<title>` element webship-js's own title steps read. On a theme that prints no heading at all, the page's own part of the document title (the text before " | <site name>") is read instead.

```gherkin
Then I should see the page title "Log in"
And we should see the page heading "Content"
Then should see the page title "Status report"
And I should not see the page heading "Access denied"
Then we should see the page title "Reset your password"
```

Pattern: `/^(I |we )*should( not)* see the page (?:title|heading) "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-i-should-see-the-page-title

### Then I should see a status message

Assert a status message is, or is not, visible and, when a text is given, that it contains that text. Core shows one after every successful save, so this doubles as the "did that action take" assertion.

```gherkin
Then I should see a status message
And we should see a success message
Then should see a confirmation message
And I should see the status message "The configuration options have been saved."
Then we should not see a status message
```

Pattern: `/^(I |we )*should( not)* see (?:a|the) (?:status|success|confirmation) message(?: "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-i-should-see-a-status-message

### Then I should see a warning message

Assert a warning message is, or is not, visible and, when a text is given, that it contains that text: the severity core uses for "this worked, but you should know something", such as the notices of the status report and of the module pages. Found by `aria-label="Warning message"`, then the `.messages--warning` class of core's themes, or the "warning message" named selector.

```gherkin
Then I should see a warning message
And we should see a warning
Then should see a warning message
And I should see the warning message "Update notifications are not enabled."
Then we should not see a warning message
```

Pattern: `/^(I |we )*should( not)* see (?:a|the) warning(?: message)?(?: "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-i-should-see-a-warning-message

### Then I should see an error message

Assert an error message is, or is not, visible and, when a text is given, that it contains that text. Core shows one for a failed validation, for rejected credentials and for access notices alike. Found by `aria-label="Error message"` or a `role="alert"` element inside the `data-drupal-messages` region that is not a warning (Drupal 12's Default Admin theme and core's JavaScript messages give warnings that role too), then the `.messages--error` class of core's themes, or the "error message" named selector.

```gherkin
Then I should see an error message
And we should see a validation error
Then should see a form error
And I should see a login error "Unrecognized username or password."
Then we should not see an error message
```

Pattern: `/^(I |we )*should( not)* see an? (?:validation |form |login |sign-?in |authentication )?error(?: message)?(?: "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-i-should-see-an-error-message

### Then I should be on an "article" page

Assert the current page shows content of the given type, or does not. The argument is the content type's machine name, not its label.

```gherkin
Then I should be on an "article" page
And we should be on a "page" content page
Then should be on a "basic_page" page
And I should be on an "event" page
Then we should not be on an "article" page
```

Pattern: `/^(I |we )*should( not)* be on an? "([^"]*)?"(?: content)? page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-i-should-be-on-an-page

### When I create an "article" content item titled "Release notes"

Create a content item through core's node form: open `/node/add/<type>`, fill the title field (`#edit-title-0-value`, the id Form API derives from the base field's machine name and delta) and save. The saved item is remembered as "the content item I created" for the view, edit and delete steps.

```gherkin
When I create an "article" content item titled "Release notes"
And we create a "page" content item titled "About us"
When create an "article" node titled "Hello world"
And I create a "basic_page" content item with title "Terms"
When we create an "event" node with title "Launch party"
```

Pattern: `/^(I |we )*create an? "([^"]*)?" (?:content item|node) (?:titled|with title) "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-create-an-content-item-titled

### Then I should see an empty listing

Assert a Views listing reported no results (the empty region core's `views-view` template renders in place of rows), or that it did return some. Every core administration listing (content, people, files, the log) is a View, so this is how an empty one is asserted without matching its site-specific "no results" wording. Core's templates use the class `views-empty`, several base themes `view-empty`; the "empty view" named selector overrides both.

```gherkin
Then I should see an empty listing
And we should see an empty view
Then should see an empty listing
And I should see a non-empty listing
Then we should see a non-empty view
```

Pattern: `/^(I |we )*should see (an empty|a non-?empty) (?:view|listing)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-i-should-see-an-empty-listing

### When I search for "webship"

Search for a term by filling the keyword field (`input[name="keys"]`, the name the Search module uses for both the search block and the search page; the "search input" named selector) and submitting. On a site without the Search module the step says so.

```gherkin
When I search for "webship"
And we search for "cucumber"
When search for "playwright"
And I search for "sample title"
When we search for "example"
```

Pattern: `/^(I |we )*search for "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-search-for

### Then I should see search results

Assert the search returned results, or, with "no" or "not", that it returned none. The results are the items of the list the Search module renders (`ol.search-results`; the "search results" named selector), or, where a theme drops that class, of the ordered list of the main region whose every item carries a linked heading. "No results" means the page ran a search and lists no item, so the assertion does not depend on the wording or the language of the "Your search yielded no results." text.

```gherkin
Then I should see search results
And we should see search results
Then should see search results
And I should see no search results
Then we should not see search results
```

Pattern: `/^(I |we )*should( not)* see (no )?search results$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-i-should-see-search-results

### When I submit the contact form with subject "Question" and message "Hello there"

Fill and submit the contact form on screen (core's Contact module; open it first with "I am on the contact page"). A visitor's submission also needs a name and an email address: when those fields are present they are filled from the `anonymous` entry of the users registry (`worldParameters.users.anonymous`, keys `name` and `email`), falling back to "Webship QA" / "qa@example.com". A visitor's fields show with the form, so they are looked for once the subject or message field is there. On a site without the Contact module or without a contact form the step says so.

```gherkin
When I submit the contact form with subject "Question" and message "Hello there"
And we submit the contact form with subject "Support" and message "Need help"
When submit the contact form with subject "Feedback" and message "Great site"
And I submit the contact form with subject "Bug report" and message "Found an issue"
When we submit the contact form with subject "General" and message "Just saying hi"
```

Pattern: `/^(I |we )*submit the contact form with subject "([^"]*)" and message "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-submit-the-contact-form-with-subject-and-message

### Then I should be on the access denied page

Assert the current page is, or is not, the default access-denied (403) or not-found (404) page, by the title the System module gives each.

```gherkin
Then I should be on the access denied page
And we should be on the 403 page
Then should be on the 404 page
And I should land on the page not found page
Then we should not be on the access denied page
```

Pattern: `/^(I |we )*should( not)* (?:be on|land on) the (access denied|403|404|page not found) page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-i-should-be-on-the-access-denied-page

### Then the page should be served from the page cache

Assert how core's caching layers answered the last navigation, via the `X-Drupal-Cache` (Internal Page Cache: whole responses for visitors) and `X-Drupal-Dynamic-Cache` (Dynamic Page Cache: per block, for every session) headers. A "HIT" is a cached response; anything else ("MISS", "UNCACHEABLE" or a missing header) is not.

```gherkin
Then the page should be served from the page cache
And the response should be served from the page cache
Then the page should not be served from the page cache
And the page should be served from the dynamic page cache
Then the page should not be served from the dynamic page cache
```

Pattern: `/^(?:the )?(?:page|response) should( not)* be served from the (dynamic page|internal page|page) cache$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-the-page-should-be-served-from-the-page-cache

### Then the page should return HTTP status 200

Assert the HTTP status the *current session* gets for the current page, by re-requesting it through the browser context's own cookie jar.

```gherkin
Then the page should return HTTP status 200
And the page should return HTTP status 403
Then the current page should return status 404
And the page should not return HTTP status 500
Then the page should respond with status code 200
```

Pattern: `/^(?:the )?(?:current )?page should( not)* (?:return|respond with) (?:HTTP |http )?status(?: code)? (\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-the-page-should-return-http-status-200

### Then I should see the "Edit" operation for the "Sample article" content

Assert a row of an administration listing (content, people, media, files, taxonomy terms) offers, or does not offer, an operation link such as "Edit", "Delete" or "Translate". The row is found by text, the operation inside the row's operations cell (the Views `headers*="operations"` cell or the dropbutton), hidden dropbutton entries included. The trailing noun is cosmetic.

```gherkin
Then I should see the "Edit" operation for the "Sample article" content
And I should see the "Delete" operation for the "Sample article" entity
Then we should not see the "Edit" operation for the "Sample article" content
And I should see the "Edit" operation for the "editor" user
Then I should see the "Edit" operation for the "Sample image" media
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)" operation for the "([^"]*)"(?: (?:entity|content|item|media|file|term|user|row))?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-i-should-see-the-operation-for-the-content

### When I open the "Edit" link in the "Sample article" row

Follow an operation link of a listing row by reading its `href` and navigating there, instead of clicking it. Core keeps the secondary operations collapsed inside a dropbutton, so the link is in the DOM but not visible, and a pointer click would wait on it forever; navigating to the link's target is what the click would have done anyway. "Edit" also matches a link whose target ends in `/edit` when the link text differs.

```gherkin
When I open the "Edit" link in the "Sample article" row
And I open the "Delete" operation in the "Sample article" row
When we open the "Edit" link in the "editor" row
And I open the "Translate" link in the "About us" row
When I open the "Edit" operation in the "Sample image" row
```

Pattern: `/^(I |we )*open the "([^"]*)" (?:link|operation) in the "([^"]*)" row$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-open-the-link-in-the-row

### Then "Home" should be in the breadcrumb

Assert the breadcrumb (the "breadcrumb" named selector: the navigation core labels "Breadcrumb", or `.breadcrumb`) contains, or does not contain, a text. Reads the whole trail, so a parent several levels up still matches. Fails distinctly when the page has no breadcrumb at all.

```gherkin
Then "Home" should be in the breadcrumb
And "Administration" should be in the breadcrumb
Then the breadcrumb should contain "Reports"
And the breadcrumb should not contain "Log in"
Then "Nowhere" should not be in the breadcrumb
```

Pattern: `/^(?:"([^"]*)" should( not)* be in the breadcrumbs?|(?:the )?breadcrumbs? should( not)* contain "([^"]*)")$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-should-be-in-the-breadcrumb

### Then the breadcrumb should start at the front page

Assert the first link of the breadcrumb leads, or does not lead, to the front page. Themes name that link as they like ("Home" in Olivero and Claro, "Back to site" in Default Admin); where it points is what core states, so this step holds whatever the theme calls it. Use it instead of asserting the "Home" text on a site whose theme may change.

```gherkin
Then the breadcrumb should start at the front page
And the breadcrumb trail should start at the front page
Then the breadcrumbs should start at the front page
And the breadcrumb should not start at the front page
Then the breadcrumb trail should not start at the front page
```

Pattern: `/^the breadcrumbs?(?: trail)? should( not)* start at the front page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-the-breadcrumb-should-start-at-the-front-page

### Then the checkbox labeled "Published" should be checked

Assert a checkbox is checked or unchecked, found either by its visible label text (`label[for]`, a wrapping label or a sibling label all work) or by a machine handle: the DOM id Form API derives from the field name (`edit-status-value`), a `data-drupal-selector` or a `name` attribute.

```gherkin
Then the checkbox labeled "Published" should be checked
And the checkbox labeled "Sticky at top of lists" should be unchecked
Then the checkbox with the id "edit-status-value" should be checked
And the checkbox with the id "edit-sticky-value" should be unchecked
Then the checkbox labelled "Promoted to front page" should be checked
```

Pattern: `/^the checkbox (labeled|labelled|with the id) "([^"]*)" should be (checked|unchecked)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-the-checkbox-labeled-should-be-checked

### Then I should see an image with the "Sample image alt text" alt text

Assert an `<img>` whose `alt` or `title` attribute contains the given text is, or is not, on the page. This is how an image field's alternative text and title are checked without knowing the file URL or image style.

```gherkin
Then I should see an image with the "Sample image alt text" alt text
And I should see an image with the "Sample image title text" title text
Then we should see an image with the "Company logo" alt text
And I should not see an image with the "Placeholder" alt text
Then I should not see an image with the "Draft banner" title text
```

Pattern: `/^(I |we )*should( not)* see an image with the "([^"]*)" (alt|title) text$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-i-should-see-an-image-with-the-alt-text

### When I fill in the rich text editor field "Body" with "Hello from the suite"

Set the content of a CKEditor 5 rich text field, found by its label, name, id or CSS selector. Writes through the editor instance core registers in `Drupal.CKEditor5Instances`, so the value goes through the editor's own model and is synced back to the source textarea; a plain "fill in" cannot reach the editor's editable area. The value may be HTML.

```gherkin
When I fill in the rich text editor field "Body" with "Hello from the suite"
And I fill in the rich text editor field "Body" with the "<p>Hello</p>"
When we fill in the rich text editor field "Description" with "A short text"
And I fill in the rich text editor field "edit-body-0-value" with "By id"
When I fill in the rich text editor field "body[0][value]" with "By name"
```

Pattern: `/^(I |we )*fill in the rich text editor field "([^"]*)" with(?: the)? "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-fill-in-the-rich-text-editor-field-with

### When I append the rich text editor field "Body" with "<p>One more paragraph</p>"

Append content to the end of a CKEditor 5 rich text field, keeping what is already there. Same field resolution as the fill step.

```gherkin
When I append the rich text editor field "Body" with "<p>One more paragraph</p>"
And I append after the rich text editor field "Body" with " and more"
When we append the rich text editor field "Description" with "Tail"
And I append the rich text editor field "edit-body-0-value" with "By id"
When I append after the rich text editor field "Body" with "<p>Signed</p>"
```

Pattern: `/^(I |we )*append(?: after)? the rich text editor field "([^"]*)" with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-append-the-rich-text-editor-field-with

### When I click on "Bold" command button in the rich text editor field "Body"

Press a toolbar button of a CKEditor 5 rich text field by the button's accessible label ("Bold", "Link", "Insert Media", "Source"), or press the save/insert/action button of the balloon that is currently open (a link form, a media caption). The field argument is informational: core renders one toolbar per editor and the balloon belongs to the focused editor.

```gherkin
When I click on "Bold" command button in the rich text editor field "Body"
And I click on "Insert Media" command button in the rich text editor field "Body"
When we click on "Link" command button in the rich text editor field "Body"
And I click on the save button in "Body" rich text editor field
When I click on the insert button in the "Body" rich text editor field
```

Pattern: `/^(I |we )*click on (?:"([^"]*)" command button in the rich text editor field "([^"]*)"|the (save|insert|action|apply) button in (?:the )?"([^"]*)" rich text editor field)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-click-on-command-button-in-the-rich-text-editor-field

### When I open the "field_media" media library

Open the Media Library dialog of an entity reference field that uses the media library widget, by the field's machine name. Core renders the open button with the id `edit-<field>-open-button` (with a random suffix once the form has been rebuilt by AJAX), so the visible button whose id contains that fragment is the one clicked, once the dialog of a previous step has closed (its close animation would tear the new one down).

```gherkin
When I open the "field_media" media library
And I open the "field_image" media library
When we open the "field_media_image" media library
And I open the "field_hero" media library
When I open the "field_gallery" media library
```

Pattern: `/^(I |we )*open the "([^"]*)" media library$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-open-the-media-library

### When I select the media "Sample image"

Tick a media item in the open Media Library dialog by its name, through the "Select <name>" checkbox the library grid renders. Picks the first match when several items carry the same name.

```gherkin
When I select the media "Sample image"
And I select the media item "Sample image"
When we select the media "Company logo"
And I select the media "Annual report"
When I select the media item "Intro video"
```

Pattern: `/^(I |we )*select the media(?: item)? "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-select-the-media

### When I insert the selected media

Press the open Media Library dialog's "Insert selected" button, placing the ticked items into the field. The button is cloned into the jQuery UI dialog button pane, so the visible copy is the one pressed; both phrasings do the same thing.

```gherkin
When I insert the selected media
And we insert the selected media
When I submit the media library dialog
And I submit media library dialog
When we submit the media library dialog
```

Pattern: `/^(I |we )*(?:insert the selected media|submit (?:the )?media library dialog)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-insert-the-selected-media

### Given I am adding an "article"

Open the add form of a content type (`/node/add/<type>`), by machine name or by a label that maps to it ("Basic page" becomes `basic_page`; pass the machine name when the label differs, as `page` does). Pair it with webship-js's field steps and the rich text editor steps to fill the form, and with "submit by id" to save it.

```gherkin
Given I am adding an "article"
Given I am adding a "page"
Given we are adding an "article" content item
Given I am creating a "page" node
And I am adding an "event"
```

Pattern: `/^(I am |we are )*(?:adding|creating) an? "([^"]*)"(?: content item| node)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/given-i-am-adding-an

### Then the content item should be published

Assert the content item being viewed is published or unpublished.

```gherkin
Then the content item should be published
And the content item should be unpublished
Then the content should be unpublished
And the content item should not be unpublished
Then the content should not be published
```

Pattern: `/^(?:the )?content(?: item)? should( not)* be (published|unpublished)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-the-content-item-should-be-published

### When I delete the content item I am viewing

Delete the content item being viewed through its own delete form (`/node/<nid>/delete`), reading the node id from the page's links. Keeps a content-creation scenario repeatable across runs.

```gherkin
When I delete the content item I am viewing
And I delete the node I am viewing
When we delete the content item we are viewing
And we delete the node we are viewing
Then I delete the content item I am viewing
```

Pattern: `/^(I |we )*delete the (?:content item|node) (?:I am|we are) viewing$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-delete-the-content-item-i-am-viewing

### When I flush all caches

Clear every cache from the Performance page (`/admin/config/development/performance`), the way an administrator does after changing configuration, so a following request renders fresh. Needs a session that may administer site configuration.

```gherkin
When I flush all caches
And I clear all caches
When we flush all caches
Given I flush all caches
And we clear all caches
```

Pattern: `/^(I |we )*(?:flush|clear) all caches$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-flush-all-caches

### When I submit by id "edit-submit"

Submit a form by the id of its submit button. Core suffixes a repeated id (`edit-submit--2`), a search block in the header has an `edit-submit` of its own, and some administration themes clone the primary button into a sticky bar that covers the original. So every element whose id, `data-drupal-selector` or `name` matches is a candidate, and the visible one in the main region of the page is clicked, as a person does. Waits for the navigation the submit causes; when the browser refuses the submit because a required field is empty, the step returns at once.

```gherkin
When I submit by id "edit-submit"
And I submit the form by id "edit-submit"
When we submit by the id "edit-preview"
And I submit the form by the id "edit-delete"
When I submit by id "edit-clear"
```

Pattern: `/^(I |we )*submit (?:the form )?by (?:the )?id "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-submit-by-id

### When I open the "Menu settings" form section

Open or close a section of a form ("Menu settings", "Promotion options", "URL alias", "Revision information") by its title, whether the theme shows the sections as vertical tabs, as an accordion or as plain collapsible details. A field inside a closed section is not visible to a fill, so open its section first. This is the phrasing to prefer: a scenario written with it runs unchanged on Drupal 11 and Drupal 12 and under any administration theme.

```gherkin
When I open the "Menu settings" form section
And I open the "URL alias" section of the form
When we open the "Promotion options" form section
And I close the "Menu settings" form section
When I open the "Publishing options" section of the form
```

Pattern: `/^(I |we )*(open|close|expand|collapse) the "([^"]*)" (?:form section|section of the form)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-open-the-form-section

### When I expand the "Menu settings" details

Open or close a collapsible details element of a form ("Menu settings", "Promotion options", "URL alias", "Revision information"), by the text of its summary or by its id. When the theme shows that section as a vertical tab instead, the tab is opened: the step does what the sentence means on either rendering.

```gherkin
When I expand the "Menu settings" details
And I expand the "URL alias" details
When we expand the "Promotion options" details
And I collapse the "Menu settings" details
When I expand the "edit-path-0" details
```

Pattern: `/^(I |we )*(expand|collapse|open|close) the "([^"]*)" details$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-expand-the-details

### When I open the "Promotion options" vertical tab

Switch to a vertical tab of a form by its title ("Publishing options", "Display settings", "Menu settings" on the content type form). When the theme shows that section as collapsible details instead, as the node form of Drupal 12 does, the details element is opened: the step does what the sentence means on either rendering.

```gherkin
When I open the "Promotion options" vertical tab
And I open the "Authoring information" vertical tab
When we open the "Menu settings" vertical tab
And I open the "URL alias" vertical tab
When I open the "Revision information" vertical tab
```

Pattern: `/^(I |we )*open the "([^"]*)" vertical tab$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-open-the-vertical-tab

### When I wait out the form time limit

Wait out the time limit a form protection sets before it accepts a submission. A module such as Honeypot refuses a form sent sooner than its time limit after the page was served, which is how fast a browser test fills it. The step waits `worldParameters.formWait` milliseconds (`DRUPAL_FORM_WAIT`), or the number of seconds the step names.

```gherkin
When I wait out the form time limit
And I wait out the form time limit
When we wait out the form time limit
And I wait out the form time limit of 6 seconds
When I wait out the form time limit of 1 second
```

Pattern: `/^(I |we )*wait out the form time limit(?: of (\d+) seconds?)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-wait-out-the-form-time-limit

### Then the page should have been open for at least 2 seconds

Assert the page on screen has been open for at least a number of seconds, by the browser's own clock for the page (`performance.now()`, the time since the page began to load). It proves a wait in front of a protected form was long enough for the form's time limit.

```gherkin
Then the page should have been open for at least 2 seconds
And the page should have been open for at least 5 seconds
Then the page should have been open for at least 1 second
And the form should have been open for at least 6 seconds
Then the form should have been open for at least 3 seconds
```

Pattern: `/^the (?:page|form) should have been open for at least (\d+) seconds?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-the-page-should-have-been-open-for-at-least-2-seconds

### When I wait for the AJAX throbber to disappear

Wait until core's AJAX throbber is gone and no AJAX request is in flight, after an action that core handles with AJAX (a media library insert, a Layout Builder change, an exposed filter with AJAX, an "Add another item" button). webship-js settles the page after every step already; this one waits specifically for core's own progress markers.

```gherkin
When I wait for the AJAX throbber to disappear
And I wait for the AJAX throbber to disappear
When we wait for the AJAX requests to finish
And I wait for the AJAX requests to finish
When I wait for the AJAX throbber to go away
```

Pattern: `/^(I |we )*wait for (?:the AJAX throbber to (?:disappear|go away)|the AJAX requests to finish)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-wait-for-the-ajax-throbber-to-disappear

### When I confirm the deletion

Submit the confirmation form on screen (a delete form, a cancel form, a revert form: core's `confirmation` forms with their single primary button), after a step navigated to it.

```gherkin
When I confirm the deletion
And I confirm the deletion
When we confirm the form
And I confirm the action
When I submit the confirmation form
```

Pattern: `/^(I |we )*(?:confirm the (?:deletion|form|action)|submit the confirmation form)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-confirm-the-deletion

### When I fill in the link URL "https://example.com"

Type a URL into the link balloon CKEditor 5 opens after the "Link" toolbar button, key by key as a person types (webship-js `typeLocator`), so an autocomplete (core's, or the one a link module adds) fires; follow with "I click on the save button in ..." to apply it, or with "I choose the ... autocomplete suggestion".

```gherkin
When I fill in the link URL "https://example.com"
And I fill in the link URL "/node/1"
When we fill in the link URL "mailto:hello@example.com"
And I fill in the link URL "Sample"
When I fill in the link URL "https://www.example.org/docs"
```

Pattern: `/^(I |we )*fill in the link URL "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-fill-in-the-link-url

### When I choose the "Sample article" autocomplete suggestion

Pick an entry of the autocomplete list that core shows under an entity reference field (a "Tags" field, a link field, the link balloon of the rich text editor) by its text, after the field was typed into.

```gherkin
When I choose the "Sample article" autocomplete suggestion
And I choose the "Getting started" autocomplete suggestion
When we choose the "editor" autocomplete suggestion
And I pick the "Sample image" autocomplete suggestion
When I choose the "About us" autocomplete suggestion
```

Pattern: `/^(I |we )*(?:choose|pick) the "([^"]*)" autocomplete suggestion$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-choose-the-autocomplete-suggestion

### Then the rich text editor field "Body" should contain "Hello"

Assert what a CKEditor 5 field holds, through the editor's own data (the HTML it would save), so a link, a heading or an inserted media are checked where they live rather than on the rendered page.

```gherkin
Then the rich text editor field "Body" should contain "Hello"
And the rich text editor field "Body" should contain "href=\"https://example.com\""
Then the rich text editor field "Body" should not contain "<h1>"
And the rich text editor field "edit-body-0-value" should contain "<p>"
Then the rich text editor field "Content" should not contain "Draft"
```

Pattern: `/^the rich text editor field "([^"]*)" should( not)* contain "(.*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-the-rich-text-editor-field-should-contain

### Then the rich text editor toolbar should have the "Bold" button

Assert the toolbar of the rich text editor offers, or does not offer, a command button, by its accessible label ("Bold", "Link", "Insert Media", "Source"), which is how a text format's configured toolbar is checked.

```gherkin
Then the rich text editor toolbar should have the "Bold" button
And the rich text editor toolbar should have the "Link" button
Then the rich text editor toolbar should not have the "Source" button
And the rich text editor toolbar should have the "Insert Media" button
Then the rich text editor toolbar should not have the "Code Block" button
```

Pattern: `/^the rich text editor toolbar should( not)* have the "([^"]*)" button$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-the-rich-text-editor-toolbar-should-have-the-button

### When I view the content item I created

Open the content item the scenario created with "I create a ... content item titled ...", by its id, whatever page the scenario is on now.

```gherkin
When I view the content item I created
And I view the content item I created
When we view the content item we created
And I view the node I created
When I visit the content item I created
```

Pattern: `/^(I |we )*(?:view|visit) the (?:content item|node) (?:I|we) created$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-view-the-content-item-i-created

### When I edit the content item I created

Open the edit form of the content item the scenario created.

```gherkin
When I edit the content item I created
And I edit the content item I created
When we edit the content item we created
And I edit the node I created
When I open the edit form of the content item I created
```

Pattern: `/^(I |we )*(?:edit|open the edit form of) the (?:content item|node) (?:I|we) created$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-edit-the-content-item-i-created

### When I delete the content item I created

Delete the content item the scenario created, through its delete form, so a scenario leaves the site as it found it.

```gherkin
When I delete the content item I created
And I delete the content item I created
When we delete the content item we created
And I delete the node I created
Then I delete the content item I created
```

Pattern: `/^(I |we )*delete the (?:content item|node) (?:I|we) created$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-delete-the-content-item-i-created

### When I create a "tags" taxonomy term named "Playwright"

Create a taxonomy term in a vocabulary, by the vocabulary's machine name ("tags"), through its add form (`/admin/structure/taxonomy/manage/<vocabulary>/add`).

```gherkin
When I create a "tags" taxonomy term named "Playwright"
And I create a "tags" taxonomy term named "Cucumber"
When we create a "topics" taxonomy term named "Testing"
And I create a "tags" term named "Release"
When I create a "categories" taxonomy term named "News"
```

Pattern: `/^(I |we )*create an? "([^"]*)" (?:taxonomy )?term named "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-create-a-taxonomy-term-named

### When I add a menu link titled "Sample" to "/sample-article" in the "main" menu

Add a link to a menu through the menu's add-link form (`/admin/structure/menu/manage/<menu>/add`), by the menu's machine name ("main", "footer"), with a title and a path or URL.

```gherkin
When I add a menu link titled "Sample" to "/sample-article" in the "main" menu
And I add a menu link titled "Home" to "/" in the "main" menu
When we add a menu link titled "Documentation" to "https://www.example.org/docs" in the "footer" menu
And I add a menu link titled "Log in" to "/user/login" in the "account" menu
When I add a menu link titled "Node one" to "/node/1" in the "main" menu
```

Pattern: `/^(I |we )*add a menu link titled "([^"]*)" to "([^"]*)" in the "([^"]*)" menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-add-a-menu-link-titled-to-in-the-menu

### When I delete the "tags" taxonomy term named "Playwright"

Delete the taxonomy terms with a given name from a vocabulary, through each term's delete form, so a scenario that created a term leaves the site as it found it. Passes when no such term exists. The account needs the vocabulary overview and the right to delete its terms: on Drupal 11 the Content editor role of the Standard profile may create a Tags term and may not delete it, so log in as an administrator for the cleanup.

```gherkin
When I delete the "tags" taxonomy term named "Playwright"
And I delete the "tags" taxonomy term named "Cucumber"
When we delete the "topics" taxonomy term named "Testing"
And I delete the "tags" term named "Release"
When I delete the "categories" taxonomy terms named "News"
```

Pattern: `/^(I |we )*delete the "([^"]*)" (?:taxonomy )?terms? named "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-delete-the-taxonomy-term-named

### When I delete the menu link titled "Sample" from the "main" menu

Delete the links with a given title from a menu, through each link's delete form, so a scenario that added a menu link leaves the site as it found it. Only links created on the site are removed (the links a module defines cannot be deleted). Passes when no such link exists.

```gherkin
When I delete the menu link titled "Sample" from the "main" menu
And I delete the menu link titled "Home page" from the "main" menu
When we delete the menu link titled "Documentation" from the "footer" menu
And I delete the menu links titled "Log in" from the "account" menu
When I delete the menu links titled "Node one" from the "main" menu
```

Pattern: `/^(I |we )*delete the menu links? titled "([^"]*)" from the "([^"]*)" menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-delete-the-menu-link-titled-from-the-menu

### When I open the layout of the content item I am viewing

Open the Layout Builder page of the content item on screen (`/node/<nid>/layout`), for a content type whose display allows per-item overrides.

```gherkin
When I open the layout of the content item I am viewing
And I open the layout of the content item I am viewing
When we open the layout of the content item we are viewing
And I open the layout of the node I am viewing
When I edit the layout of the content item I am viewing
```

Pattern: `/^(I |we )*(?:open|edit) the layout of the (?:content item|node) (?:I am|we are) viewing$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-open-the-layout-of-the-content-item-i-am-viewing

### When I add a "Two column" section at the end of the layout

Add a section with one of the layouts the site offers ("One column", "Two column", "Three column", "Four column" come with core) at the end of the layout on screen: the last "Add section" link, then the layout in the off-canvas dialog. Core opens the section's configuration form next; "I save the section" confirms it.

```gherkin
When I add a "Two column" section at the end of the layout
And I add a "One column" section at the end of the layout
When we add a "Three column" section at the end of the layout
And I add a "Four column" section at the end of the layout
When I add a "Two column" section to the end of the layout
```

Pattern: `/^(I |we )*add an? "([^"]*)" section (?:at|to) the end of the layout$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-add-a-section-at-the-end-of-the-layout

### When I save the section

Confirm the section form open in the off-canvas dialog ("Add section" for a new section, "Update" for an existing one), and wait for the dialog to close.

```gherkin
When I save the section
And I save the section
When we save the section
And we save the section
When I confirm the section
```

Pattern: `/^(I |we )*(?:save|confirm) the section$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-save-the-section

### When I save the layout

Save the layout on screen with Layout Builder's own "Save layout" button, which writes the override (or the default layout) and returns to the content item.

```gherkin
When I save the layout
And I save the layout
When we save the layout
And we save the layout
Then I save the layout
```

Pattern: `/^(I |we )*save the layout$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-save-the-layout

### Then the layout should have 1 section

Assert how many sections the layout on screen has, in the builder.

```gherkin
Then the layout should have 1 section
And the layout should have 2 sections
Then the layout should have 3 sections
And the layout should not have 0 sections
Then the layout should have 4 sections
```

Pattern: `/^the layout should( not)* have (\d+) sections?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-the-layout-should-have-1-section

### When I discard the layout changes

Discard the unsaved changes of the layout of the content item on screen, through core's own form (`/node/<nid>/layout/discard-changes`). Layout Builder keeps unsaved changes for the user until they are saved or discarded, so a scenario that stopped half way leaves some behind; a scenario that starts with this step always starts from the saved layout.

```gherkin
When I discard the layout changes
And I discard the layout changes
When we discard the layout changes
Given I discard the unsaved layout changes
And we discard the unsaved layout changes
```

Pattern: `/^(I |we )*discard the (?:unsaved )?layout changes$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-discard-the-layout-changes

### When I revert the layout to the default

Revert the layout override of the content item on screen to the content type's default layout, through core's revert form (`/node/<nid>/layout/revert`), leaving the item as it was before the scenario overrode it.

```gherkin
When I revert the layout to the default
And I revert the layout to the default
When we revert the layout to the defaults
And I revert the layout override
Then I revert the layout to the default
```

Pattern: `/^(I |we )*revert the layout (?:to the defaults?|override)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-revert-the-layout-to-the-default

### Then the navigation toolbar should list "Content"

Assert the Navigation sidebar lists, or does not list, a menu link by its exact text, collapsed sections included (their links are in the markup). Which links a role sees is how a site scopes the back end, so this is the quick permission check for a role.

```gherkin
Then the navigation toolbar should list "Content"
And the navigation sidebar should list "Pages"
Then the navigation menu should not list "People"
And the admin menu should list "Media"
Then the navigation toolbar should not list "Extend"
```

Pattern: `/^the (?:navigation|admin) (?:toolbar|sidebar|menu) should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-the-navigation-toolbar-should-list

### When I click "Content" in the navigation toolbar

Follow a menu link of the Navigation sidebar by its exact text, by navigating to the link's target (links inside a collapsed section are in the markup but not visible, and this is where a click would have gone).

```gherkin
When I click "Content" in the navigation toolbar
And I click "People" in the navigation sidebar
When we click "Media" in the navigation menu
And I click "Structure" in the admin menu
When I click "Extend" in the navigation toolbar
```

Pattern: `/^(I |we )*click "([^"]*)" in the (?:navigation|admin) (?:toolbar|sidebar|menu)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-click-in-the-navigation-toolbar

### When I open the top bar page actions

Open the top bar's "More actions" dropdown (the dots button) that holds the secondary page actions: Delete, Revisions, Duplicate, Edit template.

```gherkin
When I open the top bar page actions
And I open the top bar page actions menu
When we open the top bar more actions
And I open the more actions menu in the top bar
When I open the top bar more actions menu
```

Pattern: `/^(I |we )*open the (?:top bar (?:page actions|more actions)(?: menu)?|more actions menu in the top bar)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-open-the-top-bar-page-actions

### Then the top bar should offer the "Edit" action

Assert the top bar offers, or does not offer, a page action by its text: the primary action ("Edit") or one of the dropdown's entries ("Delete", "Revisions", "Duplicate"), which are in the markup whether or not the dropdown is open.

```gherkin
Then the top bar should offer the "Edit" action
And the top bar should offer the "Delete" action
Then the top bar should offer the "Revisions" action
And the top bar should not offer the "Delete" action
Then the top bar should not offer the "Edit layout" action
```

Pattern: `/^the top bar should( not)* offer the "([^"]*)" action$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-the-top-bar-should-offer-the-action

### When I choose the "Edit" action in the top bar

Follow a page action of the top bar by its text, opening the "More actions" dropdown first when the action lives there. A link is followed by navigating to its target; a button is clicked.

```gherkin
When I choose the "Edit" action in the top bar
And I choose the "Revisions" action in the top bar
When we choose the "Delete" action in the top bar
And I choose the "Duplicate" action in the top bar
When I choose the "Edit layout" action in the top bar
```

Pattern: `/^(I |we )*choose the "([^"]*)" action in the top bar$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/when-i-choose-the-action-in-the-top-bar

### Then the "node" module should be installed

Assert a module is, or is not, installed, by its machine name, as the Extend page (`/admin/modules`) reports it: the module's checkbox is ticked. A module absent from the codebase is "not installed" as well.

```gherkin
Then the "node" module should be installed
And the "layout_builder" module should be installed
Then the "book" module should not be installed
And the "statistics" module should not be enabled
Then the "media_library" module should be enabled
```

Pattern: `/^the "([^"]*)" module should( not)* be (?:installed|enabled)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-the-module-should-be-installed

### Then the default theme should be "Olivero"

Assert which theme is the site's default theme, by the name the Appearance page (`/admin/appearance`) shows next to "(default theme)", or next to "(default theme, administration theme)" when one theme serves as both.

```gherkin
Then the default theme should be "Olivero"
And the default theme should be "Mercury"
Then the default theme should not be "Bartik"
And the default theme should be "Claro"
Then the default theme should not be "Stark"
```

Pattern: `/^the default theme should( not)* be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-the-default-theme-should-be

### Given I am on the default theme settings page

Open the settings page of the site's default theme, whichever theme that is (read from the Appearance page, so the theme name is never hard-coded), or of a theme named by its machine name.

```gherkin
Given I am on the default theme settings page
When I go to the default theme settings page
Given we are on the default theme settings page
Given I am on the "olivero" theme settings page
When I go to the "claro" theme settings page
```

Pattern: `/^(?:(?:I am |we are )*on|(?:I |we )*go to) the (?:default|"([^"]*)") theme settings page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/given-i-am-on-the-default-theme-settings-page

### Then the "Content editor" role should exist

Assert a role exists, or does not, by its label, as the Roles page (`/admin/people/roles`) lists it.

```gherkin
Then the "Content editor" role should exist
And the "Administrator" role should exist
Then the "Reviewer" role should not exist
And the "Site admin" role should not exist
Then the "Authenticated user" role should exist
```

Pattern: `/^the "([^"]*)" role should( not)* exist$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-the-role-should-exist

### Then the "Content editor" role should have the "access content overview" permission

Assert a role is, or is not, granted a permission, as the role's permissions form (`/admin/people/permissions/<role>`) shows it: the permission's checkbox is ticked. The role is named by its label or its machine name; the permission by its machine name ("create article content") or by its title on the form ("Article: Create new content"). No command line is involved, so the check runs against any site the suite can log in to.

```gherkin
Then the "Content editor" role should have the "access content overview" permission
And the "content_editor" role should have the "access administration pages" permission
Then the "Anonymous user" role should not have the "administer nodes" permission
And the "Authenticated user" role should have the "View published content" permission
Then the "Content editor" role should not have the "administer users" permission
```

Pattern: `/^the "([^"]*)" role should( not)* have the "([^"]*)" permission$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-the-role-should-have-the-permission

### Then the status report should have no errors

Assert the status report (`/admin/reports/status`) counts no errors or no warnings, or that it does. The report is read with the current session, so the page on screen is left alone. A failure names the entries, which is what a person opens the report for.

```gherkin
Then the status report should have no errors
And the status report should not have any errors
Then the status report should have no warnings
And the status report should have errors
Then the status report should have warnings
```

Pattern: `/^the status report should (have no|not have any|not have|have) (errors|warnings)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-the-status-report-should-have-no-errors

### Then the status report should count 0 errors

Assert how many errors or warnings the status report counts, for a site whose known, accepted findings are part of its definition (a local build always warns that `settings.php` is writable).

```gherkin
Then the status report should count 0 errors
And the status report should count 1 error
Then the status report should count 3 warnings
And the status report should count at most 3 warnings
Then the status report should count at most 0 errors
```

Pattern: `/^the status report should count (at most )?(\d+) (errors?|warnings?)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-the-status-report-should-count-0-errors

### Then the status report should list the warning "Configuration files"

Assert the status report lists, or does not list, an entry among its errors or its warnings, by the entry's title ("Configuration files", "Trusted Host Settings", "Cron maintenance tasks").

```gherkin
Then the status report should list the warning "Configuration files"
And the status report should not list the error "Trusted Host Settings"
Then the status report should list the error "Database updates"
And the status report should not list the warning "Cron maintenance tasks"
Then the status report should not list the error "Configuration files"
```

Pattern: `/^the status report should( not)* list the (error|warning) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-the-status-report-should-list-the-warning

### Then the "Main navigation" menu should contain "Home"

Assert a menu contains, or does not contain, a link with a given title, by the menu's label ("Main navigation") or machine name ("main"), as the menu's edit page lists its links (disabled links included).

```gherkin
Then the "Main navigation" menu should contain "Home"
And the "main" menu should contain "Home"
Then the "Footer" menu should not contain "Contact"
And the "Main navigation" menu should not contain "Log in"
Then the "User account menu" menu should contain "My account"
```

Pattern: `/^the "([^"]*)" menu should( not)* (?:contain|list) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-the-menu-should-contain

### Then the front page path should be "/node"

Assert the path configured as the site's front page, as the Basic site settings form (`/admin/config/system/site-information`) holds it.

```gherkin
Then the front page path should be "/node"
And the front page path should be "/home"
Then the front page path should not be "/user/login"
And the front page path should be "/welcome"
Then the front page path should not be "/node"
```

Pattern: `/^the front page path should( not)* be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-the-front-page-path-should-be

### Then the page should have the canonical URL "/sample-article"

Assert the page's canonical URL (`link[rel="canonical"]`), by its path, either exactly or by what it ends with. A path alias, a redirect and the node id all leave their trace here.

```gherkin
Then the page should have the canonical URL "/sample-article"
And the page should not have the canonical URL "/node/1"
Then the canonical URL should end with "/sample-article"
And the canonical URL should not end with "/node/1"
Then the page should have the canonical URL "/"
```

Pattern: `/^(?:(?:the )?page should( not)* have the canonical URL "([^"]*)"|(?:the )?canonical URL should( not)* end with "([^"]*)")$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-the-page-should-have-the-canonical-url

### Then the "description" meta tag should contain "Sample"

Assert the content of a meta tag, by its `name` or `property` ("description", "og:title", "robots"), exactly or as a substring. A page without the tag passes the negative forms (it does not contain "noindex" when it has no robots meta tag at all) and fails the positive ones.

```gherkin
Then the "description" meta tag should contain "Sample"
And the "og:title" meta tag should be "Sample article"
Then the "robots" meta tag should not contain "noindex"
And the "Generator" meta tag should contain "Drupal"
Then the "og:type" meta tag should not be "website"
```

Pattern: `/^the "([^"]*)" meta tag should( not)* (be|contain) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/then-the-meta-tag-should-contain

### Given I add the testing users

Optional (see the top of this file: accounts are better created by the site's build). Create every account of the users registry that does not exist yet, through `/admin/people/create`, granting the roles each entry lists. Accounts that already exist are left alone, so the step is safe to run at the start of every suite. Logs in as the administrator handle when the session may not administer users, and stays logged in as it.

```gherkin
Given I add the testing users
Given we add the testing users
Given I add testing users
And I add the testing users
Given add the testing users
```

Pattern: `/^(I |we )*add (?:the )?testing users$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/given-i-add-the-testing-users

### Given I delete the testing users

Optional (see the top of this file). Remove every account of the users registry that exists, through its cancel form (`/user/<uid>/cancel`), deleting the account and its content. The administrator account is never removed. Logs in as the administrator handle when the session may not administer users.

```gherkin
Given I delete the testing users
Given we delete the testing users
Given I delete testing users
And I delete the testing users
Given delete the testing users
```

Pattern: `/^(I |we )*delete (?:the )?testing users$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-core-step-definitions/given-i-delete-the-testing-users
