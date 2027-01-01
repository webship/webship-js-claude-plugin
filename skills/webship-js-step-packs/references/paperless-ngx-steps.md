# @webship-js/paperless-ngx-steps

> Source: @webship-js/paperless-ngx-steps 2.0.2 (npm, MIT), https://github.com/webship/paperless-ngx-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I open the document "invoice-seeds-2026-03"
- When I open the "Notes" tab of the document
- Then the "Details" tab of the document should be selected
- When I change the document's title to "Seeds invoice for March"
- Then the document's changes should be ready to save
- When I close the document
- Then the document archive should warn me of unsaved changes
- When I keep editing
- When I discard the document's changes
- Then the document's title should be "invoice-seeds-2026-03"
- When I add the note "Paid by the treasurer." to the document
- When I delete the note "Paid by the treasurer." of the document
- Then the document should have 1 note
- Then the document's notes should show "the treasurer" in bold
- Then the document's content should read "Total due: 18.00"
- When I upload the document "tests/files/receipt-netting.pdf" to the document archive
- Then the document archive should have a document "receipt-netting"
- When I delete the document "receipt-netting" for good
- When I turn dark mode on in the document archive's settings
- Then the document archive should be shown in dark mode
- Then the dashboard should count 6 documents in the inbox
- When I follow the inbox count on the dashboard
- When I filter the documents by the tag "Bills"
- When I reset the document filters
- When I search the documents for "compost"
- Then the document list should count 6 documents
- Then the document list should show "invoice-seeds-2026-03"
- When I sort the documents by "Title"
- Then the document list should show "invoice-seeds-2026-03" before "letter-water-rates"
- When I show the documents as a table
- Then the documents should be shown as a table
- When I add the tag "Society" to the documents "invoice-seeds-2026-03" and "letter-water-rates"
- Then the document "invoice-seeds-2026-03" should have the tag "Society"
- Given I am signed in to the document archive as its admin
- Given I am signed in to the document archive as "reader"
- When I sign out of the document archive
- Then I should be signed out of the document archive
- Then the document archive's menu should not offer "Documents"
- Then the document archive should not let me open its "documents" page
- Then the document archive's cookies should be safe for its scheme

Cucumber step definitions for Paperless-ngx, a plugin for webship-js (Playwright and Cucumber): steps for a document archive — signing in as the admin or another user, what the menu offers and the pages refused, the dashboard's inbox count, the document list filtered, searched, sorted and shown as a table or cards, tags added to and removed from documents, a document opened, its tabs, its title edited with the unsaved-changes warning, its notes and content, a document uploaded and consumed, a document deleted for good by its exact title, and dark mode — every document, note and tag change a scenario makes removed at its end, and every password, cookie and CSRF token kept out of messages, failures and reports.

- Install: `npm install --save-dev @webship-js/paperless-ngx-steps`
- npm: https://www.npmjs.com/package/@webship-js/paperless-ngx-steps
- Source: https://github.com/webship/paperless-ngx-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions
- Load it: add `'node_modules/@webship-js/paperless-ngx-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (40)

### When I open the document "invoice-seeds-2026-03"

Open the document of this exact title: the document list searched for its title, and its card's "Open" link followed. A title two documents share is refused. The step waits until the document's details show.

```gherkin
When I open the document "invoice-seeds-2026-03"
And I open the document "letter-water-rates"
When we open the document "minutes-spring-meeting"
Given I open the document "receipt-compost"
* I open the document "notice-shed-repairs"
```

Pattern: `/^(?:I|we) open the document "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/when-i-open-the-document

### When I open the "Notes" tab of the document

Open one of the open document's tabs (Details, Content, Metadata, Notes, History, Permissions); the step waits until the tab is selected.

```gherkin
When I open the "Notes" tab of the document
And I open the "Content" tab of the document
When we open the "Metadata" tab of the document
And I open the "Details" tab of the document
* I open the "Permissions" tab of the document
```

Pattern: `/^(?:I|we) open the "([^"]+)" tab of the document$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/when-i-open-the-tab-of-the-document

### Then the "Details" tab of the document should be selected

The open document's tab of this name is the selected one.

```gherkin
Then the "Details" tab of the document should be selected
And the "Notes" tab of the document should be selected
Then the "Content" tab of the document should be selected
And the "Metadata" tab of the document should be selected
* the "History" tab of the document should be selected
```

Pattern: `/^the "([^"]+)" tab of the document should be selected$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/then-the-tab-of-the-document-should-be-selected

### When I change the document's title to "Seeds invoice for March"

Change the open document's title: its field cleared and the new title typed key by key (the form counts a change only from keys). Not saved: the save steps or the warning steps follow.

```gherkin
When I change the document's title to "Seeds invoice for March"
And I change the document's title to "Water rates 2026"
When we change the document's title to "Spring meeting minutes"
And I change the document's title to "Compost receipt"
* I change the document's title to "Shed repairs notice"
```

Pattern: `/^(?:I|we) change the document's title to "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/when-i-change-the-document-s-title-to

### Then the document's changes should be ready to save

The open document's changes are ready to save (its "Save" button can be pressed), or are not (nothing has changed since it opened or was saved).

```gherkin
Then the document's changes should be ready to save
And the document's changes should not be ready to save
Then the document's changes should not be ready to save
And the document's changes should be ready to save
* the document's changes should be ready to save
```

Pattern: `/^the document's changes should (not )?be ready to save$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/then-the-document-s-changes-should-be-ready-to-save

### When I close the document

Close the open document (its "Close" button). With unsaved changes the archive asks first; the warning steps follow.

```gherkin
When I close the document
And I close the document
When we close the document
Then I close the document
* we close the document
```

Pattern: `/^(?:I|we) close the document$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/when-i-close-the-document

### Then the document archive should warn me of unsaved changes

The archive warns of unsaved changes: its dialog says so, and offers to stay.

```gherkin
Then the document archive should warn me of unsaved changes
And the document archive should warn me of unsaved changes
Then the document archive should warn us of unsaved changes
And the document archive should warn us of unsaved changes
* the document archive should warn me of unsaved changes
```

Pattern: `/^the document archive should warn (?:me|us) of unsaved changes$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/then-the-document-archive-should-warn-me-of-unsaved-changes

### When I keep editing

Keep editing: the unsaved-changes dialog's "Cancel"; the step waits until the dialog has closed.

```gherkin
When I keep editing
And I keep editing
When we keep editing
Then I keep editing
* we keep editing
```

Pattern: `/^(?:I|we) keep editing$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/when-i-keep-editing

### When I discard the document's changes

Discard the open document's changes (its "Discard" button); the step waits until nothing is left to save.

```gherkin
When I discard the document's changes
And I discard the document's changes
When we discard the document's changes
Then I discard the document's changes
* we discard the document's changes
```

Pattern: `/^(?:I|we) discard the document's changes$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/when-i-discard-the-document-s-changes

### Then the document's title should be "invoice-seeds-2026-03"

The open document's title field reads this title.

```gherkin
Then the document's title should be "invoice-seeds-2026-03"
And the document's title should be "Seeds invoice for March"
Then the document's title should be "letter-water-rates"
And the document's title should be "Water rates 2026"
* the document's title should be "minutes-spring-meeting"
```

Pattern: `/^the document's title should be "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/then-the-document-s-title-should-be

### When I add the note "Paid by the treasurer." to the document

Add a note to the open document: its "Notes" tab, the note typed and added. The step waits until the note shows; the scenario removes it at its end.

```gherkin
When I add the note "Paid by the treasurer." to the document
And I add the note "Filed with the spring papers." to the document
When we add the note "Ask about the discount." to the document
And I add the note "Copy sent to the committee." to the document
* I add the note "Checked against the receipt." to the document
```

Pattern: `/^(?:I|we) add the note "([^"]+)" to the document$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/when-i-add-the-note-to-the-document

### When I delete the note "Paid by the treasurer." of the document

Delete the open document's note of this text (its card's "Delete note"); the step waits until the note has gone.

```gherkin
When I delete the note "Paid by the treasurer." of the document
And I delete the note "Filed with the spring papers." of the document
When we delete the note "Ask about the discount." of the document
And I delete the note "Copy sent to the committee." of the document
* I delete the note "Checked against the receipt." of the document
```

Pattern: `/^(?:I|we) delete the note "([^"]+)" of the document$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/when-i-delete-the-note-of-the-document

### Then the document should have 1 note

The open document has this many notes (the cards on its "Notes" tab).

```gherkin
Then the document should have 1 note
And the document should have no notes
Then the document should have 2 notes
And the document should have one note
* the document should have 3 notes
```

Pattern: `/^the document should have (\d+|no|one) notes?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/then-the-document-should-have-1-note

### Then the document's notes should show "the treasurer" in bold

The open document's notes show these words in bold: a note written in Markdown (**words**), shown formatted. The archive shows notes so from 3.5 on (a scenario using it is tagged @v35).

```gherkin
Then the document's notes should show "the treasurer" in bold
And the document's notes should show "before May" in bold
Then the document's notes should show "paid" in bold
And the document's notes should show "the committee" in bold
* the document's notes should show "checked" in bold
```

Pattern: `/^the document's notes should show "([^"]+)" in bold$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/then-the-document-s-notes-should-show-in-bold

### Then the document's content should read "Total due: 18.00"

The open document's content (its "Content" tab, the text the archive read from the file) holds this text.

```gherkin
Then the document's content should read "Total due: 18.00"
And the document's content should read "Payable within 30 days."
Then the document's content should read "Ten bags of compost"
And the document's content should read "Next meeting: first Saturday of May."
* the document's content should read "Riverside Water Board"
```

Pattern: `/^the document's content should read "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/then-the-document-s-content-should-read

### When I upload the document "tests/files/receipt-netting.pdf" to the document archive

Upload a file to the archive (the dashboard's upload box), and wait until the archive has consumed it: its own notice that the document was added. The file is named relative to the project. The scenario deletes the new document for good at its end (by its exact title and file name).

```gherkin
When I upload the document "tests/files/receipt-netting.pdf" to the document archive
And I upload the document "tests/files/receipt-netting.pdf" to the document archive
When we upload the document "files/minutes-autumn.pdf" to the document archive
And I upload the document "fixtures/invoice-2026-11.pdf" to the document archive
* I upload the document "tests/files/receipt-netting.pdf" to the document archive
```

Pattern: `/^(?:I|we) upload the document "([^"]+)" to the document archive$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/when-i-upload-the-document-to-the-document-archive

### Then the document archive should have a document "receipt-netting"

The archive has a document of this exact title (as many as it has: the step only looks).

```gherkin
Then the document archive should have a document "receipt-netting"
And the document archive should not have a document "receipt-netting"
Then the document archive should have a document "invoice-seeds-2026-03"
And the document archive should not have a document "a-letter-nobody-sent"
* the document archive should have a document "letter-water-rates"
```

Pattern: `/^the document archive should (not )?have a document "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/then-the-document-archive-should-have-a-document

### When I delete the document "receipt-netting" for good

Delete the document of this exact title for good: opened, deleted (to the trash), then deleted from the trash, all on the archive's own pages. Only the document named, and only when exactly one has its title: nothing else in the trash is touched.

```gherkin
When I delete the document "receipt-netting" for good
And I delete the document "receipt-netting" for good
When we delete the document "minutes-autumn" for good
And I delete the document "invoice-2026-11" for good
* I delete the document "receipt-netting" for good
```

Pattern: `/^(?:I|we) delete the document "([^"]+)" for good$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/when-i-delete-the-document-for-good

### When I turn dark mode on in the document archive's settings

Turn dark mode on or off in the archive's settings (its "Use system setting" and "Enable dark mode" switches). The archive shows the change at once; it is kept only when the settings are saved, which the step does not do.

```gherkin
When I turn dark mode on in the document archive's settings
And I turn dark mode off in the document archive's settings
When we turn dark mode on in the document archive's settings
And I turn dark mode on in the document archive's settings
* I turn dark mode off in the document archive's settings
```

Pattern: `/^(?:I|we) turn dark mode (on|off) in the document archive's settings$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/when-i-turn-dark-mode-on-in-the-document-archive-s-settings

### Then the document archive should be shown in dark mode

The archive is shown in dark mode, in light mode, or in the system's colours (its page's colour theme: dark, light or auto).

```gherkin
Then the document archive should be shown in dark mode
And the document archive should be shown in the system's colours
Then the document archive should be shown in light mode
And the document archive should be shown in dark mode
* the document archive should be shown in the system's colours
```

Pattern: `/^the document archive should be shown in (dark mode|light mode|the system's colours)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/then-the-document-archive-should-be-shown-in-dark-mode

### Then the dashboard should count 6 documents in the inbox

The dashboard's statistics count this many documents in the inbox (documents with the inbox tag).

```gherkin
Then the dashboard should count 6 documents in the inbox
And the dashboard should count 6 documents in the inbox
Then the dashboard should count one document in the inbox
And the dashboard should count no documents in the inbox
* the dashboard should count 12 documents in the inbox
```

Pattern: `/^the dashboard should count (\d+|no|one|two|three|four|five|six|seven|eight|nine|ten) documents? in the inbox$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/then-the-dashboard-should-count-6-documents-in-the-inbox

### When I follow the inbox count on the dashboard

Follow the dashboard's inbox count: the document list opens, filtered by the inbox tag.

```gherkin
When I follow the inbox count on the dashboard
And I follow the inbox count on the dashboard
When we follow the inbox count on the dashboard
Then I follow the inbox count on the dashboard
* I follow the inbox count on the dashboard
```

Pattern: `/^(?:I|we) follow the inbox count on the dashboard$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/when-i-follow-the-inbox-count-on-the-dashboard

### When I filter the documents by the tag "Bills"

Filter the document list by a tag, a correspondent or a document type: the filter's menu above the list, the item of that exact name chosen, the menu closed. The step waits until the list shows the filtered documents.

```gherkin
When I filter the documents by the tag "Bills"
And I filter the documents by the correspondent "Green Valley Seeds"
When I filter the documents by the document type "Invoice"
And we filter the documents by the tag "Society"
* I filter the documents by the correspondent "Allotment Society"
```

Pattern: `/^(?:I|we) filter the documents by the (tag|correspondent|document type) "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/when-i-filter-the-documents-by-the-tag

### When I reset the document filters

Reset the document list's filters (its "Reset filters" button); the step waits until the list has settled.

```gherkin
When I reset the document filters
And I reset the document filters
When we reset the document filters
Then I reset the document filters
* we reset the document filters
```

Pattern: `/^(?:I|we) reset the document filters$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/when-i-reset-the-document-filters

### When I search the documents for "compost"

Search the document list for a text: in the documents' titles and content (the archive's default), or in their titles only. The step waits until the list shows what the search found.

```gherkin
When I search the documents for "compost"
And I search the documents for "Invoice" in their titles
When we search the documents for "seeds"
And I search the documents for "minutes" in their titles
* I search the documents for "Payable within 30 days"
```

Pattern: `/^(?:I|we) search the documents for "([^"]+)"( in their titles)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/when-i-search-the-documents-for

### Then the document list should count 6 documents

The document list counts this many documents (its own count, above the documents). Checked again within the wait budget while the list loads.

```gherkin
Then the document list should count 6 documents
And the document list should count one document
Then the document list should count 4 documents
And the document list should count no documents
* the document list should count two documents
```

Pattern: `/^the document list should count (\d+|no|one|two|three|four|five|six|seven|eight|nine|ten) documents?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/then-the-document-list-should-count-6-documents

### Then the document list should show "invoice-seeds-2026-03"

The document list shows (or does not show) the document of this exact title.

```gherkin
Then the document list should show "invoice-seeds-2026-03"
And the document list should not show "letter-water-rates"
Then the document list should show "minutes-spring-meeting"
And the document list should not show "receipt-compost"
* the document list should show "notice-shed-repairs"
```

Pattern: `/^the document list should (not )?show "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/then-the-document-list-should-show

### When I sort the documents by "Title"

Sort the document list by a field (its "Sort" menu), in the field's natural order (A to Z, oldest first, lowest first) or from last to first. The step waits until the list has settled.

```gherkin
When I sort the documents by "Title"
And I sort the documents by "Title" from last to first
When we sort the documents by "Created"
And I sort the documents by "Correspondent"
* I sort the documents by "Added" from last to first
```

Pattern: `/^(?:I|we) sort the documents by "([^"]+)"( from last to first)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/when-i-sort-the-documents-by

### Then the document list should show "invoice-seeds-2026-03" before "letter-water-rates"

The document list shows one document before another (both by their exact titles): the order a sort gave.

```gherkin
Then the document list should show "invoice-seeds-2026-03" before "letter-water-rates"
And the document list should show "letter-water-rates" before "invoice-seeds-2026-03"
Then the document list should show "minutes-spring-meeting" before "notice-shed-repairs"
And the document list should show "receipt-compost" before "minutes-spring-meeting"
* the document list should show "invoice-tools-2026-04" before "receipt-compost"
```

Pattern: `/^the document list should show "([^"]+)" before "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/then-the-document-list-should-show-before

### When I show the documents as a table

Show the document list as a table, as small cards or as large cards (the display buttons beside the list's menus). The step waits until the list is shown that way.

```gherkin
When I show the documents as a table
And I show the documents as small cards
When we show the documents as large cards
And I show the documents as a table
* I show the documents as small cards
```

Pattern: `/^(?:I|we) show the documents as (a table|small cards|large cards)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/when-i-show-the-documents-as-a-table

### Then the documents should be shown as a table

The document list is shown as a table, as small cards or as large cards: what a person sees.

```gherkin
Then the documents should be shown as a table
And the documents should be shown as small cards
Then the documents should be shown as large cards
And the documents should be shown as a table
* the documents should be shown as small cards
```

Pattern: `/^the documents should be shown as (a table|small cards|large cards)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/then-the-documents-should-be-shown-as-a-table

### When I add the tag "Society" to the documents "invoice-seeds-2026-03" and "letter-water-rates"

Add a tag to documents, or take it from them, all named by their exact titles: the documents selected on their cards, the bulk editor's "Tags" menu, the tag chosen, applied and confirmed. The step waits until the archive has the change; the scenario undoes it at its end.

```gherkin
When I add the tag "Society" to the documents "invoice-seeds-2026-03" and "letter-water-rates"
And I remove the tag "Bills" from the document "receipt-compost"
When we add the tag "Bills" to the document "minutes-spring-meeting"
And I remove the tag "Society" from the documents "invoice-seeds-2026-03" and "letter-water-rates"
* I add the tag "Society" to the documents "receipt-compost", "invoice-tools-2026-04" and "notice-shed-repairs"
```

Pattern: `/^(?:I|we) (add|remove) the tag "([^"]+)" (?:to|from) the documents? ((?:"[^"]+"(?:, | and )?)+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/when-i-add-the-tag-to-the-documents-and

### Then the document "invoice-seeds-2026-03" should have the tag "Society"

The document of this exact title has (or has not) the tag, as the archive keeps it.

```gherkin
Then the document "invoice-seeds-2026-03" should have the tag "Society"
And the document "letter-water-rates" should not have the tag "Society"
Then the document "receipt-compost" should have the tag "Bills"
And the document "minutes-spring-meeting" should not have the tag "Bills"
* the document "notice-shed-repairs" should have the tag "Society"
```

Pattern: `/^the document "([^"]+)" should (not )?have the tag "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/then-the-document-should-have-the-tag

### Given I am signed in to the document archive as its admin

Sign in as the archive's admin (worldParameters.documentArchive.username, "admin" by default), the password read from its file (PAPERLESS_PASSWORD_FILE, or worldParameters.documentArchive.passwordFile), set on its field from inside the page. The step waits until the archive's app has loaded.

```gherkin
Given I am signed in to the document archive as its admin
And I am signed in to the document archive as its admin
Given we are signed in to the document archive as its admin
And we are signed in to the document archive as its admin
* I am signed in to the document archive as its admin
```

Pattern: `/^(?:I am|we are) signed in to the document archive as its admin$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/given-i-am-signed-in-to-the-document-archive-as-its-admin

### Given I am signed in to the document archive as "reader"

Sign in as another user of the archive, the password read from the users' file (PAPERLESS_USER_PASSWORD_FILE, or worldParameters.documentArchive.userPasswordFile; the admin's file by default). The step waits until the archive's app has loaded.

```gherkin
Given I am signed in to the document archive as "reader"
And I am signed in to the document archive as "clerk"
Given we are signed in to the document archive as "auditor"
And we are signed in to the document archive as "treasurer"
* I am signed in to the document archive as "secretary"
```

Pattern: `/^(?:I am|we are) signed in to the document archive as "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/given-i-am-signed-in-to-the-document-archive-as

### When I sign out of the document archive

Sign out of the archive: its sign-out address, waited for until its sign-in page answers.

```gherkin
When I sign out of the document archive
And I sign out of the document archive
When we sign out of the document archive
Then I sign out of the document archive
* we sign out of the document archive
```

Pattern: `/^(?:I|we) sign out of the document archive$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/when-i-sign-out-of-the-document-archive

### Then I should be signed out of the document archive

The archive's sign-in page is what a person sees: its username and password fields, and no app behind them.

```gherkin
Then I should be signed out of the document archive
And I should be signed out of the document archive
Then we should be signed out of the document archive
And we should be signed out of the document archive
* I should be signed out of the document archive
```

Pattern: `/^(?:I|we) should be signed out of the document archive$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/then-i-should-be-signed-out-of-the-document-archive

### Then the document archive's menu should not offer "Documents"

The archive's side menu does not offer this item to the signed-in user (it lists only what the user may open). Checked once the menu has loaded.

```gherkin
Then the document archive's menu should not offer "Documents"
And the document archive's menu should not offer "Settings"
Then the document archive's menu should not offer "Tags"
And the document archive's menu should not offer "Correspondents"
* the document archive's menu should not offer "Users & Groups"
```

Pattern: `/^the document archive's menu should (not )?offer "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/then-the-document-archive-s-menu-should-not-offer

### Then the document archive should not let me open its "documents" page

Opening one of the archive's pages by its address is refused: the archive sends the user back to its dashboard and says "You don't have permissions to do that". The page is the address after the archive's own (documents, settings, tags, correspondents, documenttypes, storagepaths, logs, tasks, ...).

```gherkin
Then the document archive should not let me open its "documents" page
And the document archive should not let me open its "settings" page
Then the document archive should not let us open its "tags" page
And the document archive should not let me open its "correspondents" page
* the document archive should not let me open its "tasks" page
```

Pattern: `/^the document archive should not let (?:me|us) open its "([a-z\/_-]+)" page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/then-the-document-archive-should-not-let-me-open-its-page

### Then the document archive's cookies should be safe for its scheme

The archive's session cookie and CSRF cookie are safe for the page's scheme: both SameSite=Lax or Strict, both Secure exactly when the archive is served over https (a Secure cookie never comes back over plain http), and the session cookie HttpOnly. The CSRF cookie is not HttpOnly on purpose: the archive's own page reads it to send its token back. Checked after a sign-in (the session cookie comes with a session).

```gherkin
Then the document archive's cookies should be safe for its scheme
And the document archive's cookies should be safe for its scheme
Then the document archive's cookies should be safe for its scheme
And the document archive's cookies should be safe for its scheme
* the document archive's cookies should be safe for its scheme
```

Pattern: `/^the document archive's cookies should be safe for its scheme$/`

Docs: https://webship.co/docs/webship-js/2.0.x/paperless-ngx-step-definitions/then-the-document-archive-s-cookies-should-be-safe-for-its-scheme
