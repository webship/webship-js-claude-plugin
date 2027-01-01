# @webship-js/mautic-steps

> Source: @webship-js/mautic-steps 2.0.2 (npm, MIT), https://github.com/webship/mautic-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I go to "Contacts" in the main menu
- Then the main menu should offer "Campaigns"
- When I go to "Users" in the settings menu
- Then the settings menu should offer "Users"
- Then the page heading should be "Contacts"
- Then the site should say "has been created!"
- Then the site should ask "Delete this contact?"
- When I answer the confirmation with "Delete"
- Then the dialog "Quick Add" should be open
- Then no dialog should be open
- When I press "Save" in the dialog
- When I search everything for "Haddad"
- Then the search results should list "Haddad, Lina"
- When I open the campaign builder
- When I add the segment "Newsletter readers" as the source of the campaign
- When I add the action "Modify contact's tags" to the campaign with:
- When I close the campaign builder
- Then the campaign builder should show "Newsletter readers"
- When I upload the file "webship-test-notes.txt" to the asset
- Then the asset "Product brochure" should download as "product-brochure.txt"
- Then the page should load the tracking script
- When I open the contact "Lina Haddad"
- Then the contact "Lina Haddad" should have 25 points
- Then the contact "Lina Haddad" should have the tag "newsletter"
- Then the contact "Lina Haddad" should be in the segment "Newsletter readers"
- Then the contact "Lina Haddad" should be at the company "Example Trading"
- Then the "Contact owner" of the contact "Lina Haddad" should be "Sales Test"
- Then the history of the contact "Lina Haddad" should show "Contact created"
- When I add the note "Webship test: called about the webinar" to the contact "Lina Haddad"
- Then the notes of the contact "Lina Haddad" should list "Webship test: called about the webinar"
- When I remove the tag "webship-test-tag" from the contact "Lina Haddad"
- When I send the contact "Lina Haddad" an email with the subject "Webship test: our webinar" saying "Thank you for joining."
- Then the contact "Lina Haddad" should have the tag "webship-test-onboarded" once the scheduled tasks have run
- Given there is no contact "Webship test contact"
- Given the contact "Lina Haddad" has no note "Webship test"
- Given the contact "Lina Haddad" has no tag "webship-test-tag"
- Then there should be a segment "Newsletter readers"
- When I set "First Name" to "Webship test"
- When I set the following fields:
- When I add "webship-test-tag" to "Tags"
- Then "First Name" should be set to "Webship test"
- Then the field "Email" should show the error "is invalid."
- When I open the "Filters" tab
- When I save the form
- When I save and close the form
- When I cancel the form
- When I add a "Text: Short answer" field to the form with:
- When I add the submit action "Adjust contact's points" to the form with:
- Then the form should hold the field "First name"
- When I open the public form "Newsletter sign-up"
- When I send the public form
- Then the public form should say "Thank you for signing up."
- Then the public form field "Email" should show the error "This is required."
- Then the results of the form "Newsletter sign-up" should list "webship-test-signup@example.com"
- When I open the list of contacts
- When I search the list for "Haddad"
- Then the list should show "Lina Haddad"
- Then the list should have 2 items
- Then the row of "marketer" should show "Marketer"
- When I open "Lina Haddad" from the list
- When I choose "Delete" in the options of "Webship test contact"
- When I sort the list by "Points" in descending order
- Then the list should start with "Omar Saleh", "Lina Haddad"
- Then an email with the subject "password reset" should be sent to "sales"
- Then no email should be sent to "nobody@example.com"
- Then the email with the subject "password reset" to "sales" should contain "You requested a password reset"
- When I open the link of the email with the subject "password reset" to "sales"
- Then the report should list "Newsletter sign-up" under "Title"
- Then the dashboard should show the widget "Contacts Created"
- When I add the filter "City" is equal to "Amman"
- Then the segment "Newsletter readers" should have 2 contacts
- Given I am a logged in user with the "marketer" user
- When I log in as "marketer" with the login form
- When I log in with the username "nobody" and the password "Wrong-password-1"
- Then the login should be refused with "Invalid login. Please verify credentials."
- Given I am not logged in
- When I log out
- Then I should be logged in as "marketer"
- Then I should not be logged in
- Then I should be on the login page
- Then I should not be allowed to open "/s/campaigns"
- When I ask for a password reset link for "sales"
- When I set the password of "sales" on the reset page
- When I set the password of "sales" on the reset page with the confirmation "Something-else-1"

Cucumber step definitions for Mautic, the open-source marketing automation platform, a plugin for webship-js (Playwright and Cucumber): the session and the refusals of a role, the menus, the lists (search, count, sort, the actions of a row), the forms of the administration and their fields, contacts (points, tags, segments, companies, history, notes, an email), segments and their filters, forms and their public page, assets, landing pages, emails, campaigns and the site's scheduled tasks, reports and the dashboard, and the mail the site sends.

- Install: `npm install --save-dev @webship-js/mautic-steps`
- npm: https://www.npmjs.com/package/@webship-js/mautic-steps
- Source: https://github.com/webship/mautic-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions
- Load it: add `'node_modules/@webship-js/mautic-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (84)

### When I go to "Contacts" in the main menu

Go to a part of the site through the main menu on the left, as a person does: an item of a group ("Forms" under "Components", "Emails" under "Channels", "Manage Actions" under "Points") opens its group first.

```gherkin
When I go to "Contacts" in the main menu
When we go to "Forms" in the main menu
And I go to "Emails" in the main menu
When I go to "Manage Actions" in the main menu
When I go to "Segments" in the main menu
```

Pattern: `/^(?:I|we) go to "([^"]*)" in the main menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-go-to-in-the-main-menu

### Then the main menu should offer "Campaigns"

Assert that the main menu offers an item (or a group) to the account logged in, or does not: the menu leaves out what its role has no right to.

```gherkin
Then the main menu should offer "Campaigns"
Then the main menu should not offer "Campaigns"
And the main menu should offer "Components"
Then the main menu should not offer "Emails"
And the main menu should offer "Contacts"
```

Pattern: `/^the main menu should( not)? offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-the-main-menu-should-offer

### When I go to "Users" in the settings menu

Go to a page of the settings menu at the top right (the gear): Users, Roles, Custom Fields, Categories, Configuration, and the rest an account's role has a right to.

```gherkin
When I go to "Users" in the settings menu
When we go to "Roles" in the settings menu
And I go to "Configuration" in the settings menu
When I go to "Custom Fields" in the settings menu
When I go to "Categories" in the settings menu
```

Pattern: `/^(?:I|we) go to "([^"]*)" in the settings menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-go-to-in-the-settings-menu

### Then the settings menu should offer "Users"

Assert that the settings menu at the top right offers a page, or does not.

```gherkin
Then the settings menu should offer "Users"
Then the settings menu should not offer "Users"
And the settings menu should offer "Configuration"
Then the settings menu should not offer "Roles"
And the settings menu should offer "Categories"
```

Pattern: `/^the settings menu should( not)? offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-the-settings-menu-should-offer

### Then the page heading should be "Contacts"

Assert the heading of the page (its title at the top: "Contacts", "New Segment", a contact's name), as a whole, letter case aside.

```gherkin
Then the page heading should be "Contacts"
Then the page heading should be "New Segment"
And the page heading should be "Lina Haddad"
Then the page heading should be "Contact Segments"
Then the page heading should be "Results for Newsletter sign-up"
```

Pattern: `/^the page heading should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-the-page-heading-should-be

### Then the site should say "has been created!"

Assert that the site said a message (or a part of it): the message at the top of the page after a save, a delete or a refusal ("Lina Haddad has been created!", "… has been deleted!"), or an alert of the login and password pages. A message closes itself after four seconds; the pack records each one as it comes.

```gherkin
Then the site should say "has been created!"
Then the site should say "Note created successfully"
And the site should say "Webship test contact has been deleted!"
Then the site should say "Passwords do not match."
Then the site should say "A new password has been generated and will be emailed to you"
```

Pattern: `/^the site should say "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-the-site-should-say

### Then the site should ask "Delete this contact?"

Assert that the site asks a question before it acts ("Delete this contact?"), in its confirmation dialog.

```gherkin
Then the site should ask "Delete this contact?"
Then the site should ask "Delete this note?"
And the site should ask "Delete the segment, Webship test segment"
Then the site should ask "Delete this contact?"
Then the site should ask "Delete"
```

Pattern: `/^the site should ask "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-the-site-should-ask

### When I answer the confirmation with "Delete"

Answer the confirmation the site asks with one of its buttons ("Delete", "Cancel"), and wait for what follows.

```gherkin
When I answer the confirmation with "Delete"
When we answer the confirmation with "Cancel"
And I answer the confirmation with "Delete"
When I answer the confirmation with "Cancel"
When we answer the confirmation with "Delete"
```

Pattern: `/^(?:I|we) answer the confirmation with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-answer-the-confirmation-with

### Then the dialog "Quick Add" should be open

Assert that a dialog is open over the page, with its title (or a part of it): the forms of one thing ("Quick Add", "New note", "Send a custom email to …", a field or an action of a form or a campaign).

```gherkin
Then the dialog "Quick Add" should be open
Then the dialog "New note" should be open
And the dialog "Send a custom email to" should be open
Then the dialog "Modify contact's tags" should be open
Then the dialog "What type of email do you want to create?" should be open
```

Pattern: `/^the dialog "([^"]*)" should be open$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-the-dialog-should-be-open

### Then no dialog should be open

Assert that no dialog is open over the page any more (after a save or a cancel).

```gherkin
Then no dialog should be open
And no dialog should be open
Then no dialog should be open
But no dialog should be open
Then no dialog should be open
```

Pattern: `/^no dialog should be open$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-no-dialog-should-be-open

### When I press "Save" in the dialog

Press a button of the dialog that is open ("Save", "Add", "Send", "Cancel", or a choice of a dialog that offers kinds: "Triggered email"), and wait for the site's answer: the dialog closes, or shows the errors of its form.

```gherkin
When I press "Save" in the dialog
When we press "Cancel" in the dialog
And I press "Add" in the dialog
When I press "Send" in the dialog
When I press "Triggered email" in the dialog
```

Pattern: `/^(?:I|we) press "([^"]*)" in the dialog$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-press-in-the-dialog

### When I search everything for "Haddad"

Search everything from the top of the page ("Search everything"), as a person does: the search box, the text, Enter; the results come in groups ("Contacts", "Segments", …).

```gherkin
When I search everything for "Haddad"
When we search everything for "Newsletter"
And I search everything for "lina.haddad@example.com"
When I search everything for "Spring webinar"
When I search everything for "nothing-matches-this"
```

Pattern: `/^(?:I|we) search everything for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-search-everything-for

### Then the search results should list "Haddad, Lina"

Assert that the search of everything lists a result (its text, or a part of it), under a group when one is named ("Contacts"), or does not.

```gherkin
Then the search results should list "Haddad, Lina"
Then the search results should list "Haddad, Lina" under "Contacts"
And the search results should not list "Saleh, Omar"
Then the search results should list "Newsletter readers" under "Segments"
Then the search results should not list "Haddad, Lina"
```

Pattern: `/^the search results should( not)? list "([^"]*)"(?: under "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-the-search-results-should-list

### When I open the campaign builder

Open the builder of the campaign being edited: "Launch Campaign Builder" of its toolbar.

```gherkin
When I open the campaign builder
When we open the campaign builder
And I open the campaign builder
Then I open the campaign builder
When I open the campaign builder
```

Pattern: `/^(?:I|we) open the campaign builder$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-open-the-campaign-builder

### When I add the segment "Newsletter readers" as the source of the campaign

Give the campaign in the builder its source of contacts: "Add a contact source...", "Contact segments", then the segment in the dialog's "Contact segments", then "Add".

```gherkin
When I add the segment "Newsletter readers" as the source of the campaign
When we add the segment "Amman contacts" as the source of the campaign
And I add the segment "Newsletter readers" as the source of the campaign
When I add the segment "Webship test segment" as the source of the campaign
When I add the segment "Amman contacts" as the source of the campaign
```

Pattern: `/^(?:I|we) add the segment "([^"]*)" as the source of the campaign$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-add-the-segment-as-the-source-of-the-campaign

### When I add the action "Modify contact's tags" to the campaign with:

Add an action after the source of the campaign in the builder: the dot under the source, "Action", the action's kind in the list ("Modify contact's tags", "Adjust contact points", "Send email"), then its dialog filled from a table of label and value ("Name", "Add tags", "Points"), then "Add".

```gherkin
When I add the action "Modify contact's tags" to the campaign with:
When we add the action "Adjust contact points" to the campaign with:
And I add the action "Send email" to the campaign with:
When I add the action "Change contact's stage" to the campaign with:
When I add the action "Modify contact's segments" to the campaign with:
```

Pattern: `/^(?:I|we) add the action "([^"]*)" to the campaign with:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-add-the-action-to-the-campaign-with

### When I close the campaign builder

Close the campaign builder ("Close Builder"): the campaign's form is on screen again, to save.

```gherkin
When I close the campaign builder
When we close the campaign builder
And I close the campaign builder
Then I close the campaign builder
When I close the campaign builder
```

Pattern: `/^(?:I|we) close the campaign builder$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-close-the-campaign-builder

### Then the campaign builder should show "Newsletter readers"

Assert that the canvas of the campaign builder shows an event (the source's segment, an action's name or kind), or does not.

```gherkin
Then the campaign builder should show "Newsletter readers"
Then the campaign builder should show "Webship test: tag the readers"
And the campaign builder should show "Change tags"
Then the campaign builder should not show "Send email"
Then the campaign builder should show "Contact source"
```

Pattern: `/^the campaign builder should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-the-campaign-builder-should-show

### When I upload the file "webship-test-notes.txt" to the asset

Upload a file to the asset being edited, as a person does: the drop zone "Upload a file", the file, then the upload finishing (the zone marks the file done). The title of the asset is the file's name until it is set. The file is one of the pack's fixtures (tests/fixtures/) or the project's (tests/assets/).

```gherkin
When I upload the file "webship-test-notes.txt" to the asset
When we upload the file "webship-test-notes.txt" to the asset
And I upload the file "webship-test-notes.txt" to the asset
When I upload the file "tests/fixtures/webship-test-notes.txt" to the asset
When I upload the file "webship-test-picture.png" to the asset
```

Pattern: `/^(?:I|we) upload the file "([^"]*)" to the asset$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-upload-the-file-to-the-asset

### Then the asset "Product brochure" should download as "product-brochure.txt"

Assert that an asset (by its title) downloads at its public address (the link its page shows) with a file name, and, when given, that the file holds a text.

```gherkin
Then the asset "Product brochure" should download as "product-brochure.txt"
Then the asset "Webship test notes" should download as "webship-test-notes.txt"
And the asset "Product brochure" should download as "product-brochure.txt" with "A sample file of the test site"
Then the asset "Webship test notes" should download as "webship-test-notes.txt" with "Webship test notes"
Then the asset "Product brochure" should download as "product-brochure.txt" with "Product brochure"
```

Pattern: `/^the asset "([^"]*)" should download as "([^"]*)"(?: with "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-the-asset-should-download-as

### Then the page should load the tracking script

Assert that the page on screen (a landing page, a public form) loads the site's tracking script (`/mtc.js`), which counts the visit and recognises the visitor, or does not.

```gherkin
Then the page should load the tracking script
Then the page should not load the tracking script
And the page should load the tracking script
Then the page should load the tracking script
But the page should not load the tracking script
```

Pattern: `/^the page should( not)? load the tracking script$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-the-page-should-load-the-tracking-script

### When I open the contact "Lina Haddad"

Open a contact's page by its name ("Lina Haddad") or its address, through the list of contacts.

```gherkin
When I open the contact "Lina Haddad"
When we open the contact "omar.saleh@example.com"
And I open the contact "Maya Nasser"
Given I open the contact "Karim Aziz"
When I open the contact "webship-test-signup@example.com"
```

Pattern: `/^(?:I|we) open the contact "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-open-the-contact

### Then the contact "Lina Haddad" should have 25 points

Assert the points a contact has, on its page ("25 points").

```gherkin
Then the contact "Lina Haddad" should have 25 points
Then the contact "omar.saleh@example.com" should have 40 points
And the contact "webship-test-signup@example.com" should have 10 points
Then the contact "Sara Khalil" should have 0 points
Then the contact "Karim Aziz" should have 15 points
```

Pattern: `/^the contact "([^"]*)" should have (-?\d+) points?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-the-contact-should-have-25-points

### Then the contact "Lina Haddad" should have the tag "newsletter"

Assert that a contact has a tag (the "Tags" of its page), or does not.

```gherkin
Then the contact "Lina Haddad" should have the tag "newsletter"
Then the contact "Sara Khalil" should not have the tag "newsletter"
And the contact "Omar Saleh" should have the tag "vip"
Then the contact "webship-test-signup@example.com" should have the tag "newsletter"
Then the contact "Maya Nasser" should not have the tag "vip"
```

Pattern: `/^the contact "([^"]*)" should( not)? have the tag "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-the-contact-should-have-the-tag

### Then the contact "Lina Haddad" should be in the segment "Newsletter readers"

Assert that a contact is in a segment (the "Segments" of its page), or is not.

```gherkin
Then the contact "Lina Haddad" should be in the segment "Newsletter readers"
Then the contact "Sara Khalil" should not be in the segment "Newsletter readers"
And the contact "Maya Nasser" should be in the segment "Amman contacts"
Then the contact "Omar Saleh" should not be in the segment "Amman contacts"
Then the contact "Karim Aziz" should not be in the segment "Amman contacts"
```

Pattern: `/^the contact "([^"]*)" should( not)? be in the segment "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-the-contact-should-be-in-the-segment

### Then the contact "Lina Haddad" should be at the company "Example Trading"

Assert that a contact works for a company (the "Companies" of its page), or does not.

```gherkin
Then the contact "Lina Haddad" should be at the company "Example Trading"
Then the contact "Sara Khalil" should not be at the company "Example Trading"
And the contact "Omar Saleh" should be at the company "Example Trading"
Then the contact "Maya Nasser" should not be at the company "Example Trading"
Then the contact "Karim Aziz" should not be at the company "Example Trading"
```

Pattern: `/^the contact "([^"]*)" should( not)? be at the company "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-the-contact-should-be-at-the-company

### Then the "Contact owner" of the contact "Lina Haddad" should be "Sales Test"

Assert a detail of a contact's page, by its small heading in the right column ("Contact owner", "Address", "Email", "Phone - mobile"): what it says, or a part of it.

```gherkin
Then the "Contact owner" of the contact "Lina Haddad" should be "Sales Test"
Then the "Address" of the contact "Omar Saleh" should be "Irbid"
And the "Email" of the contact "Maya Nasser" should be "maya.nasser@example.com"
Then the "Contact owner" of the contact "Omar Saleh" should be "Marketer Test"
Then the "Address" of the contact "Lina Haddad" should be "Amman, Jordan"
```

Pattern: `/^the "([^"]*)" of the contact "([^"]*)" should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-the-of-the-contact-should-be

### Then the history of the contact "Lina Haddad" should show "Contact created"

Assert that a contact's history (the "History" tab of its page) shows an event (a part of its row): "Form submitted", "Contact created", "Email sent", "Campaign action triggered", "Point gained".

```gherkin
Then the history of the contact "Lina Haddad" should show "Contact created"
Then the history of the contact "webship-test-signup@example.com" should show "Form submitted"
And the history of the contact "webship-test-signup@example.com" should show "Point gained"
Then the history of the contact "Maya Nasser" should show "Email sent"
Then the history of the contact "Omar Saleh" should show "Segment membership change"
```

Pattern: `/^the history of the contact "([^"]*)" should show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-the-history-of-the-contact-should-show

### When I add the note "Webship test: called about the webinar" to the contact "Lina Haddad"

Add a note to a contact, as a person does: its page, the "Notes" tab, "Add note", the text in the editor, Save.

```gherkin
When I add the note "Webship test: called about the webinar" to the contact "Lina Haddad"
When we add the note "Webship test: sent the brochure" to the contact "Omar Saleh"
And I add the note "Webship test note" to the contact "Karim Aziz"
When I add the note "Webship test: asked for a call" to the contact "Lina Haddad"
When I add the note "Webship test: met at the fair" to the contact "Maya Nasser"
```

Pattern: `/^(?:I|we) add the note "([^"]*)" to the contact "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-add-the-note-to-the-contact

### Then the notes of the contact "Lina Haddad" should list "Webship test: called about the webinar"

Assert that the notes of a contact (the "Notes" tab of its page) list a note with a text, or do not.

```gherkin
Then the notes of the contact "Lina Haddad" should list "Webship test: called about the webinar"
Then the notes of the contact "Lina Haddad" should not list "Webship test: called about the webinar"
And the notes of the contact "Omar Saleh" should list "Webship test"
Then the notes of the contact "Karim Aziz" should list "Webship test note"
Then the notes of the contact "Maya Nasser" should not list "Webship test"
```

Pattern: `/^the notes of the contact "([^"]*)" should( not)? list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-the-notes-of-the-contact-should-list

### When I remove the tag "webship-test-tag" from the contact "Lina Haddad"

Take a tag off a contact, as a person does: its page, the tag's "Dismiss" button in the "Tags" tile, and "Confirm" to the site's question ("Are you sure you want to remove this tag from the contact?").

```gherkin
When I remove the tag "webship-test-tag" from the contact "Lina Haddad"
When we remove the tag "vip" from the contact "Karim Aziz"
And I remove the tag "webship-test-onboarded" from the contact "Maya Nasser"
When I remove the tag "webship-test-tag" from the contact "Omar Saleh"
When I remove the tag "newsletter" from the contact "webship-test-signup@example.com"
```

Pattern: `/^(?:I|we) remove the tag "([^"]*)" from the contact "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-remove-the-tag-from-the-contact

### When I send the contact "Lina Haddad" an email with the subject "Webship test: our webinar" saying "Thank you for joining."

Send a contact an email of one's own from its page, as a person does: "Send email", then the subject and the text in the dialog, then "Send". The mail goes to the site's mail catcher.

```gherkin
When I send the contact "Lina Haddad" an email with the subject "Webship test: our webinar" saying "Thank you for joining."
When we send the contact "Omar Saleh" an email with the subject "Webship test" saying "Hello."
And I send the contact "maya.nasser@example.com" an email with the subject "Webship test: a brochure" saying "Here it is."
When I send the contact "Karim Aziz" an email with the subject "Webship test: a call" saying "When can we talk?"
When I send the contact "Lina Haddad" an email with the subject "Webship test: welcome" saying "Welcome!"
```

Pattern: `/^(?:I|we) send the contact "([^"]*)" an email with the subject "([^"]*)" saying "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-send-the-contact-an-email-with-the-subject-saying

### Then the contact "Lina Haddad" should have the tag "webship-test-onboarded" once the scheduled tasks have run

Assert that the site's scheduled tasks give a contact a tag: a campaign's action, or a segment that feeds a campaign. The step opens the contact's page again every five seconds until the tag is there (180 seconds at most, SCHEDULED_TASKS_TIMEOUT): the tasks run on the site's own schedule.

```gherkin
Then the contact "Lina Haddad" should have the tag "webship-test-onboarded" once the scheduled tasks have run
Then the contact "Omar Saleh" should have the tag "webship-test-onboarded" once the scheduled tasks have run
And the contact "Maya Nasser" should have the tag "webship-test-onboarded" once the scheduled tasks have run
Then the contact "lina.haddad@example.com" should have the tag "webship-test-nurtured" once the scheduled tasks have run
Then the contact "Karim Aziz" should have the tag "webship-test-onboarded" once the scheduled tasks have run
```

Pattern: `/^the contact "([^"]*)" should have the tag "([^"]*)" once the scheduled tasks have run$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-the-contact-should-have-the-tag-once-the-scheduled-tasks-have-run

### Given there is no contact "Webship test contact"

Remove an item a scenario is about to make, or that a stopped run left, by its exact name: as the managing account, the list of its kind searched for it, each matching row's Delete and its confirmation.

```gherkin
Given there is no contact "Webship test contact"
Given there is no segment "Webship test segment"
And there is no form "Webship test form"
Given there is no landing page "Webship test page"
Given there is no tag "webship-test-onboarded"
```

Pattern: `/^there is no (contact|company|segment|form|landing page|asset|email|campaign|stage|point action|tag|category) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/given-there-is-no-contact

### Given the contact "Lina Haddad" has no note "Webship test"

Remove the notes of a contact that hold a text, as the managing account: the contact's "Notes" tab, each note's delete button and its confirmation.

```gherkin
Given the contact "Lina Haddad" has no note "Webship test"
Given the contact "Omar Saleh" has no note "Webship test: sent the brochure"
And the contact "Karim Aziz" has no note "Webship test note"
Given the contact "Lina Haddad" has no note "Webship test: called about the webinar"
Given the contact "Maya Nasser" has no note "Webship test"
```

Pattern: `/^the contact "([^"]*)" has no note "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/given-the-contact-has-no-note

### Given the contact "Lina Haddad" has no tag "webship-test-tag"

Take a tag off a contact when it has it, as the managing account: the tag's "Dismiss" button on the contact's page, and "Confirm" to the site's question.

```gherkin
Given the contact "Lina Haddad" has no tag "webship-test-tag"
Given the contact "Omar Saleh" has no tag "webship-test-onboarded"
And the contact "Karim Aziz" has no tag "webship-test-tag"
Given the contact "Maya Nasser" has no tag "webship-test-onboarded"
Given the contact "Lina Haddad" has no tag "webship-test-onboarded"
```

Pattern: `/^the contact "([^"]*)" has no tag "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/given-the-contact-has-no-tag

### Then there should be a segment "Newsletter readers"

Assert, as the managing account, that the site holds an item of a kind by its exact name (made by the build, or by an earlier step of the scenario), whatever the account the scenario is logged in as may see.

```gherkin
Then there should be a segment "Newsletter readers"
Then there should be a form "Newsletter sign-up"
And there should be a landing page "Spring webinar"
Then there should be an asset "Product brochure"
Then there should be a contact "Lina Haddad"
```

Pattern: `/^there should be (?:a|an) (contact|company|segment|form|landing page|asset|email|campaign|stage|point action|tag|category) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-there-should-be-a-segment

### When I set "First Name" to "Webship test"

Set a field by its label (letter case and the required mark aside), the way its kind needs: a text in a text field or the rich text editor, an option of a list ("Stage", "Category", "Contact owner"), "Yes" or "No" of a switch ("Active", "Available for use"), one of a set of choices. A field in a tab that is not shown gets its tab opened.

```gherkin
When I set "First Name" to "Webship test"
When I set "Name" to "Webship test segment"
And I set "Stage" to "Lead"
When I set "Active" to "Yes"
When we set "Redirect URL/Message" to "Thank you for signing up."
```

Pattern: `/^(?:I|we) set "([^"]*)" to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-set-to

### When I set the following fields:

Set several fields at once, a row each: the label, then the value (see the step "I set … to …").

```gherkin
When I set the following fields:
When we set the following fields:
And I set the following fields:
When I set the following fields:
Then I set the following fields:
```

Pattern: `/^(?:I|we) set the following fields:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-set-the-following-fields

### When I add "webship-test-tag" to "Tags"

Add a value to a field that holds several ("Tags", "Projects", "Contact segments"): an option it has, or, where the field takes new ones (tags), a new value, made as the field makes it (Enter).

```gherkin
When I add "webship-test-tag" to "Tags"
When we add "Newsletter readers" to "Contact segments"
And I add "vip" to "Tags"
When I add "webship-test-onboarded" to "Add tags"
When I add "Amman contacts" to "Contact segments"
```

Pattern: `/^(?:I|we) add "([^"]*)" to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-add-to

### Then "First Name" should be set to "Webship test"

Assert the value of a field, by its label: its text, the options chosen in a list (several joined by ", "), "Yes" or "No" of a switch, the choice made in a set of choices.

```gherkin
Then "First Name" should be set to "Webship test"
Then "Active" should be set to "No"
And "Stage" should be set to "Lead"
Then "Internal Name" should be set to "Webship test email"
Then "Storage Location" should be set to "Local"
```

Pattern: `/^"([^"]*)" should be set to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-should-be-set-to

### Then the field "Email" should show the error "is invalid."

Assert that a field shows an error under it (or a part of it), after the site refused the form: "not-an-email is invalid.", "A name is required.", "Passwords do not match.".

```gherkin
Then the field "Email" should show the error "is invalid."
Then the field "Name" should show the error "A name is required."
And the field "Password" should show the error "Passwords do not match."
Then the field "Redirect URL/Message" should show the error "Fill in a message to display."
Then the field "Subject" should show the error "A subject is required."
```

Pattern: `/^the field "([^"]*)" should show the error "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-the-field-should-show-the-error

### When I open the "Filters" tab

Open a tab of the page or of the open dialog by its name, the count it shows aside ("3 Notes" is the tab "Notes"): "Filters" of a segment, "Fields" and "Actions" of a form, "Mapped Field" of a form's field, "Notes" of a contact.

```gherkin
When I open the "Filters" tab
When we open the "Fields" tab
And I open the "Notes" tab
When I open the "Mapped Field" tab
When I open the "Actions" tab
```

Pattern: `/^(?:I|we) open the "([^"]*)" tab$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-open-the-tab

### When I save the form

Save the form on screen with "Save" of its toolbar, and stay on it (the site goes on to the edit form of what it saved), or see its errors.

```gherkin
When I save the form
When we save the form
And I save the form
Then I save the form
When I save the form
```

Pattern: `/^(?:I|we) save the form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-save-the-form

### When I save and close the form

Save the form on screen with "Save & Close" of its toolbar: the site goes to what it saved (or its list), or shows the form again with its errors.

```gherkin
When I save and close the form
When we save and close the form
And I save and close the form
Then I save and close the form
When I save and close the form
```

Pattern: `/^(?:I|we) save and close the form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-save-and-close-the-form

### When I cancel the form

Leave the form on screen with "Cancel" of its toolbar, without saving.

```gherkin
When I cancel the form
When we cancel the form
And I cancel the form
Then I cancel the form
When I cancel the form
```

Pattern: `/^(?:I|we) cancel the form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-cancel-the-form

### When I add a "Text: Short answer" field to the form with:

Add a field to the form being edited, as a person does: the "Fields" tab, its kind in "Add a new field", then its dialog filled from a table of label and value (the "Label"; "Matching field" on the "Mapped Field" tab maps it to a field of the contact), then "Add".

```gherkin
When I add a "Text: Short answer" field to the form with:
When we add a "Email" field to the form with:
And I add a "Text: Paragraph" field to the form with:
When I add a "Select: Country" field to the form with:
When I add a "Number" field to the form with:
```

Pattern: `/^(?:I|we) add a "([^"]*)" field to the form with:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-add-a-field-to-the-form-with

### When I add the submit action "Adjust contact's points" to the form with:

Add a submit action to the form being edited: the "Actions" tab, its kind in "Add a new submit action", then its dialog filled from a table of label and value ("Name", "Amount to change points by", "Add tags"), then "Add".

```gherkin
When I add the submit action "Adjust contact's points" to the form with:
When we add the submit action "Modify contact's tags" to the form with:
And I add the submit action "Send email to user" to the form with:
When I add the submit action "Modify contact's segments" to the form with:
When I add the submit action "Update contact" to the form with:
```

Pattern: `/^(?:I|we) add the submit action "([^"]*)" to the form with:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-add-the-submit-action-to-the-form-with

### Then the form should hold the field "First name"

Assert that the form being edited holds a field with a label, or a submit action with a name (in its "Fields" or "Actions" tab), or does not.

```gherkin
Then the form should hold the field "First name"
Then the form should hold the action "Ten points for signing up"
And the form should not hold the field "Phone"
Then the form should hold the field "Email"
Then the form should not hold the action "Ten points for signing up"
```

Pattern: `/^the form should( not)? hold the (field|action) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-the-form-should-hold-the-field

### When I open the public form "Newsletter sign-up"

Open the public address of a form by its name (/form/<id>), as a visitor finds it: the form's id is read from the list of forms by the managing account (`worldParameters.manager`), so the scenario's browser keeps its session.

```gherkin
When I open the public form "Newsletter sign-up"
When we open the public form "Webship test form"
And I open the public form "Newsletter sign-up"
Given I open the public form "Newsletter sign-up"
When I open the public form "Webship test sign-up"
```

Pattern: `/^(?:I|we) open the public form "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-open-the-public-form

### When I send the public form

Send the public form on screen with its submit button, and wait for its answer: its message, or its errors.

```gherkin
When I send the public form
When we send the public form
And I send the public form
Then I send the public form
When I send the public form
```

Pattern: `/^(?:I|we) send the public form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-send-the-public-form

### Then the public form should say "Thank you for signing up."

Assert the message the public form shows after it was sent ("Thank you for signing up."), or a part of it.

```gherkin
Then the public form should say "Thank you for signing up."
Then the public form should say "Thank you"
And the public form should say "Thank you for signing up."
Then the public form should say "signing up"
Then the public form should say "Thank you for your interest."
```

Pattern: `/^the public form should say "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-the-public-form-should-say

### Then the public form field "Email" should show the error "This is required."

Assert the error the public form shows under a field (by its label) after it was sent ("This is required."), or a part of it.

```gherkin
Then the public form field "Email" should show the error "This is required."
Then the public form field "Email" should show the error "required"
And the public form field "Email" should show the error "This is required."
Then the public form field "First name" should show the error "This is required."
Then the public form field "Email" should show the error "This is required"
```

Pattern: `/^the public form field "([^"]*)" should show the error "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-the-public-form-field-should-show-the-error

### Then the results of the form "Newsletter sign-up" should list "webship-test-signup@example.com"

Assert that the results of a form (its page "Results for …" in the administration) list a submission with a text (an address, a name), or do not.

```gherkin
Then the results of the form "Newsletter sign-up" should list "webship-test-signup@example.com"
Then the results of the form "Newsletter sign-up" should not list "nobody@example.com"
And the results of the form "Webship test form" should list "Webship"
Then the results of the form "Newsletter sign-up" should list "Webship test"
Then the results of the form "Newsletter sign-up" should not list "webship-test-never@example.com"
```

Pattern: `/^the results of the form "([^"]*)" should( not)? list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-the-results-of-the-form-should-list

### When I open the list of contacts

Open a list of the administration by its name, its search cleared (the site remembers the last one): contacts, companies, segments, forms, landing pages, assets, emails, campaigns, stages, point actions, point triggers, tags, reports, users, roles, categories, custom fields, webhooks, …

```gherkin
When I open the list of contacts
When we open the list of segments
And I open the list of landing pages
When I open the list of point actions
Given I open the list of users
```

Pattern: `/^(?:I|we) open the list of ([a-z ]+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-open-the-list-of-contacts

### When I search the list for "Haddad"

Search the list on screen as a person does: its search box, the text, Enter; the list comes again with what matches.

```gherkin
When I search the list for "Haddad"
When we search the list for "lina.haddad@example.com"
And I search the list for "Newsletter"
When I search the list for "Webship test"
When I search the list for "nothing-matches-this"
```

Pattern: `/^(?:I|we) search the list for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-search-the-list-for

### Then the list should show "Lina Haddad"

Assert that the list on screen shows a row with a text (a name, an address, a part of either), or does not.

```gherkin
Then the list should show "Lina Haddad"
Then the list should not show "Webship test contact"
And the list should show "Newsletter readers"
Then the list should show "marketer@example.com"
Then the list should not show "Omar Saleh"
```

Pattern: `/^the list should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-the-list-should-show

### Then the list should have 2 items

Assert how many items the list says it has ("3 items, 1 page in total"; "No Results Found" is 0).

```gherkin
Then the list should have 2 items
Then the list should have 1 item
And the list should have 0 items
Then the list should have 5 items
Then the list should have 3 items
```

Pattern: `/^the list should have (\d+) items?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-the-list-should-have-2-items

### Then the row of "marketer" should show "Marketer"

Assert that the row of a name shows a text in it (another column of the same row): the role of a user, the count of a segment, the stage or the points of a contact.

```gherkin
Then the row of "marketer" should show "Marketer"
Then the row of "Lina Haddad" should show "Lead"
And the row of "sales@example.com" should show "Sales"
Then the row of "Omar Saleh" should show "Irbid"
Then the row of "newsletter" should show "View 2 Contacts"
```

Pattern: `/^the row of "([^"]*)" should show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-the-row-of-should-show

### When I open "Lina Haddad" from the list

Open an item from the list on screen by its name: the link of its row (a contact's name, a segment's, a form's).

```gherkin
When I open "Lina Haddad" from the list
When we open "Newsletter readers" from the list
And I open "Newsletter sign-up" from the list
When I open "Spring webinar" from the list
When I open "Submissions of published Forms" from the list
```

Pattern: `/^(?:I|we) open "([^"]*)" from the list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-open-from-the-list

### When I choose "Delete" in the options of "Webship test contact"

Choose an action in the "Options" menu of a row of the list on screen ("Edit", "Delete", "Clone", "View Contacts", "Results", …). A delete asks for a confirmation first: answer it with the next step.

```gherkin
When I choose "Delete" in the options of "Webship test contact"
When we choose "Edit" in the options of "Lina Haddad"
And I choose "View Contacts" in the options of "Newsletter readers"
When I choose "Clone" in the options of "Amman contacts"
When I choose "Delete" in the options of "Webship test segment"
```

Pattern: `/^(?:I|we) choose "([^"]*)" in the options of "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-choose-in-the-options-of

### When I sort the list by "Points" in descending order

Sort the list on screen by a column, as a person does: its heading. With an order, the step clicks the heading until the list says it is sorted that way (the site remembers the last order of a list for the session); without one, it clicks once.

```gherkin
When I sort the list by "Points" in descending order
When we sort the list by "Name" in ascending order
And I sort the list by "Email"
When I sort the list by "ID" in ascending order
When I sort the list by "Points" in ascending order
```

Pattern: `/^(?:I|we) sort the list by "([^"]*)"(?: in (ascending|descending) order)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-sort-the-list-by-in-descending-order

### Then the list should start with "Omar Saleh", "Lina Haddad"

Assert the order of the first rows of the list on screen, by a text of each (names, top to bottom).

```gherkin
Then the list should start with "Omar Saleh", "Lina Haddad"
Then the list should start with "Sara Khalil"
And the list should start with "Omar Saleh", "Lina Haddad", "Karim Aziz"
Then the list should start with "Amman contacts", "Newsletter readers"
Then the list should start with "administrator"
```

Pattern: `/^the list should start with ((?:"[^"]*"(?:, )?)+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-the-list-should-start-with

### Then an email with the subject "password reset" should be sent to "sales"

A mail with a subject (a part of it is enough) came to an account of the users registry (its email) or to an address, since the scenario began.

```gherkin
Then an email with the subject "password reset" should be sent to "sales"
Then an email with the subject "Webship test: our webinar" should be sent to "lina.haddad@example.com"
And an email with the subject "password reset" should be sent to "marketer"
Then an email with the subject "Webship test" should be sent to "omar.saleh@example.com"
Then an email with the subject "password reset" should be sent to "sales@example.com"
```

Pattern: `/^an email with the subject "([^"]*)" should be sent to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-an-email-with-the-subject-should-be-sent-to

### Then no email should be sent to "nobody@example.com"

No mail came to an address since the scenario began (the site answers a password reset for an unknown account as for a known one, and sends nothing). The step waits a moment for a mail that is late.

```gherkin
Then no email should be sent to "nobody@example.com"
Then no email should be sent to "sales"
And no email should be sent to "nobody@example.com"
Then no email should be sent to "someone-else@example.org"
But no email should be sent to "nobody@example.com"
```

Pattern: `/^no email should be sent to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-no-email-should-be-sent-to

### Then the email with the subject "password reset" to "sales" should contain "You requested a password reset"

The mail with a subject to an account or an address says a text (in its plain text or its HTML).

```gherkin
Then the email with the subject "password reset" to "sales" should contain "You requested a password reset"
Then the email with the subject "Webship test: our webinar" to "lina.haddad@example.com" should contain "Thank you for joining."
And the email with the subject "password reset" to "marketer" should contain "Hi Marketer"
Then the email with the subject "password reset" to "sales" should contain "passwordresetconfirm"
Then the email with the subject "Webship test" to "omar.saleh@example.com" should contain "Hello."
```

Pattern: `/^the email with the subject "([^"]*)" to "([^"]*)" should contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-the-email-with-the-subject-to-should-contain

### When I open the link of the email with the subject "password reset" to "sales"

Open in the browser the link of the newest mail with a subject to an account or an address, since the scenario began: its first link to the site, or the one that holds a part of an address ("passwordresetconfirm").

```gherkin
When I open the link of the email with the subject "password reset" to "sales"
When I open the "passwordresetconfirm" link of the email with the subject "password reset" to "sales"
And we open the link of the email with the subject "password reset" to "marketer"
When I open the "token=" link of the email with the subject "password reset" to "sales"
When we open the link of the email with the subject "password reset" to "sales@example.com"
```

Pattern: `/^(?:I|we) open the (?:"([^"]*)" )?link of the email with the subject "([^"]*)" to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-open-the-link-of-the-email-with-the-subject-to

### Then the report should list "Newsletter sign-up" under "Title"

Assert that a table of the report on screen lists a text in a column ("Newsletter sign-up" under "Title"), or does not. A report's view shows a table under each of its graphs.

```gherkin
Then the report should list "Newsletter sign-up" under "Title"
Then the report should not list "Webship test form" under "Title"
And the report should list "Newsletter sign-up" under "Title"
Then the report should list "Spring webinar" under "Title"
Then the report should list "Product brochure" under "Title"
```

Pattern: `/^the report should( not)? list "([^"]*)" under "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-the-report-should-list-under

### Then the dashboard should show the widget "Contacts Created"

Assert that the dashboard (the page on screen) shows a widget by its title, and, when given, that the widget shows a text once it has loaded.

```gherkin
Then the dashboard should show the widget "Contacts Created"
Then the dashboard should show the widget "Recent Activity"
And the dashboard should show the widget "Upcoming Emails" saying "No emails are scheduled to be sent."
Then the dashboard should show the widget "Form Submissions"
Then the dashboard should show the widget "Page Visits"
```

Pattern: `/^the dashboard should show the widget "([^"]*)"(?: saying "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-the-dashboard-should-show-the-widget

### When I add the filter "City" is equal to "Amman"

Add a filter to the segment on screen, as a person does: the "Filters" tab, the field chosen in the list of filters (from the "Contact" fields, or from the group named after "from": "Primary company", "Contact Behavior and Actions"), then its operator and its value. A value of a list (a tag, a country) is chosen in its picker.

```gherkin
When I add the filter "City" is equal to "Amman"
When we add the filter "Tags" includes any of "newsletter"
And I add the filter "Last Name" contains "Haddad"
When I add the filter "City" from "Primary company" is equal to "Amman"
When I add the filter "Email" ends with "@example.com"
```

Pattern: `/^(?:I|we) add the filter "([^"]*)"(?: from "([^"]*)")? (.+?) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-add-the-filter-is-equal-to

### Then the segment "Newsletter readers" should have 2 contacts

Assert the count of contacts a segment has, as the list of segments shows it ("View 2 Contacts"). A segment of filters is built by the site's scheduled tasks: the step opens the list again every five seconds until the count is there (180 seconds at most, SCHEDULED_TASKS_TIMEOUT), and fails with what it shows ("Building").

```gherkin
Then the segment "Newsletter readers" should have 2 contacts
Then the segment "Webship test segment" should have 1 contact
And the segment "Amman contacts" should have 2 contacts
Then the segment "Webship test segment" should have 0 contacts
Then the segment "Newsletter readers" should have 3 contacts
```

Pattern: `/^the segment "([^"]*)" should have (\d+) contacts?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-the-segment-should-have-2-contacts

### Given I am a logged in user with the "marketer" user

Log in to the administration as an account of the users registry (`worldParameters.users` in cucumber.js), by its handle. An account that logged in earlier in the run takes its session over; otherwise the step logs in through the login form.

```gherkin
Given I am a logged in user with the "marketer" user
Given we are a logged in user with the "administrator" user
Given I am a logged in user with "sales"
And I am a logged in user with the "marketer" user
Given we are a logged in user with the "sales" user
```

Pattern: `/^(I am |we are )*a logged in user with( the)* "([^"]*)"( user)*$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/given-i-am-a-logged-in-user-with-the-user

### When I log in as "marketer" with the login form

Log in through the login form as an account of the users registry, as a person does: a new session, never one taken over. For the scenarios that test the form itself; the step fails when the site refuses the login.

```gherkin
When I log in as "marketer" with the login form
When we log in as "sales" with the login form
And I log in as "administrator" with the login form
When I log in as "sales" with the login form
Then we log in as "marketer" with the login form
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the login form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-log-in-as-with-the-login-form

### When I log in with the username "nobody" and the password "Wrong-password-1"

Send the login form with a user name (or an email address) and a password. The step does not expect the login to succeed: assert the outcome with the next step.

```gherkin
When I log in with the username "nobody" and the password "Wrong-password-1"
When we log in with the username "sales" and the password "Not-the-password-2"
And I log in with the username "marketer@example.com" and the password "Wrong-password-3"
When I log in with the username "marketer" and the password "dD.123123ddd"
When we log in with the username "administrator" and the password "wrong"
```

Pattern: `/^(I |we )*log in with the username "([^"]*)" and the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-log-in-with-the-username-and-the-password

### Then the login should be refused with "Invalid login. Please verify credentials."

Assert that the login page refused the login with a message (or a part of it), and that nobody is logged in. The site says the same for an unknown account and a wrong password: "Invalid login. Please verify credentials."

```gherkin
Then the login should be refused with "Invalid login. Please verify credentials."
Then the login should be refused with "Invalid login"
And the login should be refused with "Please verify credentials."
Then the login should be refused with "verify credentials"
Then the login should be refused with "Invalid login. Please verify credentials."
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-the-login-should-be-refused-with

### Given I am not logged in

Start as a visitor of the site: no session (the cookies of the browser cleared), on the login page of the administration.

```gherkin
Given I am not logged in
Given we are not logged in
And I am not logged in
Given I am not logged in
When we are not logged in
```

Pattern: `/^(I am |we are )*not logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/given-i-am-not-logged-in

### When I log out

Log out as a person does: "Logout" in the profile menu at the top right; the site answers with its login page. On a page without that menu, the step opens the dashboard first.

```gherkin
When I log out
When we log out
And I log out
Then I log out
Given I log out
```

Pattern: `/^(I |we )*log out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-log-out

### Then I should be logged in as "marketer"

Assert who is logged in: the user name the account page of the browser's session shows, against an account of the users registry (its handle) or a user name.

```gherkin
Then I should be logged in as "marketer"
Then we should be logged in as "administrator"
And I should be logged in as "sales"
Then I should be logged in as "marketer"
Then we should be logged in as "sales"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-i-should-be-logged-in-as

### Then I should not be logged in

Assert whether anybody is logged in to the browser (its session, as the site answers it).

```gherkin
Then I should not be logged in
Then I should be logged in
And we should not be logged in
Then we should be logged in
But I should not be logged in
```

Pattern: `/^(I |we )*should( not)* be logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-i-should-not-be-logged-in

### Then I should be on the login page

Assert that the browser is on the login page of the administration, saying a message (or a part of it) when one is given.

```gherkin
Then I should be on the login page
Then we should be on the login page
Then I should be on the login page saying "A new password has been generated and will be emailed to you"
And I should be on the login page saying "you have successfully reset your password"
Then we should be on the login page saying "Invalid login"
```

Pattern: `/^(?:I|we) should be on the login page(?: saying "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-i-should-be-on-the-login-page

### Then I should not be allowed to open "/s/campaigns"

Open a page of the site and assert that the site refuses it to the account logged in (403 Forbidden, "Tsk tsk. Apparently you don't have access to this area."), or, to a visitor, sends the browser to the login page.

```gherkin
Then I should not be allowed to open "/s/campaigns"
Then we should not be allowed to open "/s/users"
And I should not be allowed to open "/s/config/edit"
Then I should not be allowed to open "/s/emails/new"
Then I should not be allowed to open "/s/contacts"
```

Pattern: `/^(I |we )*should not be allowed to open "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/then-i-should-not-be-allowed-to-open

### When I ask for a password reset link for "sales"

Ask for a password reset, as a person does on the page the login page links to ("Forgot your password?"): the account's user name (from the users registry) or an address in "Username or email", then "Reset password". The site answers on the login page that a mail is on its way, whether or not the account exists.

```gherkin
When I ask for a password reset link for "sales"
When we ask for a password reset link for "marketer"
And I ask for a password reset link for "nobody@example.com"
When I ask for a password reset link for "sales@example.com"
When we ask for a password reset link for "administrator"
```

Pattern: `/^(I |we )*ask for a password reset link for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-ask-for-a-password-reset-link-for

### When I set the password of "sales" on the reset page

On the form the reset mail links to, set the account's password to the one the users registry gives it (so the suite can run again), and send it. The site answers on the login page.

```gherkin
When I set the password of "sales" on the reset page
When we set the password of "marketer" on the reset page
And I set the password of "sales" on the reset page
When I set the password of "administrator" on the reset page
Then we set the password of "sales" on the reset page
```

Pattern: `/^(?:I|we) set the password of "([^"]*)" on the reset page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-set-the-password-of-on-the-reset-page

### When I set the password of "sales" on the reset page with the confirmation "Something-else-1"

On the form the reset mail links to, send the account's password with another confirmation: the site refuses it ("Passwords do not match.") and keeps the old password.

```gherkin
When I set the password of "sales" on the reset page with the confirmation "Something-else-1"
When we set the password of "marketer" on the reset page with the confirmation "Other-2"
And I set the password of "sales" on the reset page with the confirmation ""
When I set the password of "sales" on the reset page with the confirmation "dD.123123dd"
When we set the password of "sales" on the reset page with the confirmation "Not-the-same-3"
```

Pattern: `/^(?:I|we) set the password of "([^"]*)" on the reset page with the confirmation "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/mautic-step-definitions/when-i-set-the-password-of-on-the-reset-page-with-the-confirmation
