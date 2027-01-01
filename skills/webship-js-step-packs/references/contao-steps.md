# @webship-js/contao-steps

> Source: @webship-js/contao-steps 2.0.1 (npm, MIT), https://github.com/webship/contao-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I go to the "Articles" module of the back end
- Then the back-end menu should offer the "News" module
- Then the back-end menu should offer exactly these modules:
- Then the back-end page should be "Articles"
- Then I should see the back-end dashboard
- Then the back end should refuse me the "Pages" module
- Then the back end should refuse it with "Not enough permissions"
- When I open the back-end address "?do=article&act=edit&id=6"
- When I fill in the "Title" field with "Webship test article"
- When I write "A paragraph written by the suite." in the "Text" editor
- When I choose "Headline" in the "Element type" field
- When I tick the "Publish article" check box
- When I save the record
- When I try to save the record
- When I send the form
- Then the form should not be sent because the "Title" field is empty
- Then the "Date" field should show an error containing "YYYY-MM-DD"
- Then the "Title" field should show no error
- Then the "Title" field should hold "Webship test article"
- Then the edit form should have the sections:
- Then the main navigation should list:
- Then the main navigation should have "News"
- Then "News" should be the current page of the main navigation
- When I follow "News" in the main navigation
- Then the breadcrumb should be "Webship Test Site › News"
- Then the news list should show 5 items
- Then the news list should start with:
- Then the news list should show "Sample news 12"
- When I open "Sample news 12" in the news list
- Then I should see the news item "Sample news 12"
- Then the pagination should say "Page 1 of 3"
- When I go to page "2" of the list
- Then the page heading should be "Page not found"
- Then I should see the confirmation "The data has been purged"
- When I press the "Purge data" button of the back end
- When I upload the file "tests/fixtures/webship-upload.txt"
- Then I should see the record "Sample news 12"
- Then the list should show 12 records
- Then the list should start with these records:
- Then the record "Team" should be inside "About"
- When I expand all the records
- When I use the "Edit" operation of the record "About"
- Then the record "About" should offer the "Delete" operation
- Then the record "Team" should be published
- When I use the "New" operation of the list
- When I paste it at the top
- When I search the list for "Sample news 05"
- When I reset the search of the list
- Then the list should say that there are no records
- Given I am a logged in user with the "administrator" user
- When I log in as "editor" with the login form
- When I log in to the back end with the username "editor" and the password "wrong-password"
- When I log in as a member with the username "member" and the password "wrong-password"
- When I log out
- Then I should be logged in to the back end
- Then the back end should show "editor" as the logged in user
- Then I should be logged in as a member
- Then I should see the login form
- Then the member login should say "You are logged in as member."

Cucumber step definitions for Contao sites, a pack for webship-js (Playwright and Cucumber): the back end (logging in, the menu and its refusals, the page tree, articles and content elements, news, events, forms, files, users and groups, maintenance) and the front end (navigation, breadcrumb, news and events lists, the form generator, the member login and protected pages, the error pages).

- Install: `npm install --save-dev @webship-js/contao-steps`
- npm: https://www.npmjs.com/package/@webship-js/contao-steps
- Source: https://github.com/webship/contao-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions
- Load it: add `'node_modules/@webship-js/contao-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (59)

### When I go to the "Articles" module of the back end

Open a module of the back end from its menu, by the name the menu shows.

```gherkin
When I go to the "Articles" module of the back end
When we go to the "News" module of the back end
And I go to the "Files" module of the back end
Given I go to the "Pages" module of the back end
When I go to the "Maintenance" module of the back end
```

Pattern: `/^(I |we )*go to the "([^"]*)" module of the back end$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/when-i-go-to-the-module-of-the-back-end

### Then the back-end menu should offer the "News" module

Assert that the back-end menu offers, or does not offer, a module.

```gherkin
Then the back-end menu should offer the "News" module
Then the back-end menu should not offer the "Users" module
And the back-end menu should offer the "Articles" module
But the back-end menu should not offer the "Pages" module
Then the back-end menu should not offer the "Maintenance" module
```

Pattern: `/^the back-end menu should( not)* offer the "([^"]*)" module$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-the-back-end-menu-should-offer-the-module

### Then the back-end menu should offer exactly these modules:

Assert the whole list of modules the back-end menu offers, in its order.

```gherkin
Then the back-end menu should offer exactly these modules:
And the back-end menu should offer exactly these modules:
Then the back-end menu should offer exactly these modules:
But the back-end menu should offer exactly these modules:
Then the back-end menu should offer exactly these modules:
```

Pattern: `/^the back-end menu should offer exactly these modules:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-the-back-end-menu-should-offer-exactly-these-modules

### Then the back-end page should be "Articles"

Assert the title of the back-end page on screen, the way the browser tab shows it without the site's host: the module, then the record and its parents ("News › News", "Articles › About").

```gherkin
Then the back-end page should be "Articles"
Then the back-end page should be "News › News"
And the back-end page should be "Dashboard"
Then the back-end page should be "Forms › Contact"
But the back-end page should be "Events › Events"
```

Pattern: `/^the back-end page should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-the-back-end-page-should-be

### Then I should see the back-end dashboard

Assert the back-end dashboard: its "Dashboard" heading after a login, and the account shown in the user menu.

```gherkin
Then I should see the back-end dashboard
And we should see the back-end dashboard
Then I should see the back-end dashboard
But we should see the back-end dashboard
And I should see the back-end dashboard
```

Pattern: `/^(I |we )*should see the back-end dashboard$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-i-should-see-the-back-end-dashboard

### Then the back end should refuse me the "Pages" module

Assert that the back end refuses the account a module: the step opens the module's own address (an account without the right has no menu entry for it) and expects the refusal page (HTTP 403, "Forbidden") that names the module.

```gherkin
Then the back end should refuse me the "Pages" module
Then the back end should refuse us the "Users" module
And the back end should refuse me the "Forms" module
But the back end should refuse me the "Themes" module
Then the back end should refuse us the "Maintenance" module
```

Pattern: `/^the back end should refuse (me|us) the "([^"]*)" module$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-the-back-end-should-refuse-me-the-module

### Then the back end should refuse it with "Not enough permissions"

Assert that the back end refused what the browser asked for, with its refusal page (HTTP 403, "Forbidden") and the reason it gives.

```gherkin
Then the back end should refuse it with "Not enough permissions"
Then the back end should refuse it with "is not allowed for user"
And the back end should refuse it with "Not enough permissions to update"
But the back end should refuse it with "Forbidden"
Then the back end should refuse it with "Not enough permissions"
```

Pattern: `/^the back end should refuse it with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-the-back-end-should-refuse-it-with

### When I open the back-end address "?do=article&act=edit&id=6"

Open a page of the back end by its address, for a record or a view that a scenario names directly (a refusal, a record of the test site).

```gherkin
When I open the back-end address "?do=article&act=edit&id=6"
When we open the back-end address "?do=news&table=tl_news&id=1"
And I open the back-end address "?do=files"
Given I open the back-end address "?do=page"
When I open the back-end address "?do=user"
```

Pattern: `/^(I |we )*open the back-end address "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/when-i-open-the-back-end-address

### When I fill in the "Title" field with "Webship test article"

Fill in a text field, a text area or a password field by its label. A text area that the page turned into a rich text editor is written in the editor.

```gherkin
When I fill in the "Title" field with "Webship test article"
When we fill in the "Name" field with "A visitor"
And I fill in the "E-mail address" field with "visitor@example.com"
And I fill in the "Message" field with "Hello from the suite."
When I fill in the "Date" field with "31.31.2026"
```

Pattern: `/^(I |we )*fill in the "([^"]*)" field with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/when-i-fill-in-the-field-with

### When I write "A paragraph written by the suite." in the "Text" editor

Write a text in the rich text editor of a field (the editor of a text element, a teaser, a news text), replacing what it held. The step waits for the editor to be ready and fails when the field has no editor.

```gherkin
When I write "A paragraph written by the suite." in the "Text" editor
When we write "The teaser of the news." in the "Teaser" editor
And I write "Second paragraph." in the "Text" editor
When I write "A short text." in the "Text" editor
Then we write "Changed by the suite." in the "Text" editor
```

Pattern: `/^(I |we )*write "([^"]*)" in the "([^"]*)" editor$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/when-i-write-in-the-editor

### When I choose "Headline" in the "Element type" field

Choose an option of a drop-down field by its label. A choice that changes the form (the type of a content element) redraws it: the step waits for the back end to draw it again.

```gherkin
When I choose "Headline" in the "Element type" field
When we choose "Text" in the "Element type" field
And I choose "Editor" in the "Author" field
When I choose "Main column" in the "Display in" field
And we choose "Administrator" in the "Author" field
```

Pattern: `/^(I |we )*choose "([^"]*)" in the "([^"]*)" field$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/when-i-choose-in-the-field

### When I tick the "Publish article" check box

Tick or untick a check box by its label ("Publish article", "Feature item", "Purge the temp folder").

```gherkin
When I tick the "Publish article" check box
When we untick the "Publish article" check box
And I tick the "Purge the temp folder" check box
When I untick the "Invisible" check box
And we tick the "Feature item" check box
```

Pattern: `/^(I |we )*(tick|untick) the "([^"]*)" check box$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/when-i-tick-the-check-box

### When I save the record

Save the record of the edit form on screen with one of its buttons ("Save", "Save and close", "Save and new"), and wait for the back end to draw the page that follows. The step fails when the browser would not send the form (an empty mandatory field) or when the back end refused it with errors.

```gherkin
When I save the record
When we save and close the record
And I save the record
When I save and close the record
Then we save the record
```

Pattern: `/^(I |we )*save( and close)* the record$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/when-i-save-the-record

### When I try to save the record

Try to save the record of the edit form on screen, for the scenarios that test its refusals: the step sends the form and waits for the back end's answer, but does not expect it to be saved. When the browser itself stops the form (an empty mandatory field), nothing is sent.

```gherkin
When I try to save the record
When we try to save the record
And I try to save the record
Then I try to save the record
Given we try to save the record
```

Pattern: `/^(I |we )*try to save the record$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/when-i-try-to-save-the-record

### When I send the form

Send a form of the front end with its submit button, and wait for the page the site answers with. "without the browser's checks" turns the browser's own checks of the fields off first, so the site's own refusals show.

```gherkin
When I send the form
When we send the form
And I send the form without the browser's checks
When I send the form without the browser's checks
Then we send the form
```

Pattern: `/^(I |we )*send the form( without the browser's checks)*$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/when-i-send-the-form

### Then the form should not be sent because the "Title" field is empty

Assert that the browser does not send the form on screen because a mandatory field is empty: the field is marked required and holds nothing, so the browser stops the form and asks for it.

```gherkin
Then the form should not be sent because the "Title" field is empty
Then the form should not be sent because the "Name" field is empty
And the form should not be sent because the "Message" field is empty
But the form should not be sent because the "E-mail address" field is empty
Then the form should not be sent because the "Date" field is empty
```

Pattern: `/^the form should not be sent because the "([^"]*)" field is empty$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-the-form-should-not-be-sent-because-the-field-is-empty

### Then the "Date" field should show an error containing "YYYY-MM-DD"

Assert the error message a field shows under its label after the site refused the form (a date in the wrong format, an address that is not one, an empty mandatory field sent without the browser's checks).

```gherkin
Then the "Date" field should show an error containing "YYYY-MM-DD"
Then the "E-mail address" field should show an error containing "valid e-mail address"
And the "Name" field should show an error containing "must not be empty"
But the "Message" field should show an error containing "must not be empty"
Then the "Title" field should show an error containing "must not be empty"
```

Pattern: `/^the "([^"]*)" field should show an error containing "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-the-field-should-show-an-error-containing

### Then the "Title" field should show no error

Assert that a field shows no error message.

```gherkin
Then the "Title" field should show no error
And the "Name" field should show no error
Then the "Date" field should show no error
But the "E-mail address" field should show no error
Then the "Message" field should show no error
```

Pattern: `/^the "([^"]*)" field should show no error$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-the-field-should-show-no-error

### Then the "Title" field should hold "Webship test article"

Assert the value a field holds (a text field, a text area, the option of a drop-down shown by its name, a rich text editor's text).

```gherkin
Then the "Title" field should hold "Webship test article"
Then the "Article alias" field should hold "webship-test-article"
And the "Author" field should hold "Administrator"
But the "Name" field should hold "A visitor"
Then the "Text" field should hold "A paragraph written by the suite."
```

Pattern: `/^the "([^"]*)" field should hold "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-the-field-should-hold

### Then the edit form should have the sections:

Assert the sections (fieldsets) the edit form on screen shows, in order: each section of a record's form has a heading ("Title and author", "Publish settings").

```gherkin
Then the edit form should have the sections:
And the edit form should have the sections:
Then the edit form should have the sections:
But the edit form should have the sections:
Then the edit form should have the sections:
```

Pattern: `/^the edit form should have the sections:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-the-edit-form-should-have-the-sections

### Then the main navigation should list:

Assert the entries of the main navigation of the page, in their order (the first level only).

```gherkin
Then the main navigation should list:
And the main navigation should list:
Then the main navigation should list:
But the main navigation should list:
Then the main navigation should list:
```

Pattern: `/^the main navigation should list:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-the-main-navigation-should-list

### Then the main navigation should have "News"

Assert that the main navigation does, or does not, have an entry.

```gherkin
Then the main navigation should have "News"
Then the main navigation should not have "Members area"
And the main navigation should have "Events"
But the main navigation should not have "Thank you"
Then the main navigation should have "Contact"
```

Pattern: `/^the main navigation should( not)* have "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-the-main-navigation-should-have

### Then "News" should be the current page of the main navigation

Assert the entry of the main navigation that marks the page on screen.

```gherkin
Then "News" should be the current page of the main navigation
Then "Home" should be the current page of the main navigation
And "Events" should be the current page of the main navigation
But "Contact" should be the current page of the main navigation
Then "Member login" should be the current page of the main navigation
```

Pattern: `/^"([^"]*)" should be the current page of the main navigation$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-should-be-the-current-page-of-the-main-navigation

### When I follow "News" in the main navigation

Follow an entry of the main navigation, as a visitor clicks it.

```gherkin
When I follow "News" in the main navigation
When we follow "Events" in the main navigation
And I follow "Contact" in the main navigation
When I follow "About" in the main navigation
Then we follow "Member login" in the main navigation
```

Pattern: `/^(I |we )*follow "([^"]*)" in the main navigation$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/when-i-follow-in-the-main-navigation

### Then the breadcrumb should be "Webship Test Site › News"

Assert the breadcrumb of the page, from the top: its entries joined with " › ", the whole of it or its start (the last entry of a reader page is the reader page in one release line and the item itself in another).

```gherkin
Then the breadcrumb should be "Webship Test Site › News"
Then the breadcrumb should start with "Webship Test Site › News"
And the breadcrumb should be "Webship Test Site › Home"
But the breadcrumb should be "Webship Test Site › About › Team"
Then the breadcrumb should start with "Webship Test Site › Events"
```

Pattern: `/^the breadcrumb should (be|start with) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-the-breadcrumb-should-be

### Then the news list should show 5 items

Assert how many items the news list or the event list of the page shows (on the page of the list on screen).

```gherkin
Then the news list should show 5 items
Then the event list should show 4 items
And the news list should show 2 items
But the news list should show 5 items
Then the event list should show 1 item
```

Pattern: `/^the (news list|event list) should show (\d+) items?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-the-news-list-should-show-5-items

### Then the news list should start with:

Assert the first items of the news list or the event list, from the top, in their order.

```gherkin
Then the news list should start with:
Then the event list should start with:
And the news list should start with:
But the event list should start with:
Then the news list should start with:
```

Pattern: `/^the (news list|event list) should start with:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-the-news-list-should-start-with

### Then the news list should show "Sample news 12"

Assert that the news list or the event list shows, or does not show, an item by its title.

```gherkin
Then the news list should show "Sample news 12"
Then the news list should not show "Sample news 01"
And the event list should show "Sample event 01"
But the event list should not show "Sample event 05"
Then the news list should show "Sample news 07"
```

Pattern: `/^the (news list|event list) should( not)* show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-the-news-list-should-show

### When I open "Sample news 12" in the news list

Open an item of the news list or the event list by its title, the way a visitor clicks its heading, and wait for its reader page.

```gherkin
When I open "Sample news 12" in the news list
When we open "Sample event 01" in the event list
And I open "Sample news 07" in the news list
When I open "Sample event 02" in the event list
Then we open "Sample news 11" in the news list
```

Pattern: `/^(I |we )*open "([^"]*)" in the (news list|event list)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/when-i-open-in-the-news-list

### Then I should see the news item "Sample news 12"

Assert the reader of a news item or an event: the page that shows one item in full, with its title as the heading.

```gherkin
Then I should see the news item "Sample news 12"
Then we should see the event "Sample event 01"
And I should see the news item "Sample news 07"
But we should see the event "Sample event 02"
Then I should see the news item "Sample news 11"
```

Pattern: `/^(I |we )*should see the (news item|event) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-i-should-see-the-news-item

### Then the pagination should say "Page 1 of 3"

Assert the summary of the pagination of the list on screen ("Page 1 of 3").

```gherkin
Then the pagination should say "Page 1 of 3"
Then the pagination should say "Page 2 of 3"
And the pagination should say "Page 3 of 3"
But the pagination should say "Page 1 of 3"
Then the pagination should say "Page 2 of 3"
```

Pattern: `/^the pagination should say "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-the-pagination-should-say

### When I go to page "2" of the list

Move through the pages of the list on screen with its pagination: a page number, or "Next", "Previous", "First" and "Last".

```gherkin
When I go to page "2" of the list
When we go to page "Next" of the list
And I go to page "Last" of the list
When I go to page "Previous" of the list
Then we go to page "First" of the list
```

Pattern: `/^(I |we )*go to page "([^"]*)" of the list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/when-i-go-to-page-of-the-list

### Then the page heading should be "Page not found"

Assert the main heading of the page (its first level-one heading).

```gherkin
Then the page heading should be "Page not found"
Then the page heading should be "Members area"
And the page heading should be "Thank you"
But the page heading should be "Log in first"
Then the page heading should be "Welcome to the Webship test site"
```

Pattern: `/^the page heading should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-the-page-heading-should-be

### Then I should see the confirmation "The data has been purged"

Assert a message the page shows, by its kind: a confirmation of the back end ("The data has been purged"), an error (of the back end, of a form, of a login) or an information. The text is matched as a part of the message.

```gherkin
Then I should see the confirmation "The data has been purged"
Then I should see the error "Login failed"
And we should see the error "The data could not be saved because an error occurred!"
But I should not see the error "Login failed"
Then we should see the information "seems to be your first login"
```

Pattern: `/^(I |we )*should( not)* see the (confirmation|error|information) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-i-should-see-the-confirmation

### When I press the "Purge data" button of the back end

Press a button of the back-end page on screen by its label, one that is not an operation of a record or of the list ("Purge data", "Upload files", "Apply"), and wait for the back end to draw the page that follows.

```gherkin
When I press the "Purge data" button of the back end
When we press the "Upload files and go back" button of the back end
And I press the "Purge data" button of the back end
When I press the "Apply" button of the back end
Then we press the "Purge data" button of the back end
```

Pattern: `/^(I |we )*press the "([^"]*)" button of the back end$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/when-i-press-the-button-of-the-back-end

### When I upload the file "tests/fixtures/webship-upload.txt"

Upload a file with the upload form of the file manager (after "Upload files" and the folder to upload to): the file goes up at once, and the step waits until the form says it arrived, or fails with the reason the site gives. The path is relative to the project (a fixture of the suite).

```gherkin
When I upload the file "tests/fixtures/webship-upload.txt"
When we upload the file "tests/fixtures/webship-upload.txt"
And I upload the file "tests/fixtures/webship-upload.txt"
When I upload the file "tests/fixtures/webship-upload.txt"
Then we upload the file "tests/fixtures/webship-upload.txt"
```

Pattern: `/^(I |we )*upload the file "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/when-i-upload-the-file

### Then I should see the record "Sample news 12"

Assert that the list or tree on screen shows, or does not show, a record, by the text its row shows. A record that is going away (after a delete) is waited for until it is gone.

```gherkin
Then I should see the record "Sample news 12"
Then I should not see the record "Webship test article"
And we should see the record "About"
But I should not see the record "Sample news 01"
Then we should see the record "sample-picture.png"
```

Pattern: `/^(I |we )*should( not)* see the record "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-i-should-see-the-record

### Then the list should show 12 records

Assert how many records the list or tree on screen shows (the open branches of a tree only).

```gherkin
Then the list should show 12 records
Then the list should show 1 record
And the list should show 4 records
But the list should show 0 records
Then the list should show 3 records
```

Pattern: `/^the list should show (\d+) records?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-the-list-should-show-12-records

### Then the list should start with these records:

Assert the order of the records of the list on screen, from the top: the first records must be these, in this order.

```gherkin
Then the list should start with these records:
And the list should start with these records:
Then the list should start with these records:
But the list should start with these records:
Then the list should start with these records:
```

Pattern: `/^the list should start with these records:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-the-list-should-start-with-these-records

### Then the record "Team" should be inside "About"

Assert that one record sits directly inside another in the tree on screen (a page inside its parent page, a file inside its folder).

```gherkin
Then the record "Team" should be inside "About"
Then the record "News article" should be inside "News"
And the record "sample-picture.png" should be inside "content"
But the record "Thank you" should be inside "Contact"
Then the record "Event" should be inside "Events"
```

Pattern: `/^the record "([^"]*)" should be inside "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-the-record-should-be-inside

### When I expand all the records

Open every branch of the tree on screen ("Expand all").

```gherkin
When I expand all the records
When we expand all the records
And I expand all the records
Given I expand all the records
Then I expand all the records
```

Pattern: `/^(I |we )*expand all the records$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/when-i-expand-all-the-records

### When I use the "Edit" operation of the record "About"

Run an operation of a record from its operations menu, by the names the menu shows ("Edit", "Copy", "Move", "Delete", "Details", "Content elements", "Articles", "New after", "New inside"). "Delete" asks for a confirmation, which the step gives. "Publish", "Unpublish", "Show" and "Hide" switch the record in place; the step waits for its icon to change.

```gherkin
When I use the "Edit" operation of the record "About"
When we use the "Delete" operation of the record "Webship test article"
And I use the "Content elements" operation of the record "About"
When I use the "Unpublish" operation of the record "Team"
And we use the "New after" operation of the record "About"
```

Pattern: `/^(I |we )*use the "([^"]*)" operation of the record "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/when-i-use-the-operation-of-the-record

### Then the record "About" should offer the "Delete" operation

Assert that a record offers, or does not offer, an operation in its operations menu (an account without the right is not offered it).

```gherkin
Then the record "About" should offer the "Delete" operation
Then the record "Sample news 12" should not offer the "Delete" operation
And the record "Editors" should offer the "Edit" operation
But the record "About" should not offer the "Move" operation
Then the record "content" should offer the "Upload files" operation
```

Pattern: `/^the record "([^"]*)" should( not)* offer the "([^"]*)" operation$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-the-record-should-offer-the-operation

### Then the record "Team" should be published

Assert that a record is published (visible) or unpublished (hidden): its toggle icon offers the opposite ("Unpublish" while it is published, "Show" while a content element is hidden).

```gherkin
Then the record "Team" should be published
Then the record "Team" should be unpublished
And the record "Sample news 12" should be published
But the record "About" should be published
Then the record "Webship test headline" should be unpublished
```

Pattern: `/^the record "([^"]*)" should be (published|unpublished)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-the-record-should-be-published

### When I use the "New" operation of the list

Use a global operation of the page, by the name its button shows: the buttons above a list or a form ("New", "Go back", "Edit multiple", "New folder", "Upload files", "Synchronize").

```gherkin
When I use the "New" operation of the list
When we use the "Go back" operation of the list
And I use the "Upload files" operation of the list
When I use the "New folder" operation of the list
Then I use the "Go back" operation of the list
```

Pattern: `/^(I |we )*use the "([^"]*)" operation of the list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/when-i-use-the-operation-of-the-list

### When I paste it at the top

Choose where a new or a moved record goes, after "New" in a list that asks for a position ("Next, please choose the (new) position of the element"): the paste button by its name ("at the top", "into folder files/content", "after", "into").

```gherkin
When I paste it at the top
When we paste it into the folder "files/content"
And I paste it at the top
When I paste it into the folder "files"
Then we paste it at the top
```

Pattern: `/^(I |we )*paste it (?:at the top|into the folder "([^"]*)")$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/when-i-paste-it-at-the-top

### When I search the list for "Sample news 05"

Search the list on screen for a text, in the field the search panel offers by default (the title), as a person types it and presses Enter. The search stays for that list until it is reset.

```gherkin
When I search the list for "Sample news 05"
When we search the list for "Sample event 01"
And I search the list for "Editor"
When I search the list for "Nothing like this"
Then we search the list for "Contact"
```

Pattern: `/^(I |we )*search the list for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/when-i-search-the-list-for

### When I reset the search of the list

Reset the search and the filters of the list on screen ("Reset"), so the list shows all its records again.

```gherkin
When I reset the search of the list
When we reset the search of the list
And I reset the search of the list
Then I reset the search of the list
Given I reset the search of the list
```

Pattern: `/^(I |we )*reset the search of the list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/when-i-reset-the-search-of-the-list

### Then the list should say that there are no records

Assert that the list on screen holds no record: "No records found.", or "No records match the current filter settings." after a search.

```gherkin
Then the list should say that there are no records
And the list should say that there are no records
Then the list should say that there are no records
But the list should say that there are no records
Then the list should say that there are no records
```

Pattern: `/^the list should say that there are no records$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-the-list-should-say-that-there-are-no-records

### Given I am a logged in user with the "administrator" user

Log in as an account of the users registry (`worldParameters.users` in cucumber.js), by its handle: a back-end user logs in to the back end and ends on its dashboard, a member logs in with the member login of the front end. An account that logged in earlier in the run takes its session over.

```gherkin
Given I am a logged in user with the "administrator" user
Given we are a logged in user with the "editor" user
Given I am a logged in user with "member"
And I am a logged in user with the "editor" user
Given we are a logged in user with the "member" user
```

Pattern: `/^(I am |we are )*a logged in user with( the)* "([^"]*)"( user)*$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/given-i-am-a-logged-in-user-with-the-user

### When I log in as "editor" with the login form

Log in through the login form of the account's area as a person does: a new session, never one taken over. For the scenarios that test the form itself; the step fails when the site refuses the login.

```gherkin
When I log in as "editor" with the login form
When we log in as "administrator" with the login form
And I log in as "member" with the login form
When I log in as "administrator" with the login form
And we log in as "editor" with the login form
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the login form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/when-i-log-in-as-with-the-login-form

### When I log in to the back end with the username "editor" and the password "wrong-password"

Send the login form of the back end with a username and a password, as a visitor. The step does not expect the login to succeed: assert the outcome with the next step (the error of the login page, or the dashboard).

```gherkin
When I log in to the back end with the username "editor" and the password "wrong-password"
When we log in to the back end with the username "nobody" and the password "Whatever-123!"
And I log in to the back end with the username "Editor" and the password "wrong-password"
When I log in to the back end with the username "administrator" and the password "not-the-password"
When we log in to the back end with the username "no-such-user" and the password "Nothing-1!"
```

Pattern: `/^(I |we )*log in to the back end with the username "([^"]*)" and the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/when-i-log-in-to-the-back-end-with-the-username-and-the-password

### When I log in as a member with the username "member" and the password "wrong-password"

Send the member login of the front end with a username and a password: on the page on screen when it shows the member login (a protected page sends a visitor to one), else on the member login page (`memberLoginPath`). The step does not expect the login to succeed.

```gherkin
When I log in as a member with the username "member" and the password "wrong-password"
When we log in as a member with the username "nobody" and the password "Whatever-123!"
And I log in as a member with the username "member" and the password "dD.123123ddd"
When I log in as a member with the username "Member" and the password "wrong-password"
When we log in as a member with the username "no-such-member" and the password "Nothing-1!"
```

Pattern: `/^(I |we )*log in as a member with the username "([^"]*)" and the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/when-i-log-in-as-a-member-with-the-username-and-the-password

### When I log out

Log out as a person does: in the back end, the "Logout" entry of the user menu; on the front end, the "Logout" button of the member login. The step ends the session on the server, so no later scenario takes it over.

```gherkin
When I log out
When we log out
And I log out
Then I log out
Given I log out
```

Pattern: `/^(I |we )*log out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/when-i-log-out

### Then I should be logged in to the back end

Assert that somebody is, or nobody is, logged in to the back end. The step opens the back end: it shows its login form to a visitor.

```gherkin
Then I should be logged in to the back end
Then I should not be logged in to the back end
Then we should be logged in to the back end
And we should not be logged in to the back end
But I should not be logged in to the back end
```

Pattern: `/^(I |we )*should( not)* be logged in to the back end$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-i-should-be-logged-in-to-the-back-end

### Then the back end should show "editor" as the logged in user

Assert the account the back end shows as logged in, in the menu under the username at the top right.

```gherkin
Then the back end should show "editor" as the logged in user
Then the back end should show "administrator" as the logged in user
And the back end should show "editor" as the logged in user
Then the back end should show "administrator" as the logged in user
But the back end should show "editor" as the logged in user
```

Pattern: `/^the back end should show "([^"]*)" as the logged in user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-the-back-end-should-show-as-the-logged-in-user

### Then I should be logged in as a member

Assert that a member is, or no member is, logged in on the front end. The step opens the member login page (`memberLoginPath`): it shows the logout button to a member and the login form to a visitor.

```gherkin
Then I should be logged in as a member
Then I should not be logged in as a member
Then we should be logged in as a member
And we should not be logged in as a member
But I should not be logged in as a member
```

Pattern: `/^(I |we )*should( not)* be logged in as a member$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-i-should-be-logged-in-as-a-member

### Then I should see the login form

Assert that the page shows, or does not show, a login form: the back end's own login form on a back-end page, the member login of the front end on a front-end page.

```gherkin
Then I should see the login form
Then I should not see the login form
And we should see the login form
Then we should not see the login form
But I should see the login form
```

Pattern: `/^(I |we )*should( not)* see the login form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-i-should-see-the-login-form

### Then the member login should say "You are logged in as member."

Assert what the member login on screen says to the member logged in ("You are logged in as member.").

```gherkin
Then the member login should say "You are logged in as member."
And the member login should say "You are logged in as member."
Then the member login should say "logged in as member"
But the member login should say "You are logged in as"
Then the member login should say "as member"
```

Pattern: `/^the member login should say "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/contao-step-definitions/then-the-member-login-should-say
