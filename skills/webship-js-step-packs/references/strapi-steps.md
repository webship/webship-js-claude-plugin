# @webship-js/strapi-steps

> Source: @webship-js/strapi-steps 2.0.3 (npm, MIT), https://github.com/webship/strapi-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I go to the "Settings" section
- Then the main navigation should list "Content-Type Builder"
- When I go to the settings page "API Tokens"
- Then the settings menu should list "API Tokens"
- Then the plan of the site should be "Community"
- Then the settings list should show "Read Only"
- When I open "Editor" from the settings list
- Then the role should allow "Publish" on "Article"
- Then the API token should be "Read-only"
- Then the account "editor" should have the role "Editor"
- Then I should not be allowed to open "/admin/settings/roles"
- When I open the model of "Article"
- Then the model should have the fields:
- Then the "blocks" dynamic zone of the model should offer "Quote", "Rich text" and "Media"
- Then the model should not allow changes
- Given there is an "Article" entry "Data step article"
- Given there is a published "Article" entry "Published test article"
- Given there is an "Article" entry "Table test article" with:
- Given there is no "Article" entry "Editor test article"
- Then there should be an "Article" entry "Editor test article"
- Then there should be a file "test-lighthouse.png" in the media library
- When I open the "Homepage" single type
- When I create a new "Article" entry
- When I set "title" to "Editor test article"
- When I set these fields:
- Then "title" should be set to "Editor test article"
- When I regenerate the "slug"
- When I choose "Guides" in the "category" relation
- When I remove "Guides" from the "category" relation
- Then the "category" relation should list "Guides"
- When I choose the asset "meadow.png" for "cover"
- When I remove the asset "meadow.png" from "cover"
- Then "cover" should hold the asset "meadow.png"
- When I save the entry
- When I publish the entry
- When I unpublish the entry
- When I discard the changes of the entry
- When I delete the entry
- Then the status of the entry should be "Draft"
- Then I should see the notification "Saved document"
- Then the "title" field should show the error "This value is required."
- Then I should not be able to publish the entry
- When I view the published version of the entry
- Then the form should be read only
- When I switch the entry to "French (fr)"
- Then the entry should be in "French (fr)"
- When I fill the entry in from "English (en)"
- When I leave the entry without saving
- Given I am on the "Article" list
- Then the list should count 24 entries
- Then the list should show "Harbour lights at dusk"
- Then the list should show the entries:
- Then the list should have 10 rows
- Then the "Harbour lights at dusk" row should show "harbour-lights-at-dusk" in the "slug" column
- Then the status of "Harbour lights at dusk" in the list should be "Published"
- When I search the list for "river"
- When I clear the search of the list
- When I sort the list by "title"
- Then the first row of the list should be "A city that walks"
- When I filter the list where "Status" "is" "Draft (never published)"
- Then the list should have the filter "Status is draft"
- When I remove the filter "Status is draft"
- When I show the "category" column
- When I reset the columns of the list
- Then the list should have the column "category"
- When I go to page 2 of the list
- Then the list should be on page 2
- Then the list should have 3 pages
- When I show 20 entries per page
- When I switch the list to "French (fr)"
- When I select "Bulk test article one" in the list
- When I select all entries on the page
- Then the selection should read "2 entries selected"
- Then the selection should offer "Publish"
- When I publish the selected entries
- When I unpublish the selected entries
- When I open "Harbour lights at dusk" from the list
- When I create a new entry from the list
- Then the list should be empty
- Given I am on the media library
- When I open the folder "Covers" in the media library
- Then the folder should count 2 items
- Then the media library should show "meadow.png"
- When I upload "test-lighthouse.png" to the media library
- Then the upload should be refused with "File is not a valid image"
- When I create the folder "Test folder" in the media library
- When I delete "test-lighthouse.png" from the media library
- When I open the details of "meadow.png"
- Then the "Dimensions" of the file should be "640 × 400"
- When I set "Alternative text" to "A lighthouse ring on blue" in the file details
- Then "Alternative text" should be set to "A lighthouse ring on blue" in the file details
- When I save the file details
- When I close the file details
- Given I am a logged in user with the "editor" user
- Given I am not logged in
- When I log in as "editor" with the login form
- When I log in with the email "nobody@example.com" and the password "Wrong-password-1"
- Then the login should be refused with "Invalid credentials"
- When I log out
- Then I should be logged in
- Then I should not be logged in
- Then I should be on the admin login page
- When I add the "Quote" component to "blocks"
- When I set "body" to "A quotation for the test." in the "Quote" component of "blocks"
- Then "body" should be set to "A quotation for the test." in the "Quote" component of "blocks"
- When I move the "Quote" component of "blocks" down
- When I remove the "Quote" component from "blocks"
- Then the "blocks" dynamic zone should hold "Quote", "Rich text" and "Media"

Cucumber step definitions for the Strapi admin panel, a plugin for webship-js (Playwright and Cucumber): the admin login and logout; the Content Manager list with its search, filters, sorting, columns, pages and bulk publish, unpublish and delete; the edit view with every kind of field, the relation and media pickers and the dynamic zone; draft and publish with the modified state; locales; the Media Library; the Content-Type Builder, read only; the admin roles, the end-user roles and the API tokens.

- Install: `npm install --save-dev @webship-js/strapi-steps`
- npm: https://www.npmjs.com/package/@webship-js/strapi-steps
- Source: https://github.com/webship/strapi-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/strapi-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (108)

### When I go to the "Settings" section

Go to a section of the admin from its main navigation ("Home", "Content Manager", "Media Library", "Content-Type Builder", "Settings"), and wait for its page.

```gherkin
When I go to the "Settings" section
When I go to the "Content-Type Builder" section
And I go to the "Home" section
When I go to the "Content Manager" section
When I go to the "Media Library" section
```

Pattern: `/^I go to the "([^"]*)" section$/`

### Then the main navigation should list "Content-Type Builder"

The main navigation lists a section, or does not (the sections follow the account's role).

```gherkin
Then the main navigation should list "Content-Type Builder"
Then the main navigation should not list "Content-Type Builder"
And the main navigation should list "Media Library"
Then the main navigation should list "Settings"
Then the main navigation should not list "Marketplace"
```

Pattern: `/^the main navigation should (not )?list "([^"]*)"$/`

### When I go to the settings page "API Tokens"

Go to a page of the settings from their menu, by its name; when two groups have a page of that name ("Roles"), the group names it ("Users & Permissions plugin").

```gherkin
When I go to the settings page "API Tokens"
When I go to the settings page "Roles" under "Administration panel"
And I go to the settings page "Roles" under "Users & Permissions plugin"
When I go to the settings page "Users" under "Administration panel"
When I go to the settings page "Overview"
```

Pattern: `/^I go to the settings page "([^"]*)"(?: under "([^"]*)")?$/`

### Then the settings menu should list "API Tokens"

The settings menu lists a page, or does not (under a group, when named); the pages follow the account's role.

```gherkin
Then the settings menu should list "API Tokens"
Then the settings menu should not list "Roles"
And the settings menu should list "Roles" under "Users & Permissions plugin"
Then the settings menu should list "Internationalization"
Then the settings menu should not list "API Tokens"
```

Pattern: `/^the settings menu should (not )?list "([^"]*)"(?: under "([^"]*)")?$/`

### Then the plan of the site should be "Community"

The plan of the site, as the settings' "Overview" names it ("Community": the free edition).

```gherkin
Then the plan of the site should be "Community"
And the plan of the site should be "Community"
Then the plan of the site should be "Community"
Then the plan of the site should be "Community"
And the plan of the site should be "Community"
```

Pattern: `/^the plan of the site should be "([^"]*)"$/`

### Then the settings list should show "Read Only"

The list of the settings page on screen (roles, users, API tokens, the end-user roles) shows a row with that text in one of its cells, or does not; with a second text, the same row shows it too.

```gherkin
Then the settings list should show "Read Only"
Then the settings list should show "Editor" with "1 user"
And the settings list should show "Public" with "Default role given to unauthenticated user."
Then the settings list should not show "Write access for the website"
Then the settings list should show "editor@example.com" with "Active"
```

Pattern: `/^the settings list should (not )?show "([^"]*)"(?: with "([^"]*)")?$/`

### When I open "Editor" from the settings list

Open an item of the settings list on screen by its name (its "Edit" link or button): a role, an API token, an end-user role.

```gherkin
When I open "Editor" from the settings list
When I open "Read Only" from the settings list
And I open "Public" from the settings list
When I open "Author" from the settings list
When I open "Authenticated" from the settings list
```

Pattern: `/^I open "([^"]*)" from the settings list$/`

### Then the role should allow "Publish" on "Article"

A role's permission on a content type, on the role's page on screen: for an admin role the action of its matrix ("Create", "Read", "Update", "Delete", "Publish"), for an end-user role the action of its API ("find", "findOne", "create", "update", "delete").

```gherkin
Then the role should allow "Publish" on "Article"
Then the role should not allow "Publish" on "Article"
And the role should allow "Read" on "Homepage"
Then the role should not allow "find" on "Article"
Then the role should allow "Delete" on "Category"
```

Pattern: `/^the role should (not )?allow "([^"]*)" on "([^"]*)"$/`

### Then the API token should be "Read-only"

The type of the API token on screen ("Read-only", "Full access", "Custom").

```gherkin
Then the API token should be "Read-only"
Then the API token should be "Full access"
And the API token should be "Read-only"
Then the API token should be "Custom"
Then the API token should be "Full access"
```

Pattern: `/^the API token should be "([^"]*)"$/`

### Then the account "editor" should have the role "Editor"

An account of the users registry (or an email address) has a role, as the administration panel's users list shows it.

```gherkin
Then the account "editor" should have the role "Editor"
Then the account "author" should have the role "Author"
And the account "administrator" should have the role "Super Admin"
Then the account "editor@example.com" should have the role "Editor"
Then the account "author" should have the role "Author"
```

Pattern: `/^the account "([^"]*)" should have the role "([^"]*)"$/`

### Then I should not be allowed to open "/admin/settings/roles"

An address of the admin is refused to the account logged in: the admin says it may not access it ("You don't have the permissions to access that content"), or refuses what it asks for ("Forbidden").

```gherkin
Then I should not be allowed to open "/admin/settings/roles"
Then I should not be allowed to open "/admin/plugins/content-type-builder"
And I should not be allowed to open "/admin/settings/api-tokens"
Then I should not be allowed to open "/admin/settings/users"
Then I should not be allowed to open "/admin/settings/webhooks"
```

Pattern: `/^I should not be allowed to open "([^"]*)"$/`

### When I open the model of "Article"

Open the model of a content type ("Article") or of a component (with "component": "Quote") in the Content-Type Builder, from its navigation.

```gherkin
When I open the model of "Article"
When I open the model of the "Quote" component
And I open the model of "Homepage"
When I open the model of "Category"
When I open the model of the "Seo" component
```

Pattern: `/^I open the model of (?:the "([^"]*)" component|"([^"]*)")$/`

### Then the model should have the fields:

The fields of the model on screen, in their order: a name and a kind per row, and "required" in a third column for a required field. The fields of a dynamic zone's components are not read here.

```gherkin
Then the model should have the fields:
And the model should have the fields:
Then the model should have the fields:
Then the model should have the fields:
And the model should have the fields:
```

Pattern: `/^the model should have the fields:$/`

### Then the "blocks" dynamic zone of the model should offer "Quote", "Rich text" and "Media"

The components a dynamic zone of the model on screen offers, in their order.

```gherkin
Then the "blocks" dynamic zone of the model should offer "Quote", "Rich text" and "Media"
And the "blocks" dynamic zone of the model should offer "Quote", "Rich text" and "Media"
Then the "blocks" dynamic zone of the model should offer "Quote", "Rich text" and "Media"
Then the "blocks" dynamic zone of the model should offer "Quote", "Rich text" and "Media"
And the "blocks" dynamic zone of the model should offer "Quote", "Rich text" and "Media"
```

Pattern: `/^the "([^"]*)" dynamic zone of the model should offer ("[^"]*"(?:(?:, | and )"[^"]*")*)$/`

### Then the model should not allow changes

The Content-Type Builder allows no change: its "Save" is off and every field of the model is read only (the server runs in production).

```gherkin
Then the model should not allow changes
And the model should not allow changes
Then the model should not allow changes
Then the model should not allow changes
And the model should not allow changes
```

Pattern: `/^the model should not allow changes$/`

### Given there is an "Article" entry "Data step article"

Make a test entry of a collection type, a draft, through the admin's API as the data administrator; it is deleted after the scenario, whatever happens.

```gherkin
Given there is an "Article" entry "Data step article"
Given there is a "Category" entry "Data step category"
And there is an "Article" entry "Locale test article"
Given there is an "Article" entry "Bulk test article one"
And there is an "Article" entry "Relation test article"
```

Pattern: `/^there is an? "([^"]*)" entry "([^"]*)"$/`

### Given there is a published "Article" entry "Published test article"

Make a test entry in a status: published, or modified (published, then changed, so its draft differs from what is published).

```gherkin
Given there is a published "Article" entry "Published test article"
Given there is a modified "Article" entry "Modified test article"
And there is a published "Article" entry "Bulk test article two"
Given there is a draft "Article" entry "Draft test article"
And there is a published "Article" entry "Locale test article"
```

Pattern: `/^there is an? (draft|published|modified) "([^"]*)" entry "([^"]*)"$/`

### Given there is an "Article" entry "Table test article" with:

Make a test entry with the fields of a table (a field and its value per row; a relation by the names of the entries it holds, a true/false field by "true" or "false", the locale by its name). A row "status" sets it published or modified.

```gherkin
Given there is an "Article" entry "Table test article" with:
Given there is a published "Article" entry "Table test article" with:
And there is an "Article" entry "Category test article" with:
Given there is a modified "Article" entry "Modified table article" with:
Given there is a "Category" entry "Table test category" with:
```

Pattern: `/^there is an? (?:(draft|published|modified) )?"([^"]*)" entry "([^"]*)" with:$/`

### Given there is no "Article" entry "Editor test article"

Make sure a content type has no entry with that name: delete it, as the data administrator, when it is there (a run stopped half way can leave one), and again after the scenario, whatever happens in it. For an entry the scenario makes on screen.

```gherkin
Given there is no "Article" entry "Editor test article"
And there is no "Article" entry "Author test article"
Given there is no "Category" entry "Screen test category"
Given there is no "Article" entry "Dynamic zone test article"
And there is no "Article" entry "Validation test article"
```

Pattern: `/^there is no "([^"]*)" entry "([^"]*)"$/`

### Then there should be an "Article" entry "Editor test article"

Check, as the data administrator, whether a content type has an entry with that name (in any status; in a locale when one is named).

```gherkin
Then there should be an "Article" entry "Editor test article"
Then there should be no "Article" entry "Bulk test article one"
And there should be a "Category" entry "Screen test category"
Then there should be an "Article" entry "Locale test article" in "French (fr)"
Then there should be no "Article" entry "Deleted test article"
```

Pattern: `/^there should be (an?|no) "([^"]*)" entry "([^"]*)"(?: in "([^"]*)")?$/`

### Then there should be a file "test-lighthouse.png" in the media library

Check, as the data administrator, whether the Media Library has a file with that name (in any folder).

```gherkin
Then there should be a file "test-lighthouse.png" in the media library
Then there should be no file "test-lighthouse.png" in the media library
And there should be a file "meadow.png" in the media library
Then there should be no file "broken-image.png" in the media library
And there should be a file "harbour-cover.png" in the media library
```

Pattern: `/^there should be (a|no) file "([^"]*)" in the media library$/`

### When I open the "Homepage" single type

Open a single type from the Content Manager's own navigation, as its display name reads there, and wait for its edit view.

```gherkin
When I open the "Homepage" single type
Given I open the "Homepage" single type
And I open the "Homepage" single type
When I open the "Homepage" single type
Given I open the "Homepage" single type
```

Pattern: `/^I open the "([^"]*)" single type$/`

### When I create a new "Article" entry

Start a new entry of a collection type: its list, then "Create new entry".

```gherkin
When I create a new "Article" entry
When I create a new "Category" entry
And I create a new "Article" entry
Given I create a new "Article" entry
When I create a new "Category" entry
```

Pattern: `/^I create a new "([^"]*)" entry$/`

### When I set "title" to "Editor test article"

Set a field of the entry, found by its label (the attribute's name: the "*" of a required field and a relation's count left out), the way a person does for its kind: type into a text, switch a true/false field ("true" or "false"), choose a relation's entry, type into a rich text (the blocks editor or the Markdown editor; "\n" starts a new paragraph).

```gherkin
When I set "title" to "Editor test article"
When I set "summary" to "A short summary of the test article."
And I set "featured" to "true"
When I set "content" to "A first paragraph.\nA second paragraph."
When I set "metaTitle" to "Welcome, changed"
```

Pattern: `/^I set "([^"]*)" to "([^"]*)"$/`

### When I set these fields:

Set several fields of the entry, a label and a value per row of the table.

```gherkin
When I set these fields:
And I set these fields:
When I set these fields:
Given I set these fields:
When I set these fields:
```

Pattern: `/^I set these fields:$/`

### Then "title" should be set to "Editor test article"

A field of the entry shows a value: a text's text, "true" or "false" for a switch, the entries of a relation, the files of a media field, the text of a rich text.

```gherkin
Then "title" should be set to "Editor test article"
Then "slug" should be set to "editor-test-article"
And "featured" should be set to "true"
Then "category" should be set to "Guides"
Then "metaTitle" should be set to "Welcome to the city"
```

Pattern: `/^"([^"]*)" should be set to "([^"]*)"$/`

### When I regenerate the "slug"

Make a slug field again from the field it follows ("Regenerate"), and wait for the admin's answer.

```gherkin
When I regenerate the "slug"
And I regenerate the "slug"
When I regenerate the "slug"
Then I regenerate the "slug"
When I regenerate the "slug"
```

Pattern: `/^I regenerate the "([^"]*)"$/`

### When I choose "Guides" in the "category" relation

Choose an entry in a relation field: type its name in the picker, wait for the admin's search, choose it in the list it offers.

```gherkin
When I choose "Guides" in the "category" relation
And I choose "News" in the "category" relation
When I choose "Events" in the "category" relation
When I choose "Opinion" in the "category" relation
When I choose "Guides" in the "category" relation
```

Pattern: `/^I choose "([^"]*)" in the "([^"]*)" relation$/`

### When I remove "Guides" from the "category" relation

Take an entry out of a relation field (its "Remove" button).

```gherkin
When I remove "Guides" from the "category" relation
And I remove "News" from the "category" relation
When I remove "Events" from the "category" relation
When I remove "Opinion" from the "category" relation
When I remove "Guides" from the "category" relation
```

Pattern: `/^I remove "([^"]*)" from the "([^"]*)" relation$/`

### Then the "category" relation should list "Guides"

A relation field lists an entry, or does not.

```gherkin
Then the "category" relation should list "Guides"
Then the "category" relation should not list "News"
And the "category" relation should list "News"
Then the "category" relation should not list "Guides"
Then the "category" relation should list "Events"
```

Pattern: `/^the "([^"]*)" relation should (not )?list "([^"]*)"$/`

### When I choose the asset "meadow.png" for "cover"

Choose a file of the Media Library for a media field: "Add asset", then "Browse library", the file by its name in the asset picker (its root, or a folder named with "in the folder"), and "Confirm".

```gherkin
When I choose the asset "meadow.png" for "cover"
When I choose the asset "harbour-cover.png" in the folder "Covers" for "cover"
And I choose the asset "mountains.png" for "cover"
When I choose the asset "sunset.png" for "file"
When I choose the asset "river-cover.png" in the folder "Covers" for "cover"
```

Pattern: `/^I choose the asset "([^"]*)"(?: in the folder "([^"]*)")? for "([^"]*)"$/`

### When I remove the asset "meadow.png" from "cover"

Take a file out of a media field (its "Remove <file>" button).

```gherkin
When I remove the asset "meadow.png" from "cover"
And I remove the asset "harbour-cover.png" from "cover"
When I remove the asset "sunset.png" from "file"
When I remove the asset "mountains.png" from "cover"
When I remove the asset "meadow.png" from "cover"
```

Pattern: `/^I remove the asset "([^"]*)" from "([^"]*)"$/`

### Then "cover" should hold the asset "meadow.png"

A media field holds a file, or holds none.

```gherkin
Then "cover" should hold the asset "meadow.png"
Then "cover" should hold no asset
And "cover" should hold the asset "harbour-cover.png"
Then "file" should hold the asset "sunset.png"
Then "cover" should hold no asset
```

Pattern: `/^"([^"]*)" should hold (?:the asset "([^"]*)"|no asset)$/`

### When I save the entry

Save the entry ("Save"), and wait for the admin's answer and its notification ("Saved document"). A form the admin refuses before sending it shows its errors and its notice instead: the next steps read them.

```gherkin
When I save the entry
And I save the entry
When I save the entry
Then I save the entry
When I save the entry
```

Pattern: `/^I save the entry$/`

### When I publish the entry

Publish the entry ("Publish"), confirming the admin's question when it asks one (an entry related to drafts), and wait for its answer and its notification ("Published document"). A form the admin refuses shows its errors and its notice instead: the next steps read them.

```gherkin
When I publish the entry
And I publish the entry
When I publish the entry
Then I publish the entry
When I publish the entry
```

Pattern: `/^I publish the entry$/`

### When I unpublish the entry

Unpublish the entry ("More document actions" > "Unpublish"), confirming the admin's question when it asks one, and wait for its answer and its notification ("Unpublished document").

```gherkin
When I unpublish the entry
And I unpublish the entry
When I unpublish the entry
Then I unpublish the entry
When I unpublish the entry
```

Pattern: `/^I unpublish the entry$/`

### When I discard the changes of the entry

Discard the changes of the draft ("More document actions" > "Discard changes", then "Confirm"): the draft goes back to what is published.

```gherkin
When I discard the changes of the entry
And I discard the changes of the entry
When I discard the changes of the entry
Then I discard the changes of the entry
When I discard the changes of the entry
```

Pattern: `/^I discard the changes of the entry$/`

### When I delete the entry

Delete the entry ("More actions" > "Delete entry", in every locale, or in the locale shown with "in this locale only"), confirm, and wait for the list.

```gherkin
When I delete the entry
When I delete the entry in this locale only
And I delete the entry
When I delete the entry
When I delete the entry in this locale only
```

Pattern: `/^I delete the entry( in this locale only)?$/`

### Then the status of the entry should be "Draft"

The status of the entry in its edit view: "Draft", "Published" or "Modified" (published, with changes in its draft).

```gherkin
Then the status of the entry should be "Draft"
Then the status of the entry should be "Published"
And the status of the entry should be "Modified"
Then the status of the entry should be "Draft"
Then the status of the entry should be "Published"
```

Pattern: `/^the status of the entry should be "([^"]*)"$/`

### Then I should see the notification "Saved document"

The admin showed a notification with this text since the step before the last action ("Saved document", "Published document", "Changes discarded", "Deleted document", a refusal).

```gherkin
Then I should see the notification "Saved document"
Then I should see the notification "Published document"
And I should see the notification "There are validation errors in your document. Please fix them before saving."
Then I should see the notification "Changes discarded"
Then I should see the notification "Deleted document"
```

Pattern: `/^I should see the notification "([^"]*)"$/`

### Then the "title" field should show the error "This value is required."

A field shows its error, under it ("This value is required."): in the edit view after a refused publication, or in the login form.

```gherkin
Then the "title" field should show the error "This value is required."
Then the "Email" field should show the error "This value is required."
And the "slug" field should show the error "This attribute must be unique"
Then the "Password" field should show the error "This value is required."
Then the "metaTitle" field should show the error "This value is required."
```

Pattern: `/^the "([^"]*)" field should show the error "([^"]*)"$/`

### Then I should not be able to publish the entry

Whether the account may publish the entry: its "Publish" is on or off.

```gherkin
Then I should not be able to publish the entry
Then I should be able to publish the entry
And I should not be able to publish the entry
Then I should be able to publish the entry
Then I should not be able to publish the entry
```

Pattern: `/^I should (not )?be able to publish the entry$/`

### When I view the published version of the entry

Show the draft or the published version of the entry (its "draft" and "published" tabs).

```gherkin
When I view the published version of the entry
When I view the draft of the entry
And I view the published version of the entry
When I view the draft of the entry
When I view the published version of the entry
```

Pattern: `/^I view the (draft|published version) of the entry$/`

### Then the form should be read only

Every field of the form is read only (the published version of an entry).

```gherkin
Then the form should be read only
And the form should be read only
Then the form should be read only
Then the form should be read only
And the form should be read only
```

Pattern: `/^the form should be read only$/`

### When I switch the entry to "French (fr)"

Switch the entry to another locale with its locale picker; a locale the entry does not have yet opens empty, to be filled in.

```gherkin
When I switch the entry to "French (fr)"
When I switch the entry to "English (en)"
And I switch the entry to "French (fr)"
When I switch the entry to "English (en)"
When I switch the entry to "French (fr)"
```

Pattern: `/^I switch the entry to "([^"]*)"$/`

### Then the entry should be in "French (fr)"

The entry's locale picker shows a locale.

```gherkin
Then the entry should be in "French (fr)"
Then the entry should be in "English (en)"
And the entry should be in "French (fr)"
Then the entry should be in "English (en)"
Then the entry should be in "French (fr)"
```

Pattern: `/^the entry should be in "([^"]*)"$/`

### When I fill the entry in from "English (en)"

Fill the entry's current locale in from another locale ("Fill in from another locale", the locale, "Yes, fill in"): its fields take that locale's values, to be saved.

```gherkin
When I fill the entry in from "English (en)"
And I fill the entry in from "English (en)"
When I fill the entry in from "French (fr)"
When I fill the entry in from "English (en)"
When I fill the entry in from "French (fr)"
```

Pattern: `/^I fill the entry in from "([^"]*)"$/`

### When I leave the entry without saving

Leave the entry with "Back" while it has unsaved changes, confirming the admin's question ("Are you sure you want to leave this page? All your modifications will be lost."): the changes are not saved.

```gherkin
When I leave the entry without saving
And I leave the entry without saving
When I leave the entry without saving
Then I leave the entry without saving
When I leave the entry without saving
```

Pattern: `/^I leave the entry without saving$/`

### Given I am on the "Article" list

Open the list of a collection type from the Content Manager's own navigation, as its display name reads there, and wait for its rows.

```gherkin
Given I am on the "Article" list
When I open the "Article" list
Given I am on the "Category" list
And I open the "Category" list
When I open the "Article" list
```

Pattern: `/^I (?:am on|open) the "([^"]*)" list$/`

### Then the list should count 24 entries

The count above the list ("24 entries found"): the entries of the list with its search and filters, in its locale.

```gherkin
Then the list should count 24 entries
Then the list should count 1 entry
And the list should count 0 entries
Then the list should count 3 entries
Then the list should count 5 entries
```

Pattern: `/^the list should count (\d+) entr(?:y|ies)$/`

### Then the list should show "Harbour lights at dusk"

The list shows an entry, or does not, on its current page: a cell of a row reads exactly that text (its title).

```gherkin
Then the list should show "Harbour lights at dusk"
Then the list should not show "Market day in the square"
And the list should show "A guide to river walks"
Then the list should not show "Bulk test article one"
Then the list should show "Lumières du port au crépuscule"
```

Pattern: `/^the list should (not )?show "([^"]*)"$/`

### Then the list should show the entries:

The entries the list shows on its current page, in their order, by the text they are known by (their title).

```gherkin
Then the list should show the entries:
Then the list should show these entries in this order:
And the list should show the entries:
Then the list should show the entries:
Then the list should show these entries in this order:
```

Pattern: `/^the list should show (?:the|these) entries(?: in this order)?:$/`

### Then the list should have 10 rows

How many rows the current page of the list has.

```gherkin
Then the list should have 10 rows
Then the list should have 4 rows
And the list should have 20 rows
Then the list should have 1 row
Then the list should have 3 rows
```

Pattern: `/^the list should have (\d+) rows?$/`

### Then the "Harbour lights at dusk" row should show "harbour-lights-at-dusk" in the "slug" column

The cell of an entry's row in a column, by the column's heading.

```gherkin
Then the "Harbour lights at dusk" row should show "harbour-lights-at-dusk" in the "slug" column
Then the "Harbour lights at dusk" row should show "News" in the "category" column
And the "Choosing walking boots" row should show "Modified" in the "status" column
Then the "A guide to river walks" row should show "English (en) (default), French (fr)" in the "Available in" column
Then the "Harbour lights at dusk" row should show "Published" in the "status" column
```

Pattern: `/^the "([^"]*)" row should show "([^"]*)" in the "([^"]*)" column$/`

### Then the status of "Harbour lights at dusk" in the list should be "Published"

The status of an entry in the list: "Draft", "Published" or "Modified" (published, with changes in its draft).

```gherkin
Then the status of "Harbour lights at dusk" in the list should be "Published"
Then the status of "Market day in the square" in the list should be "Draft"
And the status of "Choosing walking boots" in the list should be "Modified"
Then the status of "Bulk test article one" in the list should be "Published"
Then the status of "Bulk test article two" in the list should be "Draft"
```

Pattern: `/^the status of "([^"]*)" in the list should be "([^"]*)"$/`

### When I search the list for "river"

Search the list with its search box, and wait for the list's answer.

```gherkin
When I search the list for "river"
When I search the list for "harbour"
And I search the list for "Bulk test article"
When I search the list for "nothing at all like this"
When I search the list for "Harbour lights"
```

Pattern: `/^I search the list for "([^"]*)"$/`

### When I clear the search of the list

Clear the list's search (its "Clear" button), and wait for the list.

```gherkin
When I clear the search of the list
And I clear the search of the list
When I clear the search of the list
Then I clear the search of the list
When I clear the search of the list
```

Pattern: `/^I clear the search of the list$/`

### When I sort the list by "title"

Sort the list by a column, by clicking its heading until the list is sorted the way asked (ascending unless "in descending order").

```gherkin
When I sort the list by "title"
When I sort the list by "title" in descending order
And I sort the list by "id" in ascending order
When I sort the list by "slug"
When I sort the list by "id" in descending order
```

Pattern: `/^I sort the list by "([^"]*)"(?: in (ascending|descending) order)?$/`

### Then the first row of the list should be "A city that walks"

The first row of the list's current page is an entry (by its title).

```gherkin
Then the first row of the list should be "A city that walks"
Then the first row of the list should be "Why the old bridge matters"
And the first row of the list should be "Harbour lights at dusk"
Then the first row of the list should be "Lantern parade along the river"
Then the first row of the list should be "The river festival returns"
```

Pattern: `/^the first row of the list should be "([^"]*)"$/`

### When I filter the list where "Status" "is" "Draft (never published)"

Filter the list: a field, an operator and a value, as the list's "Filters" form offers them ("Status" "is" "Draft (never published)", "title" "contains (case insensitive)" "harbour", "category" "is" "Guides").

```gherkin
When I filter the list where "Status" "is" "Draft (never published)"
When I filter the list where "title" "contains (case insensitive)" "harbour"
And I filter the list where "category" "is" "Guides"
When I filter the list where "featured" "is" "true"
When I filter the list where "Status" "is" "Published (modified)"
```

Pattern: `/^I filter the list where "([^"]*)" "([^"]*)" "([^"]*)"$/`

### Then the list should have the filter "Status is draft"

The list shows a filter above its table, as it reads ("Status is draft", "title $containsi harbour"), or does not.

```gherkin
Then the list should have the filter "Status is draft"
Then the list should not have the filter "Status is draft"
And the list should have the filter "category is Guides"
Then the list should have the filter "title contains harbour"
Then the list should not have the filter "category is Guides"
```

Pattern: `/^the list should (not )?have the filter "([^"]*)"$/`

### When I remove the filter "Status is draft"

Remove a filter of the list (its button above the table), and wait for the list.

```gherkin
When I remove the filter "Status is draft"
When I remove the filter "category is Guides"
And I remove the filter "title contains harbour"
When I remove the filter "featured is true"
When I remove the filter "Status is draft"
```

Pattern: `/^I remove the filter "([^"]*)"$/`

### When I show the "category" column

Show or hide a column of the list with its "View settings" (the "Displayed fields" of the list), and wait for the table to show it.

```gherkin
When I show the "category" column
When I hide the "summary" column
And I show the "featured" column
When I hide the "slug" column
When I show the "updatedAt" column
```

Pattern: `/^I (show|hide) the "([^"]*)" column$/`

### When I reset the columns of the list

Put the list's columns back as its configuration has them ("Reset" of its "View settings").

```gherkin
When I reset the columns of the list
And I reset the columns of the list
When I reset the columns of the list
Then I reset the columns of the list
When I reset the columns of the list
```

Pattern: `/^I reset the columns of the list$/`

### Then the list should have the column "category"

The list has a column, by its heading, or does not.

```gherkin
Then the list should have the column "category"
Then the list should not have the column "summary"
And the list should have the column "status"
Then the list should have the column "Available in"
Then the list should not have the column "category"
```

Pattern: `/^the list should (not )?have the column "([^"]*)"$/`

### When I go to page 2 of the list

Go to a page of the list with its pagination, and wait for its rows.

```gherkin
When I go to page 2 of the list
When I go to page 3 of the list
And I go to page 1 of the list
When I go to page 2 of the list
When I go to page 3 of the list
```

Pattern: `/^I go to page (\d+) of the list$/`

### Then the list should be on page 2

The list is on a page of its pagination.

```gherkin
Then the list should be on page 2
Then the list should be on page 1
And the list should be on page 3
Then the list should be on page 2
Then the list should be on page 1
```

Pattern: `/^the list should be on page (\d+)$/`

### Then the list should have 3 pages

How many pages the list has, as its pagination shows them.

```gherkin
Then the list should have 3 pages
Then the list should have 2 pages
And the list should have 1 page
Then the list should have 3 pages
Then the list should have 2 pages
```

Pattern: `/^the list should have (\d+) pages?$/`

### When I show 20 entries per page

Show a number of entries per page ("Entries per page" under the list), and wait for the list.

```gherkin
When I show 20 entries per page
When I show 10 entries per page
And I show 50 entries per page
When I show 100 entries per page
When I show 20 entries per page
```

Pattern: `/^I show (\d+) entries per page$/`

### When I switch the list to "French (fr)"

Switch the list to another locale with its locale picker, and wait for the list of that locale.

```gherkin
When I switch the list to "French (fr)"
When I switch the list to "English (en)"
And I switch the list to "French (fr)"
When I switch the list to "English (en)"
When I switch the list to "French (fr)"
```

Pattern: `/^I switch the list to "([^"]*)"$/`

### When I select "Bulk test article one" in the list

Select an entry's row in the list with its check box.

```gherkin
When I select "Bulk test article one" in the list
And I select "Bulk test article two" in the list
When I select "Harbour lights at dusk" in the list
When I select "Bulk test article three" in the list
And I select "A guide to river walks" in the list
```

Pattern: `/^I select "([^"]*)" in the list$/`

### When I select all entries on the page

Select every row of the list's current page ("Select all entries").

```gherkin
When I select all entries on the page
And I select all entries on the page
When I select all entries on the page
Then I select all entries on the page
When I select all entries on the page
```

Pattern: `/^I select all entries on the page$/`

### Then the selection should read "2 entries selected"

The selection the list reads above its table ("2 entries selected").

```gherkin
Then the selection should read "2 entries selected"
Then the selection should read "1 entry selected"
And the selection should read "10 entries selected"
Then the selection should read "3 entries selected"
Then the selection should read "2 entries selected"
```

Pattern: `/^the selection should read "([^"]*)"$/`

### Then the selection should offer "Publish"

The bulk actions the list offers for its selection ("Publish", "Unpublish", "Delete").

```gherkin
Then the selection should offer "Publish"
Then the selection should not offer "Publish"
And the selection should offer "Delete"
Then the selection should offer "Unpublish"
Then the selection should not offer "Unpublish"
```

Pattern: `/^the selection should (not )?offer "([^"]*)"$/`

### When I publish the selected entries

Publish the selected entries: the "Publish entries" dialog lists them, and its "Publish" sends them; the step waits for the admin's answer and the list again.

```gherkin
When I publish the selected entries
And I publish the selected entries
When I publish the selected entries
Then I publish the selected entries
When I publish the selected entries
```

Pattern: `/^I publish the selected entries$/`

### When I unpublish the selected entries

Unpublish or delete the selected entries, confirming the admin's question ("Are you sure you want to unpublish these entries?"); the step waits for the admin's answer and the list again.

```gherkin
When I unpublish the selected entries
When I delete the selected entries
And I delete the selected entries
When I unpublish the selected entries
Then I delete the selected entries
```

Pattern: `/^I (unpublish|delete) the selected entries$/`

### When I open "Harbour lights at dusk" from the list

Open an entry from the list, by the text of its row (its title), and wait for its edit view.

```gherkin
When I open "Harbour lights at dusk" from the list
And I open "Bulk test article one" from the list
When I open "Lumières du port au crépuscule" from the list
When I open "Locale test article" from the list
When I open "Guides" from the list
```

Pattern: `/^I open "([^"]*)" from the list$/`

### When I create a new entry from the list

Start a new entry from the list ("Create new entry"), and wait for its form.

```gherkin
When I create a new entry from the list
And I create a new entry from the list
When I create a new entry from the list
Then I create a new entry from the list
When I create a new entry from the list
```

Pattern: `/^I create a new entry from the list$/`

### Then the list should be empty

The list is empty: it says "No content found" instead of a table.

```gherkin
Then the list should be empty
And the list should be empty
Then the list should be empty
Then the list should be empty
And the list should be empty
```

Pattern: `/^the list should be empty$/`

### Given I am on the media library

Open the Media Library from the main navigation, and wait for its home folder.

```gherkin
Given I am on the media library
When I open the media library
And I am on the media library
Given I am on the media library
When I open the media library
```

Pattern: `/^I (?:am on|open) the media library$/`

### When I open the folder "Covers" in the media library

Open a folder of the Media Library from its folder tree (or "Home", its root folder), and wait for its files.

```gherkin
When I open the folder "Covers" in the media library
When I open the folder "Home" in the media library
And I open the folder "Test folder" in the media library
When I open the folder "Covers" in the media library
When I open the folder "Home" in the media library
```

Pattern: `/^I open the folder "([^"]*)" in the media library$/`

### Then the folder should count 2 items

The folder on screen counts its files ("Covers (2 items)": the files, not the folders in it).

```gherkin
Then the folder should count 2 items
Then the folder should count 3 items
And the folder should count 4 items
Then the folder should count 1 item
Then the folder should count 0 items
```

Pattern: `/^the folder should count (\d+) items?$/`

### Then the media library should show "meadow.png"

The Media Library shows a file or a folder in the folder on screen, or does not.

```gherkin
Then the media library should show "meadow.png"
Then the media library should show "Covers"
And the media library should not show "test-lighthouse.png"
Then the media library should show "harbour-cover.png"
Then the media library should not show "Test folder"
```

Pattern: `/^the media library should (not )?show "([^"]*)"$/`

### When I upload "test-lighthouse.png" to the media library

Upload a file of the project's tests/assets folder (or a path from the project's root) into the folder on screen, and wait for the admin's answer.

```gherkin
When I upload "test-lighthouse.png" to the media library
And I upload "test-lighthouse.png" to the media library
When I upload "broken-image.png" to the media library
When I upload "tests/assets/test-lighthouse.png" to the media library
When I upload "test-lighthouse.png" to the media library
```

Pattern: `/^I upload "([^"]*)" to the media library$/`

### Then the upload should be refused with "File is not a valid image"

The last upload was refused: the admin's "Upload failed" dialog names the file and why ("File is not a valid image"). The dialog is closed after.

```gherkin
Then the upload should be refused with "File is not a valid image"
Then the upload should be refused with "File is not a valid image"
And the upload should be refused with "File is not a valid image"
Then the upload should be refused with "File is not a valid image"
Then the upload should be refused with "File is not a valid image"
```

Pattern: `/^the upload should be refused with "([^"]*)"$/`

### When I create the folder "Test folder" in the media library

Make a folder in the folder on screen ("New" > "New folder", its name, "Create folder"), and wait for the admin's answer.

```gherkin
When I create the folder "Test folder" in the media library
And I create the folder "Second test folder" in the media library
When I create the folder "Test folder" in the media library
When I create the folder "Covers" in the media library
When I create the folder "Inner test folder" in the media library
```

Pattern: `/^I create the folder "([^"]*)" in the media library$/`

### When I delete "test-lighthouse.png" from the media library

Delete a file or a folder of the folder on screen (its "More actions" > "Delete", or a folder's actions in the tree), confirm, and wait for the admin's answer.

```gherkin
When I delete "test-lighthouse.png" from the media library
When I delete "Test folder" from the media library
And I delete "test-lighthouse.png" from the media library
When I delete "Second test folder" from the media library
When I delete "test-lighthouse.png" from the media library
```

Pattern: `/^I delete "([^"]*)" from the media library$/`

### When I open the details of "meadow.png"

Open the details of a file of the folder on screen (its name), and wait for its "File details" dialog.

```gherkin
When I open the details of "meadow.png"
And I open the details of "test-lighthouse.png"
When I open the details of "harbour-cover.png"
When I open the details of "sunset.png"
When I open the details of "mountains.png"
```

Pattern: `/^I open the details of "([^"]*)"$/`

### Then the "Dimensions" of the file should be "640 × 400"

A line of the open file's "File info": "Size", "Dimensions", "Extension", "Created by", "Asset ID", "Creation date", "Last updated".

```gherkin
Then the "Dimensions" of the file should be "640 × 400"
Then the "Extension" of the file should be "png"
And the "Created by" of the file should be "Administrator Webship"
Then the "Dimensions" of the file should be "320 × 200"
Then the "Created by" of the file should be "Editor Webship"
```

Pattern: `/^the "([^"]*)" of the file should be "([^"]*)"$/`

### When I set "Alternative text" to "A lighthouse ring on blue" in the file details

Set a field of the open file's details ("File name", "Caption", "Alternative text").

```gherkin
When I set "Alternative text" to "A lighthouse ring on blue" in the file details
And I set "Caption" to "A test caption" in the file details
When I set "File name" to "renamed-lighthouse.png" in the file details
When I set "Alternative text" to "" in the file details
When I set "Caption" to "" in the file details
```

Pattern: `/^I set "([^"]*)" to "([^"]*)" in the file details$/`

### Then "Alternative text" should be set to "A lighthouse ring on blue" in the file details

A field of the open file's details shows a value.

```gherkin
Then "Alternative text" should be set to "A lighthouse ring on blue" in the file details
Then "File name" should be set to "meadow.png" in the file details
And "Caption" should be set to "A test caption" in the file details
Then "Alternative text" should be set to "A green meadow" in the file details
Then "Location" should be set to "Home" in the file details
```

Pattern: `/^"([^"]*)" should be set to "([^"]*)" in the file details$/`

### When I save the file details

Save the open file's details ("Save changes"), and wait for the admin's answer.

```gherkin
When I save the file details
And I save the file details
When I save the file details
Then I save the file details
When I save the file details
```

Pattern: `/^I save the file details$/`

### When I close the file details

Close the open file's details ("Close").

```gherkin
When I close the file details
And I close the file details
When I close the file details
Then I close the file details
When I close the file details
```

Pattern: `/^I close the file details$/`

### Given I am a logged in user with the "editor" user

Log in to the admin as an account of the users registry, by its handle. An account that logged in earlier in the run takes its session over; else the login form is filled in, and the session is kept for the next scenarios.

```gherkin
Given I am a logged in user with the "editor" user
Given I am a logged in user with the "administrator" user
Given I am a logged in user with the "author" user
And I am a logged in user with the "editor" user
Given I am a logged in user with the "administrator" user
```

Pattern: `/^I am a logged in user with the "([^"]*)" user$/`

### Given I am not logged in

Be a visitor: no session in the browser, on the admin's login page (the site's root sends a visitor there too).

```gherkin
Given I am not logged in
And I am not logged in
Given I am not logged in
When I am not logged in
Given I am not logged in
```

Pattern: `/^I am not logged in$/`

### When I log in as "editor" with the login form

Log in through the login form as an account of the users registry, by its handle: its email address and password are filled in and sent. The session is kept for the next scenarios.

```gherkin
When I log in as "editor" with the login form
When I log in as "administrator" with the login form
When I log in as "author" with the login form
And I log in as "editor" with the login form
When I log in as "author" with the login form
```

Pattern: `/^I log in as "([^"]*)" with the login form$/`

### When I log in with the email "nobody@example.com" and the password "Wrong-password-1"

Send the login form with an email address and a password, whatever comes of it: a refusal is read by the next step. Use it for the refusals; an account of the users registry logs in with "I log in as ... with the login form".

```gherkin
When I log in with the email "nobody@example.com" and the password "Wrong-password-1"
When I log in with the email "editor@example.com" and the password "Not-the-password-1"
When I log in with the email "not-an-address" and the password "Wrong-password-1"
And I log in with the email "nobody@example.org" and the password "Wrong-password-2"
When I log in with the email "" and the password ""
```

Pattern: `/^I log in with the email "([^"]*)" and the password "([^"]*)"$/`

### Then the login should be refused with "Invalid credentials"

The login form refused the login and shows why: its alert ("Invalid credentials") or a field's own error ("This value is required.").

```gherkin
Then the login should be refused with "Invalid credentials"
Then the login should be refused with "This value is required."
Then the login should be refused with "This is not a valid email."
And the login should be refused with "Invalid credentials"
Then the login should be refused with "Invalid credentials"
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

### When I log out

Log out through the profile menu of the main navigation ("Log out"), and forget the account's session.

```gherkin
When I log out
And I log out
When I log out
Then I log out
When I log out
```

Pattern: `/^I log out$/`

### Then I should be logged in

An account is signed in to the admin: its profile menu names it. With a handle of the users registry (or an email address), the menu shows that account's email address.

```gherkin
Then I should be logged in
Then I should be logged in as "editor"
And I should be logged in as "administrator"
Then I should be logged in as "author"
Then I should be logged in as "editor@example.com"
```

Pattern: `/^I should be logged in(?: as "([^"]*)")?$/`

### Then I should not be logged in

No account is signed in: the admin shows its login page, and its API knows no session in this browser.

```gherkin
Then I should not be logged in
And I should not be logged in
Then I should not be logged in
Then I should not be logged in
And I should not be logged in
```

Pattern: `/^I should not be logged in$/`

### Then I should be on the admin login page

The page is the admin's login page: the fields "Email" and "Password" and the button "Login".

```gherkin
Then I should be on the admin login page
And I should be on the admin login page
Then I should be on the admin login page
Then I should be on the admin login page
And I should be on the admin login page
```

Pattern: `/^I should be on the admin login page$/`

### When I add the "Quote" component to "blocks"

Add a component to a dynamic zone: "Add a component to <zone>", the component in the picker (its category opened when it is folded), and "Empty component" (a component that starts with blank fields).

```gherkin
When I add the "Quote" component to "blocks"
And I add the "Rich text" component to "blocks"
When I add the "Media" component to "blocks"
When I add the "Quote" component to "blocks"
And I add the "Rich text" component to "blocks"
```

Pattern: `/^I add the "([^"]*)" component to "([^"]*)"$/`

### When I set "body" to "A quotation for the test." in the "Quote" component of "blocks"

Set a field of a component of a dynamic zone, found by the component's name (and its rank, "the second Quote", when the zone holds more than one) and the field's label.

```gherkin
When I set "body" to "A quotation for the test." in the "Quote" component of "blocks"
And I set "author" to "A tester" in the "Quote" component of "blocks"
When I set "body" to "Some **bold** words." in the "Rich text" component of "blocks"
When I set "body" to "Another quotation." in the second "Quote" component of "blocks"
When I set "author" to "Another tester" in the second "Quote" component of "blocks"
```

Pattern: `/^I set "([^"]*)" to "([^"]*)" in the (?:(first|second|third|fourth|fifth) )?"([^"]*)" component of "([^"]*)"$/`

### Then "body" should be set to "A quotation for the test." in the "Quote" component of "blocks"

A field of a component of a dynamic zone shows a value.

```gherkin
Then "body" should be set to "A quotation for the test." in the "Quote" component of "blocks"
Then "author" should be set to "A tester" in the "Quote" component of "blocks"
And "body" should be set to "Some **bold** words." in the "Rich text" component of "blocks"
Then "body" should be set to "Another quotation." in the second "Quote" component of "blocks"
Then "author" should be set to "A harbour master" in the "Quote" component of "blocks"
```

Pattern: `/^"([^"]*)" should be set to "([^"]*)" in the (?:(first|second|third|fourth|fifth) )?"([^"]*)" component of "([^"]*)"$/`

### When I move the "Quote" component of "blocks" down

Move a component of a dynamic zone up or down by a number of places, with the keyboard ("Drag", space, the arrow keys, space), and wait for the admin's announcement that it was dropped.

```gherkin
When I move the "Quote" component of "blocks" down
When I move the "Rich text" component of "blocks" up
And I move the "Quote" component of "blocks" down 2 places
When I move the "Media" component of "blocks" up 2 places
When I move the "Quote" component of "blocks" up
```

Pattern: `/^I move the "([^"]*)" component of "([^"]*)" (up|down)(?: (\d+|one|two|three) places?)?$/`

### When I remove the "Quote" component from "blocks"

Remove a component from a dynamic zone (its "Delete" button), by its name and its rank.

```gherkin
When I remove the "Quote" component from "blocks"
And I remove the "Rich text" component from "blocks"
When I remove the second "Quote" component from "blocks"
When I remove the "Media" component from "blocks"
When I remove the first "Quote" component from "blocks"
```

Pattern: `/^I remove the (?:(first|second|third|fourth|fifth) )?"([^"]*)" component from "([^"]*)"$/`

### Then the "blocks" dynamic zone should hold "Quote", "Rich text" and "Media"

The components a dynamic zone holds, in their order, by their names; or that it holds none.

```gherkin
Then the "blocks" dynamic zone should hold "Quote", "Rich text" and "Media"
Then the "blocks" dynamic zone should hold "Rich text" and "Quote"
And the "blocks" dynamic zone should hold "Quote"
Then the "blocks" dynamic zone should hold nothing
Then the "blocks" dynamic zone should hold "Media", "Quote" and "Rich text"
```

Pattern: `/^the "([^"]*)" dynamic zone should hold (nothing|"[^"]*"(?:(?:, | and )"[^"]*")*)$/`
