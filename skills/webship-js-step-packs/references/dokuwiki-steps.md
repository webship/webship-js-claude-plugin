# @webship-js/dokuwiki-steps

> Source: @webship-js/dokuwiki-steps 2.0.2 (npm, MIT), https://github.com/webship/dokuwiki-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I open the administration
- Then the administration should list "User Manager"
- Then the user manager should list the account "editor"
- Then the user manager should show 3 accounts
- When I filter the user manager by the login "edit"
- When I try to add the account "editor" with the password "Password-one-1" and the confirmation "Password-one-1"
- Then the account should not be added, with "Sorry, a user with this login already exists."
- Then the access rule for "private:*" and "@user" should be "Upload"
- Then the setting "title" should be "Webship test wiki"
- Then the wiki should show the error "Action unknown: debug"
- Then the wiki should show no error
- Then the wiki should not serve "/data/pages/start.txt"
- Then the media file "projects:no-such-file.png" should not be found
- When I edit the page "sandbox:note"
- When I edit the section "Second"
- When I set the wikitext to "A short note."
- When I set the wikitext to:
- When I add the wikitext "One more line."
- When I select "word" in the editor
- When I press the "Bold Text" button of the toolbar
- Then the wikitext should contain "**word**"
- When I preview the page
- Then the preview should show "A first line."
- When I save the page with the summary "First note"
- When I cancel the edit
- Then the edit should be saved
- Then the edit should be refused with "blocked text (spam)"
- Given another account is editing the page "sandbox:note"
- Then the page should be locked by "administrator"
- Given the page "sandbox:note" has the text "A note of the test suite."
- Given the page "sandbox:sections" has the text:
- Given the page "sandbox:note" does not exist
- When I type "alph" in the search box
- Then the search suggestions should list "alpha (projects)"
- When I search for "schedule"
- Then the search results should list the page "projects:alpha"
- Then the search result "projects:alpha" should mention "The work starts in summer"
- When I open the sitemap
- When I open the namespace "projects" in the sitemap
- Then the sitemap should list the page "projects:alpha"
- When I open the history of the page "projects:alpha"
- Then the history should list the revision "Added the schedule"
- Then the history should list 3 revisions
- Then the newest revision should be "Only version"
- Then the revision "Fixed a typo" should be a minor change
- When I compare the revisions "First draft" and "Added the schedule"
- When I compare the revision "First draft" with the current one
- When I show the differences inline
- Then the changes should show "The work starts in spring." added
- Then the comparison should be between "First draft" and "Added the schedule"
- When I open the revision "First draft"
- Then I should see an old revision of the page
- When I restore this revision
- When I open the recent changes
- Then the recent changes should show a change to "sandbox:note"
- When I open the media manager at the namespace "projects"
- When I upload the file "upload-test.png" to the namespace "sandbox"
- Then the upload should succeed
- Then the upload should be refused with "File already exists. Nothing done."
- Then the namespace "sandbox" should list the file "upload-test.png"
- When I open the media file "projects:diagram.png"
- Then the media file should show "Width" as "128"
- Then the media file should offer "Delete"
- When I delete the media file
- Then the media manager should not offer the upload to the namespace "projects"
- When I open the page "projects:alpha"
- When I open the page "start" with the action "check"
- Then I should see the page "projects:alpha"
- Then the page heading should be "Project Alpha"
- Then the page text should contain "The work starts in summer."
- Then the page should have the section "Schedule"
- Then the table of contents should list "Schedule"
- When I follow "Schedule" in the table of contents
- Then I should be at the section "Schedule"
- Then the page should link to the page "projects:beta"
- When I follow the link to the page "projects:beta"
- Then the page should be in the namespace "projects"
- Then the page should not exist yet
- Then the page tools should offer "Edit this page"
- Then the page should be last modified by "editor"
- Then I should be refused access to the page "private:plans"
- Then the page "projects:alpha" should be read only
- Given I am a logged in user with the "administrator" user
- When I log in with the "editor" user
- When I log in as "editor" with the password "not-the-right-password"
- Given I am not logged in
- Then I should be logged in with the "editor" user
- When I log out of the wiki
- Then I should not be logged in
- Then the login should be refused with "Sorry, username or password was wrong."
- When I try to register the login "editor" with the name "Someone" and the e-mail "someone@example.com"
- Then the registration should be refused with "Sorry, a user with this login already exists."
- When I open my profile
- Then my profile should show the name "Editor" and the e-mail "editor@example.com"
- Then the wiki should make no outside requests

Cucumber step definitions for DokuWiki, the open-source wiki that keeps its pages in files, a pack for webship-js (Playwright and Cucumber): signing in and out and the refusals, reading a page and its namespace, editing it with the toolbar, preview, summary and minor change, and the refusals (read only, spam, a lock), old revisions and the diff, recent changes, search and the sitemap, the media manager upload, access refusals, the administration, the user manager (refusals only), the access rules and settings read only, and the system check and error pages. What a scenario adds is removed at its end; a page it changes is put back.

- Install: `npm install --save-dev @webship-js/dokuwiki-steps`
- npm: https://www.npmjs.com/package/@webship-js/dokuwiki-steps
- Source: https://github.com/webship/dokuwiki-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions
- Load it: add `'node_modules/@webship-js/dokuwiki-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (95)

### When I open the administration

Open the administration, or one of its pages by its name in the list ("User Manager", "Access Control List Management", "Configuration Settings", "View Logs", …).

```gherkin
When I open the administration
When I open "User Manager" in the administration
And we open "Access Control List Management" in the administration
When I open "Configuration Settings" in the administration
When I open "View Logs" in the administration
```

Pattern: `/^(?:I|we) open (?:"([^"]*)" in )?the administration$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-open-the-administration

### Then the administration should list "User Manager"

The administration lists this task, or does not (an account without the right sees none).

```gherkin
Then the administration should list "User Manager"
Then the administration should not list "User Manager"
And the administration should list "Access Control List Management"
Then the administration should list "Configuration Settings"
* the administration should list "View Logs"
```

Pattern: `/^the administration should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-administration-should-list

### Then the user manager should list the account "editor"

The user manager lists an account (by its login), in a group if given, or does not.

```gherkin
Then the user manager should list the account "editor"
Then the user manager should list the account "administrator" in the group "admin"
And the user manager should list the account "reader" in the group "readers"
Then the user manager should not list the account "someone-new"
* the user manager should list the account "editor" in the group "user"
```

Pattern: `/^the user manager should( not)* list the account "([^"]*)"(?: in the group "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-user-manager-should-list-the-account

### Then the user manager should show 3 accounts

The user manager says how many accounts its list shows ("Displaying users 1-3 of 3 found").

```gherkin
Then the user manager should show 3 accounts
Then the user manager should show 1 account
And the user manager should show 3 accounts
Then the user manager should show 1 account
* the user manager should show 3 accounts
```

Pattern: `/^the user manager should show (\d+) accounts?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-user-manager-should-show-3-accounts

### When I filter the user manager by the login "edit"

Filter the user manager's list by a field (login, name, e-mail or groups) with its filter row.

```gherkin
When I filter the user manager by the login "edit"
When I filter the user manager by the groups "admin"
And we filter the user manager by the e-mail "example.com"
When I filter the user manager by the name "Reader"
When filter the user manager by the login "nobody-has-this"
```

Pattern: `/^(I |we )*filter the user manager by the (login|name|e-mail|groups) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-filter-the-user-manager-by-the-login

### When I try to add the account "editor" with the password "Password-one-1" and the confirmation "Password-one-1"

Try to add an account with the user manager's form, with a login and a password and its confirmation. Use it only with a login that is taken or passwords that differ: a suite never creates an account.

```gherkin
When I try to add the account "editor" with the password "Password-one-1" and the confirmation "Password-one-1"
When I try to add the account "someone-new" with the password "Password-one-1" and the confirmation "Password-two-2"
And we try to add the account "reader" with the password "Password-one-1" and the confirmation "Password-one-1"
When I try to add the account "administrator" with the password "x-Password-1" and the confirmation "x-Password-1"
When try to add the account "another-new" with the password "One-1-one" and the confirmation "Two-2-two"
```

Pattern: `/^(I |we )*try to add the account "([^"]*)" with the password "([^"]*)" and the confirmation "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-try-to-add-the-account-with-the-password-and-the-confirmation

### Then the account should not be added, with "Sorry, a user with this login already exists."

The user manager refused to add the account: it shows this error and no new account.

```gherkin
Then the account should not be added, with "Sorry, a user with this login already exists."
Then the account should not be added, with "The two given passwords are not identical"
And the account should not be added, with "User addition failed"
Then the account should not be added, with "already exists"
* the account should not be added, with "not identical"
```

Pattern: `/^the account should not be added, with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-account-should-not-be-added-with

### Then the access rule for "private:*" and "@user" should be "Upload"

The access rules of the wiki (the table of "Access Control List Management") give a group or a user this right on a page or a namespace: None, Read, Edit, Create, Upload or Delete. Read only: nothing is changed.

```gherkin
Then the access rule for "private:*" and "@user" should be "Upload"
Then the access rule for "private:*" and "@ALL" should be "None"
And the access rule for "*" and "@ALL" should be "Read"
Then the access rule for "*" and "@user" should be "Upload"
* the access rule for "private:*" and "@user" should be "Upload"
```

Pattern: `/^the access rule for "([^"]*)" and "([^"]*)" should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-access-rule-for-and-should-be

### Then the setting "title" should be "Webship test wiki"

A setting of "Configuration Settings" (by its key, as "title" or "superuser") holds this value. Read only.

```gherkin
Then the setting "title" should be "Webship test wiki"
Then the setting "superuser" should be "@admin"
And the setting "lang" should be "en"
Then the setting "license" should be "cc-by-sa"
* the setting "title" should be "Webship test wiki"
```

Pattern: `/^the setting "([^"]*)" should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-setting-should-be

### Then the wiki should show the error "Action unknown: debug"

The wiki shows a message of this kind (error, success, info, notice) that contains the text: the messages above the page, as after an unknown action or on the system check.

```gherkin
Then the wiki should show the error "Action unknown: debug"
Then the wiki should show the success "Debugging support is disabled"
And the wiki should show the info "You are part of the groups admin, user"
Then the wiki should show the error "Action unknown: nosuchaction"
* the wiki should show the success "Changelog is writable"
```

Pattern: `/^the wiki should show the (error|success|info|notice) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-wiki-should-show-the-error

### Then the wiki should show no error

The wiki shows no error message at all.

```gherkin
Then the wiki should show no error
And the wiki should show no error
Then the wiki should show no error
* the wiki should show no error
Then the wiki should show no error
```

Pattern: `/^the wiki should show no error$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-wiki-should-show-no-error

### Then the wiki should not serve "/data/pages/start.txt"

The web server refuses to serve a file of the wiki's own folders (its data or its configuration): it answers 403 or 404, never the file.

```gherkin
Then the wiki should not serve "/data/pages/start.txt"
Then the wiki should not serve "/conf/users.auth.php"
And the wiki should not serve "/conf/local.php"
Then the wiki should not serve "/data/pages/private/plans.txt"
* the wiki should not serve "/conf/acl.auth.php"
```

Pattern: `/^the wiki should not serve "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-wiki-should-not-serve

### Then the media file "projects:no-such-file.png" should not be found

A media file the wiki does not have answers "Not Found" (404), as its fetcher says.

```gherkin
Then the media file "projects:no-such-file.png" should not be found
Then the media file "sandbox:gone.png" should not be found
And the media file "wiki:nothing.svg" should not be found
Then the media file "no-such-file.pdf" should not be found
* the media file "projects:old-diagram.png" should not be found
```

Pattern: `/^the media file "([^"]*)" should not be found$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-media-file-should-not-be-found

### When I edit the page "sandbox:note"

Open the editor of a page (by its id): "Edit this page", or "Create this page" for a missing one. The page is noted first, so the end of the scenario puts it back. It asserts nothing: a refusal is read with its own step.

```gherkin
When I edit the page "sandbox:note"
When we edit the page "sandbox:draft"
And I edit the page "projects:alpha"
When I edit the page "start"
When edit the page "sandbox:sections"
```

Pattern: `/^(I |we )*edit the page "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-edit-the-page

### When I edit the section "Second"

Open the editor of one section of the page shown, by its heading (the section's own "Edit" button).

```gherkin
When I edit the section "Second"
When we edit the section "Schedule"
And I edit the section "First"
When I edit the section "Team"
When edit the section "Second"
```

Pattern: `/^(I |we )*edit the section "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-edit-the-section

### When I set the wikitext to "A short note."

Replace the whole text of the editor with this wikitext (a doc string, or a short text in the step).

```gherkin
When I set the wikitext to "A short note."
When we set the wikitext to "====== Note ======"
And I set the wikitext to "Buy wow gold here"
When I set the wikitext to ""
When set the wikitext to "Two, changed."
```

Pattern: `/^(I |we )*set the wikitext to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-set-the-wikitext-to

### When I set the wikitext to:

Replace the whole text of the editor with the doc string below the step.

```gherkin
When I set the wikitext to:
When we set the wikitext to:
And I set the wikitext to:
Given I set the wikitext to:
* we set the wikitext to:
```

Pattern: `/^(I |we )*set the wikitext to:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-set-the-wikitext-to-2

### When I add the wikitext "One more line."

Add a line of wikitext at the end of the editor's text.

```gherkin
When I add the wikitext "One more line."
When we add the wikitext "  * a list item"
And I add the wikitext "===== Notes ====="
When I add the wikitext "word"
When add the wikitext "[[projects:alpha]]"
```

Pattern: `/^(I |we )*add the wikitext "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-add-the-wikitext

### When I select "word" in the editor

Select a piece of the editor's text (its last occurrence), as a person does before pressing a toolbar button.

```gherkin
When I select "word" in the editor
When we select "Note" in the editor
And I select "first line" in the editor
When I select "summer" in the editor
When select "item" in the editor
```

Pattern: `/^(I |we )*select "([^"]*)" in the editor$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-select-in-the-editor

### When I press the "Bold Text" button of the toolbar

Press a button of the editor's toolbar by its name (its tooltip without the access key): "Bold Text", "Italic Text", "Underlined Text", "Monospaced Text", "Strike-through Text", "Unordered List Item", "Horizontal Rule" …

```gherkin
When I press the "Bold Text" button of the toolbar
When we press the "Italic Text" button of the toolbar
And I press the "Monospaced Text" button of the toolbar
When I press the "Horizontal Rule" button of the toolbar
When press the "Strike-through Text" button of the toolbar
```

Pattern: `/^(I |we )*press the "([^"]*)" button of the toolbar$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-press-the-button-of-the-toolbar

### Then the wikitext should contain "**word**"

The editor's text is exactly this, or contains it.

```gherkin
Then the wikitext should contain "**word**"
Then the wikitext should be "A short note."
And the wikitext should contain "//Note//"
Then the wikitext should not contain "**word**"
* the wikitext should contain "===== Second ====="
```

Pattern: `/^the wikitext should( not)* (be|contain) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-wikitext-should-contain

### When I preview the page

Show the preview of the editor's text (the "Preview" button); the editor stays open below it.

```gherkin
When I preview the page
When we preview the page
And I preview the page
Then I preview the page
When preview the page
```

Pattern: `/^(I |we )*preview the page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-preview-the-page

### Then the preview should show "A first line."

The preview shows this text, or does not.

```gherkin
Then the preview should show "A first line."
Then the preview should not show "**word**"
And the preview should show "word"
Then the preview should show "Note"
* the preview should not show "wow gold"
```

Pattern: `/^the preview should( not)* show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-preview-should-show

### When I save the page with the summary "First note"

Save the editor's text, ticking "Minor Changes" or not and with an edit summary or none (the wiki's own summary for a new page is "created").

```gherkin
When I save the page with the summary "First note"
When I save the page as a minor edit with the summary "Fixed a typo"
And we save the page
When I save the page as a minor edit
When save the page with the summary "Removed the note"
```

Pattern: `/^(I |we )*save the page( as a minor edit)?(?: with the summary "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-save-the-page-with-the-summary

### When I cancel the edit

Leave the editor with its "Cancel" button: nothing is saved and the page's lock goes.

```gherkin
When I cancel the edit
When we cancel the edit
And I cancel the edit
Then I cancel the edit
When cancel the edit
```

Pattern: `/^(I |we )*cancel the edit$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-cancel-the-edit

### Then the edit should be saved

The edit was saved: the editor is closed, the wiki shows the page, and no error.

```gherkin
Then the edit should be saved
Then the page should be created
And the edit should be saved
Then the page should be created
* the edit should be saved
```

Pattern: `/^the (edit should be saved|page should be created)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-edit-should-be-saved

### Then the edit should be refused with "blocked text (spam)"

The wiki refused the edit and kept the editor open with the text: it shows this error (blocked text, for one).

```gherkin
Then the edit should be refused with "blocked text (spam)"
Then the edit should be refused with "Your change was not saved"
And the edit should be refused with "blocked text"
Then the edit should be refused with "not saved"
* the edit should be refused with "spam"
```

Pattern: `/^the edit should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-edit-should-be-refused-with

### Given another account is editing the page "sandbox:note"

Another account (the manager) opens the editor of a page and keeps it open until the scenario ends: the wiki locks the page for it.

```gherkin
Given another account is editing the page "sandbox:note"
Given another account is editing the page "sandbox:locked"
And another account is editing the page "sandbox:note"
When another account is editing the page "sandbox:shared"
* another account is editing the page "sandbox:note"
```

Pattern: `/^another account is editing the page "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/given-another-account-is-editing-the-page

### Then the page should be locked by "administrator"

The page is locked: opening its editor shows "Page locked", the account that holds the lock, and no editor.

```gherkin
Then the page should be locked by "administrator"
Then the page should be locked by "editor"
And the page should be locked by "administrator"
Then the page should be locked by "administrator"
* the page should be locked by "editor"
```

Pattern: `/^the page should be locked by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-page-should-be-locked-by

### Given the page "sandbox:note" has the text "A note of the test suite."

Set up a page with a text, saved by the manager account in a browser of its own (with a summary or none). The page is noted first and put back when the scenario ends.

```gherkin
Given the page "sandbox:note" has the text "A note of the test suite."
Given the page "sandbox:history" has the text "First version." with the summary "First version"
And the page "sandbox:history" has the text "Second version." with the summary "Second version"
Given the page "sandbox:sections" has the text "====== Sections ======"
* the page "sandbox:note" has the text "Changed." with the summary "Changed"
```

Pattern: `/^the page "([^"]*)" has the text "([^"]*)"(?: with the summary "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/given-the-page-has-the-text

### Given the page "sandbox:sections" has the text:

Set up a page with the text of the doc string below the step, saved by the manager account.

```gherkin
Given the page "sandbox:sections" has the text:
Given the page "sandbox:note" has the text:
And the page "sandbox:history" has the text:
Given the page "sandbox:toc" has the text:
* the page "sandbox:note" has the text:
```

Pattern: `/^the page "([^"]*)" has the text:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/given-the-page-has-the-text-2

### Given the page "sandbox:note" does not exist

Make sure a page has no text (the manager deletes it if it has); it is put back when the scenario ends.

```gherkin
Given the page "sandbox:note" does not exist
Given the page "sandbox:new" does not exist
And the page "sandbox:history" does not exist
Given the page "sandbox:sections" does not exist
* the page "sandbox:draft" does not exist
```

Pattern: `/^the page "([^"]*)" does not exist$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/given-the-page-does-not-exist

### When I type "alph" in the search box

Type into the search box of the wiki's header, key by key as a person does; the step waits until the suggestions have come back (or none).

```gherkin
When I type "alph" in the search box
When we type "proj" in the search box
And I type "beta" in the search box
When I type "syntax" in the search box
When type "nothing-is-called-this" in the search box
```

Pattern: `/^(I |we )*type "([^"]*)" in the search box$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-type-in-the-search-box

### Then the search suggestions should list "alpha (projects)"

The suggestions under the search box list a page (as the wiki shows it: "alpha (projects)"), or do not.

```gherkin
Then the search suggestions should list "alpha (projects)"
Then the search suggestions should not list "plans (private)"
And the search suggestions should list "beta (projects)"
Then the search suggestions should list "syntax (wiki)"
* the search suggestions should not list "alpha (projects)"
```

Pattern: `/^the search suggestions should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-search-suggestions-should-list

### When I search for "schedule"

Search the wiki for words (its search results page).

```gherkin
When I search for "schedule"
When we search for "alpha"
And I search for "Project Beta"
When I search for "next year"
When search for "nothing-is-called-this"
```

Pattern: `/^(I |we )*search for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-search-for

### Then the search results should list the page "projects:alpha"

The search results list a page (by its id), among the matching page names or the full text hits, or do not.

```gherkin
Then the search results should list the page "projects:alpha"
Then the search results should not list the page "private:plans"
And the search results should list the page "projects:beta"
Then the search results should list the page "start"
* the search results should not list the page "projects:alpha"
```

Pattern: `/^the search results should( not)* list the page "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-search-results-should-list-the-page

### Then the search result "projects:alpha" should mention "The work starts in summer"

The full text hit of a page shows this piece of its text.

```gherkin
Then the search result "projects:alpha" should mention "The work starts in summer"
Then the search result "projects:beta" should mention "follows Project Alpha"
And the search result "projects:alpha" should mention "Schedule"
Then the search result "start" should mention "test site"
* the search result "projects:alpha" should mention "first project"
```

Pattern: `/^the search result "([^"]*)" should mention "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-search-result-should-mention

### When I open the sitemap

Open the sitemap of the wiki (its index of namespaces and pages).

```gherkin
When I open the sitemap
When we open the sitemap
And I open the sitemap
Given I open the sitemap
* we open the sitemap
```

Pattern: `/^(?:I|we) open the sitemap$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-open-the-sitemap

### When I open the namespace "projects" in the sitemap

Open a namespace of the sitemap (click it); the step waits until its pages have come in.

```gherkin
When I open the namespace "projects" in the sitemap
When we open the namespace "wiki" in the sitemap
And I open the namespace "private" in the sitemap
When I open the namespace "playground" in the sitemap
When open the namespace "projects" in the sitemap
```

Pattern: `/^(I |we )*open the namespace "([^"]*)" in the sitemap$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-open-the-namespace-in-the-sitemap

### Then the sitemap should list the page "projects:alpha"

The sitemap lists a page or a namespace (by its id), or does not.

```gherkin
Then the sitemap should list the page "projects:alpha"
Then the sitemap should list the namespace "projects"
And the sitemap should not list the page "private:plans"
Then the sitemap should list the page "start"
* the sitemap should list the namespace "private"
```

Pattern: `/^the sitemap should( not)* list the (page|namespace) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-sitemap-should-list-the-page

### When I open the history of the page "projects:alpha"

Open the old revisions (the history) of a page.

```gherkin
When I open the history of the page "projects:alpha"
When we open the history of the page "sandbox:history"
And I open the history of the page "start"
When I open the history of the page "sandbox:note"
When open the history of the page "projects:beta"
```

Pattern: `/^(I |we )*open the history of the page "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-open-the-history-of-the-page

### Then the history should list the revision "Added the schedule"

The history lists a revision with this summary (and by this account), or does not.

```gherkin
Then the history should list the revision "Added the schedule"
Then the history should list the revision "First draft" by "editor"
And the history should not list the revision "Spam"
Then the history should list the revision "Moved the start and added the team" by "administrator"
* the history should list the revision "First note" by "editor"
```

Pattern: `/^the history should( not)* list the revision "([^"]*)"(?: by "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-history-should-list-the-revision

### Then the history should list 3 revisions

The history lists this many revisions (the current one among them).

```gherkin
Then the history should list 3 revisions
Then the history should list 1 revision
And the history should list 2 revisions
Then the history should list 3 revisions
* the history should list 2 revisions
```

Pattern: `/^the history should list (\d+) revisions?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-history-should-list-3-revisions

### Then the newest revision should be "Only version"

The newest revision of the history (the current text) is the one with this summary: what a scenario saved last, or what it did not replace (a save with no change makes no revision).

```gherkin
Then the newest revision should be "Only version"
Then the newest revision should be "Moved the start and added the team"
And the newest revision should be "Fixed a typo"
Then the newest revision should be "Second version"
* the newest revision should be "First note"
```

Pattern: `/^the newest revision should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-newest-revision-should-be

### Then the revision "Fixed a typo" should be a minor change

The revision with this summary is marked as a minor change in the history, or is not.

```gherkin
Then the revision "Fixed a typo" should be a minor change
Then the revision "First note" should not be a minor change
And the revision "Fixed a typo" should be a minor change
Then the revision "Added the schedule" should not be a minor change
* the revision "Second version" should be a minor change
```

Pattern: `/^the revision "([^"]*)" should( not)* be a minor change$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-revision-should-be-a-minor-change

### When I compare the revisions "First draft" and "Added the schedule"

Compare two revisions of the history, by their summaries: tick both, then "Show differences between selected revisions".

```gherkin
When I compare the revisions "First draft" and "Added the schedule"
When we compare the revisions "Added the schedule" and "Moved the start and added the team"
And I compare the revisions "First version" and "Second version"
When I compare the revisions "First draft" and "Moved the start and added the team"
When compare the revisions "First note" and "Fixed a typo"
```

Pattern: `/^(I |we )*compare the revisions "([^"]*)" and "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-compare-the-revisions-and

### When I compare the revision "First draft" with the current one

Compare a revision (by its summary) with the current text: its "Show differences to current revisions" link.

```gherkin
When I compare the revision "First draft" with the current one
When we compare the revision "Added the schedule" with the current one
And I compare the revision "First version" with the current one
When I compare the revision "First note" with the current one
When compare the revision "First draft" with the current one
```

Pattern: `/^(I |we )*compare the revision "([^"]*)" with the current one$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-compare-the-revision-with-the-current-one

### When I show the differences inline

Switch the comparison between side by side and inline (the "View differences" choice).

```gherkin
When I show the differences inline
When I show the differences side by side
And we show the differences inline
When we show the differences side by side
* I show the differences inline
```

Pattern: `/^(?:I|we) show the differences (inline|side by side)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-show-the-differences-inline

### Then the changes should show "The work starts in spring." added

The comparison shows this line added or removed (a whole line, or a piece of it).

```gherkin
Then the changes should show "The work starts in spring." added
Then the changes should show "The work starts in spring." removed
And the changes should show "===== Schedule =====" added
Then the changes should show "Second version." added
* the changes should show "First version." removed
```

Pattern: `/^the changes should show "([^"]*)" (added|removed)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-changes-should-show-added

### Then the comparison should be between "First draft" and "Added the schedule"

The comparison names these two revisions (by their summaries) at the head of its two sides.

```gherkin
Then the comparison should be between "First draft" and "Added the schedule"
Then the comparison should be between "Added the schedule" and "Moved the start and added the team"
And the comparison should be between "First version" and "Second version"
Then the comparison should be between "First draft" and "Moved the start and added the team"
* the comparison should be between "First note" and "Fixed a typo"
```

Pattern: `/^the comparison should be between "([^"]*)" and "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-comparison-should-be-between-and

### When I open the revision "First draft"

Open an old revision of the page, by its summary in the history.

```gherkin
When I open the revision "First draft"
When we open the revision "Added the schedule"
And I open the revision "First version"
When I open the revision "First note"
When open the revision "First draft"
```

Pattern: `/^(I |we )*open the revision "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-open-the-revision

### Then I should see an old revision of the page

The page shows an old revision: the wiki says "This is an old revision of the document!".

```gherkin
Then I should see an old revision of the page
Then we should see an old revision of the page
And I should see an old revision of the page
Then I should not see an old revision of the page
* we should not see an old revision of the page
```

Pattern: `/^(?:I|we) should( not)* see an old revision of the page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-i-should-see-an-old-revision-of-the-page

### When I restore this revision

Restore the old revision shown (the "Restore" page tool), accepting the wiki's question "Really restore this version?": it becomes the current text, a new revision. The page is noted first and put back when the scenario ends.

```gherkin
When I restore this revision
When we restore this revision
And I restore this revision
Then I restore this revision
* we restore this revision
```

Pattern: `/^(?:I|we) restore this revision$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-restore-this-revision

### When I open the recent changes

Open the recent changes of the wiki, of pages, of media files or of both (the default).

```gherkin
When I open the recent changes
When I open the recent changes of pages
And we open the recent changes of media files
When I open the recent changes of pages and media files
When open the recent changes
```

Pattern: `/^(I |we )*open the recent changes(?: of (pages|media files|pages and media files))?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-open-the-recent-changes

### Then the recent changes should show a change to "sandbox:note"

The recent changes list a change of this page or media file (by its id), with this summary and by this account if given, or do not.

```gherkin
Then the recent changes should show a change to "sandbox:note"
Then the recent changes should show a change to "sandbox:note" with the summary "First note" by "editor"
And the recent changes should not show a change to "private:plans"
Then the recent changes should show a change to "sandbox:upload-test.png" by "editor"
* the recent changes should show a change to "projects:alpha" with the summary "Moved the start and added the team"
```

Pattern: `/^the recent changes should( not)* show a change to "([^"]*)"(?: with the summary "([^"]*)")?(?: by "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-recent-changes-should-show-a-change-to

### When I open the media manager at the namespace "projects"

Open the media manager, at a namespace ("" for the root) or at the root.

```gherkin
When I open the media manager at the namespace "projects"
When I open the media manager
And we open the media manager at the namespace "sandbox"
When I open the media manager at the namespace "wiki"
When open the media manager at the namespace "projects"
```

Pattern: `/^(I |we )*open the media manager(?: at the namespace "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-open-the-media-manager-at-the-namespace

### When I upload the file "upload-test.png" to the namespace "sandbox"

Upload a file (of the fixtures folder, worldParameters.fixtures, or a path) to a namespace with the media manager's Upload tab, under its own name or another; the step waits until the uploader says how it went. A file uploaded is deleted again when the scenario ends.

```gherkin
When I upload the file "upload-test.png" to the namespace "sandbox"
When I upload the file "upload-test.png" to the namespace "sandbox" as "diagram-copy.png"
And we upload the file "not-allowed.exe" to the namespace "sandbox"
When I upload the file "upload-test.png" to the namespace "projects" as "diagram.png"
When upload the file "upload-test.png" to the namespace "sandbox"
```

Pattern: `/^(I |we )*upload the file "([^"]*)" to the namespace "([^"]*)"(?: as "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-upload-the-file-to-the-namespace

### Then the upload should succeed

The last upload went through: the uploader marks the file done.

```gherkin
Then the upload should succeed
And the upload should succeed
Then the upload should succeed
* the upload should succeed
Then the upload should succeed
```

Pattern: `/^the upload should succeed$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-upload-should-succeed

### Then the upload should be refused with "File already exists. Nothing done."

The last upload was refused, with this message of the uploader.

```gherkin
Then the upload should be refused with "File already exists. Nothing done."
Then the upload should be refused with "This file extension is forbidden!"
And the upload should be refused with "already exists"
Then the upload should be refused with "Upload denied"
* the upload should be refused with "forbidden"
```

Pattern: `/^the upload should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-upload-should-be-refused-with

### Then the namespace "sandbox" should list the file "upload-test.png"

The media manager's list of a namespace shows this file, or does not.

```gherkin
Then the namespace "sandbox" should list the file "upload-test.png"
Then the namespace "projects" should list the file "diagram.png"
And the namespace "sandbox" should not list the file "not-allowed.exe"
Then the namespace "wiki" should list the file "logo.png"
* the namespace "sandbox" should not list the file "upload-test.png"
```

Pattern: `/^the namespace "([^"]*)" should( not)* list the file "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-namespace-should-list-the-file

### When I open the media file "projects:diagram.png"

Open the details of a media file (by its id, with its namespace) in the media manager.

```gherkin
When I open the media file "projects:diagram.png"
When we open the media file "sandbox:upload-test.png"
And I open the media file "wiki:logo.png"
When I open the media file "projects:diagram.png"
When open the media file "sandbox:upload-test.png"
```

Pattern: `/^(I |we )*open the media file "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-open-the-media-file

### Then the media file should show "Width" as "128"

The details of the media file show this value for a field (Filename, Format, Size, Width, Height, Date).

```gherkin
Then the media file should show "Width" as "128"
Then the media file should show "Format" as "PNG"
And the media file should show "Filename" as "diagram.png"
Then the media file should show "Height" as "48"
* the media file should show "Width" as "64"
```

Pattern: `/^the media file should show "([^"]*)" as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-media-file-should-show-as

### Then the media file should offer "Delete"

The details of the media file offer to delete it, or do not (deleting needs the Delete right, 16).

```gherkin
Then the media file should offer "Delete"
Then the media file should not offer "Delete"
And the media file should offer "Upload new version"
Then the media file should not offer "Upload new version"
* the media file should offer "Delete"
```

Pattern: `/^the media file should( not)* offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-media-file-should-offer

### When I delete the media file

Delete the media file shown, confirming the wiki's question; the step waits for its message.

```gherkin
When I delete the media file
When we delete the media file
And I delete the media file
Then I delete the media file
* we delete the media file
```

Pattern: `/^(?:I|we) delete the media file$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-delete-the-media-file

### Then the media manager should not offer the upload to the namespace "projects"

The media manager's Upload tab at a namespace offers the uploader to the account, or does not (it needs the Upload right, 8).

```gherkin
Then the media manager should not offer the upload to the namespace "projects"
Then the media manager should offer the upload to the namespace "sandbox"
And the media manager should offer the upload to the namespace "projects"
Then the media manager should not offer the upload to the namespace "sandbox"
* the media manager should offer the upload to the namespace "sandbox"
```

Pattern: `/^the media manager should( not)* offer the upload to the namespace "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-media-manager-should-not-offer-the-upload-to-the-namespace

### When I open the page "projects:alpha"

Open a page of the wiki by its id (with its namespaces, as "projects:alpha"), and wait until it has settled.

```gherkin
When I open the page "projects:alpha"
Given I am on the page "start"
When we open the page "projects:start"
And we are on the page "wiki:syntax"
When I open the page "private:plans"
```

Pattern: `/^(?:I open|we open|I am on|we are on) the page "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-open-the-page

### When I open the page "start" with the action "check"

Open a page with an action of the wiki (show, edit, revisions, backlink, recent, index, check, and the like), as a person does who types the address.

```gherkin
When I open the page "start" with the action "check"
When I open the page "start" with the action "debug"
And we open the page "projects:alpha" with the action "backlink"
When I open the page "start" with the action "nosuchaction"
When open the page "projects:beta" with the action "revisions"
```

Pattern: `/^(I |we )*open the page "([^"]*)" with the action "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-open-the-page-with-the-action

### Then I should see the page "projects:alpha"

The page shown is this one: the wiki names its id on the page (or in the title).

```gherkin
Then I should see the page "projects:alpha"
Then we should see the page "start"
And I should see the page "projects:beta"
Then I should see the page "sandbox:note"
* we should see the page "wiki:syntax"
```

Pattern: `/^(I |we )*should see the page "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-i-should-see-the-page

### Then the page heading should be "Project Alpha"

The first heading of the page reads this.

```gherkin
Then the page heading should be "Project Alpha"
Then the page heading should be "Welcome to the Webship test wiki"
And the page heading should be "Projects"
Then the page heading should be "Plans"
* the page heading should be "Project Beta"
```

Pattern: `/^the page heading should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-page-heading-should-be

### Then the page text should contain "The work starts in summer."

The text of the page (its content, not the wiki's frame) contains this, or does not.

```gherkin
Then the page text should contain "The work starts in summer."
Then the page text should not contain "The work starts in spring."
And the page text should contain "Project Alpha is the first project of the team."
Then the page text should contain "This topic does not exist yet"
* the page text should not contain "The plans for next year"
```

Pattern: `/^the page text should( not)* contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-page-text-should-contain

### Then the page should have the section "Schedule"

The page has a section with this heading, or none.

```gherkin
Then the page should have the section "Schedule"
Then the page should not have the section "Budget"
And the page should have the section "Team"
Then the page should have the section "Projects"
* the page should not have the section "Schedule"
```

Pattern: `/^the page should( not)* have the section "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-page-should-have-the-section

### Then the table of contents should list "Schedule"

The table of contents of the page lists this heading, or does not (the wiki shows one for three headings or more).

```gherkin
Then the table of contents should list "Schedule"
Then the table of contents should not list "Budget"
And the table of contents should list "Contact"
Then the table of contents should list "Help"
* the table of contents should list "Projects"
```

Pattern: `/^the table of contents should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-table-of-contents-should-list

### When I follow "Schedule" in the table of contents

Follow an entry of the table of contents; the page then shows that section.

```gherkin
When I follow "Schedule" in the table of contents
When we follow "Team" in the table of contents
And I follow "Contact" in the table of contents
When I follow "Help" in the table of contents
When follow "Projects" in the table of contents
```

Pattern: `/^(I |we )*follow "([^"]*)" in the table of contents$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-follow-in-the-table-of-contents

### Then I should be at the section "Schedule"

The address of the page is at this section (its anchor), as after following the table of contents or saving a section.

```gherkin
Then I should be at the section "Schedule"
Then we should be at the section "Team"
And I should be at the section "Second"
Then I should be at the section "Contact"
* we should be at the section "Help"
```

Pattern: `/^(?:I|we) should be at the section "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-i-should-be-at-the-section

### Then the page should link to the page "projects:beta"

The page links to another page of the wiki (by its id): an existing page, or a missing one (the wiki marks it).

```gherkin
Then the page should link to the page "projects:beta"
Then the page should link to the missing page "projects:gamma"
And the page should not link to the page "private:plans"
Then the page should link to the page "wiki:syntax"
* the page should link to the page "projects:start"
```

Pattern: `/^the page should( not)* link to the (page|missing page) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-page-should-link-to-the-page

### When I follow the link to the page "projects:beta"

Follow the link of the page's text to another page of the wiki, by its id.

```gherkin
When I follow the link to the page "projects:beta"
When we follow the link to the page "projects:alpha"
And I follow the link to the page "wiki:syntax"
When I follow the link to the page "projects:start"
When follow the link to the page "projects:alpha"
```

Pattern: `/^(I |we )*follow the link to the page "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-follow-the-link-to-the-page

### Then the page should be in the namespace "projects"

The page shown lives in this namespace (the part of its id before the last colon; "" for the root).

```gherkin
Then the page should be in the namespace "projects"
Then the page should be in the namespace ""
And the page should be in the namespace "wiki"
Then the page should be in the namespace "private"
* the page should be in the namespace "projects"
```

Pattern: `/^the page should be in the namespace "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-page-should-be-in-the-namespace

### Then the page should not exist yet

The page shown does not exist: the wiki says so (it never did, or it was deleted) and offers to create it.

```gherkin
Then the page should not exist yet
Then the page should not exist anymore
And the page should not exist yet
Then the page should not exist anymore
* the page should not exist yet
```

Pattern: `/^the page should not exist (yet|anymore)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-page-should-not-exist-yet

### Then the page tools should offer "Edit this page"

The page tools (beside the page) offer this action, or do not: "Edit this page", "Create this page", "Show pagesource", "Old revisions", "Backlinks", "Restore", "Show page".

```gherkin
Then the page tools should offer "Edit this page"
Then the page tools should not offer "Edit this page"
And the page tools should offer "Show pagesource"
Then the page tools should offer "Create this page"
* the page tools should offer "Old revisions"
```

Pattern: `/^the page tools should( not)* offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-page-tools-should-offer

### Then the page should be last modified by "editor"

The page's footer names the account that last changed it.

```gherkin
Then the page should be last modified by "editor"
Then the page should be last modified by "administrator"
And the page should be last modified by "editor"
Then the page should be last modified by "administrator"
* the page should be last modified by "editor"
```

Pattern: `/^the page should be last modified by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-page-should-be-last-modified-by

### Then I should be refused access to the page "private:plans"

The access rules refuse the page to the account (or the visitor): the wiki says "Permission Denied" and shows none of the page's text.

```gherkin
Then I should be refused access to the page "private:plans"
Then we should be refused access to the page "private:plans"
And I should be refused access to the page "private:plans"
Then I should not be refused access to the page "private:plans"
* we should not be refused access to the page "projects:alpha"
```

Pattern: `/^(?:I|we) should( not)* be refused access to the page "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-i-should-be-refused-access-to-the-page

### Then the page "projects:alpha" should be read only

The account may read the page but not change it: its editor opens read only ("This page is read only").

```gherkin
Then the page "projects:alpha" should be read only
Then the page "start" should be read only
And the page "projects:beta" should be read only
Then the page "start" should not be read only
* the page "projects:alpha" should not be read only
```

Pattern: `/^the page "([^"]*)" should( not)* be read only$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-page-should-be-read-only

### Given I am a logged in user with the "administrator" user

Log in with an account of the users registry in cucumber.js (`worldParameters.users`), by its handle, and make sure the session is that account's. The first time in a run the account goes through the login form; after that its session is put back.

```gherkin
Given I am a logged in user with the "administrator" user
Given I am a logged in user with the "editor" user
Given we are a logged in user with the "reader" user
And I am a logged in user with the "editor" user
When I am a logged in user with the "reader" user
```

Pattern: `/^(I am|we are) a logged in user with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/given-i-am-a-logged-in-user-with-the-user

### When I log in with the "editor" user

Log in through the form with the user name and the password of an account of the users registry, and assert nothing: the step to use when the scenario is about the login itself.

```gherkin
When I log in with the "editor" user
When I log in with the "reader" user
When we log in with the "administrator" user
And I log in with the "editor" user
When log in with the "reader" user
```

Pattern: `/^(I |we )*log in with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-log-in-with-the-user

### When I log in as "editor" with the password "not-the-right-password"

Fill in the login form with a user name and a password as typed in the step, and send it. It asserts nothing.

```gherkin
When I log in as "editor" with the password "not-the-right-password"
When I log in as "nobody" with the password "whatever"
When we log in as "reader" with the password "wrong"
And I log in as "reader" with the password "x"
When log in as "editor" with the password "wrong-password"
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-log-in-as-with-the-password

### Given I am not logged in

Forget the browser's session: a visitor.

```gherkin
Given I am not logged in
Given we are not logged in
And I am not logged in
When I am not logged in
Given I am not logged in
```

Pattern: `/^(I am|we are) not logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/given-i-am-not-logged-in

### Then I should be logged in with the "editor" user

The page is logged in as this account of the users registry: the user tools name it.

```gherkin
Then I should be logged in with the "editor" user
Then I should be logged in with the "administrator" user
And we should be logged in with the "reader" user
Then we should be logged in with the "editor" user
And I should be logged in with the "reader" user
```

Pattern: `/^(I|we) should be logged in with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-i-should-be-logged-in-with-the-user

### When I log out of the wiki

Log out with the "Log Out" link of the user tools; the step waits until the wiki shows its login page.

```gherkin
When I log out of the wiki
And I log out of the wiki
When we log out of the wiki
Then I log out of the wiki
* we log out of the wiki
```

Pattern: `/^(?:I|we) log out of the wiki$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-log-out-of-the-wiki

### Then I should not be logged in

The browser is logged out: the user tools offer "Log In" and name nobody.

```gherkin
Then I should not be logged in
And I should not be logged in
Then we should not be logged in
And we should not be logged in
* I should not be logged in
```

Pattern: `/^(?:I|we) should not be logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-i-should-not-be-logged-in

### Then the login should be refused with "Sorry, username or password was wrong."

The login form refused the user name and password it was sent: the wiki says why, the form is still there and the page names nobody.

```gherkin
Then the login should be refused with "Sorry, username or password was wrong."
Then the login should be refused with "username or password was wrong"
And the login should be refused with "Sorry, username or password was wrong."
Then the login should be refused with "was wrong"
* the login should be refused with "Sorry"
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-login-should-be-refused-with

### When I try to register the login "editor" with the name "Someone" and the e-mail "someone@example.com"

Fill in the registration form with a login, a full name and an e-mail address, and send it. Use it only with a login that is taken, or with a field the wiki refuses: suites never create accounts.

```gherkin
When I try to register the login "editor" with the name "Someone" and the e-mail "someone@example.com"
When I try to register the login "administrator" with the name "Another" and the e-mail "another@example.com"
And we try to register the login "reader" with the name "Reader Two" and the e-mail "reader2@example.org"
When I try to register the login "editor" with the name "" and the e-mail "someone@example.com"
When try to register the login "editor" with the name "Someone" and the e-mail "not-an-address"
```

Pattern: `/^(I |we )*try to register the login "([^"]*)" with the name "([^"]*)" and the e-mail "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-try-to-register-the-login-with-the-name-and-the-e-mail

### Then the registration should be refused with "Sorry, a user with this login already exists."

The registration form refused what it was sent: the wiki shows this error, and the form is still there.

```gherkin
Then the registration should be refused with "Sorry, a user with this login already exists."
Then the registration should be refused with "already exists"
And the registration should be refused with "The user could not be created."
Then the registration should be refused with "a user with this login"
* the registration should be refused with "could not be created"
```

Pattern: `/^the registration should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-registration-should-be-refused-with

### When I open my profile

Open the profile of the account the page is logged in as ("Update Profile").

```gherkin
When I open my profile
When we open our profile
And I open my profile
Given I open my profile
* we open our profile
```

Pattern: `/^(?:I open my|we open our) profile$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/when-i-open-my-profile

### Then my profile should show the name "Editor" and the e-mail "editor@example.com"

The profile form shows this full name and this e-mail address for the account.

```gherkin
Then my profile should show the name "Editor" and the e-mail "editor@example.com"
Then my profile should show the name "Reader" and the e-mail "reader@example.com"
And our profile should show the name "Administrator" and the e-mail "administrator@example.com"
Then our profile should show the name "Editor" and the e-mail "editor@example.com"
* my profile should show the name "Reader" and the e-mail "reader@example.com"
```

Pattern: `/^(?:my|our) profile should show the name "([^"]*)" and the e-mail "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-my-profile-should-show-the-name-and-the-e-mail

### Then the wiki should make no outside requests

No request of the browser went anywhere but the wiki's own address during the scenario (no font, script, update check or picture of another site).

```gherkin
Then the wiki should make no outside requests
And the wiki should make no outside requests
Then the wiki should make no outside requests
And the wiki should make no outside requests
* the wiki should make no outside requests
```

Pattern: `/^the wiki should make no outside requests$/`

Docs: https://webship.co/docs/webship-js/2.0.x/dokuwiki-step-definitions/then-the-wiki-should-make-no-outside-requests
