# @webship-js/mediawiki-steps

> Source: @webship-js/mediawiki-steps 2.0.3 (npm, MIT), https://github.com/webship/mediawiki-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I protect the page "Protection test page" so that only autoconfirmed users can edit it
- Then the page "Protection test page" should be protected so that only autoconfirmed users can edit it
- When I delete the page "Deletion test page" with the reason "A test of the deletion"
- When I restore the page "Deletion test page" with the reason "Deleted by mistake"
- Then the page "Deletion test page" should not exist
- When I block the account "reader" for "1 day" with the reason "A test of the block"
- When I unblock the account "reader" with the reason "The test is over"
- Then the account "reader" should be blocked
- When I edit the page "Editing test page"
- When I set the wikitext to:
- When I set the wikitext to "A page made in the source editor."
- When I add the wikitext "A line added at the end."
- When I preview the page
- Then the preview should show "A page made in the source editor."
- When I show my changes
- Then the changes should show "Second version of the page." added
- When I edit the page "Visual editor test page" in the visual editor
- When I type " Typed in the visual editor." in the visual editor
- Then the visual editor should be open
- When I save the page
- Then the edit should be saved
- When another account saves the page "Conflict test page" with the text "Changed by another account."
- Then I should see an edit conflict
- Then the edit conflict should keep my text "My own first line."
- Then editing the page "Protected test page" should be refused with "This page has been protected to prevent editing or other actions."
- When I upload the file "tests/fixtures/blue-square.png" as "Test square.png"
- Then the upload should be held back with the warning "This file is a duplicate of the following file"
- Then I should see the file "Test square.png"
- When I open the history of the page "History test page"
- Then the history should list the revision "First version"
- Then the history should list 2 revisions
- When I compare the revisions "First version" and "Second version"
- When I undo the revision "Second version"
- Given the page "Reading test page" has the text:
- Given the page "History test page" has the text "First version of the page." with the summary "First version"
- Given the page "Page made in the source editor" does not exist
- Given the page "Protected test page" is protected so that only autoconfirmed users can edit it
- Given the file "Test square.png" is uploaded from "tests/fixtures/blue-square.png"
- Given the account "reader" is not blocked
- When I open the page "Reading test page"
- Then I should see the page "Reading test page"
- Then the page text should contain "First version of the page."
- Then the page should have the section "Overview"
- Then the page should have these sections in order:
- Then the contents list should list "Overview"
- When I follow "Overview" in the contents list
- Then I should be at the section "Overview"
- Then the page should link to the page "Editing help"
- Then the page should link to the external site "https://example.org"
- When I follow the link to the page "Editing help"
- Then the reference "1" should read "Every page keeps its history."
- Then the page should be in the category "Test guides"
- When I follow the category "Test guides"
- Then the category should list the page "Reading test page"
- When I expand the category "Test guides" in the category tree
- Then the category tree should show "Editing guides" under "Test guides"
- When I open the talk page
- When I add the topic "A question about this page" with the text "Is this page complete?"
- Then the talk page should have the topic "A question about this page"
- Then the scripts of the page should all load
- When I type "Readi" in the search box
- Then the search suggestions should list "Reading test page"
- When I choose the suggestion "Reading test page"
- When I search for "readers"
- Then the search results should list the page "Reading test page"
- Then the search result "Reading test page" should mention "readers"
- Then the search should find 1 page
- Given I am a logged in user with the "editor" user
- When I log in as "editor" with the login form
- When I log in with the user name "No such account here" and the password "Wrong-password-1"
- Then the login should be refused with "Incorrect username or password entered. Please try again."
- When I log out
- Then I should be logged in as "editor"
- Then I should be logged in
- When I try to create the account "Never created account" with the password "Unique-pass-2026-x" and the confirmation "Unique-pass-2026-y"
- Then the account creation should be refused with "The passwords you entered do not match."
- When I watch the page
- Then I should be watching the page
- Then my watchlist should list the page "Reading test page"
- Then the recent changes should show a change to "Reading test page"
- When I open my preferences
- When I tick the preference "Mark all edits minor by default"
- When I save my preferences
- Then the preference "Mark all edits minor by default" should be ticked

Cucumber step definitions for MediaWiki, a plugin for webship-js (Playwright and Cucumber): reading a page with its contents list, sections, links, references and categories; the search box with its suggestions and the results page; the source editor (summary, minor edit, preview, changes, edit conflicts) and the visual editor; the history (compare, undo), talk pages, the category tree, the watchlist, recent changes and preferences; file uploads; protecting, deleting, restoring and blocking; login, logout and account creation refusals.

- Install: `npm install --save-dev @webship-js/mediawiki-steps`
- npm: https://www.npmjs.com/package/@webship-js/mediawiki-steps
- Source: https://github.com/webship/mediawiki-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/mediawiki-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (84)

### When I protect the page "Protection test page" so that only autoconfirmed users can edit it

Protect a page with its protection form (action=protect), as an administrator: who may edit it (and move it, which follows). "remove the protection" sets it back to all users.

```gherkin
When I protect the page "Protection test page" so that only autoconfirmed users can edit it
When I protect the page "Protection test page" so that only administrators can edit it
When I remove the protection of the page "Protection test page"
And we protect the page "Second test page" so that only administrators can edit it
When we remove the protection of the page "Second test page"
```

Pattern: `/^(?:(?:I|we) protect the page "([^"]*)" so that only (autoconfirmed users|administrators) can edit it|(?:I|we) remove the protection of the page "([^"]*)")$/`

### Then the page "Protection test page" should be protected so that only autoconfirmed users can edit it

Assert who may edit a page, as the wiki's API reports its protection.

```gherkin
Then the page "Protection test page" should be protected so that only autoconfirmed users can edit it
Then the page "Protection test page" should be protected so that only administrators can edit it
Then the page "Protection test page" should not be protected
And the page "Second test page" should be protected so that only administrators can edit it
And the page "Second test page" should not be protected
```

Pattern: `/^the page "([^"]*)" should (?:be protected so that only (autoconfirmed users|administrators) can edit it|(not) be protected)$/`

### When I delete the page "Deletion test page" with the reason "A test of the deletion"

Delete a page with its deletion form (action=delete), as an administrator, with a reason; the step waits for "Action complete".

```gherkin
When I delete the page "Deletion test page" with the reason "A test of the deletion"
When we delete the page "Second test page" with the reason "No longer needed"
And I delete the page "Deletion test page" with the reason "Duplicate"
When I delete the page "Talk:Deletion test page" with the reason "A test"
When we delete the page "Deletion test page" with the reason "Cleanup"
```

Pattern: `/^(I |we )*delete the page "([^"]*)" with the reason "([^"]*)"$/`

### When I restore the page "Deletion test page" with the reason "Deleted by mistake"

Restore a deleted page with every revision (Special:Undelete), as an administrator, with a reason.

```gherkin
When I restore the page "Deletion test page" with the reason "Deleted by mistake"
When we restore the page "Second test page" with the reason "Needed again"
And I restore the page "Deletion test page" with the reason "A test of the restore"
When I restore the page "Talk:Deletion test page" with the reason "A test"
When we restore the page "Deletion test page" with the reason "Back"
```

Pattern: `/^(I |we )*restore the page "([^"]*)" with the reason "([^"]*)"$/`

### Then the page "Deletion test page" should not exist

Assert that a page exists, or does not, as the wiki's API reports it.

```gherkin
Then the page "Deletion test page" should not exist
Then the page "Deletion test page" should exist
And the page "Second test page" should exist
Then the page "Page made in the source editor" should exist
And the page "Talk:Deletion test page" should not exist
```

Pattern: `/^the page "([^"]*)" should( not)* exist$/`

### When I block the account "reader" for "1 day" with the reason "A test of the block"

Block an account with the block form (Special:Block), as an administrator: on the whole site, for an expiry of the form's list ("2 hours", "1 day", "1 week", …), with a reason. The step clears "Block the last IP address used by this account" (an autoblock would block the address the suite runs from), and the block is lifted after the scenario.

```gherkin
When I block the account "reader" for "1 day" with the reason "A test of the block"
When we block the account "reader" for "2 hours" with the reason "Testing"
And I block the account "reader" for "1 week" with the reason "A test"
When I block the account "Reader" for "1 day" with the reason "A test of the block"
When we block the account "reader" for "3 days" with the reason "Testing the block list"
```

Pattern: `/^(I |we )*block the account "([^"]*)" for "([^"]*)" with the reason "([^"]*)"$/`

### When I unblock the account "reader" with the reason "The test is over"

Lift the block of an account with the unblock form (Special:Unblock), as an administrator, with a reason.

```gherkin
When I unblock the account "reader" with the reason "The test is over"
When we unblock the account "reader" with the reason "Done"
And I unblock the account "Reader" with the reason "A test of the unblock"
When I unblock the account "reader" with the reason "Blocked by mistake"
When we unblock the account "reader" with the reason "Testing"
```

Pattern: `/^(I |we )*unblock the account "([^"]*)" with the reason "([^"]*)"$/`

### Then the account "reader" should be blocked

Assert that an account is, or is not, blocked, as the wiki's API reports it.

```gherkin
Then the account "reader" should be blocked
Then the account "reader" should not be blocked
And the account "Reader" should be blocked
And the account "editor" should not be blocked
Then the account "reader" should be blocked
```

Pattern: `/^the account "([^"]*)" should( not)* be blocked$/`

### When I edit the page "Editing test page"

Open a page in the source editor (the "Edit source" tab, action=edit), as an account of the users registry or a visitor. The step waits for the editor's toolbar module and closes the visual editor's welcome dialog when it shows.

```gherkin
When I edit the page "Editing test page"
When we edit the page "Page made in the source editor"
And I edit the page "Conflict test page"
When I edit the page "Protected test page"
When I edit the page "Talk:Reading test page"
```

Pattern: `/^(I |we )*edit the page "([^"]*)"$/`

### When I set the wikitext to:

Replace the wikitext in the source editor.

```gherkin
When I set the wikitext to:
And I set the wikitext to:
When we set the wikitext to:
Then I set the wikitext to:
When I set the wikitext to:
```

Pattern: `/^(I |we )*set the wikitext to:$/`

### When I set the wikitext to "A page made in the source editor."

Replace the wikitext in the source editor with one line.

```gherkin
When I set the wikitext to "A page made in the source editor."
And I set the wikitext to "My own first line."
When we set the wikitext to "Changed words."
When I set the wikitext to "== A section ==\nIts text."
And we set the wikitext to "A line."
```

Pattern: `/^(I |we )*set the wikitext to "([^"]*)"$/`

### When I add the wikitext "A line added at the end."

Add a line at the end of the wikitext in the source editor.

```gherkin
When I add the wikitext "A line added at the end."
And I add the wikitext "[[Category:Test guides]]"
When we add the wikitext "== New section =="
When I add the wikitext "More words."
And we add the wikitext "[[Second test page]]"
```

Pattern: `/^(I |we )*add the wikitext "([^"]*)"$/`

### When I preview the page

Show the preview of the source editor ("Show preview"), and wait for it.

```gherkin
When I preview the page
When we preview the page
And I preview the page
Then I preview the page
When I preview the page
```

Pattern: `/^(I |we )*preview the page$/`

### Then the preview should show "A page made in the source editor."

Assert what the preview of the source editor shows (the rendered wikitext).

```gherkin
Then the preview should show "A page made in the source editor."
Then the preview should not show "Words to change."
And the preview should show "A section"
Then the preview should show "More words."
And the preview should not show "== A section =="
```

Pattern: `/^the preview should( not)* show "([^"]*)"$/`

### When I show my changes

Show the changes of the source editor against the saved page ("Show changes").

```gherkin
When I show my changes
When we show our changes
And I show my changes
Then I show my changes
When I show my changes
```

Pattern: `/^(I |we )*show (my|our) changes$/`

### Then the changes should show "Second version of the page." added

Assert a line of a comparison (the changes of the source editor, or two revisions compared from the history): a text added, or a text removed.

```gherkin
Then the changes should show "Second version of the page." added
Then the changes should show "First version of the page." removed
And the changes should show "A line added at the end." added
Then the changes should show "Words to change." removed
And the changes should show "My own first line." added
```

Pattern: `/^the changes should show "([^"]*)" (added|removed)$/`

### When I edit the page "Visual editor test page" in the visual editor

Open a page in the visual editor, as a person does with its "Edit" tab, and wait for the editor to be ready (its hook ve.activationComplete). The welcome dialog is closed when it shows.

```gherkin
When I edit the page "Visual editor test page" in the visual editor
When we edit the page "Editing test page" in the visual editor
And I edit the page "Reading test page" in the visual editor
When I edit the page "Second test page" in the visual editor
When I edit the page "Visual editor test page" in the visual editor
```

Pattern: `/^(I |we )*edit the page "([^"]*)" in the visual editor$/`

### When I type " Typed in the visual editor." in the visual editor

Type a text at the end of the page in the visual editor, as a person does.

```gherkin
When I type " Typed in the visual editor." in the visual editor
And I type "A new sentence." in the visual editor
When we type " More words." in the visual editor
When I type " The end." in the visual editor
And we type "A line." in the visual editor
```

Pattern: `/^(I |we )*type "([^"]*)" in the visual editor$/`

### Then the visual editor should be open

Assert that the visual editor is, or is not, open on the page.

```gherkin
Then the visual editor should be open
Then the visual editor should not be open
And the visual editor should be open
And the visual editor should not be open
Then the visual editor should be open
```

Pattern: `/^the visual editor should( not)* be open$/`

### When I save the page

Save the page from the editor that is open (the source editor or the visual editor), with an edit summary and as a minor edit when asked. The step waits for the wiki's answer: the saved page, or an edit conflict (assert it with "Then I should see an edit conflict").

```gherkin
When I save the page
When I save the page with the summary "First version"
When I save the page as a minor edit with the summary "A typo"
And we save the page as a minor edit
When we save the page with the summary "A sentence in the visual editor"
```

Pattern: `/^(I |we )*save the page( as a minor edit)?(?: with the summary "([^"]*)")?$/`

### Then the edit should be saved

Assert that the last save went through: the wiki answered with the page and says it was saved (or made, for a new page).

```gherkin
Then the edit should be saved
Then the page should be created
And the edit should be saved
And the page should be created
Then the edit should be saved
```

Pattern: `/^the (edit should be saved|page should be created)$/`

### When another account saves the page "Conflict test page" with the text "Changed by another account."

Change a page through the API as the administrator of the users registry, while the browser's editor is open on it: the next save of the browser meets an edit conflict when both changed the same lines. The browser's account must not be that administrator.

```gherkin
When another account saves the page "Conflict test page" with the text "Changed by another account."
And another account saves the page "Conflict test page" with the text "Their line."
When another account saves the page "Editing test page" with the text "Changed meanwhile."
When another account saves the page "Conflict test page" with the text "The first line, changed."
And another account saves the page "Editing test page" with the text "Another change."
```

Pattern: `/^another account saves the page "([^"]*)" with the text "([^"]*)"$/`

### Then I should see an edit conflict

Assert that the wiki answered the save with an edit conflict: the page "Edit conflict: <title>" with the current text above and the browser's own text below.

```gherkin
Then I should see an edit conflict
Then we should see an edit conflict
And I should see an edit conflict
Then I should see an edit conflict
And we should see an edit conflict
```

Pattern: `/^(I |we )*should see an edit conflict$/`

### Then the edit conflict should keep my text "My own first line."

Assert the browser's own text that the edit conflict page keeps ("Your text").

```gherkin
Then the edit conflict should keep my text "My own first line."
And the edit conflict should keep my text "My own first"
Then the edit conflict should keep my text "first line"
Then the edit conflict should keep my text "My own first line."
And the edit conflict should keep my text "line"
```

Pattern: `/^the edit conflict should keep my text "([^"]*)"$/`

### Then editing the page "Protected test page" should be refused with "This page has been protected to prevent editing or other actions."

Assert that the account in the browser may not edit a page: the wiki opens it read only ("View source for <title>") with a message, or a part of it.

```gherkin
Then editing the page "Protected test page" should be refused with "This page has been protected to prevent editing or other actions."
Then editing the page "Reading test page" should be refused with "Your username or IP address has been blocked."
And editing the page "Protected test page" should be refused with "protected"
Then editing the page "Second test page" should be refused with "This page has been protected"
Then editing the page "Reading test page" should be refused with "has been blocked"
```

Pattern: `/^editing the page "([^"]*)" should be refused with "([^"]*)"$/`

### When I upload the file "tests/fixtures/blue-square.png" as "Test square.png"

Upload a file with the upload form, as a person does: the file, the name it gets on the wiki, a summary, and "Ignore any warnings" when asked. The local file is a path from the project, or from this pack (tests/fixtures/ ships with it). The step waits for the wiki's answer: the file's page, or a warning.

```gherkin
When I upload the file "tests/fixtures/blue-square.png" as "Test square.png"
When I upload the file "tests/fixtures/blue-square.png" as "Test square.png" with the summary "A blue square"
When we upload the file "tests/fixtures/blue-square.png" as "Second square.png" ignoring warnings
And I upload the file "tests/fixtures/blue-square.png" as "Test square.png" with the summary "A blue square" ignoring warnings
When I upload the file "tests/fixtures/blue-square.png" as "Duplicate square.png"
```

Pattern: `/^(I |we )*upload the file "([^"]*)" as "([^"]*)"(?: with the summary "([^"]*)")?( ignoring warnings)?$/`

### Then the upload should be held back with the warning "This file is a duplicate of the following file"

Assert that the wiki held the upload back with a warning (or a part of it): the upload form came back under "Upload warning".

```gherkin
Then the upload should be held back with the warning "This file is a duplicate of the following file"
Then the upload should be held back with the warning "A file with this name exists already"
And the upload should be held back with the warning "duplicate"
Then the upload should be held back with the warning "This file is a duplicate of the following file: Test square.png"
Then the upload should be held back with the warning "Please modify the file description below and try again."
```

Pattern: `/^the upload should be held back with the warning "([^"]*)"$/`

### Then I should see the file "Test square.png"

Assert that the browser shows the page of an uploaded file, with its image loaded.

```gherkin
Then I should see the file "Test square.png"
Then we should see the file "Second square.png"
And I should see the file "Test square.png"
Then I should see the file "Duplicate square.png"
Then I should see the file "Reading test image.png"
```

Pattern: `/^(I |we )*should see the file "([^"]*)"$/`

### When I open the history of the page "History test page"

Open the history of a page (action=history).

```gherkin
When I open the history of the page "History test page"
When we open the history of the page "Editing test page"
And I open the history of the page "Reading test page"
When I open the history of the page "Visual editor test page"
When I open the history of the page "Conflict test page"
```

Pattern: `/^(I |we )*open the history of the page "([^"]*)"$/`

### Then the history should list the revision "First version"

Assert that the history lists, or does not list, a revision by its edit summary, and by its author (a handle of the users registry or an account name).

```gherkin
Then the history should list the revision "First version"
Then the history should list the revision "A typo" by "editor"
And the history should not list the revision "Never saved"
Then the history should list the revision "Second version" by "administrator"
And the history should list the revision "Undid revision"
```

Pattern: `/^the history should( not)* list the revision "([^"]*)"(?: by "([^"]*)")?$/`

### Then the history should list 2 revisions

Assert how many revisions the history lists.

```gherkin
Then the history should list 2 revisions
Then the history should list 1 revision
And the history should list 3 revisions
Then the history should list 4 revisions
And the history should list 2 revisions
```

Pattern: `/^the history should list (\d+) revisions?$/`

### When I compare the revisions "First version" and "Second version"

Compare two revisions from the history, as a person does: the older one as the first, the newer one as the second, then "Compare selected revisions".

```gherkin
When I compare the revisions "First version" and "Second version"
When we compare the revisions "First version" and "Undid revision"
And I compare the revisions "Second version" and "Third version"
When I compare the revisions "First version" and "Third version"
When we compare the revisions "Second version" and "First version"
```

Pattern: `/^(I |we )*compare the revisions "([^"]*)" and "([^"]*)"$/`

### When I undo the revision "Second version"

Undo a revision from the history, as a person does with its "undo" link: the editor opens with the change taken back and the summary written ("Undid revision …"). Save it with "When I save the page".

```gherkin
When I undo the revision "Second version"
When we undo the revision "Changed meanwhile"
And I undo the revision "Third version"
When I undo the revision "A typo"
When we undo the revision "Second version"
```

Pattern: `/^(I |we )*undo the revision "([^"]*)"$/`

### Given the page "Reading test page" has the text:

Make a test page with wikitext, through the wiki's API as the administrator of the users registry (`worldParameters.wikiAdmin`). The page is deleted after the scenario. Run again, it makes a new revision of the same test page.

```gherkin
Given the page "Reading test page" has the text:
Given the page "Category:Test guides" has the text:
And the page "Second test page" has the text:
Given the page "Talk:Reading test page" has the text:
Given the page "History test page" has the text:
```

Pattern: `/^the page "([^"]*)" has the text:$/`

### Given the page "History test page" has the text "First version of the page." with the summary "First version"

Make a test page with one line of wikitext, as the step above ("\n" starts a new line), with an edit summary of its own when given (the history lists the revision by it).

```gherkin
Given the page "History test page" has the text "First version of the page." with the summary "First version"
And the page "History test page" has the text "Second version of the page." with the summary "Second version"
Given the page "Editing test page" has the text "Words to change."
Given the page "Category:Test guides" has the text "Guides of the test wiki."
Given the page "Conflict test page" has the text "The first line."
```

Pattern: `/^the page "([^"]*)" has the text "([^"]*)"(?: with the summary "([^"]*)")?$/`

### Given the page "Page made in the source editor" does not exist

Make sure a page is not on the wiki (it is deleted through the API when it is), and delete it again after the scenario: for the page the scenario makes itself.

```gherkin
Given the page "Page made in the source editor" does not exist
Given the page "Talk:Reading test page" does not exist
And the page "File:Test square.png" does not exist
Given the page "Visual editor test page" does not exist
Given the page "Deletion test page" does not exist
```

Pattern: `/^the page "([^"]*)" does not exist$/`

### Given the page "Protected test page" is protected so that only autoconfirmed users can edit it

Protect a test page through the API: only autoconfirmed users (the "confirmed" group and established accounts) or only administrators may edit or move it.

```gherkin
Given the page "Protected test page" is protected so that only autoconfirmed users can edit it
Given the page "Protected test page" is protected so that only administrators can edit it
And the page "Second test page" is protected so that only administrators can edit it
Given the page "Reading test page" is protected so that only autoconfirmed users can edit it
And the page "History test page" is protected so that only autoconfirmed users can edit it
```

Pattern: `/^the page "([^"]*)" is protected so that only (autoconfirmed users|administrators) can edit it$/`

### Given the file "Test square.png" is uploaded from "tests/fixtures/blue-square.png"

Upload a test file through the API, whatever the wiki warns (a duplicate, a name in use): the file is deleted after the scenario. The local file is a path from the project, or from this pack (tests/fixtures/ ships with it).

```gherkin
Given the file "Test square.png" is uploaded from "tests/fixtures/blue-square.png"
Given the file "Second square.png" is uploaded from "tests/fixtures/blue-square.png"
And the file "Test square.png" is uploaded from "tests/fixtures/blue-square.png"
Given the file "Duplicate source.png" is uploaded from "tests/fixtures/blue-square.png"
Given the file "Reading test image.png" is uploaded from "tests/fixtures/blue-square.png"
```

Pattern: `/^the file "([^"]*)" is uploaded from "([^"]*)"$/`

### Given the account "reader" is not blocked

Make sure an account has no block (it is lifted through the API when it has one), for the scenarios that block it.

```gherkin
Given the account "reader" is not blocked
And the account "reader" is not blocked
Given the account "editor" is not blocked
Given the account "Reader" is not blocked
And the account "editor" is not blocked
```

Pattern: `/^the account "([^"]*)" is not blocked$/`

### When I open the page "Reading test page"

Open a page of the wiki by its title (index.php?title=…, with the skin of `worldParameters.skin`), and wait for the scripts the page asked for.

```gherkin
When I open the page "Reading test page"
Given I am on the page "Main Page"
When we open the page "Category:Test guides"
Given we are on the page "Special:RecentChanges"
And I open the page "Talk:Reading test page"
```

Pattern: `/^(?:I open|we open|I am on|we are on) the page "([^"]*)"$/`

### Then I should see the page "Reading test page"

Assert that the browser shows a page by its title (the page's own name, `wgPageName`, and the title it shows).

```gherkin
Then I should see the page "Reading test page"
Then we should see the page "Talk:Reading test page"
And I should see the page "Category:Test guides"
Then I should see the page "File:Test square.png"
Then I should see the page "Main Page"
```

Pattern: `/^(I |we )*should see the page "([^"]*)"$/`

### Then the page text should contain "First version of the page."

Assert the text of the page's body (the rendered content, without the skin around it), or that a text is not there.

```gherkin
Then the page text should contain "First version of the page."
Then the page text should not contain "Second version"
And the page text should contain "Typed in the visual editor"
Then the page text should contain "A wiki is a website"
And the page text should not contain "Words to change."
```

Pattern: `/^the page text should( not)* contain "([^"]*)"$/`

### Then the page should have the section "Overview"

Assert that the page has, or has not, a section by its heading.

```gherkin
Then the page should have the section "Overview"
Then the page should not have the section "History"
And the page should have the section "Source editing"
Then the page should have the section "A question about this page"
And the page should not have the section "Removed section"
```

Pattern: `/^the page should( not)* have the section "([^"]*)"$/`

### Then the page should have these sections in order:

Assert the sections of the page, in order, with their levels (2 for == Heading ==, 3 for === Heading ===).

```gherkin
Then the page should have these sections in order:
And the page should have these sections in order:
Then the page should have these sections in order:
Then the page should have these sections in order:
And the page should have these sections in order:
```

Pattern: `/^the page should have these sections in order:$/`

### Then the contents list should list "Overview"

Assert that the contents list of the page lists, or does not list, a section.

```gherkin
Then the contents list should list "Overview"
Then the contents list should not list "History"
And the contents list should list "Source editing"
Then the contents list should list "References"
And the contents list should not list "Removed section"
```

Pattern: `/^the contents list should( not)* list "([^"]*)"$/`

### When I follow "Overview" in the contents list

Follow an entry of the contents list, as a person does: the page goes to the section.

```gherkin
When I follow "Overview" in the contents list
When we follow "Source editing" in the contents list
And I follow "Links" in the contents list
When I follow "References" in the contents list
When I follow "Visual editing" in the contents list
```

Pattern: `/^(I |we )*follow "([^"]*)" in the contents list$/`

### Then I should be at the section "Overview"

Assert that the page is at a section: the address ends with its anchor and its heading is in view.

```gherkin
Then I should be at the section "Overview"
Then we should be at the section "Source editing"
And I should be at the section "Links"
Then I should be at the section "A question about this page"
Then I should be at the section "References"
```

Pattern: `/^(I |we )*should be at the section "([^"]*)"$/`

### Then the page should link to the page "Editing help"

Assert that the page links to another page of the wiki that exists (a blue link), or to a page that does not exist yet (a red link), by the title the link leads to. A red link to a page that exists says so: the page on screen was drawn before that page was made.

```gherkin
Then the page should link to the page "Editing help"
Then the page should link to the missing page "Page not written yet"
And the page should link to the page "Second test page"
Then the page should not link to the page "Unrelated page"
Then the page should not link to the missing page "Second test page"
```

Pattern: `/^the page should( not)* link to the (page|missing page) "([^"]*)"$/`

### Then the page should link to the external site "https://example.org"

Assert that the page links to an address outside the wiki (an external link).

```gherkin
Then the page should link to the external site "https://example.org"
Then the page should not link to the external site "https://example.com"
And the page should link to the external site "https://example.org/"
Then the page should link to the external site "https://example.org/docs"
And the page should not link to the external site "https://example.net"
```

Pattern: `/^the page should( not)* link to the external site "([^"]*)"$/`

### When I follow the link to the page "Editing help"

Follow a link of the page's content to another page of the wiki, by the title it leads to.

```gherkin
When I follow the link to the page "Editing help"
When we follow the link to the page "Second test page"
And I follow the link to the page "Reading test page"
When I follow the link to the page "Page not written yet"
When I follow the link to the page "Main Page"
```

Pattern: `/^(I |we )*follow the link to the page "([^"]*)"$/`

### Then the reference "1" should read "Every page keeps its history."

Assert that a reference of the page (a footnote: <ref>…</ref>) leads to a text in the list of references, by its number as the page shows it.

```gherkin
Then the reference "1" should read "Every page keeps its history."
And the reference "2" should read "A second source."
Then the reference "1" should read "Every page keeps"
Then the reference "3" should read "The third note."
And the reference "1" should read "its history"
```

Pattern: `/^the reference "(\d+)" should read "([^"]*)"$/`

### Then the page should be in the category "Test guides"

Assert that the page is, or is not, in a category, as its categories box at the foot of the page lists it.

```gherkin
Then the page should be in the category "Test guides"
Then the page should not be in the category "Drafts"
And the page should be in the category "Test pages"
Then the page should be in the category "Editing guides"
And the page should not be in the category "Test guides"
```

Pattern: `/^the page should( not)* be in the category "([^"]*)"$/`

### When I follow the category "Test guides"

Follow a category of the page's categories box to the category's page.

```gherkin
When I follow the category "Test guides"
When we follow the category "Test pages"
And I follow the category "Editing guides"
When I follow the category "Test guides"
When we follow the category "Editing guides"
```

Pattern: `/^(I |we )*follow the category "([^"]*)"$/`

### Then the category should list the page "Reading test page"

Assert that a category page lists, or does not list, a page or a subcategory.

```gherkin
Then the category should list the page "Reading test page"
Then the category should list the subcategory "Editing guides"
And the category should not list the page "Second test page"
Then the category should not list the subcategory "Drafts"
And the category should list the page "Second test page"
```

Pattern: `/^the category should( not)* list the (page|subcategory) "([^"]*)"$/`

### When I expand the category "Test guides" in the category tree

Expand or collapse a category in the category tree of a category page, as a person does with its toggle. Expanding waits for the tree's own request (api.php action=categorytree) and for the list it brings.

```gherkin
When I expand the category "Test guides" in the category tree
When I collapse the category "Test guides" in the category tree
And we expand the category "Editing guides" in the category tree
When we collapse the category "Editing guides" in the category tree
When I expand the category "Test pages" in the category tree
```

Pattern: `/^(I |we )*(expand|collapse) the category "([^"]*)" in the category tree$/`

### Then the category tree should show "Editing guides" under "Test guides"

Assert that the category tree shows, or does not show, a category under another one (after expanding it).

```gherkin
Then the category tree should show "Editing guides" under "Test guides"
Then the category tree should not show "Editing guides" under "Test guides"
And the category tree should show "Test guides" under "Test pages"
Then the category tree should not show "Drafts" under "Test guides"
And the category tree should show "Editing guides" under "Test guides"
```

Pattern: `/^the category tree should( not)* show "([^"]*)" under "([^"]*)"$/`

### When I open the talk page

Open the talk page of the page on screen, as a person does with its "Discussion" tab. A talk page that does not exist yet opens in the editor.

```gherkin
When I open the talk page
When we open the talk page
And I open the talk page
Then I open the talk page
Given I open the talk page
```

Pattern: `/^(I |we )*open the talk page$/`

### When I add the topic "A question about this page" with the text "Is this page complete?"

Add a topic to the talk page of a page (a new section with a subject and its text), as a person does with "Add topic", and save it. On a talk page that does not exist yet, the wiki's new-section form makes it.

```gherkin
When I add the topic "A question about this page" with the text "Is this page complete?"
When we add the topic "Sources" with the text "Which sources are missing?"
And I add the topic "Layout" with the text "The table is too wide."
When I add the topic "Thanks" with the text "Thank you for the page."
When we add the topic "A second question" with the text "Who wrote the overview?"
```

Pattern: `/^(I |we )*add the topic "([^"]*)" with the text "([^"]*)"$/`

### Then the talk page should have the topic "A question about this page"

Assert that the talk page on screen has, or has not, a topic (a section).

```gherkin
Then the talk page should have the topic "A question about this page"
Then the talk page should not have the topic "Sources"
And the talk page should have the topic "Layout"
Then the talk page should have the topic "Thanks"
And the talk page should not have the topic "A second question"
```

Pattern: `/^the talk page should( not)* have the topic "([^"]*)"$/`

### Then the scripts of the page should all load

Assert that every script the page asked for loaded (the wiki's module loader resolved them all): a module whose script failed is named.

```gherkin
Then the scripts of the page should all load
And the scripts of the page should all load
Then the scripts of the page should all load
Then the scripts of the page should all load
And the scripts of the page should all load
```

Pattern: `/^the scripts of the page should all load$/`

### When I type "Readi" in the search box

Type in the search box of the skin, as a person does: the box gets the focus, the skin's search module loads, and every letter is typed. The step waits for the wiki's answer to the suggestions request.

```gherkin
When I type "Readi" in the search box
When we type "Second test" in the search box
And I type "Main" in the search box
When I type "Category:Test" in the search box
When I type "zzqq" in the search box
```

Pattern: `/^(I |we )*type "([^"]*)" in the search box$/`

### Then the search suggestions should list "Reading test page"

Assert that the suggestions of the search box list, or do not list, a page by its title.

```gherkin
Then the search suggestions should list "Reading test page"
Then the search suggestions should not list "Second test page"
And the search suggestions should list "Main Page"
Then the search suggestions should list "Category:Test guides"
And the search suggestions should not list "Reading test page"
```

Pattern: `/^the search suggestions should( not)* list "([^"]*)"$/`

### When I choose the suggestion "Reading test page"

Choose a suggestion of the search box: the wiki opens that page.

```gherkin
When I choose the suggestion "Reading test page"
When we choose the suggestion "Main Page"
And I choose the suggestion "Second test page"
When I choose the suggestion "Category:Test guides"
When we choose the suggestion "Reading test page"
```

Pattern: `/^(I |we )*choose the suggestion "([^"]*)"$/`

### When I search for "readers"

Search the wiki for pages that contain words, as a person does: type the words in the search box and choose "Search for pages containing …". The browser ends on the results page.

```gherkin
When I search for "readers"
When we search for "conflict line"
And I search for "history"
When I search for "zzqqnothing"
When we search for "second version"
```

Pattern: `/^(I |we )*search for "([^"]*)"$/`

### Then the search results should list the page "Reading test page"

Assert that the results page lists, or does not list, a page.

```gherkin
Then the search results should list the page "Reading test page"
Then the search results should not list the page "Second test page"
And the search results should list the page "Second test page"
Then the search results should list the page "History test page"
And the search results should not list the page "Main Page"
```

Pattern: `/^the search results should( not)* list the page "([^"]*)"$/`

### Then the search result "Reading test page" should mention "readers"

Assert that a result of the results page shows a word of the search highlighted in its snippet.

```gherkin
Then the search result "Reading test page" should mention "readers"
And the search result "Second test page" should mention "version"
Then the search result "History test page" should mention "history"
Then the search result "Reading test page" should mention "wiki"
And the search result "Reading test page" should mention "readers"
```

Pattern: `/^the search result "([^"]*)" should mention "([^"]*)"$/`

### Then the search should find 1 page

Assert how many pages the search found, as the results page counts them, or that it found none ("There were no results matching the query.").

```gherkin
Then the search should find 1 page
Then the search should find 2 pages
Then the search should find no page
And the search should find 3 pages
And the search should find no page
```

Pattern: `/^the search should find (\d+|no) pages?$/`

### Given I am a logged in user with the "editor" user

Log in as an account of the users registry (`worldParameters.users` in cucumber.js), by its handle. An account that logged in earlier in the run takes its session over; otherwise the step logs in through the login form.

```gherkin
Given I am a logged in user with the "editor" user
Given we are a logged in user with the "administrator" user
Given I am a logged in user with "reader"
And I am a logged in user with the "reader" user
Given we are a logged in user with the "editor" user
```

Pattern: `/^(I am |we are )*a logged in user with( the)* "([^"]*)"( user)*$/`

### When I log in as "editor" with the login form

Log in through the login form as an account of the users registry, as a person does: a new session, never one taken over. For the scenarios that test the form itself; the step fails when the wiki refuses the login. "and ask to be kept logged in" ticks "Keep me logged in" first.

```gherkin
When I log in as "editor" with the login form
When we log in as "reader" with the login form
When I log in as "editor" with the login form and ask to be kept logged in
And I log in as "administrator" with the login form
When we log in as "reader" with the login form and ask to be kept logged in
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the login form( and ask to be kept logged in)?$/`

### When I log in with the user name "No such account here" and the password "Wrong-password-1"

Send the login form with a user name and a password. The step does not expect the login to succeed: assert the outcome with the next step. The wiki allows 5 failed logins of one account from one address in 5 minutes, so a refusal scenario tries a name the other scenarios do not log in with.

```gherkin
When I log in with the user name "No such account here" and the password "Wrong-password-1"
When we log in with the user name "reader" and the password "Not-the-password-2"
And I log in with the user name "Nobody at all" and the password "Whatever-123!"
When I log in with the user name "" and the password "Wrong-password-1"
When we log in with the user name "Someone unknown" and the password "x"
```

Pattern: `/^(I |we )*log in with the user name "([^"]*)" and the password "([^"]*)"$/`

### Then the login should be refused with "Incorrect username or password entered. Please try again."

Assert that the login page refused the login with an error message (or a part of it), and that nobody is signed in.

```gherkin
Then the login should be refused with "Incorrect username or password entered. Please try again."
Then the login should be refused with "Incorrect username or password entered."
And the login should be refused with "Please try again."
Then the login should be refused with "Incorrect username or password"
Then the login should be refused with "You have made too many recent login attempts."
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

### When I log out

Log out as a person does: the "Log out" link of the user menu (opened first when the skin folds it), else the link wherever the skin puts it, else the logout page's own button. The step waits for the wiki to end the session.

```gherkin
When I log out
When we log out
And I log out
Then I log out
Given I log out
```

Pattern: `/^(I |we )*log out$/`

### Then I should be logged in as "editor"

Assert who is signed in, as the page says (`wgUserName`): an account of the users registry by its handle, or nobody. A page that is not the wiki's (the browser's own error page) is replaced by Special:BlankPage first.

```gherkin
Then I should be logged in as "editor"
Then we should be logged in as "administrator"
And I should be logged in as "reader"
Then I should not be logged in as "editor"
Then we should not be logged in as "reader"
```

Pattern: `/^(I |we )*should( not)* be logged in as "([^"]*)"$/`

### Then I should be logged in

Assert that somebody is, or nobody is, signed in, as the page says (`wgUserName`).

```gherkin
Then I should be logged in
Then I should not be logged in
And we should be logged in
And we should not be logged in
Then nobody should be logged in
```

Pattern: `/^(?:(I |we )*should( not)* be logged in|(nobody) should be logged in)$/`

### When I try to create the account "Never created account" with the password "Unique-pass-2026-x" and the confirmation "Unique-pass-2026-y"

Try to create an account with the account creation form (Special:CreateAccount), and send it only when the wiki will refuse it: the passwords differ, or the form's own checks already show a problem (a name in use, a password the wiki refuses). A form the wiki could accept is not sent, and the step fails: a suite never creates an account. A handle of the users registry stands for its name.

```gherkin
When I try to create the account "Never created account" with the password "Unique-pass-2026-x" and the confirmation "Unique-pass-2026-y"
When I try to create the account "editor" with the password "Unique-pass-2026-x" and the confirmation "Unique-pass-2026-x"
When we try to create the account "Never created account" with the password "abc" and the confirmation "abc"
And I try to create the account "reader" with the password "Another-pass-2026" and the confirmation "Another-pass-2026"
When I try to create the account "Never created account" with the password "password" and the confirmation "password"
```

Pattern: `/^(I |we )*try to create the account "([^"]*)" with the password "([^"]*)" and the confirmation "([^"]*)"$/`

### Then the account creation should be refused with "The passwords you entered do not match."

Assert that the account creation form refused the account with an error message (or a part of it), and that the account does not exist unless its name was already in use.

```gherkin
Then the account creation should be refused with "The passwords you entered do not match."
Then the account creation should be refused with "Username entered already in use. Please choose a different name."
Then the account creation should be refused with "Passwords must be at least 8 characters."
And the account creation should be refused with "There are problems with some of your input."
Then the account creation should be refused with "The password entered is in a list of very commonly used passwords."
```

Pattern: `/^the account creation should be refused with "([^"]*)"$/`

### When I watch the page

Watch the page on screen, or stop watching it, with its watch star, as a person does. The default skin of the current release answers a click on the star of a watched page with its "Organize watchlist" popover, whose "Unwatch" button stops watching it; the step clicks it then. The step waits for the wiki's answer to the request (api.php action=watch) and closes the popover.

```gherkin
When I watch the page
When I stop watching the page
And we watch the page
When we stop watching the page
Then I watch the page
```

Pattern: `/^(I |we )*(watch|stop watching) the page$/`

### Then I should be watching the page

Assert that the account watches, or does not watch, the page on screen (its watch star).

```gherkin
Then I should be watching the page
Then I should not be watching the page
And we should be watching the page
And we should not be watching the page
Then I should be watching the page
```

Pattern: `/^(I |we )*should( not)* be watching the page$/`

### Then my watchlist should list the page "Reading test page"

Assert that the watchlist of the account lists, or does not list, a page (Special:EditWatchlist, the list of watched pages).

```gherkin
Then my watchlist should list the page "Reading test page"
Then my watchlist should not list the page "Second test page"
And our watchlist should list the page "History test page"
Then my watchlist should list the page "Talk:Reading test page"
And my watchlist should not list the page "Reading test page"
```

Pattern: `/^(my|our) watchlist should( not)* list the page "([^"]*)"$/`

### Then the recent changes should show a change to "Reading test page"

Assert that the watchlist (Special:Watchlist) or recent changes (Special:RecentChanges) show a change to a page, and its edit summary and author when given. A change folded into a group of the same page counts.

```gherkin
Then the recent changes should show a change to "Reading test page"
Then the recent changes should show a change to "History test page" with the summary "Second version"
Then the watchlist should show a change to "Reading test page"
And the recent changes should show a change to "History test page" by "administrator"
Then the watchlist should show a change to "History test page" with the summary "Second version"
```

Pattern: `/^the (recent changes|watchlist) should show a change to "([^"]*)"(?: with the summary "([^"]*)")?(?: by "([^"]*)")?$/`

### When I open my preferences

Open the preferences of the account (Special:Preferences) and wait for the preferences module.

```gherkin
When I open my preferences
When we open our preferences
And I open my preferences
Given I open my preferences
When I open my preferences
```

Pattern: `/^(I |we )*open (my|our) preferences$/`

### When I tick the preference "Mark all edits minor by default"

Tick or untick a preference by its label (the step opens the tab it is on).

```gherkin
When I tick the preference "Mark all edits minor by default"
When I untick the preference "Mark all edits minor by default"
And we tick the preference "Show preview before edit box"
When we untick the preference "Show preview before edit box"
When I tick the preference "Add pages I create and files I upload to my watchlist"
```

Pattern: `/^(I |we )*(tick|untick) the preference "([^"]*)"$/`

### When I save my preferences

Save the preferences; the step waits for the wiki's answer ("Your preferences have been saved.").

```gherkin
When I save my preferences
When we save our preferences
And I save my preferences
Then I save my preferences
When I save my preferences
```

Pattern: `/^(I |we )*save (my|our) preferences$/`

### Then the preference "Mark all edits minor by default" should be ticked

Assert that a preference is ticked or not, by its label.

```gherkin
Then the preference "Mark all edits minor by default" should be ticked
Then the preference "Mark all edits minor by default" should not be ticked
And the preference "Show preview before edit box" should be ticked
Then the preference "Warn me when I leave an edit page with unsaved changes" should be ticked
And the preference "Show preview before edit box" should not be ticked
```

Pattern: `/^the preference "([^"]*)" should( not)* be ticked$/`
