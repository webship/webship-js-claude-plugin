# @webship-js/payload-steps

> Source: @webship-js/payload-steps 2.0.3 (npm, MIT), https://github.com/webship/payload-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then the navigation should list "Users"
- Then the dashboard should list "Posts"
- Then I should not be allowed to open "/admin/collections/redirects"
- Then I should not be able to create a document in "Users"
- When I go to my account
- Then the "Roles" field should be read only
- When I choose the file "test-lighthouse.png" to upload
- Then the file details should show "320x200"
- When I add the "Content" block to "Layout"
- When I add a row to "Nav Items"
- Then "Layout" should have 2 rows
- Then the rows of "Layout" should be "Content" and "Call to Action"
- When I move row 1 of "Layout" down
- When I remove row 2 of "Layout"
- When I expand row 1 of "Nav Items"
- Then row 1 of "Nav Items" should be expanded
- When I collapse all rows of "Layout"
- When I set "Label" to "News" in row 3 of "Nav Items"
- Then "Label" should be set to "News" in row 3 of "Nav Items"
- Given there is a document "Data step post" in "Posts"
- Given there is a published document "Published test post" in "Posts"
- Given there is a document "Table test post" in "Posts" with:
- Given there is no document "Editor test post" in "Posts"
- Then there should be a document "Editor test post" in "Posts"
- When I create a new document in "Posts"
- When I open the document "Data step post" in "Posts"
- When I open the "Header" global
- When I set "Title" to "Editor test post"
- When I set these fields:
- Then "Title" should be set to "Editor test post"
- When I open the "Meta" tab
- When I write "A paragraph typed in the editor." in the rich text editor
- Then the rich text editor should contain "A paragraph typed in the editor."
- Then the "Categories" field should hold "Design"
- When I remove "Design" from the "Categories" field
- When I unlock the slug
- Then the "Title" field should show the error "This field is required."
- When I publish the document
- When I save the document
- When I unpublish the document
- When I revert the document to its published version
- Then the status of the document should be "Draft"
- Then the document should be saved automatically
- Then I should not be able to publish the document
- Then I should see the notification "Updated successfully."
- When I delete the document
- When I duplicate the document
- When I go to "Posts" in the navigation
- Then the admin should ask to leave without saving
- When I leave without saving
- Then the site navigation should list "Posts", "Contact" and "Search"
- Then the page should show posts 1 to 12 of 15
- Then the page should list the post "Morning light over the harbour"
- When I go to the next page of posts
- Then the title of the post should be "Digital Horizons: A Glimpse into Tomorrow"
- When I search the site for "harbour"
- Then the search should find "Morning light over the harbour"
- When I fill in the form with:
- When I send the form
- Then the form should confirm "The contact form has been submitted successfully."
- Then the "Email" field of the form should show "This field is required"
- Then I should see the page for an address the site does not have
- Given I am on the "Posts" list
- Then the list should count 17 documents
- Then the list should show "Morning light over the harbour"
- Then the list should show the documents:
- Then the list should have 10 rows
- Then the "Morning light over the harbour" row should show "morning-light-over-the-harbour" in the "Slug" column
- Then the first row of the list should be "A draft about the new library"
- Then the list should be empty
- When I search the list for "harbour"
- When I clear the search of the list
- When I sort the list by "Title"
- When I filter the list where "Status" "equals" "Draft"
- Then the list should be filtered where "Status" "equals" "Draft"
- When I remove the filters of the list
- When I show the "Status" column
- Then the list should have the column "Status"
- When I go to page 2 of the list
- Then the list should be on page 2
- When I show 25 documents per page
- When I select "Bulk test post one" in the list
- When I select all documents on the page
- Then the selection should read "2 selected"
- When I publish the selected documents
- When I edit the selected documents, setting "Categories" to "News"
- When I save the edit of the selected documents as drafts
- When I open "Morning light over the harbour" from the list
- When I create a new document from the list
- Given I am a logged in user with the "editor" user
- Given I am not logged in
- When I log in as "editor" with the login form
- When I log in with the email "nobody@example.com" and the password "Wrong-password-1"
- Then the login should be refused with "The email or password provided is incorrect."
- When I log out
- Then I should be logged in
- Then I should not be logged in
- Then I should be on the admin login page
- Then the admin should not ask for its first user
- Then the admin should refuse this account
- When I open the versions of the document
- Then the document should have 3 versions
- Then a version should be marked "Currently Published"
- When I open the version marked "Currently Published"
- Then the version should change "Title" from "Version test post" to "Version test post, changed"
- When I restore this version
- When I open the live preview
- Then the live preview should show "Preview test post"
- Then the preview link should open "/posts/preview-test-post"

Cucumber step definitions for the admin and the website of a Payload app, a plugin for webship-js (Playwright and Cucumber): the admin login and logout, the first-user screen and an account the admin refuses; a collection's list with its search, filters, columns, sorting, pages and bulk edit, publish, unpublish and delete; the edit view with every kind of field, tabs, blocks and arrays, the slug; drafts, autosave, versions, comparing and restoring; the live preview; uploads; the account page; what an account may not open; and the website template's front end: posts, the search, a form of the form builder and the 404 page.

- Install: `npm install --save-dev @webship-js/payload-steps`
- npm: https://www.npmjs.com/package/@webship-js/payload-steps
- Source: https://github.com/webship/payload-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/payload-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (109)

### Then the navigation should list "Users"

The admin's navigation lists (or does not list) a collection or a global, by its name: an account sees only what it may read.

```gherkin
Then the navigation should list "Users"
Then the navigation should not list "Redirects"
And the navigation should list "Redirects"
Then the navigation should list "Header"
Then the navigation should not list "Search Results"
```

Pattern: `/^the navigation should (not )?list "([^"]*)"$/`

### Then the dashboard should list "Posts"

The dashboard has (or has not) a card for a collection or a global, by its name.

```gherkin
Then the dashboard should list "Posts"
Then the dashboard should not list "Redirects"
And the dashboard should list "Header"
Then the dashboard should list "Redirects"
Then the dashboard should list "Form Submissions"
```

Pattern: `/^the dashboard should (not )?list "([^"]*)"$/`

### Then I should not be allowed to open "/admin/collections/redirects"

Opening an address of the admin is refused: the admin says the account is not allowed ("You are not allowed to access this page."), finds nothing it may show ("Nothing found", a 404), or sends it to the list with "could not be found". The address is a path of the site.

```gherkin
Then I should not be allowed to open "/admin/collections/redirects"
Then I should not be allowed to open "/admin/collections/users/create"
And I should not be allowed to open "/admin/collections/users/1"
Then I should not be allowed to open "/admin/collections/redirects/create"
Then I should not be allowed to open "/admin/collections/users/create"
```

Pattern: `/^I should not be allowed to open "([^"]*)"$/`

### Then I should not be able to create a document in "Users"

An account may not make documents of a collection: its list offers no "Create New", and the form of a new document refuses it.

```gherkin
Then I should not be able to create a document in "Users"
Then I should not be able to create a document in "Redirects"
And I should not be able to create a document in "Users"
Then I should not be able to create a document in "Search Results"
Then I should not be able to create a document in "Users"
```

Pattern: `/^I should not be able to create a document in "([^"]*)"$/`

### When I go to my account

Open the account page of the account signed in. A change the scenario saves there (its name) is put back after it.

```gherkin
When I go to my account
And I go to my account
When I go to my account
Given I go to my account
When I go to my account
```

Pattern: `/^I go to my account$/`

### Then the "Roles" field should be read only

A field of the form is read only for the account (its value shows, and it takes no change), by its label.

```gherkin
Then the "Roles" field should be read only
And the "Roles" field should be read only
Then the "Slug" field should be read only
Then the "Roles" field should be read only
Then the "Slug" field should be read only
```

Pattern: `/^the "([^"]*)" field should be read only$/`

### When I choose the file "test-lighthouse.png" to upload

Choose a file from the test's files for the form of a new document of an upload collection (its "Select a file"): a file of the project's tests/assets/, else of the pack's own.

```gherkin
When I choose the file "test-lighthouse.png" to upload
And I choose the file "test-lighthouse.png" to upload
When I choose the file "test-lighthouse.png" to upload
Given I choose the file "test-lighthouse.png" to upload
When I choose the file "test-lighthouse.png" to upload
```

Pattern: `/^I choose the file "([^"]*)" to upload$/`

### Then the file details should show "320x200"

The details of the file of an upload document show a text (its name, its size, its dimensions, its type: "969 bytes - 320x200 - image/png").

```gherkin
Then the file details should show "320x200"
Then the file details should show "image/png"
And the file details should show "test-lighthouse.png"
Then the file details should show "1920x1080"
Then the file details should show "image/webp"
```

Pattern: `/^the file details should show "([^"]*)"$/`

### When I add the "Content" block to "Layout"

Add a block to a blocks field: its "Add ..." button opens the blocks to choose from, and the block is chosen by its name. The new block is the last row.

```gherkin
When I add the "Content" block to "Layout"
When I add the "Call to Action" block to "Layout"
And I add the "Media Block" block to "Layout"
When I add the "Archive" block to "Layout"
When I add the "Form Block" block to "Layout"
```

Pattern: `/^I add the "([^"]*)" block to "([^"]*)"$/`

### When I add a row to "Nav Items"

Add a row to an array field (its "Add ..." button). The new row is the last one.

```gherkin
When I add a row to "Nav Items"
When I add a row to "Links"
And I add a row to "Columns"
When I add a row to "Nav Items"
When I add a row to "Links"
```

Pattern: `/^I add a row to "([^"]*)"$/`

### Then "Layout" should have 2 rows

How many rows a blocks or array field has.

```gherkin
Then "Layout" should have 2 rows
Then "Nav Items" should have 3 rows
And "Columns" should have 1 row
Then "Layout" should have 0 rows
Then "Links" should have 1 row
```

Pattern: `/^"([^"]*)" should have (\d+) rows?$/`

### Then the rows of "Layout" should be "Content" and "Call to Action"

The rows of a blocks or array field, in order: a block by its name, an array row by its label.

```gherkin
Then the rows of "Layout" should be "Content" and "Call to Action"
Then the rows of "Nav Items" should be "Nav item 1: Posts" and "Nav item 2: Contact"
And the rows of "Layout" should be "Call to Action", "Content" and "Media Block"
Then the rows of "Columns" should be "Column 01"
Then the rows of "Layout" should be "Content"
```

Pattern: `/^the rows of "([^"]*)" should be ((?:"[^"]*"(?:, | and )?)+)$/`

### When I move row 1 of "Layout" down

Move a row of a blocks or array field one place up or down (its menu: "Move Up", "Move Down").

```gherkin
When I move row 1 of "Layout" down
When I move row 2 of "Layout" up
And I move row 2 of "Nav Items" up
When I move row 1 of "Nav Items" down
When I move row 3 of "Layout" up
```

Pattern: `/^I move row (\d+) of "([^"]*)" (up|down)$/`

### When I remove row 2 of "Layout"

Duplicate or remove a row of a blocks or array field (its menu).

```gherkin
When I remove row 2 of "Layout"
When I duplicate row 1 of "Layout"
And I remove row 3 of "Nav Items"
When I duplicate row 1 of "Nav Items"
When I remove row 1 of "Columns"
```

Pattern: `/^I (remove|duplicate) row (\d+) of "([^"]*)"$/`

### When I expand row 1 of "Nav Items"

Expand or collapse a row of a blocks or array field (its toggle).

```gherkin
When I expand row 1 of "Nav Items"
When I collapse row 1 of "Nav Items"
And I expand row 2 of "Layout"
When I collapse row 2 of "Layout"
When I expand row 1 of "Columns"
```

Pattern: `/^I (expand|collapse) row (\d+) of "([^"]*)"$/`

### Then row 1 of "Nav Items" should be expanded

A row of a blocks or array field is expanded or collapsed.

```gherkin
Then row 1 of "Nav Items" should be expanded
Then row 1 of "Nav Items" should be collapsed
And row 2 of "Layout" should be collapsed
Then row 2 of "Layout" should be expanded
Then row 1 of "Columns" should be collapsed
```

Pattern: `/^row (\d+) of "([^"]*)" should be (expanded|collapsed)$/`

### When I collapse all rows of "Layout"

Collapse every row of a blocks or array field ("Collapse All"), or expand them all ("Show All").

```gherkin
When I collapse all rows of "Layout"
When I expand all rows of "Layout"
And I collapse all rows of "Nav Items"
When I expand all rows of "Nav Items"
When I collapse all rows of "Columns"
```

Pattern: `/^I (collapse|expand) all rows of "([^"]*)"$/`

### When I set "Label" to "News" in row 3 of "Nav Items"

Set a field of a row of a blocks or array field, by its label (the row is expanded first).

```gherkin
When I set "Label" to "News" in row 3 of "Nav Items"
When I set "Custom URL" to "/search" in row 3 of "Nav Items"
And I set "Size" to "Half" in row 1 of "Columns"
When I set "Label" to "Search" in row 1 of "Links"
When I set "Type" to "Custom URL" in row 3 of "Nav Items"
```

Pattern: `/^I set "([^"]*)" to "([^"]*)" in row (\d+) of "([^"]*)"$/`

### Then "Label" should be set to "News" in row 3 of "Nav Items"

What a field of a row of a blocks or array field shows, by its label.

```gherkin
Then "Label" should be set to "News" in row 3 of "Nav Items"
Then "Custom URL" should be set to "/search" in row 3 of "Nav Items"
And "Label" should be set to "Posts" in row 1 of "Nav Items"
Then "Size" should be set to "Half" in row 1 of "Columns"
Then "Type" should be set to "Custom URL" in row 1 of "Nav Items"
```

Pattern: `/^"([^"]*)" should be set to "([^"]*)" in row (\d+) of "([^"]*)"$/`

### Given there is a document "Data step post" in "Posts"

Make a test document in a collection, by its title, and delete it after the scenario. In a collection with drafts it is a draft.

```gherkin
Given there is a document "Data step post" in "Posts"
Given there is a document "Bulk test post one" in "Posts"
And there is a document "Bulk test post two" in "Posts"
Given there is a document "Test category" in "Categories"
Given there is a document "A test page" in "Pages"
```

Pattern: `/^there is a document "([^"]*)" in "([^"]*)"$/`

### Given there is a published document "Published test post" in "Posts"

Make a published test document in a collection with drafts, and delete it after the scenario.

```gherkin
Given there is a published document "Published test post" in "Posts"
Given there is a published document "Version test post" in "Posts"
And there is a published document "Front end test post" in "Posts"
Given there is a published document "A published test page" in "Pages"
Given there is a published document "Preview test post" in "Posts"
```

Pattern: `/^there is a published document "([^"]*)" in "([^"]*)"$/`

### Given there is a document "Table test post" in "Posts" with:

Make a test document with fields of its collection (a table with the columns field and value), and delete it after the scenario. A relationship names its documents by their titles (comma separated); a rich text is written as paragraphs; "status" is draft or published.

```gherkin
Given there is a document "Table test post" in "Posts" with:
Given there is a document "Category test post" in "Posts" with:
And there is a document "A second table post" in "Posts" with:
Given there is a document "Search test post" in "Posts" with:
Given there is a document "A test page with fields" in "Pages" with:
```

Pattern: `/^there is a document "([^"]*)" in "([^"]*)" with:$/`

### Given there is no document "Editor test post" in "Posts"

Make sure a collection has no document with a title (what an earlier, stopped run left, before a scenario makes it on screen).

```gherkin
Given there is no document "Editor test post" in "Posts"
Given there is no document "test-lighthouse.png" in "Media"
And there is no document "Editor test page" in "Pages"
Given there is no document "Explore test post" in "Posts"
Given there is no document "Preview test post" in "Posts"
```

Pattern: `/^there is no document "([^"]*)" in "([^"]*)"$/`

### Then there should be a document "Editor test post" in "Posts"

Check through the REST API (as the data administrator) that a collection has, or has not, a document with a title (drafts included).

```gherkin
Then there should be a document "Editor test post" in "Posts"
Then there should be no document "Bulk test post one" in "Posts"
And there should be a document "test-lighthouse.png" in "Media"
Then there should be no document "test-lighthouse.png" in "Media"
Then there should be a document "News" in "Categories"
```

Pattern: `/^there should be (a|no) document "([^"]*)" in "([^"]*)"$/`

### When I create a new document in "Posts"

Open the form of a new document of a collection, named as the navigation shows it. A collection with autosave makes the document at once (a draft); the steps delete it after the scenario.

```gherkin
When I create a new document in "Posts"
When I create a new document in "Pages"
And I create a new document in "Media"
When I create a new document in "Categories"
When I create a new document in "Posts"
```

Pattern: `/^I create a new document in "([^"]*)"$/`

### When I open the document "Data step post" in "Posts"

Open the form of a document of a collection, by its title (the field the collection is titled by: a post's title, an account's name, a file's name).

```gherkin
When I open the document "Data step post" in "Posts"
When I open the document "Home" in "Pages"
And I open the document "Version test post" in "Posts"
When I open the document "image-post1.webp" in "Media"
When I open the document "News" in "Categories"
```

Pattern: `/^I open the document "([^"]*)" in "([^"]*)"$/`

### When I open the "Header" global

Open the form of a global, named as the navigation shows it.

```gherkin
When I open the "Header" global
When I open the "Footer" global
And I open the "Header" global
When I open the "Footer" global
Given I open the "Header" global
```

Pattern: `/^I open the "([^"]*)" global$/`

### When I set "Title" to "Editor test post"

Set a field of the form by its label: a text is typed, a select or a relationship chooses its option (a relationship with several values adds it), a checkbox takes "on" or "off", radio buttons choose by label, a date is typed, a rich text is written, an upload chooses an existing file. The fields of an open drawer come first.

```gherkin
When I set "Title" to "Editor test post"
When I set "Categories" to "Design"
And I set "Hero Image" to "image-post2.webp"
When I set "Name" to "Editor Webship Two"
When I set "Alt" to "A white lighthouse at sea"
```

Pattern: `/^I set "([^"]*)" to "([^"]*)"$/`

### When I set these fields:

Set several fields of the form, a table of labels and values (with the headings field and value).

```gherkin
When I set these fields:
And I set these fields:
When I set these fields:
Then I set these fields:
When I set these fields:
```

Pattern: `/^I set these fields:$/`

### Then "Title" should be set to "Editor test post"

What a field of the form shows, by its label: a text's value, the option of a select, the values of a relationship (", " between them), "on" or "off" for a checkbox, the label of the chosen radio button, the file of an upload, the text of a rich text.

```gherkin
Then "Title" should be set to "Editor test post"
Then "Slug" should be set to "editor-test-post"
And "Categories" should be set to "Design"
Then "Hero Image" should be set to "image-post2.webp"
Then "Name" should be set to "Editor Webship"
```

Pattern: `/^"([^"]*)" should be set to "([^"]*)"$/`

### When I open the "Meta" tab

Open a tab of the form (its tabs field), by its name.

```gherkin
When I open the "Meta" tab
When I open the "SEO" tab
And I open the "Content" tab
When I open the "Hero" tab
When I open the "Content" tab
```

Pattern: `/^I open the "([^"]*)" tab$/`

### When I write "A paragraph typed in the editor." in the rich text editor

Write a rich text: the text of the form's (first) rich-text editor, or of the one with a label; "\n" starts a new paragraph.

```gherkin
When I write "A paragraph typed in the editor." in the rich text editor
When I write "A first paragraph.\nA second paragraph." in the rich text editor
And I write "A caption for the test." in the "Caption" rich text editor
When I write "Changed body text." in the rich text editor
When I write "A short summary." in the "Rich Text" rich text editor
```

Pattern: `/^I write "([^"]*)" in the (?:"([^"]*)" )?rich text editor$/`

### Then the rich text editor should contain "A paragraph typed in the editor."

The text of a rich text (the form's first rich-text editor, or the one with a label) contains a text.

```gherkin
Then the rich text editor should contain "A paragraph typed in the editor."
Then the "Caption" rich text editor should contain "A caption for the test."
And the rich text editor should contain "A second paragraph."
Then the rich text editor should contain "Changed body text."
Then the "Rich Text" rich text editor should contain "A short summary."
```

Pattern: `/^the (?:"([^"]*)" )?rich text editor should contain "([^"]*)"$/`

### Then the "Categories" field should hold "Design"

A relationship or select field with several values holds (or does not hold) a value, by its text.

```gherkin
Then the "Categories" field should hold "Design"
Then the "Categories" field should not hold "Design"
And the "Related Posts" field should hold "Global Gaze: Beyond the Headlines"
Then the "Authors" field should hold "Editor Webship"
Then the "Hero Image" field should hold "image-post2.webp"
```

Pattern: `/^the "([^"]*)" field should (not )?hold "([^"]*)"$/`

### When I remove "Design" from the "Categories" field

Take a value out of a relationship or select field with several values (its "Remove" button), or the file out of an upload field.

```gherkin
When I remove "Design" from the "Categories" field
When I remove "image-post2.webp" from the "Hero Image" field
And I remove "News" from the "Categories" field
When I remove "Editor Webship" from the "Authors" field
When I remove "Global Gaze: Beyond the Headlines" from the "Related Posts" field
```

Pattern: `/^I remove "([^"]*)" from the "([^"]*)" field$/`

### When I unlock the slug

Unlock the slug field, which follows the title until it is unlocked.

```gherkin
When I unlock the slug
And I unlock the slug
When I unlock the slug
Then I unlock the slug
When I unlock the slug
```

Pattern: `/^I unlock the slug$/`

### Then the "Title" field should show the error "This field is required."

The error a field of the form shows (after a save or a publication the form refused), by its label.

```gherkin
Then the "Title" field should show the error "This field is required."
Then the "Confirm Password" field should show the error "Passwords do not match."
And the "Title" field should show the error "This field is required."
Then the "Email" field should show the error "This field is required."
Then the "Layout" field should show the error "This field is required."
```

Pattern: `/^the "([^"]*)" field should show the error "([^"]*)"$/`

### When I publish the document

Publish the document ("Publish changes", or "Publish"), then wait for the site's answer and the notification ("Updated successfully." or the refusal).

```gherkin
When I publish the document
And I publish the document
When I publish the document
Then I publish the document
When I publish the document
```

Pattern: `/^I publish the document$/`

### When I save the document

Save the form ("Save": a collection without drafts, an account, a global), then wait for the site's answer and the notification.

```gherkin
When I save the document
And I save the document
When I save the document
Then I save the document
When I save the document
```

Pattern: `/^I save the document$/`

### When I unpublish the document

Unpublish the document: "Unpublish" in the form's menu, then "Confirm".

```gherkin
When I unpublish the document
And I unpublish the document
When I unpublish the document
Then I unpublish the document
When I unpublish the document
```

Pattern: `/^I unpublish the document$/`

### When I revert the document to its published version

Give the document its published version back ("Revert to published", beside the status "Changed"), confirming when the admin asks.

```gherkin
When I revert the document to its published version
And I revert the document to its published version
When I revert the document to its published version
Then I revert the document to its published version
When I revert the document to its published version
```

Pattern: `/^I revert the document to its published version$/`

### Then the status of the document should be "Draft"

The status of the document as the form shows it: "Draft", "Published" or "Changed" (published, with a newer draft).

```gherkin
Then the status of the document should be "Draft"
Then the status of the document should be "Published"
And the status of the document should be "Changed"
Then the status of the document should be "Published"
Then the status of the document should be "Draft"
```

Pattern: `/^the status of the document should be "([^"]*)"$/`

### Then the document should be saved automatically

Autosave saved the last change of the document: its draft request answered, and the form says when ("Last saved ...").

```gherkin
Then the document should be saved automatically
And the document should be saved automatically
Then the document should be saved automatically
And the document should be saved automatically
Then the document should be saved automatically
```

Pattern: `/^the document should be saved automatically$/`

### Then I should not be able to publish the document

The document cannot be published now: its "Publish changes" button is disabled or missing.

```gherkin
Then I should not be able to publish the document
And I should not be able to publish the document
Then I should not be able to publish the document
And I should not be able to publish the document
Then I should not be able to publish the document
```

Pattern: `/^I should not be able to publish the document$/`

### Then I should see the notification "Updated successfully."

A notification the admin showed during the scenario (it keeps each for a few seconds: the steps remember them all), by its text or a part of it.

```gherkin
Then I should see the notification "Updated successfully."
Then I should see the notification "Unpublished successfully."
And I should see the notification "Deleted 2 Posts successfully."
Then I should see the notification "Media successfully created."
Then I should see the notification "Please correct invalid fields."
```

Pattern: `/^I should see the notification "([^"]*)"$/`

### When I delete the document

Delete the document: "Delete" in the form's menu, then "Confirm"; the admin then shows the list of the collection.

```gherkin
When I delete the document
And I delete the document
When I delete the document
Then I delete the document
When I delete the document
```

Pattern: `/^I delete the document$/`

### When I duplicate the document

Duplicate the document: "Duplicate" in the form's menu; the admin opens the copy (deleted after the scenario).

```gherkin
When I duplicate the document
And I duplicate the document
When I duplicate the document
Then I duplicate the document
When I duplicate the document
```

Pattern: `/^I duplicate the document$/`

### When I go to "Posts" in the navigation

Follow a link of the admin's navigation (a collection or a global), by its text. A form with changes asks first: the dialog stays for the next step.

```gherkin
When I go to "Posts" in the navigation
When I go to "Header" in the navigation
And I go to "Media" in the navigation
When I go to "Pages" in the navigation
When I go to "Users" in the navigation
```

Pattern: `/^I go to "([^"]*)" in the navigation$/`

### Then the admin should ask to leave without saving

The admin asks before leaving a form with changes ("Leave without saving").

```gherkin
Then the admin should ask to leave without saving
And the admin should ask to leave without saving
Then the admin should ask to leave without saving
And the admin should ask to leave without saving
Then the admin should ask to leave without saving
```

Pattern: `/^the admin should ask to leave without saving$/`

### When I leave without saving

Answer the question to leave a form with changes: leave it ("Leave anyway") or stay on it ("Stay on this page").

```gherkin
When I leave without saving
When I stay on the page
And I leave without saving
And I stay on the page
When I leave without saving
```

Pattern: `/^I (leave without saving|stay on the page)$/`

### Then the site navigation should list "Posts", "Contact" and "Search"

The site's header navigation lists links, by their text, in order.

```gherkin
Then the site navigation should list "Posts", "Contact" and "Search"
Then the site navigation should list "Posts" and "Contact"
And the site navigation should list "Posts", "Contact" and "Search"
Then the site navigation should list "Posts", "Contact", "News" and "Search"
Then the site navigation should list "Search"
```

Pattern: `/^the site navigation should list ((?:"[^"]*"(?:, | and )?)+)$/`

### Then the page should show posts 1 to 12 of 15

The range of posts the page shows, from its "Showing 1 - 12 of 15 Posts" (the total too, when the step names it). The website template renders its list of posts ahead and renews it at most every ten minutes: a post just published or deleted may count there a while later.

```gherkin
Then the page should show posts 1 to 12 of 15
Then the page should show posts 13 to 15 of 15
And the page should show posts 1 to 12
Then the page should show posts 1 to 2 of 2
Then the page should show posts 1 to 12
```

Pattern: `/^the page should show posts (\d+) to (\d+)(?: of (\d+))?$/`

### Then the page should list the post "Morning light over the harbour"

The page lists (or does not list) a post card, by its title.

```gherkin
Then the page should list the post "Morning light over the harbour"
Then the page should not list the post "A draft about the new library"
And the page should list the post "Digital Horizons: A Glimpse into Tomorrow"
Then the page should list the post "Front end test post"
Then the page should not list the post "Front end test post"
```

Pattern: `/^the page should (not )?list the post "([^"]*)"$/`

### When I go to the next page of posts

Go to the next or the previous page of the list of posts (its pagination).

```gherkin
When I go to the next page of posts
When I go to the previous page of posts
And I go to the next page of posts
And I go to the previous page of posts
When I go to the next page of posts
```

Pattern: `/^I go to the (next|previous) page of posts$/`

### Then the title of the post should be "Digital Horizons: A Glimpse into Tomorrow"

The post the page shows: its title (the page's heading), or its author.

```gherkin
Then the title of the post should be "Digital Horizons: A Glimpse into Tomorrow"
Then the author of the post should be "Demo Author"
And the title of the post should be "Front end test post"
Then the author of the post should be "Administrator Webship"
Then the title of the post should be "Morning light over the harbour"
```

Pattern: `/^the (title|author) of the post should be "([^"]*)"$/`

### When I search the site for "harbour"

Search the site with its search page's box: the address takes the query (?q=...) and the page lists what it found.

```gherkin
When I search the site for "harbour"
When I search the site for "lighthouse"
And I search the site for "no such post anywhere"
When I search the site for "river"
When I search the site for "Digital"
```

Pattern: `/^I search the site for "([^"]*)"$/`

### Then the search should find "Morning light over the harbour"

What the site search found: a post by its title, or nothing ("No results found.").

```gherkin
Then the search should find "Morning light over the harbour"
Then the search should find nothing
And the search should find "Recipes from the harbour kitchen"
Then the search should find "The long walk to the lighthouse"
And the search should find nothing
```

Pattern: `/^the search should find (?:"([^"]*)"|nothing)$/`

### When I fill in the form with:

Fill in the page's form: a table of labels and values (with the headings field and value).

```gherkin
When I fill in the form with:
And I fill in the form with:
When I fill in the form with:
Given I fill in the form with:
When I fill in the form with:
```

Pattern: `/^I fill in the form with:$/`

### When I send the form

Send the page's form (its submit button). A form the site takes makes a form submission, deleted after the scenario; a form with errors sends nothing.

```gherkin
When I send the form
And I send the form
When I send the form
Then I send the form
When I send the form
```

Pattern: `/^I send the form$/`

### Then the form should confirm "The contact form has been submitted successfully."

The page's form was sent and replaced by its confirmation message.

```gherkin
Then the form should confirm "The contact form has been submitted successfully."
And the form should confirm "submitted successfully"
Then the form should confirm "The contact form has been submitted successfully."
Then the form should confirm "has been submitted"
And the form should confirm "The contact form has been submitted successfully."
```

Pattern: `/^the form should confirm "([^"]*)"$/`

### Then the "Email" field of the form should show "This field is required"

A field of the page's form shows an error (the message the form writes under it), by its label.

```gherkin
Then the "Email" field of the form should show "This field is required"
Then the "Full Name" field of the form should show "This field is required"
And the "Message" field of the form should show "This field is required"
Then the "Email" field of the form should show "required"
Then the "Full Name" field of the form should show "This field is required"
```

Pattern: `/^the "([^"]*)" field of the form should show "([^"]*)"$/`

### Then I should see the page for an address the site does not have

The page is the site's page for an address it does not have: it answered 404, with its heading "404" and "This page could not be found.".

```gherkin
Then I should see the page for an address the site does not have
And I should see the page for an address the site does not have
Then I should see the page for an address the site does not have
And I should see the page for an address the site does not have
Then I should see the page for an address the site does not have
```

Pattern: `/^I should see the page for an address the site does not have$/`

### Given I am on the "Posts" list

Open the list of a collection, named as the admin's navigation shows it, with its defaults: the account's kept sort, page size and columns of that list are dropped first.

```gherkin
Given I am on the "Posts" list
Given I am on the "Pages" list
And I am on the "Media" list
Given I am on the "Categories" list
When I am on the "Users" list
```

Pattern: `/^I am on the "([^"]*)" list$/`

### Then the list should count 17 documents

How many documents the list counts, with its search and filters (the "of N" under the list; "No Results." counts 0).

```gherkin
Then the list should count 17 documents
Then the list should count 2 documents
And the list should count 1 document
Then the list should count 0 documents
Then the list should count 15 documents
```

Pattern: `/^the list should count (\d+) documents?$/`

### Then the list should show "Morning light over the harbour"

A document is (or is not) a row of the list's current page, by its title.

```gherkin
Then the list should show "Morning light over the harbour"
Then the list should not show "A draft about the new library"
And the list should show "Bulk test post one"
Then the list should not show "Bulk test post one"
Then the list should show "Editor Webship"
```

Pattern: `/^the list should (not )?show "([^"]*)"$/`

### Then the list should show the documents:

The titles of the list's rows, in order, as a table with one title a row.

```gherkin
Then the list should show the documents:
Then the list should show the documents:
And the list should show the documents:
Then the list should show the documents:
Then the list should show the documents:
```

Pattern: `/^the list should show the documents:$/`

### Then the list should have 10 rows

How many rows the current page of the list has.

```gherkin
Then the list should have 10 rows
Then the list should have 2 rows
And the list should have 7 rows
Then the list should have 1 row
Then the list should have 17 rows
```

Pattern: `/^the list should have (\d+) rows?$/`

### Then the "Morning light over the harbour" row should show "morning-light-over-the-harbour" in the "Slug" column

The text a document's row shows in a column, by the column's heading.

```gherkin
Then the "Morning light over the harbour" row should show "morning-light-over-the-harbour" in the "Slug" column
Then the "Editor Webship" row should show "editor@example.com" in the "Email" column
And the "Editor Webship" row should show "Editor" in the "Roles" column
Then the "Bulk test post one" row should show "Published" in the "Status" column
Then the "Bulk test post two" row should show "Draft" in the "Status" column
```

Pattern: `/^the "([^"]*)" row should show "([^"]*)" in the "([^"]*)" column$/`

### Then the first row of the list should be "A draft about the new library"

The first row of the list's current page, by its title.

```gherkin
Then the first row of the list should be "A draft about the new library"
Then the first row of the list should be "The market on a rainy Saturday"
And the first row of the list should be "Bulk test post one"
Then the first row of the list should be "A field guide to city gardens"
Then the first row of the list should be "Administrator Webship"
```

Pattern: `/^the first row of the list should be "([^"]*)"$/`

### Then the list should be empty

The list is empty: it says "No Results." (none exist, or none match the search and the filters).

```gherkin
Then the list should be empty
And the list should be empty
Then the list should be empty
And the list should be empty
Then the list should be empty
```

Pattern: `/^the list should be empty$/`

### When I search the list for "harbour"

Search the list (its search box searches the field the collection is titled by), and wait for the list to show the outcome.

```gherkin
When I search the list for "harbour"
When I search the list for "Bulk test"
And I search the list for "river"
When I search the list for "no such document anywhere"
When I search the list for "Editor"
```

Pattern: `/^I search the list for "([^"]*)"$/`

### When I clear the search of the list

Empty the search box of the list, and wait for the whole list.

```gherkin
When I clear the search of the list
And I clear the search of the list
When I clear the search of the list
Then I clear the search of the list
When I clear the search of the list
```

Pattern: `/^I clear the search of the list$/`

### When I sort the list by "Title"

Sort the list by a column, by its heading (ascending, unless descending is asked), and keep the account's list as it was after the scenario.

```gherkin
When I sort the list by "Title"
When I sort the list by "Title" in descending order
And I sort the list by "Slug"
When I sort the list by "Updated At" in ascending order
When I sort the list by "Name"
```

Pattern: `/^I sort the list by "([^"]*)"(?: in (ascending|descending) order)?$/`

### When I filter the list where "Status" "equals" "Draft"

Add a condition to the list's filters: a field, an operator and a value, each as the filter shows it ("Status" "equals" "Draft", "Title" "contains" "river"); a second condition joins the first one with "and". The list changes once the condition is complete.

```gherkin
When I filter the list where "Status" "equals" "Draft"
When I filter the list where "Title" "contains" "river"
And I filter the list where "Categories" "is in" "News"
When I filter the list where "Slug" "equals" "notes-from-a-quiet-river"
When I filter the list where "Title" "contains" "harbour"
```

Pattern: `/^I filter the list where "([^"]*)" "([^"]*)" "([^"]*)"$/`

### Then the list should be filtered where "Status" "equals" "Draft"

The list's filters hold a condition, as it shows it.

```gherkin
Then the list should be filtered where "Status" "equals" "Draft"
Then the list should be filtered where "Title" "contains" "river"
And the list should be filtered where "Categories" "is in" "News"
Then the list should be filtered where "Title" "contains" "harbour"
Then the list should be filtered where "Slug" "equals" "notes-from-a-quiet-river"
```

Pattern: `/^the list should be filtered where "([^"]*)" "([^"]*)" "([^"]*)"$/`

### When I remove the filters of the list

Remove every condition of the list's filters, and wait for the whole list.

```gherkin
When I remove the filters of the list
And I remove the filters of the list
When I remove the filters of the list
Then I remove the filters of the list
When I remove the filters of the list
```

Pattern: `/^I remove the filters of the list$/`

### When I show the "Status" column

Show or hide a column of the list (from its "Columns" panel), by its heading, and keep the account's list as it was after the scenario.

```gherkin
When I show the "Status" column
When I hide the "Slug" column
And I show the "Published At" column
When I hide the "Status" column
When I show the "Slug" column
```

Pattern: `/^I (show|hide) the "([^"]*)" column$/`

### Then the list should have the column "Status"

The list shows (or does not show) a column, by its heading.

```gherkin
Then the list should have the column "Status"
Then the list should not have the column "Slug"
And the list should have the column "Roles"
Then the list should have the column "Title"
Then the list should not have the column "Status"
```

Pattern: `/^the list should (not )?have the column "([^"]*)"$/`

### When I go to page 2 of the list

Go to a page of the list with its page buttons.

```gherkin
When I go to page 2 of the list
And I go to page 1 of the list
When I go to page 2 of the list
When I go to page 3 of the list
When I go to page 1 of the list
```

Pattern: `/^I go to page (\d+) of the list$/`

### Then the list should be on page 2

The page of the list it shows (its current page button), and how many pages it has (its count divided by its page size).

```gherkin
Then the list should be on page 2
Then the list should have 2 pages
And the list should be on page 1
Then the list should have 1 page
Then the list should have 3 pages
```

Pattern: `/^the list should (be on page|have) (\d+)( pages?)?$/`

### When I show 25 documents per page

Change how many documents a page of the list shows ("Per Page"), and keep the account's list as it was after the scenario.

```gherkin
When I show 25 documents per page
When I show 5 documents per page
And I show 10 documents per page
When I show 50 documents per page
When I show 100 documents per page
```

Pattern: `/^I show (\d+) documents per page$/`

### When I select "Bulk test post one" in the list

Select a document's row in the list (its check box), by its title.

```gherkin
When I select "Bulk test post one" in the list
And I select "Bulk test post two" in the list
When I select "Morning light over the harbour" in the list
When I select "Bulk test post one" in the list
And I select "Data step post" in the list
```

Pattern: `/^I select "([^"]*)" in the list$/`

### When I select all documents on the page

Select every row of the list's current page (the check box of its heading).

```gherkin
When I select all documents on the page
And I select all documents on the page
When I select all documents on the page
Then I select all documents on the page
When I select all documents on the page
```

Pattern: `/^I select all documents on the page$/`

### Then the selection should read "2 selected"

What the list's selection reads ("2 selected").

```gherkin
Then the selection should read "2 selected"
Then the selection should read "1 selected"
And the selection should read "2 selected"
Then the selection should read "10 selected"
Then the selection should read "3 selected"
```

Pattern: `/^the selection should read "([^"]*)"$/`

### When I publish the selected documents

Publish, unpublish or delete the selected documents: the selection's button, then "Confirm" in the dialog it opens; then the notification the admin shows ("Updated 2 Posts successfully.", "Deleted 2 Posts successfully.").

```gherkin
When I publish the selected documents
When I unpublish the selected documents
When I delete the selected documents
And I publish the selected documents
And I delete the selected documents
```

Pattern: `/^I (publish|unpublish|delete) the selected documents$/`

### When I edit the selected documents, setting "Categories" to "News"

Edit the selected documents together: the selection's "Edit" opens a drawer, the field is chosen in its "Select fields to edit" and set to the value (a relationship and a select take an option's text).

```gherkin
When I edit the selected documents, setting "Categories" to "News"
When I edit the selected documents, setting "Published At" to "2026-01-15"
And I edit the selected documents, setting "Categories" to "Design"
When I edit the selected documents, setting "Authors" to "Editor Webship"
When I edit the selected documents, setting "Categories" to "Finance"
```

Pattern: `/^I edit the selected documents, setting "([^"]*)" to "([^"]*)"$/`

### When I save the edit of the selected documents as drafts

Send the edit of the selected documents: as drafts ("Save Draft"), published ("Publish changes"), or saved ("Save", in a collection without drafts); then the notification the admin shows.

```gherkin
When I save the edit of the selected documents as drafts
When I publish the edit of the selected documents
And I save the edit of the selected documents
When I save the edit of the selected documents as drafts
And I publish the edit of the selected documents
```

Pattern: `/^I (save|publish) the edit of the selected documents( as drafts)?$/`

### When I open "Morning light over the harbour" from the list

Open a document from the list (the link of its row), by its title.

```gherkin
When I open "Morning light over the harbour" from the list
When I open "Editor Webship" from the list
And I open "Bulk test post one" from the list
When I open "Data step post" from the list
When I open "Home" from the list
```

Pattern: `/^I open "([^"]*)" from the list$/`

### When I create a new document from the list

Make a new document from the list ("Create New"). A collection with autosave makes the document at once (a draft); the steps delete it after the scenario.

```gherkin
When I create a new document from the list
And I create a new document from the list
When I create a new document from the list
Then I create a new document from the list
When I create a new document from the list
```

Pattern: `/^I create a new document from the list$/`

### Given I am a logged in user with the "editor" user

Log in to the admin as an account of the users registry, by its handle. An account that logged in earlier in the run takes its session over when the site still takes it; else the login form is filled in, and the session is kept for the next scenarios.

```gherkin
Given I am a logged in user with the "editor" user
Given I am a logged in user with the "administrator" user
And I am a logged in user with the "editor" user
Given I am a logged in user with the "administrator" user
When I am a logged in user with the "editor" user
```

Pattern: `/^I am a logged in user with the "([^"]*)" user$/`

### Given I am not logged in

Be a visitor: no session of the site in the browser, on the admin's login page (the admin sends a visitor there).

```gherkin
Given I am not logged in
And I am not logged in
Given I am not logged in
When I am not logged in
Given I am not logged in
```

Pattern: `/^I am not logged in$/`

### When I log in as "editor" with the login form

Log in through the admin's login form with the email address and password of an account of the users registry, and keep its session for the next scenarios.

```gherkin
When I log in as "editor" with the login form
When I log in as "administrator" with the login form
And I log in as "editor" with the login form
When I log in as "administrator" with the login form
Given I log in as "editor" with the login form
```

Pattern: `/^I log in as "([^"]*)" with the login form$/`

### When I log in with the email "nobody@example.com" and the password "Wrong-password-1"

Fill in and send the login form with an email address and a password as they are (for the refusals; an address of the users registry may be named by its handle).

```gherkin
When I log in with the email "nobody@example.com" and the password "Wrong-password-1"
When I log in with the email "editor@example.com" and the password "Not-the-password-1"
And I log in with the email "nobody@example.com" and the password "Wrong-password-1"
When I log in with the email "demo-author@example.com" and the password "password"
When I log in with the email "nobody@example.org" and the password "Wrong-password-2"
```

Pattern: `/^I log in with the email "([^"]*)" and the password "([^"]*)"$/`

### Then the login should be refused with "The email or password provided is incorrect."

The last login was refused, with a message the admin shows (its notification), and nobody is signed in.

```gherkin
Then the login should be refused with "The email or password provided is incorrect."
Then the login should be refused with "incorrect"
And the login should be refused with "The email or password provided is incorrect."
Then the login should be refused with "The email or password provided is incorrect"
Then the login should be refused with "email or password"
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

### When I log out

Log out through the admin's navigation ("Log out"), and forget the kept session of the account (the site ends it).

```gherkin
When I log out
And I log out
Then I log out
When I log out
Given I log out
```

Pattern: `/^I log out$/`

### Then I should be logged in

Someone is signed in, or a given account is (a handle of the users registry, or an email address), as the site says it (the account of the browser's session).

```gherkin
Then I should be logged in
Then I should be logged in as "editor"
And I should be logged in as "administrator"
Then I should be logged in as "editor@example.com"
And I should be logged in
```

Pattern: `/^I should be logged in(?: as "([^"]*)")?$/`

### Then I should not be logged in

Nobody is signed in: the site knows no account for the browser's session.

```gherkin
Then I should not be logged in
And I should not be logged in
Then I should not be logged in
And I should not be logged in
Then I should not be logged in
```

Pattern: `/^I should not be logged in$/`

### Then I should be on the admin login page

The page is the admin's login page: its form with the "Email" and "Password" fields and the "Login" button.

```gherkin
Then I should be on the admin login page
And I should be on the admin login page
Then I should be on the admin login page
And I should be on the admin login page
Then I should be on the admin login page
```

Pattern: `/^I should be on the admin login page$/`

### Then the admin should not ask for its first user

The first-user screen of the admin is gone: the app has its accounts, so its address sends a visitor to the login page (and an account to the dashboard), with no form for a first user.

```gherkin
Then the admin should not ask for its first user
And the admin should not ask for its first user
Then the admin should not ask for its first user
And the admin should not ask for its first user
Then the admin should not ask for its first user
```

Pattern: `/^the admin should not ask for its first user$/`

### Then the admin should refuse this account

The account signed in may not use the admin: the admin shows its refusal ("Unauthorized, this user does not have access to the admin panel.") at /admin/unauthorized. An account without a role is refused so.

```gherkin
Then the admin should refuse this account
And the admin should refuse this account
Then the admin should refuse this account
And the admin should refuse this account
Then the admin should refuse this account
```

Pattern: `/^the admin should refuse this account$/`

### When I open the versions of the document

Open the versions of the document (its "Versions" tab).

```gherkin
When I open the versions of the document
And I open the versions of the document
When I open the versions of the document
Then I open the versions of the document
When I open the versions of the document
```

Pattern: `/^I open the versions of the document$/`

### Then the document should have 3 versions

How many versions the document has (the rows of its versions; up to the page size of that list).

```gherkin
Then the document should have 3 versions
Then the document should have 1 version
And the document should have 2 versions
Then the document should have 4 versions
Then the document should have 5 versions
```

Pattern: `/^the document should have (\d+) versions?$/`

### Then a version should be marked "Currently Published"

One of the versions carries a status ("Currently Published", "Current Draft", "Autosave", "Draft", "Published").

```gherkin
Then a version should be marked "Currently Published"
Then a version should be marked "Current Draft"
And a version should be marked "Autosave"
Then a version should be marked "Draft"
Then a version should be marked "Published"
```

Pattern: `/^a version should be marked "([^"]*)"$/`

### When I open the version marked "Currently Published"

Open a version: the first one marked with a status, or one by its place in the list (1 is the newest).

```gherkin
When I open the version marked "Currently Published"
When I open version 2 of the document
And I open the version marked "Current Draft"
When I open version 1 of the document
When I open the version marked "Draft"
```

Pattern: `/^I open (?:the version marked "([^"]*)"|version (\d+) of the document)$/`

### Then the version should change "Title" from "Version test post" to "Version test post, changed"

The version opened changed a field compared with the version before it: the field by its label, with its value before and after.

```gherkin
Then the version should change "Title" from "Version test post" to "Version test post, changed"
Then the version should change "Status" from "Draft" to "Published"
And the version should change "Title" from "Version test post, changed" to "Version test post"
Then the version should change "Slug" from "old-slug" to "new-slug"
Then the version should change "Status" from "Published" to "Draft"
```

Pattern: `/^the version should change "([^"]*)" from "([^"]*)" to "([^"]*)"$/`

### When I restore this version

Restore the version opened ("Restore this version"), or restore it as a draft (its menu: "Restore as draft"), confirming; the admin then shows the document's form.

```gherkin
When I restore this version
When I restore this version as a draft
And I restore this version
When I restore this version as a draft
Then I restore this version
```

Pattern: `/^I restore this version( as a draft)?$/`

### When I open the live preview

Open or close the live preview beside the form (its toggle), and wait for the front end to load in its frame.

```gherkin
When I open the live preview
When I close the live preview
And I open the live preview
And I close the live preview
When I open the live preview
```

Pattern: `/^I (open|close) the live preview$/`

### Then the live preview should show "Preview test post"

The page of the live preview shows a text (its heading or its content), once the preview has caught up with the form's last change.

```gherkin
Then the live preview should show "Preview test post"
Then the live preview should show "Preview test post, changed"
And the live preview should show "A paragraph typed in the editor."
Then the live preview should show "Exit preview mode"
Then the live preview should show "Date Published"
```

Pattern: `/^the live preview should show "([^"]*)"$/`

### Then the preview link should open "/posts/preview-test-post"

The form's "Preview" link opens a page of the front end (its path; the preview's secret and the draft mode are the site's).

```gherkin
Then the preview link should open "/posts/preview-test-post"
Then the preview link should open "/contact"
And the preview link should open "/posts/version-test-post"
Then the preview link should open "/home"
Then the preview link should open "/posts/data-step-post"
```

Pattern: `/^the preview link should open "([^"]*)"$/`
