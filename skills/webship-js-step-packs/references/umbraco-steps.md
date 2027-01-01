# @webship-js/umbraco-steps

> Source: @webship-js/umbraco-steps 2.0.2 (npm, MIT), https://github.com/webship/umbraco-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I create a "Blogpost" item under "Blog" named "Webship test post"
- When I open "Blog" in the content tree
- Then the content tree should show "Blog"
- When I set the property "Page Title" to "A post written by a test"
- Then the property "Excerpt" should hold "The first lines of the post."
- Then the property "Page Title" should show the error "Value cannot be empty"
- When I save the item
- When I save and publish the item
- Then I should not be able to "Save and publish" the item
- Then the back office should notify "Document published"
- When I save and preview the item
- Then the preview should show "A post written by a test"
- When I unpublish the item
- When I schedule the item to be published in 30 days
- When I open the info of the item
- Then the status of the item should be "Published"
- Then the info of the item should show "Publish at"
- Then the history of the item should show "Content saved and Published"
- When I roll the item back to its published version
- When I move the item to the recycle bin
- Then the recycle bin should hold "Webship test post"
- When I create a "Folder" media item under "Media" named "Webship test folder"
- When I upload "test-image.png" as an "Image" media item under "Webship test folder" named "Webship test image"
- Then the media library should show "Webship test folder"
- When I create the member "Webship Test Member" with the email "webship-member@example.com" in the group "Subscribers"
- Then the members list should show "member@example.com"
- Then the document types should include "Blogpost"
- Given I am a logged in user with the "administrator" user
- When I log in with the "editor" user
- When I log in to the back office as "nobody@example.com" with the password "not-the-right-one"
- Given I am not logged in
- Then the back office should refuse the login with "Oops! We couldn't log you in."
- Then I should see the back office login form
- Then I should be logged in to the back office as "editor"
- When I log out of the back office
- Then the back office should offer the section "Settings"
- When I open the "Media" section
- When I go to the back office page "/section/settings"
- Then the back office should deny the page
- Then the main navigation should offer "Blog"
- When I open "Blog" from the main navigation
- Then the path "/no-such-page/" should show the page not found page
- Then the path "/blog/webship-test-post/" should show "A post written by a test"
- When I send the form with:
- When I send the form of the field "Email" empty
- Then the field "Email" should show the error "The Email field is required."

Cucumber step definitions for Umbraco, the open-source .NET CMS, a pack for webship-js (Playwright and Cucumber): signing in to the back office and its refusals, the sections and the menu a user group sees, the content tree (create, edit, save and publish, unpublish, preview, move to the recycle bin), rollback to an earlier version, scheduled publishing, the media library (folders, upload), members and member groups, document types and users read only, and the starter kit's front end (navigation, the blog and its pages, the contact form). What a scenario makes is removed at its end.

- Install: `npm install --save-dev @webship-js/umbraco-steps`
- npm: https://www.npmjs.com/package/@webship-js/umbraco-steps
- Source: https://github.com/webship/umbraco-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/umbraco-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (46)

### When I create a "Blogpost" item under "Blog" named "Webship test post"

Create a document of a type under a parent of the content tree, through the parent's "Create item for" button and the dialog of the types it allows, and give it a name. It saves nothing: the next steps fill in its properties and save it. The document is removed after the scenario.

```gherkin
When I create a "Blogpost" item under "Blog" named "Webship test post"
When I create a "Content Page" item under "Home" named "Webship test page"
When we create a "Blogpost" item under "Blog" named "Webship draft"
And I create a "Blogpost" item under "Blog" named "Webship scheduled post"
When I create a "Person" item under "People" named "Webship test person"
```

Pattern: `/^(I |we )*create an? "([^"]*)" item under "([^"]*)" named "([^"]*)"$/`

### When I open "Blog" in the content tree

Open a document of the content tree by its name (the collapsed items are expanded until it shows).

```gherkin
When I open "Blog" in the content tree
When I open "About Us" in the content tree
When we open "Home" in the content tree
And I open "My Blog Post" in the content tree
When I open "Contact" in the content tree
```

Pattern: `/^(I |we )*open "([^"]*)" in the content tree$/`

### Then the content tree should show "Blog"

The content tree shows a document of this name (the collapsed items are expanded until it shows), or, with "not", shows none.

```gherkin
Then the content tree should show "Blog"
Then the content tree should not show "Webship test post"
And the content tree should show "About Us"
Then the content tree should show "My Blog Post"
And the content tree should not show "Careers"
```

Pattern: `/^the content tree should( not)? show "([^"]*)"$/`

### When I set the property "Page Title" to "A post written by a test"

Fill in a text property of the open document, by its label.

```gherkin
When I set the property "Page Title" to "A post written by a test"
When I set the property "Excerpt" to "The first lines of the post."
When we set the property "Description" to "A description for the search engines."
And I set the property "Page Title" to "Another title"
When I set the property "Excerpt" to "Changed lines."
```

Pattern: `/^(I |we )*set the property "([^"]*)" to "([^"]*)"$/`

### Then the property "Excerpt" should hold "The first lines of the post."

A text property of the open document holds this value.

```gherkin
Then the property "Excerpt" should hold "The first lines of the post."
Then the property "Page Title" should hold "A post written by a test"
And the property "Description" should hold ""
Then the property "Excerpt" should hold "Changed lines."
And the property "Page Title" should hold "Another title"
```

Pattern: `/^the property "([^"]*)" should hold "([^"]*)"$/`

### Then the property "Page Title" should show the error "Value cannot be empty"

A property of the open document shows a validation error under it, after a save or a publish.

```gherkin
Then the property "Page Title" should show the error "Value cannot be empty"
Then the property "Excerpt" should show the error "Value cannot be empty"
And the property "Page Title" should show the error "cannot be empty"
Then the property "Excerpt" should show the error "Value cannot be empty"
And the property "Page Title" should show the error "Value cannot be empty"
```

Pattern: `/^the property "([^"]*)" should show the error "([^"]*)"$/`

### When I save the item

Save the open document as a draft with its "Save" action, and wait until the back office has saved it.

```gherkin
When I save the item
When we save the item
And I save the item
Then I save the item
When save the item
```

Pattern: `/^(I |we )*save the item$/`

### When I save and publish the item

Save and publish the open document with its "Save and publish" action, and wait for the back office's answer (its notification, or the errors of the form). It asserts nothing: the next step reads the answer.

```gherkin
When I save and publish the item
When we save and publish the item
And I save and publish the item
Then I save and publish the item
When save and publish the item
```

Pattern: `/^(I |we )*save and publish the item$/`

### Then I should not be able to "Save and publish" the item

An action of the open document is turned off for the account ("Save and publish" for one that may not publish), or, without "not", is on.

```gherkin
Then I should not be able to "Save and publish" the item
Then I should be able to "Save" the item
And we should not be able to "Save and publish" the item
Then I should be able to "Save and preview" the item
And I should be able to "Save and publish" the item
```

Pattern: `/^(I |we )*should( not)? be able to "([^"]*)" the item$/`

### Then the back office should notify "Document published"

The back office showed this notification (one of its toasts) since the page loaded; "an error" for its danger toasts.

```gherkin
Then the back office should notify "Document published"
Then the back office should notify "Document unpublished"
And the back office should notify "Document has been rolled back"
Then the back office should notify an error "Document could not be published, but we saved it for you"
And the back office should notify "A schedule for publishing has been updated"
```

Pattern: `/^the back office should notify( an error)? "([^"]*)"$/`

### When I save and preview the item

Save the open document and preview it with its "Save and preview" action: the preview opens in a new tab, which the next step reads.

```gherkin
When I save and preview the item
When we save and preview the item
And I save and preview the item
Then I save and preview the item
When save and preview the item
```

Pattern: `/^(I |we )*save and preview the item$/`

### Then the preview should show "A post written by a test"

The preview of the document (opened by "When I save and preview the item") shows this text in its page; the preview tab is closed after.

```gherkin
Then the preview should show "A post written by a test"
Then the preview should show "The first lines of the post."
And the preview should show "Preview Mode"
Then the preview should show "Behind The Scenes"
And the preview should show "A title"
```

Pattern: `/^the preview should show "([^"]*)"$/`

### When I unpublish the item

Unpublish the open document (its publishing options, "Unpublish", and the dialog's "Unpublish").

```gherkin
When I unpublish the item
When we unpublish the item
And I unpublish the item
Then I unpublish the item
When unpublish the item
```

Pattern: `/^(I |we )*unpublish the item$/`

### When I schedule the item to be published in 30 days

Schedule the open document to be published a number of days from now (its publishing options, "Schedule publish", the date in "Publish at", and the dialog's "Schedule publish").

```gherkin
When I schedule the item to be published in 30 days
When I schedule the item to be published in 1 day
When we schedule the item to be published in 7 days
And I schedule the item to be published in 14 days
When I schedule the item to be published in 365 days
```

Pattern: `/^(I |we )*schedule the item to be published in (\d+) days?$/`

### When I open the info of the item

Open the Info view of the open document (its links, history and general details).

```gherkin
When I open the info of the item
When we open the info of the item
And I open the info of the item
Then I open the info of the item
When open the info of the item
```

Pattern: `/^(I |we )*open the info of the item$/`

### Then the status of the item should be "Published"

The status of the open document on its Info view ("Published", "Unpublished", "Published (pending changes)", ...).

```gherkin
Then the status of the item should be "Published"
Then the status of the item should be "Unpublished"
And the status of the item should be "Published (pending changes)"
Then the status of the item should be "Published (pending changes)"
And the status of the item should be "Published"
```

Pattern: `/^the status of the item should be "([^"]*)"$/`

### Then the info of the item should show "Publish at"

The general details of the open document on its Info view show this text ("Publish at", "Blogpost", ...).

```gherkin
Then the info of the item should show "Publish at"
Then the info of the item should show "Blogpost"
And the info of the item should show "Last published"
Then the info of the item should not show "Publish at"
And the info of the item should show "Created"
```

Pattern: `/^the info of the item should( not)? show "([^"]*)"$/`

### Then the history of the item should show "Content saved and Published"

The history of the open document on its Info view holds an entry with this text ("Content saved and Published").

```gherkin
Then the history of the item should show "Content saved and Published"
Then the history of the item should show "Content saved"
And the history of the item should show "Content rolled back"
Then the history of the item should show "Content unpublished"
And the history of the item should show "Publish"
```

Pattern: `/^the history of the item should show "([^"]*)"$/`

### When I roll the item back to its published version

Roll the open document back to its published version (Info view, "Rollback", the version marked "Current published version", and the dialog's "Rollback"): its draft takes the published values again.

```gherkin
When I roll the item back to its published version
When we roll the item back to its published version
And I roll the item back to its published version
Then I roll the item back to its published version
When roll the item back to its published version
```

Pattern: `/^(I |we )*roll the item back to its published version$/`

### When I move the item to the recycle bin

Move the open document to the recycle bin (its tree item's actions, "Trash…", and the dialog's "Trash").

```gherkin
When I move the item to the recycle bin
When we move the item to the recycle bin
And I move the item to the recycle bin
Then I move the item to the recycle bin
When move the item to the recycle bin
```

Pattern: `/^(I |we )*move the item to the recycle bin$/`

### Then the recycle bin should hold "Webship test post"

The recycle bin of the content section holds a document of this name, or, with "not", holds none.

```gherkin
Then the recycle bin should hold "Webship test post"
Then the recycle bin should not hold "Blog"
And the recycle bin should hold "Webship draft"
Then the recycle bin should not hold "Home"
And the recycle bin should hold "Webship test page"
```

Pattern: `/^the recycle bin should( not)? hold "([^"]*)"$/`

### When I create a "Folder" media item under "Media" named "Webship test folder"

Create a media item of a type ("Folder") under a parent of the media tree ("Media" for its root), name it, and save it. It is removed after the scenario.

```gherkin
When I create a "Folder" media item under "Media" named "Webship test folder"
When I create a "Folder" media item under "Design" named "Webship sub folder"
When we create a "Folder" media item under "Media" named "Webship uploads"
And I create a "Folder" media item under "Webship test folder" named "Webship nested"
When I create a "Folder" media item under "People" named "Webship people"
```

Pattern: `/^(I |we )*create an? "([^"]*)" media item under "([^"]*)" named "([^"]*)"$/`

### When I upload "test-image.png" as an "Image" media item under "Webship test folder" named "Webship test image"

Upload a file as a new media item of a type ("Image", "File") under a parent of the media tree, name it, and save it. The file is looked for in the project, then in tests/fixtures, then in this pack's fixtures (test-image.png, test-file.txt). It is removed after the scenario.

```gherkin
When I upload "test-image.png" as an "Image" media item under "Webship test folder" named "Webship test image"
When I upload "test-file.txt" as a "File" media item under "Webship test folder" named "Webship test file"
When we upload "test-image.png" as an "Image" media item under "Media" named "Webship image"
And I upload "test-image.png" as an "Image" media item under "Design" named "Webship design image"
When I upload "tests/fixtures/test-image.png" as an "Image" media item under "Media" named "Webship logo"
```

Pattern: `/^(I |we )*upload "([^"]*)" as an? "([^"]*)" media item under "([^"]*)" named "([^"]*)"$/`

### Then the media library should show "Webship test folder"

The media tree shows an item of this name (the collapsed folders are expanded until it shows), or, with "not", shows none.

```gherkin
Then the media library should show "Webship test folder"
Then the media library should show "Webship test image"
And the media library should not show "Webship nothing"
Then the media library should show "Design"
And the media library should show "People"
```

Pattern: `/^the media library should( not)? show "([^"]*)"$/`

### When I create the member "Webship Test Member" with the email "webship-member@example.com" in the group "Subscribers"

Create a member with a name and an email address (its username too), a password of its own (never shown), and a member group, and save it. It is removed after the scenario.

```gherkin
When I create the member "Webship Test Member" with the email "webship-member@example.com" in the group "Subscribers"
When we create the member "Another Member" with the email "another-member@example.com" in the group "Subscribers"
And I create the member "Webship Reader" with the email "reader@example.org" in the group "Subscribers"
When I create the member "Webship Visitor" with the email "visitor@example.com" in the group "Subscribers"
When I create the member "Webship Friend" with the email "friend@example.com" in the group "Subscribers"
```

Pattern: `/^(I |we )*create the member "([^"]*)" with the email "([^"]*)" in the group "([^"]*)"$/`

### Then the members list should show "member@example.com"

The list of members shows a member with this email address, and, with "in the group", in this member group.

```gherkin
Then the members list should show "member@example.com"
Then the members list should show "member@example.com" in the group "Subscribers"
And the members list should show "webship-member@example.com" in the group "Subscribers"
Then the members list should not show "nobody@example.com"
And the members list should show "webship-member@example.com"
```

Pattern: `/^the members list should( not)? show "([^"]*)"(?: in the group "([^"]*)")?$/`

### Then the document types should include "Blogpost"

A read-only list of the back office shows an item of this name: "document types", "media types", "member types", "data types" and "templates" of the Settings section (their tree), "member groups", "users" and "user groups".

```gherkin
Then the document types should include "Blogpost"
Then the member groups should include "Subscribers"
And the users should include "Writer"
Then the user groups should include "Editors"
And the templates should include "Blogpost"
```

Pattern: `/^the (document types|media types|member types|data types|templates|member groups|users|user groups) should( not)? include "([^"]*)"$/`

### Given I am a logged in user with the "administrator" user

Log in to the back office with an account of the users registry in cucumber.js (`worldParameters.users`), by its handle, and make sure the session is that account's. The first time in a run the account goes through the login form; after that its session is put back.

```gherkin
Given I am a logged in user with the "administrator" user
Given I am a logged in user with the "editor" user
Given we are a logged in user with the "writer" user
And I am a logged in user with the "editor" user
When I am a logged in user with the "administrator" user
```

Pattern: `/^(I am|we are) a logged in user with the "([^"]*)" user$/`

### When I log in with the "editor" user

Log in through the back office's login form with the email address and the password of an account of the users registry, and assert nothing: the step to use when the scenario is about the login itself.

```gherkin
When I log in with the "editor" user
When I log in with the "writer" user
When we log in with the "administrator" user
And I log in with the "editor" user
When log in with the "writer" user
```

Pattern: `/^(I |we )*log in with the "([^"]*)" user$/`

### When I log in to the back office as "nobody@example.com" with the password "not-the-right-one"

Fill in the back office's login form with an email address and a password as typed in the step, and send it. It asserts nothing. Five refused logins in a row lock a real account: the refusals of a suite use an address the site does not have.

```gherkin
When I log in to the back office as "nobody@example.com" with the password "not-the-right-one"
When I log in to the back office as "nobody@example.org" with the password "whatever1"
When we log in to the back office as "someone@example.com" with the password "wrong-password"
And I log in to the back office as "nobody@example.com" with the password "x1234567"
When log in to the back office as "nobody@example.com" with the password "nope12345"
```

Pattern: `/^(I |we )*log in to the back office as "([^"]*)" with the password "([^"]*)"$/`

### Given I am not logged in

Forget the browser's session on the site: a visitor.

```gherkin
Given I am not logged in
Given we are not logged in
And I am not logged in
When I am not logged in
Given I am not logged in
```

Pattern: `/^(I am|we are) not logged in$/`

### Then the back office should refuse the login with "Oops! We couldn't log you in."

The login form refused the login, and says so with this message.

```gherkin
Then the back office should refuse the login with "Oops! We couldn't log you in."
Then the back office should refuse the login with "Please check your credentials and try again."
And the back office should refuse the login with "Oops! We couldn't log you in. Please check your credentials and try again."
Then the back office should refuse the login with "check your credentials"
Then the back office should refuse the login with "Oops!"
```

Pattern: `/^the back office should refuse the login with "([^"]*)"$/`

### Then I should see the back office login form

The page shows the back office's login form.

```gherkin
Then I should see the back office login form
Then we should see the back office login form
And I should see the back office login form
Then I should not see the back office login form
And we should not see the back office login form
```

Pattern: `/^(I |we )*should( not)? see the back office login form$/`

### Then I should be logged in to the back office as "editor"

The back office knows the browser's session as this account of the users registry (its own API says so), or, with "not", as no account at all.

```gherkin
Then I should be logged in to the back office as "editor"
Then I should not be logged in to the back office
Then we should be logged in to the back office as "administrator"
And I should not be logged in to the back office
Then I should be logged in to the back office as "writer"
```

Pattern: `/^(I |we )*should( not)? be logged in to the back office(?: as "([^"]*)")?$/`

### When I log out of the back office

Log out of the back office through the profile of the account (the button with its initials) and its "Logout".

```gherkin
When I log out of the back office
When we log out of the back office
And I log out of the back office
Then I log out of the back office
When log out of the back office
```

Pattern: `/^(I |we )*log out of the back office$/`

### Then the back office should offer the section "Settings"

The back office offers this section to the account (its tab in the header), or, with "not", does not.

```gherkin
Then the back office should offer the section "Settings"
Then the back office should not offer the section "Settings"
And the back office should offer the section "Media"
Then the back office should offer the section "Members"
And the back office should not offer the section "Users"
```

Pattern: `/^the back office should( not)? offer the section "([^"]*)"$/`

### When I open the "Media" section

Open a section of the back office by its tab in the header.

```gherkin
When I open the "Media" section
When I open the "Members" section
When we open the "Settings" section
And I open the "Users" section
When I open the "Content" section
```

Pattern: `/^(I |we )*open the "([^"]*)" section$/`

### When I go to the back office page "/section/settings"

Open a page of the back office by its route under /umbraco ("/section/settings"), and wait until it has settled.

```gherkin
When I go to the back office page "/section/settings"
When I go to the back office page "/section/media"
When we go to the back office page "/section/member-management"
And I go to the back office page "/section/user-management"
When I go to the back office page "/section/content"
```

Pattern: `/^(I |we )*go to the back office page "([^"]*)"$/`

### Then the back office should deny the page

The back office refuses the page to the account: it shows its "Not found" page in place of the section.

```gherkin
Then the back office should deny the page
And the back office should deny the page
Then the back office should deny the page
Then the back office should deny the page
And the back office should deny the page
```

Pattern: `/^the back office should deny the page$/`

### Then the main navigation should offer "Blog"

The main navigation of the page offers a link of this text, or, with "not", does not.

```gherkin
Then the main navigation should offer "Blog"
Then the main navigation should offer "Contact"
And the main navigation should offer "About Us"
Then the main navigation should not offer "Webship test post"
And the main navigation should offer "Products"
```

Pattern: `/^the main navigation should( not)? offer "([^"]*)"$/`

### When I open "Blog" from the main navigation

Follow a link of the main navigation, and wait until its page has settled.

```gherkin
When I open "Blog" from the main navigation
When I open "Contact" from the main navigation
When we open "About Us" from the main navigation
And I open "Products" from the main navigation
When I open "People" from the main navigation
```

Pattern: `/^(I |we )*open "([^"]*)" from the main navigation$/`

### Then the path "/no-such-page/" should show the page not found page

A path of the site answers 404 (the site has no page there), and the browser shows its page.

```gherkin
Then the path "/no-such-page/" should show the page not found page
Then the path "/blog/webship-test-post/" should show the page not found page
And the path "/careers/" should show the page not found page
Then the path "/products/nothing/" should show the page not found page
And the path "/people/nobody/" should show the page not found page
```

Pattern: `/^the path "([^"]*)" should show the page not found page$/`

### Then the path "/blog/webship-test-post/" should show "A post written by a test"

A path of the site answers 200 and its page shows this text.

```gherkin
Then the path "/blog/webship-test-post/" should show "A post written by a test"
Then the path "/blog/" should show "Behind The Scenes"
And the path "/contact/" should show "Send Us A Message"
Then the path "/about-us/" should show "About Us"
And the path "/" should show "Products"
```

Pattern: `/^the path "([^"]*)" should show "([^"]*)"$/`

### When I send the form with:

Fill in the fields of the page's form by their placeholders (or names), and send it with its submit button. A field left out of the table stays as it is.

```gherkin
When I send the form with:
When we send the form with:
And I send the form with:
When I send the form with:
When send the form with:
```

Pattern: `/^(I |we )*send the form with:$/`

### When I send the form of the field "Email" empty

Send the page's form that holds a field of this placeholder (or name) with nothing filled in.

```gherkin
When I send the form of the field "Email" empty
When we send the form of the field "Name" empty
And I send the form of the field "Message" empty
When I send the form of the field "Email" empty
When send the form of the field "Name" empty
```

Pattern: `/^(I |we )*send the form of the field "([^"]*)" empty$/`

### Then the field "Email" should show the error "The Email field is required."

A field of the page's form shows this error under it (the message the server wrote for it), or, with "no error", shows none.

```gherkin
Then the field "Email" should show the error "The Email field is required."
Then the field "Email" should show the error "The Email field is not a valid e-mail address."
And the field "Name" should show the error "The Name field is required."
Then the field "Name" should show no error
And the field "Message" should show the error "The Message field is required."
```

Pattern: `/^the field "([^"]*)" should show (?:the error "([^"]*)"|no error)$/`
