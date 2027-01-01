# @webship-js/craft-cms-steps

> Source: @webship-js/craft-cms-steps 2.0.6 (npm, MIT), https://github.com/webship/craft-cms-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I upload the file "tests/fixtures/pixel.png" to the assets index
- Then "Harbour" should show a thumbnail in the index
- Then I should see the file conflict question
- When I answer the file conflict with "Keep both"
- When I go to the control panel page "entries"
- When I click "Entries" in the control panel navigation
- Then I should see "Entries" in the control panel navigation
- Then the control panel navigation item "Entries" should be selected
- When I click "Tokens" under "GraphQL" in the control panel navigation
- When I choose "Notes" from the menu of the "Blog" crumb
- Then the control panel breadcrumb should be "Entries > Blog > Launch day"
- When I click "Blog" in the control panel breadcrumb
- Then the control panel heading should be "Entries"
- Then I should see the notification "Entry saved."
- Then I should not see an error notification
- Then I should see the unauthorized screen
- Then I should be allowed to open the control panel page "entries"
- When I open the "Passkeys" screen of the section navigation
- Then the control panel system name should be "Webship Test Site"
- When I start a new entry in the "Blog" section
- When I save the edit form
- Then the save button of the edit form should read "Create entry"
- When I choose "Save and continue editing" from the save menu of the edit form
- When I choose "Delete entry" from the actions menu of the edit form
- Then the actions menu of the edit form should offer "Delete entry"
- Then the edit form should have the "Summary" field
- When I open the "Details" tab of the edit form
- When I wait for the edit form to store my changes
- Then I should see the unsaved changes notice
- When I discard the unsaved changes
- When I create a draft from the edit form
- When I apply the draft
- Then the edit form should show the "Draft 1" version
- When I switch the edit form to the "Current" version
- Then the version menu of the edit form should list "Revision 2"
- Then the edit form should show the status "Live"
- When I open "Launch day" in a slide-out editor
- Then I should see a slide-out editor
- When I close the slide-out editor
- When I open the preview of the edit form
- Then the preview should show "Launch day"
- When I close the preview
- When I view the page of the edit form on the site
- When I fill in the "Summary" field with "A short summary."
- Then the "Summary" field should have the value "A short summary."
- When I fill in the rich text field "Body" with "The full story."
- Then the rich text field "Body" should contain "The full story."
- When I switch the "Featured" switch on
- Then the "Featured" switch should be on
- When I choose "Guide" in the "Kind" dropdown
- Then the "Kind" dropdown should show "Guide"
- When I set the "Event date" date to "3/15/2026"
- Then the "Event date" date should be "3/15/2026"
- When I add "Harbour" to the "Hero image" field
- When I remove "Harbour" from the "Hero image" field
- Then the "Hero image" field should hold "Harbour"
- When I upload the file "tests/fixtures/pixel.png" to the "Hero image" field
- When I add the tag "howto" to the "Keywords" field
- When I add a "Text block" block to the "Blocks" field
- When I fill in "Text" with "A first paragraph." in block 1 of the "Blocks" field
- When I delete block 2 of the "Blocks" field
- Then the "Blocks" field should have 2 blocks
- Then block 1 of the "Blocks" field should be a "Text block" block
- Then the "Summary" field should have the error "cannot be blank"
- Then the error summary of the edit form should count 3 errors
- Then the error summary of the edit form should name "Summary"
- Then the "Summary" field should be marked as required
- Then the "Summary" field should have 160 characters left
- When I open the "Blog" source of the index
- Then I should see the "Blog" source in the index
- Then the "Blog" source of the index should be selected
- When I search the index for "launch"
- When I clear the search of the index
- When I filter the index by the "Disabled" status
- When I sort the index by "Title" in "ascending" order
- When I switch the index to the "cards" view
- Then I should see "Launch day" in the index
- Then the index should hold 14 items
- Then the index should show items 1 to 100 of 120
- When I go to the next page of the index
- Then "Launch day" should have the status "Live" in the index
- Then "Harbour" should show "harbour.png" in the "Filename" column of the index
- Then "Launch day" should come before "Writing good scenarios" in the index
- When I select "Launch day" in the index
- When I select all items in the index
- Then 2 items should be selected in the index
- When I set the status of the selected items to "Disabled"
- When I choose "Delete" for the selected items of the index
- When I click the "Entry" column heading of the index
- Then the index should be sorted by "Post Date" in "descending" order
- When I show the "Slug" column of the index
- Then "Team" should be at level 2 in the index
- When I move "Contact" above "About" in the index
- Then the selected items should offer the action "Delete"
- When I open "Launch day" from the index
- Given there is no entry titled "Draft idea"
- Given I am logged in to the control panel as "admin"
- When I log in to the control panel with the username "admin" and the password "wrong-password"
- When I log out of the control panel
- Then I should be logged in to the control panel
- Then I should be logged in to the control panel as "admin"
- Then I should see the control panel login form
- Then I should see the login error "Invalid username or password."
- When I ask for a password reset for "admin"
- Then I should see the password reset confirmation
- When I open the password reset link sent to "admin@example.com"
- When I choose the new password "Admin123456789!"
- Then I should see the new password error "should contain at least 6 characters"
- Then "blog/launch-day" should be published on the site
- Then the site should be powered by "Craft CMS"
- When I go to page 2 of the "blog" listing
- Then I should be on page 2 of the listing
- When I visit the page of "Launch day" from the index

Craft CMS step definitions for webship-js (Playwright and Cucumber): the control panel session, navigation and notices, entries with drafts and revisions, the element index, slide-out editors, fields, assets, categories, users and permissions, and the front end.

- Install: `npm install --save-dev @webship-js/craft-cms-steps`
- npm: https://www.npmjs.com/package/@webship-js/craft-cms-steps
- Source: https://github.com/webship/craft-cms-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions
- Load it: add `'node_modules/@webship-js/craft-cms-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (113)

### When I upload the file "tests/fixtures/pixel.png" to the assets index

Upload a file to the assets index with its "Upload files" button: the file lands in the volume and the folder the index shows. When the volume already has a file of that name the control panel asks what to do: answer with `I answer the file conflict with "Keep both"`.

```gherkin
When I upload the file "tests/fixtures/pixel.png" to the assets index
When we upload the file "tests/fixtures/pixel.png" to the assets index
And I upload the file "tests/fixtures/photo.jpg" to the assets index
When I upload the file "tests/fixtures/report.pdf" to the assets index
And we upload the file "tests/fixtures/logo.png" to the assets index
```

Pattern: `/^(I |we )*upload the file "([^"]*)" to the assets index$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-upload-the-file-to-the-assets-index

### Then "Harbour" should show a thumbnail in the index

Assert that an item of the index shows a thumbnail that loaded: for an image asset, the transform of the image the system generated.

```gherkin
Then "Harbour" should show a thumbnail in the index
Then "Meadow" should show a thumbnail in the index
Then "Pixel" should show a thumbnail in the index
And "Harbour" should show a thumbnail in the index
And "Meadow" should show a thumbnail in the index
```

Pattern: `/^"([^"]*)" should show a thumbnail in the index$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-should-show-a-thumbnail-in-the-index

### Then I should see the file conflict question

Assert that the control panel asks, or does not ask, what to do with an uploaded file whose name the volume already has.

```gherkin
Then I should see the file conflict question
Then I should not see the file conflict question
Then we should see the file conflict question
And I should see the file conflict question
But I should not see the file conflict question
```

Pattern: `/^(I |we )*should( not)* see the file conflict question$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-i-should-see-the-file-conflict-question

### When I answer the file conflict with "Keep both"

Answer the question about an uploaded file whose name the volume already has: "Keep both" stores the upload under another name, "Replace it" puts it in the place of the file that is there, "Cancel" drops the upload.

```gherkin
When I answer the file conflict with "Keep both"
When I answer the file conflict with "Replace it"
When I answer the file conflict with "Cancel"
When we answer the file conflict with "Replace it"
And I answer the file conflict with "Keep both"
```

Pattern: `/^(I |we )*answer the file conflict with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-answer-the-file-conflict-with

### When I go to the control panel page "entries"

Open a control panel page by its name (dashboard, entries, categories, assets, my account, utilities, system report, settings, sections, entry types, fields, sites, volumes, filesystems, category groups, tag groups, user settings, plugins, ...) or by its path after the control panel trigger. An address the control panel does not know fails the step.

```gherkin
When I go to the control panel page "entries"
When I go to the control panel page "settings"
Given I am on the control panel page "dashboard"
When we go to the control panel page "content/entries/blog"
Given we are on the control panel page "tag groups"
```

Pattern: `/^(I |we )*(go to|am on|are on) the control panel page "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-go-to-the-control-panel-page

### When I click "Entries" in the control panel navigation

Click an item of the primary navigation of the control panel by its label.

```gherkin
When I click "Entries" in the control panel navigation
When I click "Assets" in the control panel navigation
When we click "Categories" in the control panel navigation
And I click "Settings" in the control panel navigation
When I click "Dashboard" in the control panel navigation
```

Pattern: `/^(I |we )*click "([^"]*)" in the control panel navigation$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-click-in-the-control-panel-navigation

### Then I should see "Entries" in the control panel navigation

Assert that the primary navigation of the control panel shows, or does not show, an item: what an account may do decides what it sees.

```gherkin
Then I should see "Entries" in the control panel navigation
Then I should not see "Settings" in the control panel navigation
Then we should see "Assets" in the control panel navigation
Then I should not see "Users" in the control panel navigation
And we should not see "Utilities" in the control panel navigation
```

Pattern: `/^(I |we )*should( not)* see "([^"]*)" in the control panel navigation$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-i-should-see-in-the-control-panel-navigation

### Then the control panel navigation item "Entries" should be selected

Assert which item of the primary navigation is the current one.

```gherkin
Then the control panel navigation item "Entries" should be selected
Then the control panel navigation item "Dashboard" should be selected
Then the control panel navigation item "Assets" should be selected
And the control panel navigation item "Categories" should be selected
Then the control panel navigation item "Settings" should be selected
```

Pattern: `/^the control panel navigation item "([^"]*)" should be selected$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-the-control-panel-navigation-item-should-be-selected

### When I click "Tokens" under "GraphQL" in the control panel navigation

Click an item of a sub navigation of the primary navigation: the items a top-level item unfolds ("Schemas" and "Tokens" under "GraphQL", the pages a plugin lists under its own item).

```gherkin
When I click "Tokens" under "GraphQL" in the control panel navigation
When I click "Schemas" under "GraphQL" in the control panel navigation
When we click "Tokens" under "GraphQL" in the control panel navigation
And I click "Schemas" under "GraphQL" in the control panel navigation
When I click "Orders" under "Commerce" in the control panel navigation
```

Pattern: `/^(I |we )*click "([^"]*)" under "([^"]*)" in the control panel navigation$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-click-under-in-the-control-panel-navigation

### When I choose "Notes" from the menu of the "Blog" crumb

Choose another item from the menu of a crumb of the control panel breadcrumb: the section crumb of an entry lists the other sections, the group crumb of a category the other groups.

```gherkin
When I choose "Notes" from the menu of the "Blog" crumb
When I choose "Pages" from the menu of the "Blog" crumb
When we choose "Blog" from the menu of the "Pages" crumb
And I choose "Singles" from the menu of the "Blog" crumb
When I choose "Notes" from the menu of the "Pages" crumb
```

Pattern: `/^(I |we )*choose "([^"]*)" from the menu of the "([^"]*)" crumb$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-choose-from-the-menu-of-the-crumb

### Then the control panel breadcrumb should be "Entries > Blog > Launch day"

Assert the breadcrumb trail of the control panel screen, the crumbs joined by " > ".

```gherkin
Then the control panel breadcrumb should be "Entries > Blog > Launch day"
Then the control panel breadcrumb should be "Settings > Sections"
Then the control panel breadcrumb should be "Entries > Pages > About"
And the control panel breadcrumb should be "Settings > Entry Types"
Then the control panel breadcrumb should be "Categories > Topics > Product"
```

Pattern: `/^the control panel breadcrumb should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-the-control-panel-breadcrumb-should-be

### When I click "Blog" in the control panel breadcrumb

Click a crumb of the control panel breadcrumb by its text.

```gherkin
When I click "Blog" in the control panel breadcrumb
When I click "Entries" in the control panel breadcrumb
When we click "Settings" in the control panel breadcrumb
And I click "Categories" in the control panel breadcrumb
When I click "Topics" in the control panel breadcrumb
```

Pattern: `/^(I |we )*click "([^"]*)" in the control panel breadcrumb$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-click-in-the-control-panel-breadcrumb

### Then the control panel heading should be "Entries"

Assert the heading of the control panel screen (`#page-heading`).

```gherkin
Then the control panel heading should be "Entries"
Then the control panel heading should be "Dashboard"
Then the control panel heading should be "Launch day"
And the control panel heading should be "Create a new entry"
Then the control panel heading should be "Settings"
```

Pattern: `/^the control panel heading should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-the-control-panel-heading-should-be

### Then I should see the notification "Entry saved."

Assert a notification of the control panel: the message it shows at the corner of the screen after an action ("Entry saved.", "Couldn’t save entry."), optionally of one type: success, error or notice.

```gherkin
Then I should see the notification "Entry saved."
Then I should see the success notification "Entry created."
Then I should see the error notification "Couldn’t create entry."
Then we should see the notification "Draft saved."
Then I should see the notice notification "Entries deleted."
```

Pattern: `/^(I |we )*should see the (success |error |notice )?notification "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-i-should-see-the-notification

### Then I should not see an error notification

Assert that the control panel showed no error notification since the last action.

```gherkin
Then I should not see an error notification
Then we should not see an error notification
And I should not see an error notification
But I should not see an error notification
And we should not see an error notification
```

Pattern: `/^(I |we )*should not see an error notification$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-i-should-not-see-an-error-notification

### Then I should see the unauthorized screen

Assert that the control panel answered with its "Unauthorized" screen, optionally with a message: what an account without the permission gets.

```gherkin
Then I should see the unauthorized screen
Then I should see the unauthorized screen with "User is not permitted to perform this action."
Then we should see the unauthorized screen
Then I should see the unauthorized screen with "not authorized to edit this element"
And we should see the unauthorized screen with "not authorized"
```

Pattern: `/^(I |we )*should see the unauthorized screen(?: with "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-i-should-see-the-unauthorized-screen

### Then I should be allowed to open the control panel page "entries"

Assert that the signed-in account may, or may not, open a control panel page (by name or path): the step opens it and reads the answer.

```gherkin
Then I should be allowed to open the control panel page "entries"
Then I should not be allowed to open the control panel page "settings"
Then we should not be allowed to open the control panel page "globals"
Then I should not be allowed to open the control panel page "utilities/system-report"
And I should be allowed to open the control panel page "assets"
```

Pattern: `/^(I |we )*should( not)* be allowed to open the control panel page "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-i-should-be-allowed-to-open-the-control-panel-page

### When I open the "Passkeys" screen of the section navigation

Open a screen of the section navigation at the side of a control panel screen: "Preferences" of the account, "Settings" of the user settings.

```gherkin
When I open the "Passkeys" screen of the section navigation
When I open the "Addresses" screen of the section navigation
When we open the "Profile" screen of the section navigation
And I open the "Preferences" screen of the section navigation
When I open the "Password & Verification" screen of the section navigation
```

Pattern: `/^(I |we )*open the "([^"]*)" screen of the section navigation$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-open-the-screen-of-the-section-navigation

### Then the control panel system name should be "Webship Test Site"

Assert the system name the control panel shows at the top of its sidebar.

```gherkin
Then the control panel system name should be "Webship Test Site"
Then the control panel system name should be "My Site"
And the control panel system name should be "Webship Test Site"
Then the control panel system name should be "Acme"
Then the control panel system name should be "Staging"
```

Pattern: `/^the control panel system name should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-the-control-panel-system-name-should-be

### When I start a new entry in the "Blog" section

Start a new entry in a section, or a new category in a category group: open the index, choose the source and press its "New" button. The edit form opens on a new, unsaved element.

```gherkin
When I start a new entry in the "Blog" section
When I start a new entry in the "Pages" section
When I start a new category in the "Topics" group
When we start a new entry in the "Notes" section
And I start a new category in the "Topics" group
```

Pattern: `/^(I |we )*start a new (entry|category) in the "([^"]*)" (?:section|group)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-start-a-new-entry-in-the-section

### When I save the edit form

Save the edit form with its main button, whatever it reads: "Save", "Create entry", "Save draft". The step works on the slide-out editor when one is open, else on the page, and waits for the result. Assert the result with the next step: a notification, or the errors of the form.

```gherkin
When I save the edit form
When we save the edit form
And I save the edit form
And we save the edit form
Then I save the edit form
```

Pattern: `/^(I |we )*save the edit form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-save-the-edit-form

### Then the save button of the edit form should read "Create entry"

Assert what the main button of the edit form reads: "Create entry" on a new entry, "Save" on a saved one, "Save draft" on a draft.

```gherkin
Then the save button of the edit form should read "Create entry"
Then the save button of the edit form should read "Save"
Then the save button of the edit form should read "Save draft"
And the save button of the edit form should read "Create category"
Then the save button of the edit form should read "Save"
```

Pattern: `/^the save button of the edit form should read "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-the-save-button-of-the-edit-form-should-read

### When I choose "Save and continue editing" from the save menu of the edit form

Choose an item of the save menu of the edit form (the arrow next to the main button): "Save and continue editing", "Save and add another", "Save as a new entry".

```gherkin
When I choose "Save and continue editing" from the save menu of the edit form
When I choose "Save and add another" from the save menu of the edit form
When I choose "Save as a new entry" from the save menu of the edit form
When we choose "Save and continue editing" from the save menu of the edit form
And I choose "Save and continue editing" from the save menu of the edit form
```

Pattern: `/^(I |we )*choose "([^"]*)" from the save menu of the edit form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-choose-from-the-save-menu-of-the-edit-form

### When I choose "Delete entry" from the actions menu of the edit form

Choose an item of the actions menu of the edit form (the "…" button): "Delete entry", "Validate entry", "Copy entry", ... A confirmation dialog is accepted.

```gherkin
When I choose "Delete entry" from the actions menu of the edit form
When I choose "Validate entry" from the actions menu of the edit form
When we choose "Delete category" from the actions menu of the edit form
When I choose "Delete draft" from the actions menu of the edit form
And I choose "Delete entry" from the actions menu of the edit form
```

Pattern: `/^(I |we )*choose "([^"]*)" from the actions menu of the edit form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-choose-from-the-actions-menu-of-the-edit-form

### Then the actions menu of the edit form should offer "Delete entry"

Assert that the actions menu of the edit form (or of the slide-out editor) offers, or does not offer, an item: what the account may do with the element decides what the menu lists.

```gherkin
Then the actions menu of the edit form should offer "Delete entry"
Then the actions menu of the edit form should not offer "Section settings"
Then the actions menu of the edit form should offer "Copy entry"
And the actions menu of the edit form should not offer "Entry type settings"
Then the actions menu of the edit form should offer "Delete draft"
```

Pattern: `/^the actions menu of the edit form should( not)* offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-the-actions-menu-of-the-edit-form-should-offer

### Then the edit form should have the "Summary" field

Assert that the form in front (the page, the slide-out editor or the preview) has, or does not have, a field with a label, on any of its tabs: the field layout and the permissions of the account decide which fields a form shows.

```gherkin
Then the edit form should have the "Summary" field
Then the edit form should not have the "Subtitle" field
Then the edit form should have the "Post Date" field
And the edit form should have the "Parent" field
Then the edit form should not have the "Author" field
```

Pattern: `/^the edit form should( not)* have the "([^"]*)" field$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-the-edit-form-should-have-the-field

### When I open the "Details" tab of the edit form

Open a tab of the edit form by its label.

```gherkin
When I open the "Details" tab of the edit form
When I open the "Content" tab of the edit form
When we open the "Details" tab of the edit form
And I open the "SEO" tab of the edit form
And we open the "Content" tab of the edit form
```

Pattern: `/^(I |we )*open the "([^"]*)" tab of the edit form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-open-the-tab-of-the-edit-form

### When I wait for the edit form to store my changes

Wait until the edit form stored the changes made so far. The form saves them in the background a moment after each change, as a draft only the author sees, and marks it with "Showing your unsaved changes".

```gherkin
When I wait for the edit form to store my changes
When we wait for the edit form to store our changes
And I wait for the edit form to store my changes
And we wait for the edit form to store our changes
Then I wait for the edit form to store my changes
```

Pattern: `/^(I |we )*wait for the edit form to store (?:my|our) changes$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-wait-for-the-edit-form-to-store-my-changes

### Then I should see the unsaved changes notice

Assert that the edit form shows, or does not show, the notice of unsaved changes: the changes it stored in the background and that are not yet part of the saved element.

```gherkin
Then I should see the unsaved changes notice
Then I should not see the unsaved changes notice
Then we should see the unsaved changes notice
And I should not see the unsaved changes notice
And we should see the unsaved changes notice
```

Pattern: `/^(I |we )*should( not)* see the unsaved changes notice$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-i-should-see-the-unsaved-changes-notice

### When I discard the unsaved changes

Discard the unsaved changes of the edit form with the "Discard" button of their notice.

```gherkin
When I discard the unsaved changes
When we discard the unsaved changes
And I discard the unsaved changes
And we discard the unsaved changes
Then I discard the unsaved changes
```

Pattern: `/^(I |we )*discard the unsaved changes$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-discard-the-unsaved-changes

### When I create a draft from the edit form

Create a draft of the saved entry with the "Create a draft" button: a version to work on that visitors do not see until it is applied.

```gherkin
When I create a draft from the edit form
When we create a draft from the edit form
And I create a draft from the edit form
And we create a draft from the edit form
Then I create a draft from the edit form
```

Pattern: `/^(I |we )*create a draft from the edit form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-create-a-draft-from-the-edit-form

### When I apply the draft

Apply the draft the edit form shows with the "Apply draft" button: its content becomes the current version of the entry.

```gherkin
When I apply the draft
When we apply the draft
And I apply the draft
And we apply the draft
Then I apply the draft
```

Pattern: `/^(I |we )*apply the draft$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-apply-the-draft

### Then the edit form should show the "Draft 1" version

Assert which version of the element the edit form shows: "Current", "Draft 1", "Revision 2".

```gherkin
Then the edit form should show the "Draft 1" version
Then the edit form should show the "Current" version
Then the edit form should show the "Revision 1" version
And the edit form should show the "Draft 2" version
Then the edit form should show the "Current" version
```

Pattern: `/^the edit form should show the "([^"]*)" version$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-the-edit-form-should-show-the-version

### When I switch the edit form to the "Current" version

Switch the edit form to another version of the element with the version menu: "Current", a draft or a revision.

```gherkin
When I switch the edit form to the "Current" version
When I switch the edit form to the "Draft 1" version
When I switch the edit form to the "Revision 1" version
When we switch the edit form to the "Current" version
And I switch the edit form to the "Revision 2" version
```

Pattern: `/^(I |we )*switch the edit form to the "([^"]*)" version$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-switch-the-edit-form-to-the-version

### Then the version menu of the edit form should list "Revision 2"

Assert that the version menu of the edit form lists, or does not list, a version: "Current", a draft or a recent revision.

```gherkin
Then the version menu of the edit form should list "Revision 2"
Then the version menu of the edit form should list "Draft 1"
Then the version menu of the edit form should not list "Draft 1"
And the version menu of the edit form should list "Current"
Then the version menu of the edit form should not list "Revision 3"
```

Pattern: `/^the version menu of the edit form should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-the-version-menu-of-the-edit-form-should-list

### Then the edit form should show the status "Live"

Assert the status the edit form shows for the saved element in its details: Live, Pending, Expired, Disabled, Draft, Enabled.

```gherkin
Then the edit form should show the status "Live"
Then the edit form should show the status "Disabled"
Then the edit form should show the status "Draft"
And the edit form should show the status "Pending"
Then the edit form should show the status "Enabled"
```

Pattern: `/^the edit form should show the status "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-the-edit-form-should-show-the-status

### When I open "Launch day" in a slide-out editor

Open an item of the index in a slide-out editor, by double-clicking it as a person does.

```gherkin
When I open "Launch day" in a slide-out editor
When I open "About" in a slide-out editor
When we open "Harbour" in a slide-out editor
And I open "Product" in a slide-out editor
When I open "Note 001" in a slide-out editor
```

Pattern: `/^(I |we )*open "([^"]*)" in a slide-out editor$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-open-in-a-slide-out-editor

### Then I should see a slide-out editor

Assert that a slide-out editor is, or is not, open.

```gherkin
Then I should see a slide-out editor
Then I should not see a slide-out editor
Then we should see a slide-out editor
And I should not see a slide-out editor
And we should not see a slide-out editor
```

Pattern: `/^(I |we )*should( not)* see a slide-out editor$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-i-should-see-a-slide-out-editor

### When I close the slide-out editor

Close the slide-out editor without saving, with its "Cancel" button.

```gherkin
When I close the slide-out editor
When we close the slide-out editor
And I close the slide-out editor
And we close the slide-out editor
Then I close the slide-out editor
```

Pattern: `/^(I |we )*close the slide-out editor$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-close-the-slide-out-editor

### When I open the preview of the edit form

Open the preview of the edit form with its "Preview" button: the form on one side, the page of the site on the other.

```gherkin
When I open the preview of the edit form
When we open the preview of the edit form
And I open the preview of the edit form
And we open the preview of the edit form
Then I open the preview of the edit form
```

Pattern: `/^(I |we )*open the preview of the edit form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-open-the-preview-of-the-edit-form

### Then the preview should show "Launch day"

Assert that the page in the preview shows, or does not show, a text. The preview reloads a moment after each change of the form.

```gherkin
Then the preview should show "Launch day"
Then the preview should not show "An old title"
Then the preview should show "A title typed a moment ago"
And the preview should show "Featured"
And the preview should not show "Page not found"
```

Pattern: `/^the preview should( not)* show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-the-preview-should-show

### When I close the preview

Close the preview and return to the edit form.

```gherkin
When I close the preview
When we close the preview
And I close the preview
And we close the preview
Then I close the preview
```

Pattern: `/^(I |we )*close the preview$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-close-the-preview

### When I view the page of the edit form on the site

Open the page of the element on the site, through the "View" link of the edit form, in the same tab.

```gherkin
When I view the page of the edit form on the site
When we view the page of the edit form on the site
And I view the page of the edit form on the site
And we view the page of the edit form on the site
Then I view the page of the edit form on the site
```

Pattern: `/^(I |we )*view the page of the edit form on the site$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-view-the-page-of-the-edit-form-on-the-site

### When I fill in the "Summary" field with "A short summary."

Fill in a text field of the form in front (the slide-out editor when one is open, else the page) by its label: plain text, a title, a slug, a number.

```gherkin
When I fill in the "Summary" field with "A short summary."
When I fill in the "Title" field with "A new article"
When we fill in the "Slug" field with "a-new-article"
And I fill in the "Subtitle" field with "Who we are"
When I fill in the "Summary" field with ""
```

Pattern: `/^(I |we )*fill in the "([^"]*)" field with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-fill-in-the-field-with

### Then the "Summary" field should have the value "A short summary."

Assert the value of a text field of the form in front, by its label.

```gherkin
Then the "Summary" field should have the value "A short summary."
Then the "Title" field should have the value "Launch day"
Then the "Slug" field should have the value "launch-day"
And the "Subtitle" field should have the value "Who we are"
Then the "Summary" field should have the value ""
```

Pattern: `/^the "([^"]*)" field should have the value "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-the-field-should-have-the-value

### When I fill in the rich text field "Body" with "The full story."

Replace the content of a rich text field (CKEditor) by typing a text into it, by the label of the field.

```gherkin
When I fill in the rich text field "Body" with "The full story."
When we fill in the rich text field "Body" with "A second version."
And I fill in the rich text field "Body" with "Written in a slide-out."
When I fill in the rich text field "Introduction" with "Welcome."
And we fill in the rich text field "Body" with "Short."
```

Pattern: `/^(I |we )*fill in the rich text field "([^"]*)" with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-fill-in-the-rich-text-field-with

### Then the rich text field "Body" should contain "The full story."

Assert that the rich text field with a label contains, or does not contain, a text.

```gherkin
Then the rich text field "Body" should contain "The full story."
Then the rich text field "Body" should not contain "An old sentence"
Then the rich text field "Body" should contain "Launch day"
And the rich text field "Introduction" should contain "Welcome."
And the rich text field "Body" should not contain "Lorem ipsum"
```

Pattern: `/^the rich text field "([^"]*)" should( not)* contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-the-rich-text-field-should-contain

### When I switch the "Featured" switch on

Switch a lightswitch of the form on or off, by its label ("Featured", "Enabled").

```gherkin
When I switch the "Featured" switch on
When I switch the "Featured" switch off
When I switch the "Enabled" switch off
When we switch the "Enabled" switch on
And I switch the "Featured" switch on
```

Pattern: `/^(I |we )*switch the "([^"]*)" switch (on|off)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-switch-the-switch-on

### Then the "Featured" switch should be on

Assert that a lightswitch of the form is on or off, by its label.

```gherkin
Then the "Featured" switch should be on
Then the "Featured" switch should be off
Then the "Enabled" switch should be on
And the "Enabled" switch should be off
And the "Featured" switch should be on
```

Pattern: `/^the "([^"]*)" switch should be (on|off)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-the-switch-should-be-on

### When I choose "Guide" in the "Kind" dropdown

Choose an option of a dropdown field by its label. The dropdown fields of entries are searchable lists; the plain selects of the settings work too.

```gherkin
When I choose "Guide" in the "Kind" dropdown
When I choose "Opinion" in the "Kind" dropdown
When we choose "News" in the "Kind" dropdown
And I choose "Guide" in the "Kind" dropdown
When I choose "Channel" in the "Section Type" dropdown
```

Pattern: `/^(I |we )*choose "([^"]*)" in the "([^"]*)" dropdown$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-choose-in-the-dropdown

### Then the "Kind" dropdown should show "Guide"

Assert the option a dropdown field shows as chosen, by its label.

```gherkin
Then the "Kind" dropdown should show "Guide"
Then the "Kind" dropdown should show "News"
Then the "Kind" dropdown should show "Opinion"
And the "Kind" dropdown should show "Guide"
Then the "Section Type" dropdown should show "Channel"
```

Pattern: `/^the "([^"]*)" dropdown should show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-the-dropdown-should-show

### When I set the "Event date" date to "3/15/2026"

Set the date of a date field by its label, typed the way the control panel shows dates for the language of the account (1/31/2026 in US English).

```gherkin
When I set the "Event date" date to "3/15/2026"
When I set the "Post Date" date to "1/31/2026"
When we set the "Expiry Date" date to "12/31/2030"
And I set the "Event date" date to "7/4/2027"
When I set the "Event date" date to ""
```

Pattern: `/^(I |we )*set the "([^"]*)" date to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-set-the-date-to

### Then the "Event date" date should be "3/15/2026"

Assert the date a date field holds, by its label, as the control panel shows it.

```gherkin
Then the "Event date" date should be "3/15/2026"
Then the "Post Date" date should be "1/31/2026"
Then the "Expiry Date" date should be ""
And the "Event date" date should be "7/4/2027"
Then the "Event date" date should be ""
```

Pattern: `/^the "([^"]*)" date should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-the-date-should-be

### When I add "Harbour" to the "Hero image" field

Add an element to a relation field (assets, entries, categories, users) through its selection modal: open it, select the item by its title and confirm.

```gherkin
When I add "Harbour" to the "Hero image" field
When I add "About" to the "Related pages" field
When I add "Engineering" to the "Topics" field
When we add "Contact" to the "Related pages" field
And I add "Meadow" to the "Hero image" field
```

Pattern: `/^(I |we )*add "([^"]*)" to the "([^"]*)" field$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-add-to-the-field

### When I remove "Harbour" from the "Hero image" field

Remove an element from a relation field (assets, entries, categories, tags) through the menu of its chip.

```gherkin
When I remove "Harbour" from the "Hero image" field
When I remove "About" from the "Related pages" field
When I remove "release" from the "Keywords" field
When we remove "Product" from the "Topics" field
And I remove "Meadow" from the "Hero image" field
```

Pattern: `/^(I |we )*remove "([^"]*)" from the "([^"]*)" field$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-remove-from-the-field

### Then the "Hero image" field should hold "Harbour"

Assert that a relation field (assets, entries, categories, tags) holds, or does not hold, an element, by its title.

```gherkin
Then the "Hero image" field should hold "Harbour"
Then the "Related pages" field should hold "About"
Then the "Keywords" field should hold "release"
Then the "Topics" field should not hold "Community"
And the "Hero image" field should not hold "Meadow"
```

Pattern: `/^the "([^"]*)" field should( not)* hold "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-the-field-should-hold

### When I upload the file "tests/fixtures/pixel.png" to the "Hero image" field

Upload a file straight into an assets field, by the label of the field: the file lands in the upload location of the field and is selected.

```gherkin
When I upload the file "tests/fixtures/pixel.png" to the "Hero image" field
When we upload the file "tests/fixtures/pixel.png" to the "Hero image" field
And I upload the file "tests/fixtures/photo.jpg" to the "Gallery" field
When I upload the file "tests/fixtures/logo.png" to the "Logo" field
And we upload the file "tests/fixtures/pixel.png" to the "Photo" field
```

Pattern: `/^(I |we )*upload the file "([^"]*)" to the "([^"]*)" field$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-upload-the-file-to-the-field

### When I add the tag "howto" to the "Keywords" field

Add a tag to a tags field by typing it: an existing tag is picked, a new one is created.

```gherkin
When I add the tag "howto" to the "Keywords" field
When I add the tag "release" to the "Keywords" field
When we add the tag "events" to the "Keywords" field
And I add the tag "howto" to the "Keywords" field
And we add the tag "release" to the "Keywords" field
```

Pattern: `/^(I |we )*add the tag "([^"]*)" to the "([^"]*)" field$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-add-the-tag-to-the-field

### When I add a "Text block" block to the "Blocks" field

Add a block of a type to a matrix field, by the label of the field and the name of the nested entry type.

```gherkin
When I add a "Text block" block to the "Blocks" field
When I add a "Quote" block to the "Blocks" field
When we add a "Text block" block to the "Blocks" field
And I add a "Quote" block to the "Blocks" field
And we add a "Quote" block to the "Blocks" field
```

Pattern: `/^(I |we )*add a "([^"]*)" block to the "([^"]*)" field$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-add-a-block-to-the-field

### When I fill in "Text" with "A first paragraph." in block 1 of the "Blocks" field

Fill in a text field inside a block of a matrix field: the label of the nested field, the number of the block (from 1, top to bottom) and the label of the matrix field.

```gherkin
When I fill in "Text" with "A first paragraph." in block 1 of the "Blocks" field
When I fill in "Heading" with "What is new" in block 1 of the "Blocks" field
When we fill in "Text" with "A quote." in block 2 of the "Blocks" field
And I fill in "Text" with "Another paragraph." in block 3 of the "Blocks" field
And we fill in "Heading" with "" in block 1 of the "Blocks" field
```

Pattern: `/^(I |we )*fill in "([^"]*)" with "([^"]*)" in block (\d+) of the "([^"]*)" field$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-fill-in-with-in-block-1-of-the-field

### When I delete block 2 of the "Blocks" field

Delete a block of a matrix field through the menu of the block, by its number (from 1, top to bottom).

```gherkin
When I delete block 2 of the "Blocks" field
When I delete block 1 of the "Blocks" field
When we delete block 3 of the "Blocks" field
And I delete block 1 of the "Blocks" field
And we delete block 2 of the "Blocks" field
```

Pattern: `/^(I |we )*delete block (\d+) of the "([^"]*)" field$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-delete-block-2-of-the-field

### Then the "Blocks" field should have 2 blocks

Assert how many blocks a matrix field has.

```gherkin
Then the "Blocks" field should have 2 blocks
Then the "Blocks" field should have 0 blocks
Then the "Blocks" field should have 1 block
And the "Blocks" field should have 3 blocks
And the "Blocks" field should have 1 block
```

Pattern: `/^the "([^"]*)" field should have (\d+) blocks?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-the-field-should-have-2-blocks

### Then block 1 of the "Blocks" field should be a "Text block" block

Assert the type of a block of a matrix field, by its number (from 1): the name of its nested entry type.

```gherkin
Then block 1 of the "Blocks" field should be a "Text block" block
Then block 2 of the "Blocks" field should be a "Quote" block
And block 3 of the "Blocks" field should be a "Text block" block
Then block 1 of the "Blocks" field should be a "Quote" block
And block 2 of the "Blocks" field should be a "Text block" block
```

Pattern: `/^block (\d+) of the "([^"]*)" field should be an? "([^"]*)" block$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-block-1-of-the-field-should-be-a-block

### Then the "Summary" field should have the error "cannot be blank"

Assert the error a field of the form shows after a save that did not pass validation, by the label of the field.

```gherkin
Then the "Summary" field should have the error "cannot be blank"
Then the "Title" field should have the error "cannot be blank"
Then the "Summary" field should have the error "should contain at most 160 characters"
And the "Slug" field should have the error "cannot be blank"
Then the "Email" field should have the error "is not a valid email address"
```

Pattern: `/^the "([^"]*)" field should have the error "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-the-field-should-have-the-error

### Then the error summary of the edit form should count 3 errors

Assert how many errors the error summary of the form counts ("Found 3 errors"), after a save that did not pass validation.

```gherkin
Then the error summary of the edit form should count 3 errors
Then the error summary of the edit form should count 1 error
Then the error summary of the edit form should count 2 errors
And the error summary of the edit form should count 1 error
And the error summary of the edit form should count 4 errors
```

Pattern: `/^the error summary of the edit form should count (\d+) errors?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-the-error-summary-of-the-edit-form-should-count-3-errors

### Then the error summary of the edit form should name "Summary"

Assert that the error summary of the form names a field with an error.

```gherkin
Then the error summary of the edit form should name "Summary"
Then the error summary of the edit form should name "Title"
Then the error summary of the edit form should name "Slug"
And the error summary of the edit form should name "Summary"
And the error summary of the edit form should name "Email"
```

Pattern: `/^the error summary of the edit form should name "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-the-error-summary-of-the-edit-form-should-name

### Then the "Summary" field should be marked as required

Assert that a field of the form is, or is not, marked as required, by its label.

```gherkin
Then the "Summary" field should be marked as required
Then the "Title" field should be marked as required
Then the "Body" field should not be marked as required
And the "Kind" field should not be marked as required
And the "Text" field should be marked as required
```

Pattern: `/^the "([^"]*)" field should( not)* be marked as required$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-the-field-should-be-marked-as-required

### Then the "Summary" field should have 160 characters left

Assert the number of characters a plain text field with a limit still takes, as the counter under the field shows it.

```gherkin
Then the "Summary" field should have 160 characters left
Then the "Summary" field should have 144 characters left
Then the "Summary" field should have 0 characters left
And the "Summary" field should have 1 character left
Then the "Summary" field should have -5 characters left
```

Pattern: `/^the "([^"]*)" field should have (-?\d+) characters? left$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-the-field-should-have-160-characters-left

### When I open the "Blog" source of the index

Open a source of the index: an item of its sidebar, such as a section, a category group or a volume.

```gherkin
When I open the "Blog" source of the index
When I open the "All entries" source of the index
When we open the "Images" source of the index
And I open the "Editors" source of the index
When I open the "Pages" source of the index
```

Pattern: `/^(I |we )*open the "([^"]*)" source of the index$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-open-the-source-of-the-index

### Then I should see the "Blog" source in the index

Assert that the index offers, or does not offer, a source: an account only sees the sections, groups and volumes it may view.

```gherkin
Then I should see the "Blog" source in the index
Then I should not see the "Pages" source in the index
Then we should see the "Images" source in the index
And I should not see the "Notes" source in the index
Then we should not see the "Singles" source in the index
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)" source in the index$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-i-should-see-the-source-in-the-index

### Then the "Blog" source of the index should be selected

Assert which source of the index is the current one.

```gherkin
Then the "Blog" source of the index should be selected
Then the "All entries" source of the index should be selected
Then the "Topics" source of the index should be selected
And the "Images" source of the index should be selected
Then the "Images" source of the index should be selected
```

Pattern: `/^the "([^"]*)" source of the index should be selected$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-the-source-of-the-index-should-be-selected

### When I search the index for "launch"

Search the index: type into its search field and wait for the results.

```gherkin
When I search the index for "launch"
When I search the index for "Writing good scenarios"
When we search the index for "title:Roadmap"
And I search the index for "harbour"
When I search the index for "nothing matches this"
```

Pattern: `/^(I |we )*search the index for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-search-the-index-for

### When I clear the search of the index

Clear the search of the index and wait for the full list.

```gherkin
When I clear the search of the index
When we clear the search of the index
And I clear the search of the index
Then I clear the search of the index
And we clear the search of the index
```

Pattern: `/^(I |we )*clear the search of the index$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-clear-the-search-of-the-index

### When I filter the index by the "Disabled" status

Filter the index by a status of its status menu: All, Live, Pending, Expired, Disabled, Enabled, Drafts, Trashed, ...

```gherkin
When I filter the index by the "Disabled" status
When I filter the index by the "Trashed" status
When we filter the index by the "Drafts" status
And I filter the index by the "All" status
When I filter the index by the "Live" status
```

Pattern: `/^(I |we )*filter the index by the "([^"]*)" status$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-filter-the-index-by-the-status

### When I sort the index by "Title" in "ascending" order

Sort the index by an attribute of its "View" menu, in ascending or descending order.

```gherkin
When I sort the index by "Title" in "ascending" order
When I sort the index by "Post Date" in "descending" order
When we sort the index by "Date Created" in "ascending" order
And I sort the index by "Slug" in "descending" order
When I sort the index by "Filename" in "ascending" order
```

Pattern: `/^(I |we )*sort the index by "([^"]*)" in "(ascending|descending)" order$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-sort-the-index-by-in-order

### When I switch the index to the "cards" view

Switch the view of the index: a table, cards, or the structure of a structure section.

```gherkin
When I switch the index to the "cards" view
When I switch the index to the "table" view
When we switch the index to the "cards" view
And I switch the index to the "structure" view
When we switch the index to the "table" view
```

Pattern: `/^(I |we )*switch the index to the "(table|cards|structure|thumbs)" view$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-switch-the-index-to-the-view

### Then I should see "Launch day" in the index

Assert that the index shows, or does not show, an item with a title on the current page of results.

```gherkin
Then I should see "Launch day" in the index
Then I should not see "Unfinished thoughts" in the index
Then we should see "Harbour" in the index
And I should not see "Roadmap update" in the index
Then I should see "Product" in the index
```

Pattern: `/^(I |we )*should( not)* see "([^"]*)" in the index$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-i-should-see-in-the-index

### Then the index should hold 14 items

Assert how many items the index holds in all, as its footer counts them (across every page of results).

```gherkin
Then the index should hold 14 items
Then the index should hold 0 items
Then the index should hold 1 item
And the index should hold 120 items
Then the index should hold 3 items
```

Pattern: `/^the index should hold (\d+) items?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-the-index-should-hold-14-items

### Then the index should show items 1 to 100 of 120

Assert which slice of the results the index shows: the first and the last item of the page and the total, as its footer says ("1–100 of 120").

```gherkin
Then the index should show items 1 to 100 of 120
Then the index should show items 101 to 120 of 120
Then the index should show items 1 to 14 of 14
And the index should show items 1 to 50 of 75
Then the index should show items 51 to 75 of 75
```

Pattern: `/^the index should show items (\d+) to (\d+) of (\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-the-index-should-show-items-1-to-100-of-120

### When I go to the next page of the index

Go to the next or the previous page of the results of the index.

```gherkin
When I go to the next page of the index
When I go to the previous page of the index
When we go to the next page of the index
And I go to the previous page of the index
And we go to the next page of the index
```

Pattern: `/^(I |we )*go to the (next|previous) page of the index$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-go-to-the-next-page-of-the-index

### Then "Launch day" should have the status "Live" in the index

Assert the status of an item of the index: Live, Pending, Expired, Disabled, Draft, Enabled, ...

```gherkin
Then "Launch day" should have the status "Live" in the index
Then "Unfinished thoughts" should have the status "Disabled" in the index
Then "Product" should have the status "Enabled" in the index
And "Product" should have the status "Enabled" in the index
Then "A scheduled article" should have the status "Pending" in the index
```

Pattern: `/^"([^"]*)" should have the status "([^"]*)" in the index$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-should-have-the-status-in-the-index

### Then "Harbour" should show "harbour.png" in the "Filename" column of the index

Assert a value of an item in a column of the table view of the index, by the heading of the column.

```gherkin
Then "Harbour" should show "harbour.png" in the "Filename" column of the index
Then "Launch day" should show "Live" in the "Status" column of the index
Then "Launch day" should show "1/31/2026" in the "Post Date" column of the index
And "Meadow" should show "meadow.png" in the "Filename" column of the index
Then "About" should show "about" in the "Slug" column of the index
```

Pattern: `/^"([^"]*)" should show "([^"]*)" in the "([^"]*)" column of the index$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-should-show-in-the-column-of-the-index

### Then "Launch day" should come before "Writing good scenarios" in the index

Assert the order of two items of the index: the first comes before the second on the current page.

```gherkin
Then "Launch day" should come before "Writing good scenarios" in the index
Then "A year of releases" should come before "Launch day" in the index
Then "About" should come before "Contact" in the index
And "Harbour" should come before "Meadow" in the index
Then "Note 120" should come before "Note 119" in the index
```

Pattern: `/^"([^"]*)" should come before "([^"]*)" in the index$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-should-come-before-in-the-index

### When I select "Launch day" in the index

Select an item of the index by its title (its checkbox).

```gherkin
When I select "Launch day" in the index
When I select "Note 001" in the index
When we select "Harbour" in the index
And I select "Contact" in the index
And we select "Product" in the index
```

Pattern: `/^(I |we )*select "([^"]*)" in the index$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-select-in-the-index

### When I select all items in the index

Select every item on the current page of the index.

```gherkin
When I select all items in the index
When we select all items in the index
And I select all items in the index
And we select all items in the index
Then I select all items in the index
```

Pattern: `/^(I |we )*select all items in the index$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-select-all-items-in-the-index

### Then 2 items should be selected in the index

Assert how many items of the index are selected.

```gherkin
Then 2 items should be selected in the index
Then 1 item should be selected in the index
Then 100 items should be selected in the index
And 0 items should be selected in the index
Then 3 items should be selected in the index
```

Pattern: `/^(\d+) items? should be selected in the index$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-2-items-should-be-selected-in-the-index

### When I set the status of the selected items to "Disabled"

Set the status of the selected items of the index with the "Set status" action: Enabled or Disabled.

```gherkin
When I set the status of the selected items to "Disabled"
When I set the status of the selected items to "Enabled"
When we set the status of the selected items to "Disabled"
And I set the status of the selected items to "Enabled"
And we set the status of the selected items to "Enabled"
```

Pattern: `/^(I |we )*set the status of the selected items to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-set-the-status-of-the-selected-items-to

### When I choose "Delete" for the selected items of the index

Run an action of the selected items of the index: a button of the action bar ("Restore") or an item of its gear menu ("Duplicate", "Delete", "Delete permanently", ...). A confirmation dialog is accepted.

```gherkin
When I choose "Delete" for the selected items of the index
When I choose "Duplicate" for the selected items of the index
When I choose "Restore" for the selected items of the index
When we choose "Delete permanently" for the selected items of the index
And I choose "Delete" for the selected items of the index
```

Pattern: `/^(I |we )*choose "([^"]*)" for the selected items of the index$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-choose-for-the-selected-items-of-the-index

### When I click the "Entry" column heading of the index

Sort the index by clicking the heading of a column of its table, as a person does: a first click sorts by the column, a click on the column the index is sorted by turns the order around.

```gherkin
When I click the "Entry" column heading of the index
When I click the "Post Date" column heading of the index
When we click the "Expiry Date" column heading of the index
And I click the "Filename" column heading of the index
When I click the "Section" column heading of the index
```

Pattern: `/^(I |we )*click the "([^"]*)" column heading of the index$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-click-the-column-heading-of-the-index

### Then the index should be sorted by "Post Date" in "descending" order

Assert what the index is sorted by and in which order, as its table says (`aria-sort` on the heading of the column) or, in another view, as the index announces it ("Blog sorted by Title, Ascending").

```gherkin
Then the index should be sorted by "Post Date" in "descending" order
Then the index should be sorted by "Entry" in "ascending" order
Then the index should be sorted by "Title" in "ascending" order
And the index should be sorted by "Filename" in "descending" order
Then the index should be sorted by "Expiry Date" in "ascending" order
```

Pattern: `/^the index should be sorted by "([^"]*)" in "(ascending|descending)" order$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-the-index-should-be-sorted-by-in-order

### When I show the "Slug" column of the index

Show or hide a column of the table view with the "Table Columns" list of the "View" menu. The index keeps the choice for the source and the account, so a scenario that shows a column hides it again.

```gherkin
When I show the "Slug" column of the index
When I hide the "Slug" column of the index
When we show the "Date Updated" column of the index
And I hide the "Expiry Date" column of the index
When I show the "Entry Type" column of the index
```

Pattern: `/^(I |we )*(show|hide) the "([^"]*)" column of the index$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-show-the-column-of-the-index

### Then "Team" should be at level 2 in the index

Assert the level of an item in a structure: an entry of a structure section or a category, 1 at the top.

```gherkin
Then "Team" should be at level 2 in the index
Then "About" should be at level 1 in the index
Then "Contact" should be at level 1 in the index
And "Product" should be at level 1 in the index
Then "Pricing" should be at level 3 in the index
```

Pattern: `/^"([^"]*)" should be at level (\d+) in the index$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-should-be-at-level-2-in-the-index

### When I move "Contact" above "About" in the index

Move an item of a structure above or below another one by dragging its handle, and wait for the control panel to save the new position. The item keeps its level.

```gherkin
When I move "Contact" above "About" in the index
When I move "Contact" below "Team" in the index
When we move "Community" above "Product" in the index
And I move "Product" below "Community" in the index
When I move "About" below "Contact" in the index
```

Pattern: `/^(I |we )*move "([^"]*)" (above|below) "([^"]*)" in the index$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-move-above-in-the-index

### Then the selected items should offer the action "Delete"

Assert that the selected items of the index offer, or do not offer, an action: a button of the action bar or an item of its gear menu. What an account may do with the selection decides what it is offered.

```gherkin
Then the selected items should offer the action "Delete"
Then the selected items should not offer the action "Delete"
Then the selected items should offer the action "Duplicate"
And the selected items should offer the action "Restore"
Then the selected items should not offer the action "Move to…"
```

Pattern: `/^the selected items should( not)* offer the action "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-the-selected-items-should-offer-the-action

### When I open "Launch day" from the index

Open the edit screen of an item of the index by clicking its title.

```gherkin
When I open "Launch day" from the index
When I open "About" from the index
When we open "Harbour" from the index
And I open "Product" from the index
When I open "Product" from the index
```

Pattern: `/^(I |we )*open "([^"]*)" from the index$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-open-from-the-index

### Given there is no entry titled "Draft idea"

Make sure no element with a title is left, live or in the trash: the cleanup of the content a scenario created. The step opens the index of the element type (entries, categories or assets), deletes every item with exactly that title, then deletes them permanently from the trash. It passes when there is nothing to delete.

```gherkin
Given there is no entry titled "Draft idea"
Given there is no asset titled "Pixel"
Given there is no category titled "Temporary topic"
Then there is no entry titled "A scenario wrote this"
And there is no entry titled "Copy of About"
```

Pattern: `/^there is no (entry|category|asset) titled "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/given-there-is-no-entry-titled

### Given I am logged in to the control panel as "admin"

Log in to the control panel as a user of the users registry (`worldParameters.users` in cucumber.js), by handle.

```gherkin
Given I am logged in to the control panel as "admin"
Given we are logged in to the control panel as "editor"
When I log in to the control panel as "author"
When we log in to the control panel as "editor"
Given I am logged in to the control panel as "author"
```

Pattern: `/^(I |we )*(am logged in|are logged in|log in) to the control panel as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/given-i-am-logged-in-to-the-control-panel-as

### When I log in to the control panel with the username "admin" and the password "wrong-password"

Submit the control panel login form with a username (or an email address) and a password. The step does not expect the login to succeed: assert the outcome with the next step.

```gherkin
When I log in to the control panel with the username "admin" and the password "wrong-password"
When we log in to the control panel with the username "editor" and the password "Editor123456789!"
When I log in to the control panel with the username "nobody" and the password "nothing-at-all"
When I log in to the control panel with the username "admin@example.com" and the password "wrong-password"
When we log in to the control panel with the username "editor@example.com" and the password "Editor123456789!"
```

Pattern: `/^(I |we )*log in to the control panel with the username "([^"]*)" and the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-log-in-to-the-control-panel-with-the-username-and-the-password

### When I log out of the control panel

Log out of the control panel through the account menu, as a person does.

```gherkin
When I log out of the control panel
When we log out of the control panel
And I log out of the control panel
Then I log out of the control panel
Given I log out of the control panel
```

Pattern: `/^(I |we )*log out of the control panel$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-log-out-of-the-control-panel

### Then I should be logged in to the control panel

Assert that somebody is, or nobody is, logged in to the control panel. The step opens the control panel: a signed-in user gets its screens, anybody else gets the login form.

```gherkin
Then I should be logged in to the control panel
Then I should not be logged in to the control panel
Then we should be logged in to the control panel
Then we should not be logged in to the control panel
And I should not be logged in to the control panel
```

Pattern: `/^(I |we )*should( not)* be logged in to the control panel$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-i-should-be-logged-in-to-the-control-panel

### Then I should be logged in to the control panel as "admin"

Assert who is logged in to the control panel, by handle of the users registry: the account menu names the username of the signed-in user.

```gherkin
Then I should be logged in to the control panel as "admin"
Then I should be logged in to the control panel as "editor"
Then we should be logged in to the control panel as "author"
And I should be logged in to the control panel as "editor"
Then we should be logged in to the control panel as "admin"
```

Pattern: `/^(I |we )*should be logged in to the control panel as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-i-should-be-logged-in-to-the-control-panel-as

### Then I should see the control panel login form

Assert that the control panel shows, or does not show, its login form.

```gherkin
Then I should see the control panel login form
Then I should not see the control panel login form
Then we should see the control panel login form
And I should see the control panel login form
Then we should not see the control panel login form
```

Pattern: `/^(I |we )*should( not)* see the control panel login form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-i-should-see-the-control-panel-login-form

### Then I should see the login error "Invalid username or password."

Assert the error the control panel login form shows after a failed login.

```gherkin
Then I should see the login error "Invalid username or password."
Then I should see the login error "Password should contain at least 6 characters."
Then we should see the login error "Invalid username or password."
And I should see the login error "Invalid username"
Then I should see the login error "at least 6 characters"
```

Pattern: `/^(I |we )*should see the login error "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-i-should-see-the-login-error

### When I ask for a password reset for "admin"

Ask for a password reset on the control panel login form, as a person does: "Forgot password?", the username or the email address (a handle of the users registry stands for its username), "Reset password". The form answers with the same dialog whether the account exists or not.

```gherkin
When I ask for a password reset for "admin"
When we ask for a password reset for "editor"
When I ask for a password reset for "admin@example.com"
And I ask for a password reset for "nobody-with-that-name"
Given I ask for a password reset for "editor@example.com"
```

Pattern: `/^(I |we )*ask for a password reset for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-ask-for-a-password-reset-for

### Then I should see the password reset confirmation

Assert the dialog the login form shows after a password reset was asked for.

```gherkin
Then I should see the password reset confirmation
Then we should see the password reset confirmation
And I should see the password reset confirmation
But I should see the password reset confirmation
And we should see the password reset confirmation
```

Pattern: `/^(I |we )*should see the password reset confirmation$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-i-should-see-the-password-reset-confirmation

### When I open the password reset link sent to "admin@example.com"

Open the link of the password reset mail the system sent to an address: the newest such mail in the mailbox of the test site (`worldParameters.mailUrl`), sent since the reset was asked for. The mail is removed from the mailbox.

```gherkin
When I open the password reset link sent to "admin@example.com"
When we open the password reset link sent to "editor@example.com"
And I open the password reset link sent to "author@example.com"
When I open the password reset link sent to "author@example.com"
Then I open the password reset link sent to "author@example.com"
```

Pattern: `/^(I |we )*open the password reset link sent to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-open-the-password-reset-link-sent-to

### When I choose the new password "Admin123456789!"

Choose the new password on the screen a password reset link opens. A password the system accepts leads to the login form; one it refuses keeps the screen, with the error under the field. A handle of the users registry stands for the password the registry has for it, so a scenario can give an account the password it had.

```gherkin
When I choose the new password "Admin123456789!"
When we choose the new password "a-long-enough-password"
When I choose the new password "abc"
When I choose the new password of "admin"
And we choose the new password of "editor"
```

Pattern: `/^(I |we )*choose the new password (of )?"([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-choose-the-new-password

### Then I should see the new password error "should contain at least 6 characters"

Assert the error the screen for a new password shows under its field.

```gherkin
Then I should see the new password error "should contain at least 6 characters"
Then we should see the new password error "New Password should contain at least 6 characters."
And I should see the new password error "at least 6 characters"
Then I should see the new password error "should contain at least"
But I should see the new password error "at least 6"
```

Pattern: `/^(I |we )*should see the new password error "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-i-should-see-the-new-password-error

### Then "blog/launch-day" should be published on the site

Assert that an address of the site is, or is not, published: a visitor who is not logged in gets the page, or "not found". A disabled entry, a draft, a pending or an expired entry is not published.

```gherkin
Then "blog/launch-day" should be published on the site
Then "blog/unfinished-thoughts" should not be published on the site
Then "about/team" should be published on the site
And "blog/a-draft-only" should not be published on the site
And "topics/product" should be published on the site
```

Pattern: `/^"([^"]*)" should( not)* be published on the site$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-should-be-published-on-the-site

### Then the site should be powered by "Craft CMS"

Assert the system that signs the answers of the site, as its "X-Powered-By" header names it.

```gherkin
Then the site should be powered by "Craft CMS"
Then the site should be powered by "Craft"
And the site should be powered by "Craft CMS"
Then the site should be powered by "CMS"
And the site should be powered by "Craft"
```

Pattern: `/^the site should be powered by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-the-site-should-be-powered-by

### When I go to page 2 of the "blog" listing

Open a page of a paginated listing of the site, by its number: the address of the listing followed by the page trigger and the number (blog/p2).

```gherkin
When I go to page 2 of the "blog" listing
When I go to page 1 of the "blog" listing
When we go to page 3 of the "blog" listing
And I go to page 2 of the "news/archive" listing
When I go to page 4 of the "blog" listing
```

Pattern: `/^(I |we )*go to page (\d+) of the "([^"]*)" listing$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-go-to-page-2-of-the-listing

### Then I should be on page 2 of the listing

Assert the page of a paginated listing the browser is on, as the address names it: no page number means page 1.

```gherkin
Then I should be on page 2 of the listing
Then I should be on page 1 of the listing
Then we should be on page 3 of the listing
And I should be on page 2 of the listing
And we should be on page 1 of the listing
```

Pattern: `/^(I |we )*should be on page (\d+) of the listing$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/then-i-should-be-on-page-2-of-the-listing

### When I visit the page of "Launch day" from the index

Open the page of an index item on the site, through the link of its "Link" column, in the same tab.

```gherkin
When I visit the page of "Launch day" from the index
When I visit the page of "About" from the index
When we visit the page of "Product" from the index
And I visit the page of "Team" from the index
And we visit the page of "Launch day" from the index
```

Pattern: `/^(I |we )*visit the page of "([^"]*)" from the index$/`

Docs: https://webship.co/docs/webship-js/2.0.x/craft-cms-step-definitions/when-i-visit-the-page-of-from-the-index
