# @webship-js/wagtail-steps

> Source: @webship-js/wagtail-steps 2.0.3 (npm, MIT), https://github.com/webship/wagtail-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given I am on the dashboard
- Then the dashboard should show the panel "Awaiting your review"
- Then the panel "Awaiting your review" should list "Southern Cornbread"
- Then the site summary should count 34 pages
- When I open "Bread types" from the "Breads" menu
- When I open "Images" from the main menu
- Then the main menu should offer "Settings"
- Then the "Settings" menu should offer "Users"
- Then I should see the success message "Page 'Webship test page' has been published."
- When I search the admin for "bread"
- Then the admin search should find the page "Anadama"
- Given there is no page "Webship test page"
- When I set "Title" to "Webship test page"
- When I set these fields:
- Then "Title" should be set to "Webship test page"
- When I save the draft
- When I publish the page
- When I unpublish the page
- When I submit the page for moderation
- When I choose "Publish" in the editor
- Then the editor should offer "Publish"
- When I delete the page "Webship test page"
- Then the status panel should say "Draft"
- When I schedule the page to go live at "2030-01-01 09:00"
- When I lock the page
- Then the preview should show "Webship test page"
- Then the edits should be saved by themselves
- Then the "Slug" field should have the error "This field is required."
- When I go to the page explorer of "Breads"
- Then the page explorer should list "About"
- Then the page explorer should count 7 pages
- When I search the page explorer for "bread"
- Then the page "About" should have the status "live"
- Then the page "Contact Us" should be shown as locked
- When I explore the child pages of "Breads"
- When I add a "Standard page" under the home page
- Then the home page should offer the page type "Standard page"
- When I edit the page "About"
- When I open the page tree
- When I open the home page in the page tree
- Then the page tree should show "Breads"
- When I send the form of this page with:
- Then the form of this page should not be sent for "Subject"
- When I go to the submissions of the form "Contact Us"
- Then the submissions should list "Webship test message"
- Then the submissions should have the columns "Submission date", "Subject", "Your Name", "Your Email", "Purpose", "Body"
- When I delete the submission "Webship test message"
- Then an email with the subject "Password reset" should be sent to "editor"
- Then no email should be sent to "nobody@example.com"
- Then the email with the subject "has been rejected" to "editor" should contain "Please add a photo."
- When I open the link of the email with the subject "Password reset" to "editor"
- When I upload the image "webship-test-loaf.png" with the title "Webship test loaf"
- When I go to the image library
- When I search the image library for "loaf"
- When I filter the image library by the collection "Other"
- Then the image library should list "Webship test loaf"
- When I edit the image "Webship test loaf"
- When I set the focal point of the image to the area from 55% 40% to 75% 65%
- Then the focal point of the image "Webship test loaf" should be centred at 65% 52%
- Then the image "Webship test loaf" should be in the collection "Other"
- When I delete the image "Webship test loaf"
- When I add the collection "Webship test collection"
- Then the collections should list "Webship test collection"
- When I delete the collection "Webship test collection"
- When I add a temporary redirect from "/webship-test-old-bread" to the page "Breads"
- Then the redirects should list "/webship-test-old-bread" to "Breads"
- Then "/webship-test-old-bread" should redirect to "/breads/"
- When I delete the redirect "/webship-test-old-bread"
- When I open the "Locked pages" report
- Then the report should list "Contact Us"
- Then the report row "Contact Us" should show "Locked by admin" in the "Locking status" column
- When I open the history of the page "Webship test page"
- Then the history should list "Published"
- Then the newest entry of the history should be "Draft saved"
- When I compare the live version with the current draft
- Then the comparison should show "Introduction" changed from "First" to "Second"
- When I revert the page to the live version
- Given I am a logged in user with the "editor" user
- When I log in as "editor" with the login form
- When I try to log in as "member" with the login form
- When I log in with the username "nobody" and the password "Wrong-password-1"
- Then the login should be refused with "Your username and password didn't match. Please try again."
- Given I am not logged in
- When I log out
- Then I should be logged in as "editor"
- Then I should be logged in
- Then I should be on the login page
- Then I should not be allowed to open "/admin/users/"
- When I ask for a password reset link for "editor"
- When I set the password of "editor" on the reset page
- When I search the site for "bread"
- Then the search results should list "Anadama"
- Then I should see the quick actions of the admin
- When I choose "Edit this page" from the quick actions
- When I go to the "Bread types" snippets
- When I add to the "Bread types" snippets:
- Then the "Bread types" snippets should list "Webship test bread type"
- Then the "Bread types" snippets should count 17
- When I delete "Webship test bread type" from the "Bread types" snippets
- Given there is no "Webship test bread type" in the "Bread types" snippets
- When I add a "Heading block" block to "Page body"
- When I set "Heading text" to "Our oven" in block 1 of "Page body"
- When I move block 2 of "Page body" up
- When I remove block 1 of "Page body"
- Then "Page body" should have 2 blocks
- Then the blocks of "Page body" should be "Heading block", "Paragraph block"
- Then the users list should show "administrator" with the access level "Admin"
- Then the group "Editors" should be allowed to "Edit" the pages under "Root"
- Then the group "Editors" should have the permission "Can add footer text"
- When I approve the page "Webship test page"
- Then my page "Webship test page" should be "Awaiting Moderators approval"
- Then the page "Webship test page" should be awaiting my review

Cucumber step definitions for Wagtail sites, a plugin for webship-js (Playwright and Cucumber): the admin login and the dashboard, the page explorer (the tree, search, a child page added), page editing (StreamField blocks added, moved and removed, the preview panel, save draft, publish, unpublish, schedule), revisions (compare, revert) and page locking, the moderation workflow (submit, approve, request changes with a comment), the image and document libraries (upload, focal point, collections), snippets, form submissions, users and groups, redirects and reports, and the front end of the site: its pages, its search and its forms.

- Install: `npm install --save-dev @webship-js/wagtail-steps`
- npm: https://www.npmjs.com/package/@webship-js/wagtail-steps
- Source: https://github.com/webship/wagtail-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions
- Load it: add `'node_modules/@webship-js/wagtail-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (112)

### Given I am on the dashboard

Open the dashboard of the admin (its home page).

```gherkin
Given I am on the dashboard
When I go to the dashboard
Given we are on the dashboard
When we go to the dashboard
And I go to the dashboard
```

Pattern: `/^(?:I am on|we are on|I go to|we go to) the dashboard$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/given-i-am-on-the-dashboard

### Then the dashboard should show the panel "Awaiting your review"

Assert that the dashboard shows a panel (or does not), by its heading: "Awaiting your review", "Your pages and snippets in a workflow", "Your most recent edits", "Locked pages". Which panels there are depends on the account and on the content. The step opens the dashboard when another page is on screen.

```gherkin
Then the dashboard should show the panel "Awaiting your review"
Then the dashboard should not show the panel "Awaiting your review"
And the dashboard should show the panel "Your most recent edits"
Then the dashboard should show the panel "Your pages and snippets in a workflow"
And the dashboard should not show the panel "Your pages and snippets in a workflow"
```

Pattern: `/^the dashboard should( not)* show the panel "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-dashboard-should-show-the-panel

### Then the panel "Awaiting your review" should list "Southern Cornbread"

Assert that a panel of the dashboard lists an item (a page or a snippet), by its title, or does not.

```gherkin
Then the panel "Awaiting your review" should list "Southern Cornbread"
Then the panel "Awaiting your review" should not list "Webship test page"
And the panel "Your pages and snippets in a workflow" should list "Webship test page"
Then the panel "Your most recent edits" should list "Webship test page"
And the panel "Awaiting your review" should list "Muddy Waters"
```

Pattern: `/^the panel "([^"]*)" should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-panel-should-list

### Then the site summary should count 34 pages

Assert the counts of the site summary on the dashboard ("34 Pages", "39 Images", "2 Documents").

```gherkin
Then the site summary should count 34 pages
Then the site summary should count 39 images
And the site summary should count 2 documents
Then the site summary should count 1 page
Then the site summary should count 1 document
```

Pattern: `/^the site summary should count (\d+) (pages?|images?|documents?)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-site-summary-should-count-34-pages

### When I open "Bread types" from the "Breads" menu

Open an item of a menu of the sidebar ("Bread types" in "Breads", "Users" in "Settings", "Locked pages" in "Reports"), as a person does: the menu, then its item.

```gherkin
When I open "Bread types" from the "Breads" menu
When I open "Users" from the "Settings" menu
And I open "Locked pages" from the "Reports" menu
When we open "Redirects" from the "Settings" menu
When I open "People" from the "Bakery Misc" menu
```

Pattern: `/^(?:I|we) open "([^"]*)" from the "([^"]*)" menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-open-from-the-menu

### When I open "Images" from the main menu

Open an item of the sidebar's main menu that is a link of its own ("Images", "Documents", "Forms"), or the dashboard.

```gherkin
When I open "Images" from the main menu
When I open "Documents" from the main menu
And I open "Forms" from the main menu
When we open "Dashboard" from the main menu
When I open "Images" from the main menu
```

Pattern: `/^(?:I|we) open "([^"]*)" from the main menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-open-from-the-main-menu

### Then the main menu should offer "Settings"

Assert that the sidebar's main menu offers an item (a link or a menu), or does not: what an account may use shows there.

```gherkin
Then the main menu should offer "Settings"
Then the main menu should not offer "Settings"
And the main menu should offer "Images"
Then the main menu should offer "Reports"
And the main menu should not offer "Forms"
```

Pattern: `/^the main menu should( not)* offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-main-menu-should-offer

### Then the "Settings" menu should offer "Users"

Assert that a menu of the sidebar ("Settings", "Reports", a menu of the site's own) offers an item, or does not: what an account may use shows there.

```gherkin
Then the "Settings" menu should offer "Users"
Then the "Settings" menu should not offer "Users"
And the "Reports" menu should offer "Locked pages"
Then the "Settings" menu should offer "Redirects"
And the "Settings" menu should not offer "Groups"
```

Pattern: `/^the "([^"]*)" menu should( not)* offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-menu-should-offer

### Then I should see the success message "Page 'Webship test page' has been published."

Assert a message at the top of the page: the outcome the admin writes after an action, of a kind (success, error, warning) or any kind. A part of the message is enough.

```gherkin
Then I should see the success message "Page 'Webship test page' has been published."
Then I should see the error message "Sorry, you do not have permission to access this area."
And I should see the success message "has been updated"
Then I should see the warning message "This page is currently awaiting moderation."
Then I should see the message "You have been successfully logged out."
```

Pattern: `/^(?:I|we) should see the (?:(success|error|warning) )?message "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-i-should-see-the-success-message

### When I search the admin for "bread"

Search the admin with the search box of the sidebar, as a person does (the page search, with the other searches beside it).

```gherkin
When I search the admin for "bread"
When we search the admin for "Anadama"
And I search the admin for "sourdough"
When I search the admin for "Webship test page"
When I search the admin for "cornbread"
```

Pattern: `/^(?:I|we) search the admin for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-search-the-admin-for

### Then the admin search should find the page "Anadama"

Assert that the admin's page search lists a page by its title, or does not.

```gherkin
Then the admin search should find the page "Anadama"
Then the admin search should not find the page "Webship test page"
And the admin search should find the page "Southern Cornbread"
Then the admin search should find the page "Bread and Circuses"
And the admin search should not find the page "Sourdough"
```

Pattern: `/^the admin search should( not)* find the page "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-admin-search-should-find-the-page

### Given there is no page "Webship test page"

Make sure the site has no page, image, document, redirect or collection of a title (a redirect by its old path): one a run that was stopped half way left is deleted through the admin. The scenario's account needs the permission to delete it.

```gherkin
Given there is no page "Webship test page"
Given there is no image "Webship test loaf"
And there is no document "Webship test recipe"
Given there is no redirect "/webship-test-old-bread"
Given there is no collection "Webship test collection"
```

Pattern: `/^there is no (page|image|document|redirect|collection) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/given-there-is-no-page

### When I set "Title" to "Webship test page"

Set a field by its label, as a person does: type in a text box, choose an option by its words, "yes" or "no" for a checkbox, type in a rich text editor. The label is read without its required mark ("Title*"), and a field on another tab of the editor ("Slug" on "Promote") opens that tab. The step leaves the field, so the page's own scripts follow (the slug follows the title; the editor saves a draft by itself).

```gherkin
When I set "Title" to "Webship test page"
When I set "Introduction" to "Fresh bread every morning."
And I set "Slug" to "webship-test-page"
When we set "Show in menus" to "yes"
When I set "Purpose" to "Question"
```

Pattern: `/^(?:I|we) set "([^"]*)" to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-set-to

### When I set these fields:

Set several fields at once, by their labels (a table of two columns: the field, the value).

```gherkin
When I set these fields:
When we set these fields:
And I set these fields:
When I set these fields:
When I set these fields:
```

Pattern: `/^(?:I|we) set these fields:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-set-these-fields

### Then "Title" should be set to "Webship test page"

Assert the value a field shows, by its label: its text, the words of its chosen option, "yes"/"no" for a checkbox, the words of a rich text.

```gherkin
Then "Title" should be set to "Webship test page"
Then "Introduction" should be set to "First words."
And "Slug" should be set to "webship-test-page"
Then "Collection" should be set to "Other"
Then "Show in menus" should be set to "no"
```

Pattern: `/^"([^"]*)" should be set to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-should-be-set-to

### When I save the draft

Save a draft of the page or the snippet in the editor ("Save draft"). The step fails with the admin's error and the errors of the fields when the draft is refused.

```gherkin
When I save the draft
When we save the draft
And I save the draft
Then I save the draft
When I save the draft
```

Pattern: `/^(?:I|we) save the draft$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-save-the-draft

### When I publish the page

Publish the page or the snippet in the editor ("Publish" from the "More actions" menu): the account needs the permission to publish (an editor submits for moderation instead).

```gherkin
When I publish the page
When we publish the page
And I publish the page
When I publish the page
Then I publish the page
```

Pattern: `/^(?:I|we) publish the page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-publish-the-page

### When I unpublish the page

Unpublish the page in the editor: "Unpublish" from the "More actions" menu, then "Yes, unpublish it".

```gherkin
When I unpublish the page
When we unpublish the page
And I unpublish the page
When I unpublish the page
Then I unpublish the page
```

Pattern: `/^(?:I|we) unpublish the page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-unpublish-the-page

### When I submit the page for moderation

Submit the page or the snippet in the editor to its workflow ("Submit to Moderators approval", or "Resubmit to …" after changes were requested).

```gherkin
When I submit the page for moderation
When we submit the page for moderation
And I submit the page for moderation
When I submit the page for moderation
Then I submit the page for moderation
```

Pattern: `/^(?:I|we) submit the page for moderation$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-submit-the-page-for-moderation

### When I choose "Publish" in the editor

Choose an action of the editor's footer by its words, without expecting an outcome: for the actions without a step of their own ("Schedule to publish", "Replace current draft", "Cancel workflow", "Approve and Publish") and for a refusal. Assert the outcome with the next step.

```gherkin
When I choose "Publish" in the editor
When I choose "Replace current draft" in the editor
And I choose "Cancel workflow" in the editor
When we choose "Schedule to publish" in the editor
When I choose "Save draft" in the editor
```

Pattern: `/^(?:I|we) choose "([^"]*)" in the editor$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-choose-in-the-editor

### Then the editor should offer "Publish"

Assert that the editor offers an action (in its footer or its "More actions" menu), or does not: what an account may do with the page.

```gherkin
Then the editor should offer "Publish"
Then the editor should not offer "Publish"
And the editor should offer "Submit to Moderators approval"
Then the editor should offer "Unpublish"
And the editor should not offer "Unpublish"
```

Pattern: `/^the editor should( not)* offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-editor-should-offer

### When I delete the page "Webship test page"

Delete a page by its title, or the page in the editor: "Delete" from the header's "Actions" menu, then "Yes, delete it". The page's children go with it.

```gherkin
When I delete the page "Webship test page"
When we delete the page "Webship test revisions"
And I delete the page "Webship test page"
When I delete the page
When we delete the page
```

Pattern: `/^(?:I|we) delete the page(?: "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-delete-the-page

### Then the status panel should say "Draft"

Assert a status the status side panel of the editor shows: "Draft", "Live", "In Moderation", "Locked by you", "Unlocked", "Visible to all", or a line under one ("Go-live: Jan. 1, 2030, 9 a.m."). A part of the line is enough.

```gherkin
Then the status panel should say "Draft"
Then the status panel should say "Live"
And the status panel should say "Locked by you"
Then the status panel should say "Go-live: Jan. 1, 2030"
Then the status panel should say "In Moderation"
```

Pattern: `/^the status panel should say "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-status-panel-should-say

### When I schedule the page to go live at "2030-01-01 09:00"

Set the publishing schedule of the page in the editor ("Set schedule" in the status panel, a date and time as "YYYY-MM-DD HH:MM", "Save schedule"), then "Schedule to publish". The page is scheduled: it goes live at that time (when the site runs its publish_scheduled command).

```gherkin
When I schedule the page to go live at "2030-01-01 09:00"
When we schedule the page to go live at "2031-06-15 12:30"
And I schedule the page to go live at "2030-01-01 09:00"
When I schedule the page to go live at "2032-12-31 23:00"
When I schedule the page to go live at "2030-02-01 08:00"
```

Pattern: `/^(?:I|we) schedule the page to go live at "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-schedule-the-page-to-go-live-at

### When I lock the page

Lock or unlock the page in the editor ("Lock" in the status panel; "Unlock" in the message of a locked page). A locked page can be changed only by the account that locked it (and by one with the permission to unlock).

```gherkin
When I lock the page
When I unlock the page
And we lock the page
When we unlock the page
Then I unlock the page
```

Pattern: `/^(?:I|we) (lock|unlock) the page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-lock-the-page

### Then the preview should show "Webship test page"

Assert what the preview panel of the editor shows: the page as the site renders it with the edits of the editor, rendered again a moment after each change. The step opens the panel and waits for the preview.

```gherkin
Then the preview should show "Webship test page"
Then the preview should show "Fresh bread every morning."
And the preview should not show "Our oven"
Then the preview should show "Webship test page renamed"
Then the preview should not show "First words."
```

Pattern: `/^the preview should( not)* show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-preview-should-show

### Then the edits should be saved by themselves

Assert that the editor saved the edits by itself (autosave, Wagtail 8.0 and later): its indicator says "Saved", and no edit is waiting.

```gherkin
Then the edits should be saved by themselves
Then the edits should be saved by themselves
And the edits should be saved by themselves
Then the edits should be saved by themselves
And the edits should be saved by themselves
```

Pattern: `/^the edits should be saved by themselves$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-edits-should-be-saved-by-themselves

### Then the "Slug" field should have the error "This field is required."

Assert the error a field of a form shows, by its label (the editor marks the field and says "The page could not be created due to validation errors." above the form).

```gherkin
Then the "Slug" field should have the error "This field is required."
Then the "Title" field should have the error "This field is required."
And the "Redirect to any URL" field should have the error "Enter a valid URL."
Then the "Parent" field should have the error "This field is required."
Then the "Redirect from" field should have the error "This field is required."
```

Pattern: `/^the "([^"]*)" field should have the error "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-field-should-have-the-error

### When I go to the page explorer of "Breads"

Open the page explorer of a page (the listing of its children), by the page's title, as the admin's page search finds it, or of the home page (the page of the tree that is live at the site's root).

```gherkin
When I go to the page explorer of "Breads"
When I go to the page explorer of the home page
And I go to the page explorer of "Blog"
When we go to the page explorer of "Recipes"
When I go to the page explorer of "Locations"
```

Pattern: `/^(?:I|we) go to the page explorer of (?:"([^"]*)"|the home page)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-go-to-the-page-explorer-of

### Then the page explorer should list "About"

Assert that the page explorer on screen lists a page, by its title, or does not.

```gherkin
Then the page explorer should list "About"
Then the page explorer should not list "Webship test page"
And the page explorer should list "Contact Us"
Then the page explorer should list "Anadama"
And the page explorer should not list "Breads"
```

Pattern: `/^the page explorer should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-page-explorer-should-list

### Then the page explorer should count 7 pages

Assert how many pages the page explorer counts ("1-7 of 7 pages", "7 pages"): the children of the page, or the results of a search.

```gherkin
Then the page explorer should count 7 pages
Then the page explorer should count 11 pages
And the page explorer should count 1 page
Then the page explorer should count 4 pages
Then the page explorer should count 6 pages
```

Pattern: `/^the page explorer should count (\d+) pages?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-page-explorer-should-count-7-pages

### When I search the page explorer for "bread"

Search the page explorer on screen with its search box: the listing swaps its results in (the pages under the page that match), and the step waits for them.

```gherkin
When I search the page explorer for "bread"
When we search the page explorer for "cornbread"
And I search the page explorer for "Webship test page"
When I search the page explorer for "Anadama"
When I search the page explorer for "blog"
```

Pattern: `/^(?:I|we) search the page explorer for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-search-the-page-explorer-for

### Then the page "About" should have the status "live"

Assert the status the page explorer shows for a page of its listing ("live", "draft", "live + draft", "live + in moderation", "scheduled"), by the page's title.

```gherkin
Then the page "About" should have the status "live"
Then the page "Webship test page" should have the status "draft"
And the page "Webship test page" should have the status "scheduled"
Then the page "Southern Cornbread" should have the status "live + in moderation"
Then the page "Webship test page" should have the status "live + draft"
```

Pattern: `/^the page "([^"]*)" should have the status "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-page-should-have-the-status

### Then the page "Contact Us" should be shown as locked

Assert that the page explorer shows a page as locked ("This page is locked to further editing"), or not.

```gherkin
Then the page "Contact Us" should be shown as locked
Then the page "About" should not be shown as locked
And the page "Webship test page" should be shown as locked
Then the page "Webship test page" should not be shown as locked
Then the page "Contact Us" should be shown as locked
```

Pattern: `/^the page "([^"]*)" should( not)* be shown as locked$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-page-should-be-shown-as-locked

### When I explore the child pages of "Breads"

Open the children of a page of the listing on screen ("Explore child pages of 'Breads'").

```gherkin
When I explore the child pages of "Breads"
When we explore the child pages of "Blog"
And I explore the child pages of "Recipes"
When I explore the child pages of "Locations"
When I explore the child pages of "Breads"
```

Pattern: `/^(?:I|we) explore the child pages of "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-explore-the-child-pages-of

### When I add a "Standard page" under the home page

Add a child page of a type under a page (by its title, or the home page), as a person does: "Add child page" of the parent's explorer, then the type by its name. The step ends on the editor of the new page.

```gherkin
When I add a "Standard page" under the home page
When we add a "Blog page" under "Blog"
And I add a "Bread page" under "Breads"
When I add a "Recipe page" under "Recipes"
When I add a "Standard page" under "About"
```

Pattern: `/^(?:I|we) add an? "([^"]*)" under (?:"([^"]*)"|the home page)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-add-a-under-the-home-page

### Then the home page should offer the page type "Standard page"

Assert that a page (by its title, or the home page) offers a type for its child pages (on "Create a page in …"), or does not.

```gherkin
Then the home page should offer the page type "Standard page"
Then "Breads" should not offer the page type "Blog page"
And "Blog" should offer the page type "Blog page"
Then "Recipes" should offer the page type "Recipe page"
And "Breads" should offer the page type "Bread page"
```

Pattern: `/^(?:"([^"]*)"|the home page) should( not)* offer the page type "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-home-page-should-offer-the-page-type

### When I edit the page "About"

Open a page in the editor, by its title, or the home page.

```gherkin
When I edit the page "About"
When we edit the page "Webship test page"
And I edit the page "Contact Us"
When I edit the page "Anadama"
When I edit the home page
```

Pattern: `/^(?:I|we) edit (?:the page "([^"]*)"|the home page)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-edit-the-page

### When I open the page tree

Open the page tree of the sidebar ("Pages"): the pages of its first level.

```gherkin
When I open the page tree
When we open the page tree
And I open the page tree
Given I open the page tree
When I open the page tree
```

Pattern: `/^(?:I|we) open the page tree$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-open-the-page-tree

### When I open the home page in the page tree

Go down the page tree of the sidebar into a page's children ("View child pages of 'Breads'").

```gherkin
When I open the home page in the page tree
When we open "Breads" in the page tree
And I open "Blog" in the page tree
When I open "Recipes" in the page tree
When I open "Locations" in the page tree
```

Pattern: `/^(?:I|we) open (?:"([^"]*)"|the home page) in the page tree$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-open-the-home-page-in-the-page-tree

### Then the page tree should show "Breads"

Assert that the page tree of the sidebar shows a page at the level it is on, or does not.

```gherkin
Then the page tree should show "Breads"
Then the page tree should show "Anadama"
And the page tree should not show "Webship test page"
Then the page tree should show "Blog"
And the page tree should show "Contact Us"
```

Pattern: `/^the page tree should( not)* show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-page-tree-should-show

### When I send the form of this page with:

Fill in and send the form of the page on screen (a form page of the form builder), as a visitor does: its fields by their labels (a table of two columns: the field, the value), then its submit button. The step waits for the page the form leads to.

```gherkin
When I send the form of this page with:
When we send the form of this page with:
And I send the form of this page with:
When I send the form of this page with:
When I send the form of this page with:
```

Pattern: `/^(?:I|we) send the form of this page with:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-send-the-form-of-this-page-with

### Then the form of this page should not be sent for "Subject"

Assert that the browser refuses to send the form of the page on screen because a field is empty or wrong (the field's own check: required, an email address), and which field: the browser marks it invalid.

```gherkin
Then the form of this page should not be sent for "Subject"
Then the form of this page should not be sent for "Your Email"
And the form of this page should not be sent for "Body"
Then the form of this page should not be sent for "Your Name"
Then the form of this page should not be sent for "Subject"
```

Pattern: `/^the form of this page should not be sent for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-form-of-this-page-should-not-be-sent-for

### When I go to the submissions of the form "Contact Us"

Open the submissions of a form page in the admin (Forms, then the form by its title).

```gherkin
When I go to the submissions of the form "Contact Us"
When we go to the submissions of the form "Contact Us"
And I go to the submissions of the form "Contact Us"
When I go to the submissions of the form "Contact Us"
Given I go to the submissions of the form "Contact Us"
```

Pattern: `/^(?:I|we) go to the submissions of the form "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-go-to-the-submissions-of-the-form

### Then the submissions should list "Webship test message"

Assert that the submissions on screen list one that holds a text (in any of its columns), or do not.

```gherkin
Then the submissions should list "Webship test message"
Then the submissions should not list "Webship test message"
And the submissions should list "tester@example.com"
Then the submissions should list "What's up?"
Then the submissions should not list "Webship test question"
```

Pattern: `/^the submissions should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-submissions-should-list

### Then the submissions should have the columns "Submission date", "Subject", "Your Name", "Your Email", "Purpose", "Body"

Assert the columns of the submissions on screen: the submission date, then one column per field of the form.

```gherkin
Then the submissions should have the columns "Submission date", "Subject", "Your Name", "Your Email", "Purpose", "Body"
Then the submissions should have the columns "Submission date", "Subject"
And the submissions should have the columns "Subject", "Body"
Then the submissions should have the columns "Your Email"
Then the submissions should have the columns "Submission date", "Purpose"
```

Pattern: `/^the submissions should have the columns ((?:"[^"]*"(?:, )?)+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-submissions-should-have-the-columns

### When I delete the submission "Webship test message"

Delete a submission of the form on screen, found by a text it holds: its checkbox, "Delete", then the confirmation's "Delete".

```gherkin
When I delete the submission "Webship test message"
When we delete the submission "Webship test question"
And I delete the submission "tester@example.com"
When I delete the submission "Webship test message"
When we delete the submission "Webship test message"
```

Pattern: `/^(?:I|we) delete the submission "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-delete-the-submission

### Then an email with the subject "Password reset" should be sent to "editor"

A mail with a subject (a part of it is enough) came to an account of the users registry (its email) or to an address, since the scenario began.

```gherkin
Then an email with the subject "Password reset" should be sent to "editor"
Then an email with the subject "has been submitted for approval" should be sent to "moderator"
And an email with the subject "has been rejected" should be sent to "editor"
Then an email with the subject "has been approved" should be sent to "editor"
Then an email with the subject "Contact message" should be sent to "us@example.com"
```

Pattern: `/^an email with the subject "([^"]*)" should be sent to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-an-email-with-the-subject-should-be-sent-to

### Then no email should be sent to "nobody@example.com"

No mail came to an address since the scenario began (the site answers a password reset for an unknown address as for a known one, and sends nothing). The step waits a moment for a mail that is late.

```gherkin
Then no email should be sent to "nobody@example.com"
Then no email should be sent to "member"
And no email should be sent to "nobody@example.com"
Then no email should be sent to "someone-else@example.org"
But no email should be sent to "nobody@example.com"
```

Pattern: `/^no email should be sent to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-no-email-should-be-sent-to

### Then the email with the subject "has been rejected" to "editor" should contain "Please add a photo."

The mail with a subject to an account or an address says a text (in its plain text or its HTML).

```gherkin
Then the email with the subject "has been rejected" to "editor" should contain "Please add a photo."
Then the email with the subject "Password reset" to "editor" should contain "Your username (in case you've forgotten): editor"
And the email with the subject "has been approved" to "editor" should contain "Looks good."
Then the email with the subject "has been submitted for approval" to "moderator" should contain "Webship test page"
Then the email with the subject "Contact message" to "us@example.com" should contain "Webship test message"
```

Pattern: `/^the email with the subject "([^"]*)" to "([^"]*)" should contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-email-with-the-subject-to-should-contain

### When I open the link of the email with the subject "Password reset" to "editor"

Open in the browser the link of the newest mail with a subject to an account or an address, since the scenario began: its first link to the site, or the one that holds a part of an address ("/password_reset/", "/edit/").

```gherkin
When I open the link of the email with the subject "Password reset" to "editor"
When I open the "/edit/" link of the email with the subject "has been rejected" to "editor"
And we open the link of the email with the subject "Password reset" to "moderator"
When I open the "/password_reset/" link of the email with the subject "Password reset" to "editor"
When we open the "/edit/" link of the email with the subject "has been approved" to "editor"
```

Pattern: `/^(?:I|we) open the (?:"([^"]*)" )?link of the email with the subject "([^"]*)" to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-open-the-link-of-the-email-with-the-subject-to

### When I upload the image "webship-test-loaf.png" with the title "Webship test loaf"

Upload an image or a document from a file, as a person does on the library's upload page: the file chosen (it is sent at once), then the title it gets (in place of the file's name) and, when given, its collection, then "Update". A file is found in the project's tests/assets/ folder, else among this pack's fixtures (webship-test-loaf.png, webship-test-recipe.pdf).

```gherkin
When I upload the image "webship-test-loaf.png" with the title "Webship test loaf"
When I upload the document "webship-test-recipe.pdf" with the title "Webship test recipe"
And I upload the image "webship-test-loaf.png" with the title "Webship test loaf" to the collection "Other"
When we upload the document "webship-test-recipe.pdf" with the title "Webship test recipe" to the collection "Recipes"
When I upload the image "webship-test-loaf.png" with the title "Webship test focal point"
```

Pattern: `/^(?:I|we) upload the (image|document) "([^"]*)" with the title "([^"]*)"(?: to the collection "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-upload-the-image-with-the-title

### When I go to the image library

Open the image or document library.

```gherkin
When I go to the image library
When I go to the document library
Given I am on the image library
Given I am on the document library
When we go to the image library
```

Pattern: `/^(?:I go to|we go to|I am on|we are on) the (image|document) library$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-go-to-the-image-library

### When I search the image library for "loaf"

Search the library on screen with its search box (it swaps its results in, and the step waits for them).

```gherkin
When I search the image library for "loaf"
When I search the document library for "Cornbread"
And we search the image library for "Webship test"
When I search the document library for "Webship test"
When I search the image library for "Anadama"
```

Pattern: `/^(?:I|we) search the (image|document) library for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-search-the-image-library-for

### When I filter the image library by the collection "Other"

Show only the items of a collection in the library on screen (the "Collection" filter of "Show filters").

```gherkin
When I filter the image library by the collection "Other"
When I filter the document library by the collection "Recipes"
And we filter the image library by the collection "Bakeries"
When I filter the image library by the collection "Root"
When I filter the document library by the collection "Root"
```

Pattern: `/^(?:I|we) filter the (image|document) library by the collection "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-filter-the-image-library-by-the-collection

### Then the image library should list "Webship test loaf"

Assert that the library on screen (or opened when another page is on screen) lists an item by its title, or does not.

```gherkin
Then the image library should list "Webship test loaf"
Then the document library should list "Webship test recipe"
And the image library should not list "Webship test loaf"
Then the document library should not list "Webship test recipe"
Then the image library should list "Muddy Waters"
```

Pattern: `/^the (image|document) library should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-image-library-should-list

### When I edit the image "Webship test loaf"

Open an image or a document of the library in its edit page, by its title.

```gherkin
When I edit the image "Webship test loaf"
When I edit the document "Webship test recipe"
And we edit the image "Muddy Waters"
When I edit the document "Cookbook: Skillet Cornbread"
When I edit the image "Webship test loaf"
```

Pattern: `/^(?:I|we) edit the (image|document) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-edit-the-image

### When I set the focal point of the image to the area from 55% 40% to 75% 65%

Set the focal point of the image on screen (its edit page) as a person does: a box dragged over the picture, from one corner to the other, each given as a share of the picture's width and height; then "Save".

```gherkin
When I set the focal point of the image to the area from 55% 40% to 75% 65%
When I set the focal point of the image to the area from 10% 10% to 30% 30%
And we set the focal point of the image to the area from 40% 40% to 60% 60%
When I set the focal point of the image to the area from 0% 0% to 50% 50%
When I set the focal point of the image to the area from 50% 20% to 90% 80%
```

Pattern: `/^(?:I|we) set the focal point of the image to the area from (\d+)% (\d+)% to (\d+)% (\d+)%$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-set-the-focal-point-of-the-image-to-the-area-from-55-40-to-75-65

### Then the focal point of the image "Webship test loaf" should be centred at 65% 52%

Assert where the focal point of an image is: the centre of its box, as a share of the picture's width and height, within 3 points.

```gherkin
Then the focal point of the image "Webship test loaf" should be centred at 65% 52%
Then the focal point of the image "Webship test loaf" should be centred at 20% 20%
And the focal point of the image "Webship test focal point" should be centred at 50% 50%
Then the focal point of the image "Webship test loaf" should be centred at 25% 25%
Then the focal point of the image "Webship test loaf" should be centred at 70% 50%
```

Pattern: `/^the focal point of the image "([^"]*)" should be centred at (\d+)% (\d+)%$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-focal-point-of-the-image-should-be-centred-at-65-52

### Then the image "Webship test loaf" should be in the collection "Other"

Assert the collection an image or a document is in (on its edit page).

```gherkin
Then the image "Webship test loaf" should be in the collection "Other"
Then the document "Webship test recipe" should be in the collection "Recipes"
And the image "Webship test loaf" should be in the collection "Root"
Then the document "Cookbook: Skillet Cornbread" should be in the collection "Recipes"
Then the image "Muddy Waters" should be in the collection "Root"
```

Pattern: `/^the (image|document) "([^"]*)" should be in the collection "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-image-should-be-in-the-collection

### When I delete the image "Webship test loaf"

Delete an image or a document by its title: its edit page, "Delete" in the header's "Actions", then "Yes, delete".

```gherkin
When I delete the image "Webship test loaf"
When I delete the document "Webship test recipe"
And we delete the image "Webship test focal point"
When we delete the document "Webship test recipe"
When I delete the image "Webship test loaf"
```

Pattern: `/^(?:I|we) delete the (image|document) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-delete-the-image

### When I add the collection "Webship test collection"

Add a collection, under another one ("Root" when none is given): Settings › Collections, "Add a collection", its name and its parent, "Create".

```gherkin
When I add the collection "Webship test collection"
When I add the collection "Webship test recipes" under "Recipes"
And we add the collection "Webship test collection"
When I add the collection "Webship test bakeries" under "Bakeries"
When I add the collection "Webship test other" under "Other"
```

Pattern: `/^(?:I|we) add the collection "([^"]*)"(?: under "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-add-the-collection

### Then the collections should list "Webship test collection"

Assert that the collections list a collection by its name, or do not.

```gherkin
Then the collections should list "Webship test collection"
Then the collections should not list "Webship test collection"
And the collections should list "Bakeries"
Then the collections should list "Recipes"
Then the collections should not list "Webship test recipes"
```

Pattern: `/^the collections should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-collections-should-list

### When I delete the collection "Webship test collection"

Delete a collection by its name (its edit page, "Delete" in the header's "Actions", "Yes, delete"): only an empty collection can go.

```gherkin
When I delete the collection "Webship test collection"
When we delete the collection "Webship test recipes"
And I delete the collection "Webship test collection"
When I delete the collection "Webship test bakeries"
When I delete the collection "Webship test other"
```

Pattern: `/^(?:I|we) delete the collection "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-delete-the-collection

### When I add a temporary redirect from "/webship-test-old-bread" to the page "Breads"

Add a redirect from an old path of the site to a page (chosen in the page chooser) or to an address, temporary or permanent (permanent is the admin's default).

```gherkin
When I add a temporary redirect from "/webship-test-old-bread" to the page "Breads"
When I add a permanent redirect from "/webship-test-old-blog" to the page "Blog"
And we add a permanent redirect from "/webship-test-elsewhere" to "https://example.com/"
When I add a temporary redirect from "/webship-test-recipes" to the page "Recipes"
When I add a temporary redirect from "/webship-test-example" to "https://example.org/"
```

Pattern: `/^(?:I|we) add an? (temporary|permanent) redirect from "([^"]*)" to (?:the page "([^"]*)"|"([^"]*)")$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-add-a-temporary-redirect-from-to-the-page

### Then the redirects should list "/webship-test-old-bread" to "Breads"

Assert that the redirects list one from a path (to a page's title or an address, when given), or do not.

```gherkin
Then the redirects should list "/webship-test-old-bread" to "Breads"
Then the redirects should not list "/webship-test-old-bread"
And the redirects should list "/latest" to "Tracking Wild Yeast"
Then the redirects should list "/github"
Then the redirects should not list "/webship-test-old-blog"
```

Pattern: `/^the redirects should( not)* list "([^"]*)"(?: to "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-redirects-should-list-to

### Then "/webship-test-old-bread" should redirect to "/breads/"

Assert how the site answers an old path: a redirect (permanent 301, temporary 302) to a path or an address. The step asks the site itself, without following the redirect.

```gherkin
Then "/webship-test-old-bread" should redirect to "/breads/"
Then "/webship-test-old-bread" should redirect temporarily to "/breads/"
And "/webship-test-old-blog" should redirect permanently to "/blog/"
Then "/latest" should redirect temporarily to "/blog/tracking-wild-yeast/"
Then "/breads/baguete" should redirect permanently to "/breads/baguette/"
```

Pattern: `/^"([^"]*)" should redirect (temporarily |permanently )?to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-should-redirect-to

### When I delete the redirect "/webship-test-old-bread"

Delete a redirect by its old path: its page, "Delete" in the header's "Actions", "Yes, delete".

```gherkin
When I delete the redirect "/webship-test-old-bread"
When we delete the redirect "/webship-test-old-blog"
And I delete the redirect "/webship-test-elsewhere"
When I delete the redirect "/webship-test-recipes"
When I delete the redirect "/webship-test-example"
```

Pattern: `/^(?:I|we) delete the redirect "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-delete-the-redirect

### When I open the "Locked pages" report

Open a report by its name in the "Reports" menu of the sidebar.

```gherkin
When I open the "Locked pages" report
When I open the "Site history" report
And we open the "Workflows" report
When I open the "Aging pages" report
When I open the "Page types usage" report
```

Pattern: `/^(?:I|we) open the "([^"]*)" report$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-open-the-report

### Then the report should list "Contact Us"

Assert that the report on screen lists a row that holds a text (a page's title, an object's name), or does not.

```gherkin
Then the report should list "Contact Us"
Then the report should not list "Webship test page"
And the report should list "Southern Cornbread"
Then the report should list "Bread Page"
Then the report should not list "About"
```

Pattern: `/^the report should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-report-should-list

### Then the report row "Contact Us" should show "Locked by admin" in the "Locking status" column

Assert what the row of the report on screen that holds a text says in a column, by the column's heading ("Locking status", "Action", "Status", "Pages"); a part of the cell is enough.

```gherkin
Then the report row "Contact Us" should show "Locked by admin" in the "Locking status" column
Then the report row "Webship test page" should show "Deleted" in the "Action" column
And the report row "Southern Cornbread" should show "In progress" in the "Status" column
Then the report row "Bread Page" should show "11" in the "Pages" column
Then the report row "Webship test page" should show "Created" in the "Action" column
```

Pattern: `/^the report row "([^"]*)" should show "([^"]*)" in the "([^"]*)" column$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-report-row-should-show-in-the-column

### When I open the history of the page "Webship test page"

Open the history of a page, by its title, or of the page in the editor ("History" of its header).

```gherkin
When I open the history of the page "Webship test page"
When I open the history of the page
And we open the history of the page "Webship test revisions"
When we open the history of the page
When I open the history of the page "About"
```

Pattern: `/^(?:I|we) open the history of the page(?: "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-open-the-history-of-the-page

### Then the history should list "Published"

Assert that the history on screen has an entry of an action ("Created", "Draft saved", "Published", "Unpublished", "Locked", "Reverted to previous revision …"), or does not; a part of the words is enough.

```gherkin
Then the history should list "Published"
Then the history should list "Draft saved"
And the history should list "Reverted to previous revision"
Then the history should not list "Unpublished"
Then the history should list "Created"
```

Pattern: `/^the history should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-history-should-list

### Then the newest entry of the history should be "Draft saved"

Assert the newest entry of the history on screen (its action, and its tag: "CURRENT DRAFT", "LIVE VERSION").

```gherkin
Then the newest entry of the history should be "Draft saved"
Then the newest entry of the history should be "Published"
And the newest entry of the history should be "Reverted to previous revision"
Then the newest entry of the history should be "Unlocked"
Then the newest entry of the history should be "Locked"
```

Pattern: `/^the newest entry of the history should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-newest-entry-of-the-history-should-be

### When I compare the live version with the current draft

Compare two revisions of the page from its history: the current draft with the revision just before it ("Compare with previous version" in the current draft's menu), or the live version with the current draft ("Compare with current version" in the live revision's menu).

```gherkin
When I compare the live version with the current draft
When I compare the current draft with the previous version
And we compare the live version with the current draft
When we compare the current draft with the previous version
Then I compare the live version with the current draft
```

Pattern: `/^(?:I|we) compare the (live version with the current draft|current draft with the previous version)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-compare-the-live-version-with-the-current-draft

### Then the comparison should show "Introduction" changed from "First" to "Second"

Assert a change of a comparison: the field, the words that went and the words that came.

```gherkin
Then the comparison should show "Introduction" changed from "First" to "Second"
Then the comparison should show "Title" changed from "Webship test page" to "Webship test page renamed"
And the comparison should show "Introduction" changed from "First words." to "Second words."
Then the comparison should show "Title" changed from "renamed" to "page"
Then the comparison should show "Introduction" changed from "Second" to "First"
```

Pattern: `/^the comparison should show "([^"]*)" changed from "([^"]*)" to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-comparison-should-show-changed-from-to

### When I revert the page to the live version

Go back to the live version of the page: "Review this version" of the live revision in the history, then "Replace current draft". The page's draft is the live version again (and it stays live).

```gherkin
When I revert the page to the live version
When we revert the page to the live version
And I revert the page to the live version
When I revert the page to the live version
Then I revert the page to the live version
```

Pattern: `/^(?:I|we) revert the page to the live version$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-revert-the-page-to-the-live-version

### Given I am a logged in user with the "editor" user

Log in to the admin as an account of the users registry (`worldParameters.users` in cucumber.js), by its handle. An account that logged in earlier in the run takes its session over; otherwise the step logs in through the login form. The step ends on the dashboard.

```gherkin
Given I am a logged in user with the "editor" user
Given we are a logged in user with the "administrator" user
Given I am a logged in user with "moderator"
And I am a logged in user with the "moderator" user
Given we are a logged in user with the "editor" user
```

Pattern: `/^(I am |we are )*a logged in user with( the)* "([^"]*)"( user)*$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/given-i-am-a-logged-in-user-with-the-user

### When I log in as "editor" with the login form

Log in through the admin login form as an account of the users registry, as a person does: a new session, never one taken over. For the scenarios that test the form itself; the step fails when the admin refuses the login.

```gherkin
When I log in as "editor" with the login form
When we log in as "moderator" with the login form
And I log in as "administrator" with the login form
When I log in as "moderator" with the login form
Then we log in as "editor" with the login form
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the login form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-log-in-as-with-the-login-form

### When I try to log in as "member" with the login form

Try to log in through the admin login form as an account of the users registry, without expecting the login to succeed (an account the admin refuses: one without access to the admin, an inactive one): assert the outcome with the next step. No password is written in the feature.

```gherkin
When I try to log in as "member" with the login form
When we try to log in as "member" with the login form
And I try to log in as "editor" with the login form
When I try to log in as "moderator" with the login form
When we try to log in as "administrator" with the login form
```

Pattern: `/^(I |we )*try to log in as "([^"]*)" with the login form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-try-to-log-in-as-with-the-login-form

### When I log in with the username "nobody" and the password "Wrong-password-1"

Send the admin login form with a user name and a password. The step does not expect the login to succeed: assert the outcome with the next step.

```gherkin
When I log in with the username "nobody" and the password "Wrong-password-1"
When we log in with the username "editor" and the password "Not-the-password-2"
And I log in with the username "member" and the password "dD.123123ddd"
When I log in with the username "" and the password ""
When we log in with the username "inactive" and the password "changeme"
```

Pattern: `/^(I |we )*log in with the username "([^"]*)" and the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-log-in-with-the-username-and-the-password

### Then the login should be refused with "Your username and password didn't match. Please try again."

Assert that the login page refused the login with an error (or a part of it), and that nobody got into the admin. The admin writes one error for a wrong password, an unknown user name and an inactive account alike, another for an account that may not use the admin, and "This field is required." under an empty field.

```gherkin
Then the login should be refused with "Your username and password didn't match. Please try again."
Then the login should be refused with "You do not have permission to access the admin."
And the login should be refused with "didn't match"
Then the login should be refused with "This field is required."
Then the login should be refused with "Please try again."
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-login-should-be-refused-with

### Given I am not logged in

Start as a visitor of the admin: no session (the cookies of the browser cleared), on the admin login page.

```gherkin
Given I am not logged in
Given we are not logged in
And I am not logged in
Given I am not logged in
When we are not logged in
```

Pattern: `/^(I am |we are )*not logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/given-i-am-not-logged-in

### When I log out

Log out as a person does: "Log out" in the account menu at the foot of the sidebar (a form the admin sends with POST), then the login page with "You have been successfully logged out.". On a page that is not the admin's, the step opens the dashboard first.

```gherkin
When I log out
When we log out
And I log out
Then I log out
Given I log out
```

Pattern: `/^(I |we )*log out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-log-out

### Then I should be logged in as "editor"

Assert who is signed in to the admin: a handle of the users registry (its email address, else its user name), an email address or a user name. The step asks the admin's account page with the cookies of the browser; the page on screen stays as it is.

```gherkin
Then I should be logged in as "editor"
Then we should be logged in as "administrator"
And I should be logged in as "moderator"
Then I should be logged in as "editor@example.com"
And we should be logged in as "moderator"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-i-should-be-logged-in-as

### Then I should be logged in

Assert that someone is, or nobody is, logged in to the admin (its account page opens, or sends the browser to the login page). The page on screen stays as it is.

```gherkin
Then I should be logged in
Then I should not be logged in
And we should be logged in
And we should not be logged in
Then I should not be logged in
```

Pattern: `/^(I |we )*should( not)* be logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-i-should-be-logged-in

### Then I should be on the login page

Assert that the page is the admin login page (the form with "Username" and "Password" a visitor is sent to), with the page asked for kept for after the login when there was one.

```gherkin
Then I should be on the login page
Then we should be on the login page
And I should be on the login page
Then I should be on the login page
And we should be on the login page
```

Pattern: `/^(I |we )*should be on the login page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-i-should-be-on-the-login-page

### Then I should not be allowed to open "/admin/users/"

Assert that the account of this browser may not open an admin page: the admin sends it to the dashboard with "Sorry, you do not have permission to access this area.", a visitor to the login page, or it answers 403. An address of the admin is a path under the admin ("/admin/users/").

```gherkin
Then I should not be allowed to open "/admin/users/"
Then we should not be allowed to open "/admin/groups/"
And I should not be allowed to open "/admin/redirects/"
Then I should not be allowed to open "/admin/sites/"
Then I should not be allowed to open "/admin/workflows/list/"
```

Pattern: `/^(I |we )*should not be allowed to open "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-i-should-not-be-allowed-to-open

### When I ask for a password reset link for "editor"

Ask for a password reset as a person does: "Forgotten password?" on the login page, the email address of an account of the users registry (or an address), "Reset password". The site answers every address alike ("A link to reset your password has been emailed to you if an account exists for this address.").

```gherkin
When I ask for a password reset link for "editor"
When we ask for a password reset link for "moderator"
And I ask for a password reset link for "nobody@example.com"
When I ask for a password reset link for "administrator"
When I ask for a password reset link for "editor@example.com"
```

Pattern: `/^(I |we )*ask for a password reset link for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-ask-for-a-password-reset-link-for

### When I set the password of "editor" on the reset page

On the page a reset link opens ("Set your new password"), set the password of an account of the users registry as its new password, as a person does: "New password", "New password confirmation", "Reset password". The account keeps the password the registry knows, so the suite can go on logging in with it; no password is written in the feature.

```gherkin
When I set the password of "editor" on the reset page
When we set the password of "moderator" on the reset page
And I set the password of "editor" on the reset page
When I set the password of "administrator" on the reset page
When we set the password of "editor" on the reset page
```

Pattern: `/^(?:I|we) set the password of "([^"]*)" on the reset page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-set-the-password-of-on-the-reset-page

### When I search the site for "bread"

Search the site with the search box of the page on screen, as a visitor does (the site's own search form: the form of role "search", or the field of type "search"). The step waits for the results page.

```gherkin
When I search the site for "bread"
When we search the site for "cornbread"
And I search the site for "Anadama"
When I search the site for "zzzznothing"
When I search the site for "blog"
```

Pattern: `/^(?:I|we) search the site for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-search-the-site-for

### Then the search results should list "Anadama"

Assert that the results of a search of the site list a page by (a part of) its title, or do not.

```gherkin
Then the search results should list "Anadama"
Then the search results should not list "Webship test page"
And the search results should list "Bread and Circuses"
Then the search results should list "Hot Cross Bun"
Then the search results should not list "Anadama"
```

Pattern: `/^the search results should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-search-results-should-list

### Then I should see the quick actions of the admin

Assert that the page of the site shows the quick actions of an account of the admin (the user bar), or does not: a visitor never gets them.

```gherkin
Then I should see the quick actions of the admin
Then I should not see the quick actions of the admin
And we should see the quick actions of the admin
Then we should not see the quick actions of the admin
Then I should see the quick actions of the admin
```

Pattern: `/^(?:I|we) should( not)* see the quick actions of the admin$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-i-should-see-the-quick-actions-of-the-admin

### When I choose "Edit this page" from the quick actions

Choose a quick action of the page on screen ("Edit this page", "Go to Wagtail admin", "Add a child page", "Show in Explorer"): the user bar opened, then the action; the step waits for the page it leads to.

```gherkin
When I choose "Edit this page" from the quick actions
When I choose "Add a child page" from the quick actions
And we choose "Edit this page" from the quick actions
When I choose "Show in Explorer" from the quick actions
When we choose "Edit this page" from the quick actions
```

Pattern: `/^(?:I|we) choose "([^"]*)" from the quick actions$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-choose-from-the-quick-actions

### When I go to the "Bread types" snippets

Open the listing of a kind of snippet, by the name the sidebar gives it ("Bread types", "People", "Footer text").

```gherkin
When I go to the "Bread types" snippets
When I go to the "People" snippets
And we go to the "Footer text" snippets
When I go to the "Bread ingredients" snippets
When I go to the "Bread types" snippets
```

Pattern: `/^(?:I|we) go to the "([^"]*)" snippets$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-go-to-the-snippets

### When I add to the "Bread types" snippets:

Add a snippet of a kind with its fields (a table of two columns: the field, by its label, and its value), as a person does: the listing's "Add …" button, the fields, "Save".

```gherkin
When I add to the "Bread types" snippets:
When we add to the "Bread ingredients" snippets:
And I add to the "Bread types" snippets:
When I add to the "Bread types" snippets:
When we add to the "Bread types" snippets:
```

Pattern: `/^(?:I|we) add to the "([^"]*)" snippets:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-add-to-the-snippets

### Then the "Bread types" snippets should list "Webship test bread type"

Assert that the listing of a kind of snippet lists one by its title (the first column), or does not.

```gherkin
Then the "Bread types" snippets should list "Webship test bread type"
Then the "Bread types" snippets should not list "Webship test bread type"
And the "People" snippets should list "Roberta Johnson"
Then the "Bread types" snippets should list "Cornbread"
Then the "Bread ingredients" snippets should not list "Webship test flour"
```

Pattern: `/^the "([^"]*)" snippets should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-snippets-should-list

### Then the "Bread types" snippets should count 17

Assert how many snippets of a kind there are, as their listing counts them ("17 bread types").

```gherkin
Then the "Bread types" snippets should count 17
Then the "People" snippets should count 4
And the "Bread types" snippets should count 18
Then the "Footer text" snippets should count 1
Then the "Bread ingredients" snippets should count 50
```

Pattern: `/^the "([^"]*)" snippets should count (\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-snippets-should-count-17

### When I delete "Webship test bread type" from the "Bread types" snippets

Delete a snippet from its listing: the row's "More options" menu, "Delete", then "Yes, delete".

```gherkin
When I delete "Webship test bread type" from the "Bread types" snippets
When we delete "Webship test flour" from the "Bread ingredients" snippets
And I delete "Webship test rye" from the "Bread types" snippets
When I delete "Webship test bun" from the "Bread types" snippets
When we delete "Webship test flatbread" from the "Bread types" snippets
```

Pattern: `/^(?:I|we) delete "([^"]*)" from the "([^"]*)" snippets$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-delete-from-the-snippets

### Given there is no "Webship test bread type" in the "Bread types" snippets

Make sure a kind of snippet has none of a title: one a run that was stopped half way left (or that the editor's autosave made) is deleted from its listing. The scenario's account needs the permission to delete it.

```gherkin
Given there is no "Webship test bread type" in the "Bread types" snippets
Given there is no "Webship test flour" in the "Bread ingredients" snippets
And there is no "Webship test rye" in the "Bread types" snippets
Given there is no "Webship test bun" in the "Bread types" snippets
Given there is no "Webship test flatbread" in the "Bread types" snippets
```

Pattern: `/^there is no "([^"]*)" in the "([^"]*)" snippets$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/given-there-is-no-in-the-snippets

### When I add a "Heading block" block to "Page body"

Add a block of a kind at the end of a field of blocks: the field's last "Insert a block" button, then the kind by its name in the chooser that opens.

```gherkin
When I add a "Heading block" block to "Page body"
When we add a "Paragraph block" block to "Page body"
And I add a "Block quote" block to "Page body"
When I add a "Paragraph block" block to "Page body"
When I add a "Image block" block to "Page body"
```

Pattern: `/^(?:I|we) add an? "([^"]*)" block to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-add-a-block-to

### When I set "Heading text" to "Our oven" in block 1 of "Page body"

Set a field of a block, by the field's label inside the block ("Heading text", "Size"); a block of rich text (a paragraph) is set with the name of its kind ("Paragraph block").

```gherkin
When I set "Heading text" to "Our oven" in block 1 of "Page body"
When I set "Size" to "H3" in block 1 of "Page body"
And I set "Paragraph block" to "Fresh bread every morning." in block 2 of "Page body"
When we set "Quote text" to "Bread is life." in block 3 of "Page body"
When I set "Heading text" to "Our flour" in block 2 of "Page body"
```

Pattern: `/^(?:I|we) set "([^"]*)" to "([^"]*)" in block (\d+) of "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-set-to-in-block-1-of

### When I move block 2 of "Page body" up

Move a block of a field up or down by one place, with the block's own buttons ("Move up", "Move down").

```gherkin
When I move block 2 of "Page body" up
When I move block 1 of "Page body" down
And we move block 3 of "Page body" up
When I move block 2 of "Page body" down
When I move block 2 of "Page body" up
```

Pattern: `/^(?:I|we) move block (\d+) of "([^"]*)" (up|down)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-move-block-2-of-up

### When I remove block 1 of "Page body"

Remove a block of a field with its "Delete" button, or make a copy of it with its "Duplicate" button (the copy comes right after it).

```gherkin
When I remove block 1 of "Page body"
When I duplicate block 1 of "Page body"
And we remove block 2 of "Page body"
When I duplicate block 2 of "Page body"
When I remove block 3 of "Page body"
```

Pattern: `/^(?:I|we) (remove|duplicate) block (\d+) of "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-remove-block-1-of

### Then "Page body" should have 2 blocks

Assert how many blocks a field of blocks has.

```gherkin
Then "Page body" should have 2 blocks
Then "Page body" should have 1 block
And "Page body" should have 0 blocks
Then "Page body" should have 3 blocks
Then "Page body" should have 2 blocks
```

Pattern: `/^"([^"]*)" should have (\d+) blocks?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-should-have-2-blocks

### Then the blocks of "Page body" should be "Heading block", "Paragraph block"

Assert the kinds of the blocks of a field, in their order from the top.

```gherkin
Then the blocks of "Page body" should be "Heading block", "Paragraph block"
Then the blocks of "Page body" should be "Paragraph block", "Heading block"
And the blocks of "Page body" should be "Paragraph block"
Then the blocks of "Page body" should be "Heading block", "Heading block", "Paragraph block"
Then the blocks of "Page body" should be "Block quote", "Paragraph block"
```

Pattern: `/^the blocks of "([^"]*)" should be ((?:"[^"]*"(?:, )?)+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-blocks-of-should-be

### Then the users list should show "administrator" with the access level "Admin"

Assert a column of an account in the users list ("Access level": "Admin" for a superuser; "Active": "True" or "False"; "Name"), by the account's user name or a handle of the users registry.

```gherkin
Then the users list should show "administrator" with the access level "Admin"
Then the users list should show "editor" with the access level ""
And the users list should show "member" as active
Then the users list should show "inactive" as not active
Then the users list should show "moderator" with the name "Jordan Rules"
```

Pattern: `/^the users list should show "([^"]*)" (?:with the (access level|name) "([^"]*)"|as (not )?active)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-users-list-should-show-with-the-access-level

### Then the group "Editors" should be allowed to "Edit" the pages under "Root"

Assert a permission of a group on the pages under a page ("Add", "Edit", "Publish", "Lock", "Unlock", "Bulk delete"), as its "Page permissions" table ticks it, or does not.

```gherkin
Then the group "Editors" should be allowed to "Edit" the pages under "Root"
Then the group "Editors" should not be allowed to "Publish" the pages under "Root"
And the group "Moderators" should be allowed to "Publish" the pages under "Root"
Then the group "Moderators" should be allowed to "Lock" the pages under "Root"
Then the group "Editors" should not be allowed to "Lock" the pages under "Root"
```

Pattern: `/^the group "([^"]*)" should( not)* be allowed to "([^"]*)" the pages under "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-group-should-be-allowed-to-the-pages-under

### Then the group "Editors" should have the permission "Can add footer text"

Assert another permission of a group (its "Other permissions" and the object permissions, by the words of the permission), as its page ticks it, or does not.

```gherkin
Then the group "Editors" should have the permission "Can add footer text"
Then the group "Editors" should have the permission "Can change person"
And the group "Editors" should not have the permission "Can add user"
Then the group "Moderators" should not have the permission "Can change user"
Then the group "Editors" should not have the permission "Can delete group"
```

Pattern: `/^the group "([^"]*)" should( not)* have the permission "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-group-should-have-the-permission

### When I approve the page "Webship test page"

Review a page awaiting this account's review, from the dashboard's "Awaiting your review": approve it, or request changes, with a comment or without (the comment goes in the dialog the action opens, and in the mail to the account that submitted the page). The last task's approval publishes the page.

```gherkin
When I approve the page "Webship test page"
When I approve the page "Webship test page" with the comment "Looks good."
When I request changes to the page "Webship test page" with the comment "Please add a photo."
And we request changes to the page "Webship test page" with the comment "A title, please."
When we approve the page "Webship test page" with the comment "Ready to go."
```

Pattern: `/^(?:I|we) (approve|request changes to) the page "([^"]*)"(?: with the comment "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/when-i-approve-the-page

### Then my page "Webship test page" should be "Awaiting Moderators approval"

Assert the task of a page that this account submitted, as the dashboard's "Your pages and snippets in a workflow" says it ("Awaiting Moderators approval", "Changes requested at Moderators approval").

```gherkin
Then my page "Webship test page" should be "Awaiting Moderators approval"
Then my page "Webship test page" should be "Changes requested at Moderators approval"
And my page "Muddy Waters" should be "Awaiting Moderators approval"
Then my page "Webship test page" should be "Changes requested"
Then my page "Webship test page" should be "Awaiting"
```

Pattern: `/^my page "([^"]*)" should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-my-page-should-be

### Then the page "Webship test page" should be awaiting my review

Assert that a page is awaiting this account's review on the dashboard, or is not.

```gherkin
Then the page "Webship test page" should be awaiting my review
Then the page "Webship test page" should not be awaiting my review
And the page "Southern Cornbread" should be awaiting my review
Then the page "Muddy Waters" should be awaiting my review
Then the page "About" should not be awaiting my review
```

Pattern: `/^the page "([^"]*)" should( not)* be awaiting my review$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wagtail-step-definitions/then-the-page-should-be-awaiting-my-review
