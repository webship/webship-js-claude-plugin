# @webship-js/docmost-steps

> Source: @webship-js/docmost-steps 2.0.0 (npm, MIT), https://github.com/webship/docmost-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I add the comment "webship-test comment"
- When I reply "webship-test reply" to the comment "webship-test comment"
- Then the comments should show "webship-test comment"
- When I resolve the comment "webship-test comment"
- When I create the page "webship-test page"
- When I create the page "webship-test child" under "Getting started"
- When I open the page "Getting started"
- When I expand the page "Getting started" in the page tree
- Then the page tree should show "Getting started"
- When I change the page title to "webship-test renamed"
- Then the page title should be "Getting started"
- When I add the paragraph "Hello from a test." to the page content
- When I add the heading "Next steps" to the page content
- When I add the list "apples, pears, plums" to the page content
- Then the page content should show "Welcome to the handbook."
- Then the page content should show the heading "First steps"
- Then the app should have stored "Seen by visitors." in the page
- Then the breadcrumb should read "Getting started / Install"
- When I choose "Add to favorites" from the page actions
- Then the favorites should list "Getting started"
- Then the page history should list a version by "administrator" within 120 seconds
- When I move the page to the space "General"
- When I move the page to the trash
- When I open the trash of the space
- Then the trash should hold "webship-test page"
- When I restore the page "webship-test page" from the trash
- When I delete the page "webship-test page" from the trash for good
- Then the members of the workspace should list "administrator@example.com" as "Owner"
- When I invite "webship-test@example.com" to the workspace as "Member"
- Then the pending invitations should list "webship-test@example.com" as "Member"
- When I revoke the invitation of "webship-test@example.com"
- When I create the group "webship-test group"
- Then the groups should list "Everyone"
- When I delete the group "webship-test group"
- When I add "member" to the group "webship-test group"
- Then the group "webship-test group" should list "member"
- When I turn on the preference "Full page width"
- Then the preference "Full page width" should be on
- When I choose the "Dark" theme
- Then the page should be drawn in the dark scheme
- When I search the pages for "Getting started"
- Then the search should find the page "Getting started"
- Given I log in as "administrator"
- Given I am logged in as "administrator"
- When I try to log in with the email "administrator@example.com" and the password "wrong-password"
- Then the login should be refused with "Email or password does not match"
- When I log out
- Then I should be logged in as "administrator"
- When I set up the workspace "Webship Wiki" as "administrator"
- Then I should see the notice "Page moved to trash"
- Then the field "Your Email" should show the error "Email is required"
- When I share the page to the web
- Then the page should be shared to the web
- When I open the public link of the page
- Then I should see the shared page "webship-test page"
- When I open the space "Handbook"
- Then the list of spaces should show "Handbook"
- When I create the space "webship-test space" with the slug "webship-test-space"
- When I try to create the space "" with the slug ""
- When I open the "Members" tab of the space settings
- When I add "Everyone" to the members of the space as "Can view"
- Then the members of the space should list "Everyone" as "Can view"
- When I remove "Everyone" from the members of the space
- When I move the space to the trash
- When I delete the space "webship-test space" from the trash for good
- Then the trash of spaces should hold "webship-test space"

Cucumber step definitions for the open-source wiki Docmost (community edition), a pack for webship-js (Playwright and Cucumber): the setup of a new workspace, signing in and out, spaces and their members, the page tree, pages and sub-pages with their title and content typed as a person types, the breadcrumb, favourites, page history, moving a page, the trash, comments and replies, sharing a page to the web, the members of the workspace, invitations, groups, the search and an account's preferences, all waited on through the app's own signals. What a scenario makes is removed at its end.

- Install: `npm install --save-dev @webship-js/docmost-steps`
- npm: https://www.npmjs.com/package/@webship-js/docmost-steps
- Source: https://github.com/webship/docmost-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/docmost-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (66)

### When I add the comment "webship-test comment"

Add a comment to the page open now, in the box at the foot of its "Comments" panel ("Add a comment..."), and send it; the panel's open comments show it.

```gherkin
When I add the comment "webship-test comment"
And we add the comment "Looks good to me."
When add the comment "Please check the install steps."
When I add the comment "webship-test question"
Then I add the comment "Done."
```

Pattern: `/^(?:I |we )*add the comment "([^"]*)"$/`

### When I reply "webship-test reply" to the comment "webship-test comment"

Reply to a comment of the page open now, in the reply box of its card, and send it with the card's "Save" button; the card shows the reply.

```gherkin
When I reply "webship-test reply" to the comment "webship-test comment"
And we reply "Thanks." to the comment "Looks good to me."
When reply "Fixed now." to the comment "Please check the install steps."
When I reply "webship-test answer" to the comment "webship-test question"
Then I reply "Agreed." to the comment "webship-test comment"
```

Pattern: `/^(?:I |we )*reply "([^"]*)" to the comment "([^"]*)"$/`

### Then the comments should show "webship-test comment"

The open (or resolved) comments of the page open now show a comment, or do not.

```gherkin
Then the comments should show "webship-test comment"
Then the comments should not show "webship-test comment"
And the resolved comments should show "webship-test comment"
Then the open comments should not show "webship-test comment"
Then the comments should show "webship-test reply"
```

Pattern: `/^the (?:(open|resolved) )?comments should( not)? show "([^"]*)"$/`

### When I resolve the comment "webship-test comment"

Resolve, reopen, or delete a comment of the page open now through its "Comment menu" (a deletion is confirmed in its dialog). A resolved comment moves to the "Resolved" tab.

```gherkin
When I resolve the comment "webship-test comment"
When I delete the comment "webship-test comment"
And we resolve the comment "Looks good to me."
When delete the comment "webship-test question"
When I reopen the comment "webship-test comment"
```

Pattern: `/^(?:I |we )*(resolve|reopen|delete) the comment "([^"]*)"$/`

### When I create the page "webship-test page"

Make a page in the space open now with the sidebar's "New page" button and give it a title. The new page opens and the page tree shows it.

```gherkin
When I create the page "webship-test page"
When I create the page "Meeting notes"
And we create the page "webship-test draft"
When create the page "Onboarding"
When I create the page "webship-test page"
```

Pattern: `/^(?:I |we )*create the page "([^"]*)"$/`

### When I create the page "webship-test child" under "Getting started"

Make a page under another page of the tree (its "Create subpage" button, shown on hover) and give it a title.

```gherkin
When I create the page "webship-test child" under "Getting started"
When I create the page "Linux" under "Install"
And we create the page "webship-test child" under "webship-test page"
When create the page "Step two" under "Getting started"
When I create the page "Details" under "Release notes"
```

Pattern: `/^(?:I |we )*create the page "([^"]*)" under "([^"]*)"$/`

### When I open the page "Getting started"

Open a page of the tree of the space open now, by its title (a page under a collapsed page shows once its parent is expanded).

```gherkin
When I open the page "Getting started"
When I open the page "Install"
And we open the page "Release notes"
When open the page "webship-test page"
Given I open the page "Getting started"
```

Pattern: `/^(?:I |we )*open the page "([^"]*)"$/`

### When I expand the page "Getting started" in the page tree

Expand a page of the tree, so the pages under it show.

```gherkin
When I expand the page "Getting started" in the page tree
And we expand the page "webship-test page" in the page tree
When expand the page "Install" in the page tree
When I expand the page "Release notes" in the page tree
Given I expand the page "Getting started" in the page tree
```

Pattern: `/^(?:I |we )*expand the page "([^"]*)" in the page tree$/`

### Then the page tree should show "Getting started"

The page tree of the space open now shows a page by its title, or does not.

```gherkin
Then the page tree should show "Getting started"
Then the page tree should not show "webship-test page"
And the page tree should show "Install"
Then the page tree should show "Release notes"
Then the page tree should not show "Old notes"
```

Pattern: `/^the page tree should( not)? show "([^"]*)"$/`

### When I change the page title to "webship-test renamed"

Change the title of the page open now, typed as a person types; the page tree shows the new title.

```gherkin
When I change the page title to "webship-test renamed"
And we change the page title to "Meeting notes"
When change the page title to "webship-test page"
When I change the page title to "Onboarding guide"
Then I change the page title to "webship-test renamed"
```

Pattern: `/^(?:I |we )*change the page title to "([^"]*)"$/`

### Then the page title should be "Getting started"

The title of the page open now (its first heading: the editor's title, or a shared page's), whole.

```gherkin
Then the page title should be "Getting started"
Then the page title should be "webship-test renamed"
And the page title should be "Install"
Then the page title should not be "Untitled"
Then the page title should be "Release notes"
```

Pattern: `/^the page title should( not)? be "([^"]*)"$/`

### When I add the paragraph "Hello from a test." to the page content

Add a paragraph at the end of the content of the page open now, typed as a person types (once the editor takes typing: it shows a page read-only until its live copy is in step with the server).

```gherkin
When I add the paragraph "Hello from a test." to the page content
And we add the paragraph "Second line." to the page content
When add the paragraph "The team meets on Monday." to the page content
When I add the paragraph "webship-test words" to the page content
Then I add the paragraph "One more line." to the page content
```

Pattern: `/^(?:I |we )*add the paragraph "([^"]*)" to the page content$/`

### When I add the heading "Next steps" to the page content

Add a heading (level 2, 3 or 4; 2 when not given) at the end of the page content, typed as a person does with the editor's Markdown shortcut ("## ").

```gherkin
When I add the heading "Next steps" to the page content
When I add the level 3 heading "Details" to the page content
And we add the heading "webship-test section" to the page content
When add the level 2 heading "Summary" to the page content
When I add the level 4 heading "Notes" to the page content
```

Pattern: `/^(?:I |we )*add the (?:level ([234]) )?heading "([^"]*)" to the page content$/`

### When I add the list "apples, pears, plums" to the page content

Add a bulleted list at the end of the page content, its items separated by commas, typed as a person does with the editor's Markdown shortcut ("- "); an empty item ends the list.

```gherkin
When I add the list "apples, pears, plums" to the page content
And we add the list "one, two" to the page content
When add the list "read the guide, install the tools" to the page content
When I add the list "webship-test item" to the page content
Then I add the list "first, second, third" to the page content
```

Pattern: `/^(?:I |we )*add the list "([^"]*)" to the page content$/`

### Then the page content should show "Welcome to the handbook."

The content of the page open now shows a text, or does not (the editor's text, a shared page's too).

```gherkin
Then the page content should show "Welcome to the handbook."
Then the page content should not show "webship-test words"
And the page content should show "Hello from a test."
Then the page content should show "Install the tools"
Then the page content should not show "Lorem"
```

Pattern: `/^the page content should( not)? show "([^"]*)"$/`

### Then the page content should show the heading "First steps"

The content of the page open now shows a heading (any level below the title), or does not.

```gherkin
Then the page content should show the heading "First steps"
Then the page content should not show the heading "Old section"
And the page content should show the heading "Next steps"
Then the page content should show the heading "webship-test section"
Then the page content should show the heading "Details"
```

Pattern: `/^the page content should( not)? show the heading "([^"]*)"$/`

### Then the app should have stored "Seen by visitors." in the page

The app has stored the content of the page open now with a text (what a reader who opens the page afresh, or a visitor of its public link, sees): the editor sends what is typed to the app as it is typed, and the app stores it a few seconds later. The step reads the stored page from the app's API every few seconds (worldParameters.wiki.pollEvery) until it holds the text.

```gherkin
Then the app should have stored "Seen by visitors." in the page
And the app should have stored "Hello from a test." in the page
Then the app should have stored "webship-test words" in the page
Then the app should have stored "A first version." in the page
Then the app should have stored "Second line." in the page
```

Pattern: `/^the app should have stored "([^"]*)" in the page$/`

### Then the breadcrumb should read "Getting started / Install"

The breadcrumb of the page open now reads the titles from the top page down to it, separated by "/".

```gherkin
Then the breadcrumb should read "Getting started / Install"
Then the breadcrumb should read "Release notes"
And the breadcrumb should read "webship-test page / webship-test child"
Then the breadcrumb should read "Getting started"
Then the breadcrumb should read "Install / Linux"
```

Pattern: `/^the breadcrumb should read "([^"]*)"$/`

### When I choose "Add to favorites" from the page actions

Choose an item of the "Page actions" menu of the page open now ("Add to favorites", "Page history", "Full width", …).

```gherkin
When I choose "Add to favorites" from the page actions
When I choose "Remove from favorites" from the page actions
And we choose "Page history" from the page actions
When choose "Full width" from the page actions
When I choose "Copy link" from the page actions
```

Pattern: `/^(?:I |we )*choose "([^"]*)" from the page actions$/`

### Then the favorites should list "Getting started"

The "Favorites" page lists a page by its title, or does not.

```gherkin
Then the favorites should list "Getting started"
Then the favorites should not list "Getting started"
And the favorites should list "webship-test page"
Then the favorites should not list "Release notes"
Then the favorites should list "Install"
```

Pattern: `/^the favorites should( not)? list "([^"]*)"$/`

### Then the page history should list a version by "administrator" within 120 seconds

The history of the page open now (its "Page history" dialog, from the page actions) lists a version saved by an account (its display name), or does not; the dialog is closed again. The app saves a page's first version about a minute after an edit is stored: "within N seconds" first waits that long at most for the app to have saved one (read from its API every few seconds, worldParameters.wiki.pollEvery), then reads the dialog.

```gherkin
Then the page history should list a version by "administrator" within 120 seconds
And the page history should list a version by "member"
Then the page history should not list a version by "member"
Then the page history should list a version by "administrator"
Then the page history should not list a version by "editor"
```

Pattern: `/^the page history should( not)? list a version by "([^"]*)"(?: within (\d+) seconds?)?$/`

### When I move the page to the space "General"

Move the page open now to another space (the "Move" item of the page actions): the space is typed and picked from the list the box offers.

```gherkin
When I move the page to the space "General"
And we move the page to the space "Handbook"
When move the page to the space "webship-test space"
When I move the page to the space "Engineering"
Then I move the page to the space "General"
```

Pattern: `/^(?:I |we )*move the page to the space "([^"]*)"$/`

### When I move the page to the trash

Move the page open now to the trash of its space (the page actions' "Move to trash", then the dialog's "Move to trash"). The page leaves the page tree; the trash keeps it for 30 days.

```gherkin
When I move the page to the trash
And we move the page to the trash
When move the page to the trash
Then I move the page to the trash
Given I move the page to the trash
```

Pattern: `/^(?:I |we )*move the page to the trash$/`

### When I open the trash of the space

Open the trash of the space open now (its "Space menu", "Trash").

```gherkin
When I open the trash of the space
And we open the trash of the space
When open the trash of the space
Given I open the trash of the space
Then I open the trash of the space
```

Pattern: `/^(?:I |we )*open the trash of the space$/`

### Then the trash should hold "webship-test page"

The trash of the space open now holds a page by its title, or does not.

```gherkin
Then the trash should hold "webship-test page"
Then the trash should not hold "webship-test page"
And the trash should hold "webship-test child"
Then the trash should not hold "Getting started"
Then the trash should hold "Old notes"
```

Pattern: `/^the trash should( not)? hold "([^"]*)"$/`

### When I restore the page "webship-test page" from the trash

Restore a page from the trash of the space open now (its row's "Page actions", "Restore", then the dialog's "Restore"): the page goes back to the page tree with the pages under it.

```gherkin
When I restore the page "webship-test page" from the trash
And we restore the page "webship-test child" from the trash
When restore the page "Old notes" from the trash
When I restore the page "webship-test page" from the trash
Then I restore the page "Meeting notes" from the trash
```

Pattern: `/^(?:I |we )*restore the page "([^"]*)" from the trash$/`

### When I delete the page "webship-test page" from the trash for good

Delete a page for good from the trash of the space open now (its row's "Page actions", "Delete", then the dialog's button): its comments, history and the pages under it go with it.

```gherkin
When I delete the page "webship-test page" from the trash for good
And we delete the page "webship-test child" from the trash for good
When delete the page "Old notes" from the trash for good
When I delete the page "webship-test renamed" from the trash for good
Then I delete the page "Meeting notes" from the trash for good
```

Pattern: `/^(?:I |we )*delete the page "([^"]*)" from the trash for good$/`

### Then the members of the workspace should list "administrator@example.com" as "Owner"

The members of the workspace (its settings' "Members" page) list a person by name or email address, with a role ("Owner", "Admin", "Member") when given, or do not list them.

```gherkin
Then the members of the workspace should list "administrator@example.com" as "Owner"
Then the members of the workspace should list "member@example.com" as "Member"
And the members of the workspace should list "member"
Then the members of the workspace should not list "guest@example.com"
Then the members of the workspace should list "administrator"
```

Pattern: `/^the members of the workspace should( not)? list "([^"]*)"(?: as "([^"]*)")?$/`

### When I invite "webship-test@example.com" to the workspace as "Member"

Invite a person to the workspace by email address, with a role ("Member" or "Admin"), through the "Invite members" dialog of the members page. No account is made until the person accepts; the invitation waits in the "Pending" list.

```gherkin
When I invite "webship-test@example.com" to the workspace as "Member"
When I invite "webship-test-admin@example.com" to the workspace as "Admin"
And we invite "guest@example.com" to the workspace as "Member"
When invite "webship-test@example.com" to the workspace as "Member"
Then I invite "writer@example.com" to the workspace as "Member"
```

Pattern: `/^(?:I |we )*invite "([^"]*)" to the workspace as "([^"]*)"$/`

### Then the pending invitations should list "webship-test@example.com" as "Member"

The pending invitations of the workspace (the members page's "Pending" list) list an email address, with a role when given, or do not.

```gherkin
Then the pending invitations should list "webship-test@example.com" as "Member"
Then the pending invitations should not list "webship-test@example.com"
And the pending invitations should list "webship-test-admin@example.com" as "Admin"
Then the pending invitations should list "guest@example.com"
Then the pending invitations should not list "guest@example.com"
```

Pattern: `/^the pending invitations should( not)? list "([^"]*)"(?: as "([^"]*)")?$/`

### When I revoke the invitation of "webship-test@example.com"

Revoke a pending invitation (its row's "Invite actions", "Revoke invitation", then the dialog's "Revoke"): its link stops working and the row goes.

```gherkin
When I revoke the invitation of "webship-test@example.com"
And we revoke the invitation of "webship-test-admin@example.com"
When revoke the invitation of "guest@example.com"
When I revoke the invitation of "writer@example.com"
Then I revoke the invitation of "webship-test@example.com"
```

Pattern: `/^(?:I |we )*revoke the invitation of "([^"]*)"$/`

### When I create the group "webship-test group"

Make a group of the workspace (the groups page's "Create group" dialog), with a description when given; the group's page opens.

```gherkin
When I create the group "webship-test group"
When I create the group "Writers" with the description "People who write the handbook"
And we create the group "webship-test readers"
When create the group "Engineering"
When I create the group "webship-test group" with the description "Made by a test"
```

Pattern: `/^(?:I |we )*create the group "([^"]*)"(?: with the description "([^"]*)")?$/`

### Then the groups should list "Everyone"

The groups of the workspace (its settings' "Groups" page) list a group, or do not.

```gherkin
Then the groups should list "Everyone"
Then the groups should not list "webship-test group"
And the groups should list "webship-test group"
Then the groups should list "Writers"
Then the groups should not list "Readers"
```

Pattern: `/^the groups should( not)? list "([^"]*)"$/`

### When I delete the group "webship-test group"

Delete a group of the workspace (its row's "Group actions", "Delete group", then the dialog's "Delete"); its members lose what the group gave them.

```gherkin
When I delete the group "webship-test group"
And we delete the group "webship-test readers"
When delete the group "Writers"
When I delete the group "Engineering"
Then I delete the group "webship-test group"
```

Pattern: `/^(?:I |we )*delete the group "([^"]*)"$/`

### When I add "member" to the group "webship-test group"

Add a member of the workspace to a group (the group's page, "Add group members"): the name is typed and picked from the list the box offers.

```gherkin
When I add "member" to the group "webship-test group"
And we add "administrator" to the group "webship-test group"
When add "member" to the group "Writers"
When I add "administrator" to the group "Engineering"
Then I add "member" to the group "webship-test readers"
```

Pattern: `/^(?:I |we )*add "([^"]*)" to the group "([^"]*)"$/`

### Then the group "webship-test group" should list "member"

The members of a group (its page) list a person, or do not.

```gherkin
Then the group "webship-test group" should list "member"
Then the group "webship-test group" should not list "administrator"
And the group "Everyone" should list "administrator"
Then the group "Everyone" should list "member@example.com"
Then the group "Writers" should not list "member"
```

Pattern: `/^the group "([^"]*)" should( not)? list "([^"]*)"$/`

### When I turn on the preference "Full page width"

Turn a switch of the account's preferences on or off ("Full page width", "Fixed editor toolbar", "Page updates", …); the app saves it at once.

```gherkin
When I turn on the preference "Full page width"
When I turn off the preference "Full page width"
And we turn on the preference "Fixed editor toolbar"
When turn off the preference "Page updates"
When I turn on the preference "Page updates"
```

Pattern: `/^(?:I |we )*turn (on|off) the preference "([^"]*)"$/`

### Then the preference "Full page width" should be on

A switch of the account's preferences is on or off, read from the page drawn anew (what the app saved).

```gherkin
Then the preference "Full page width" should be on
Then the preference "Full page width" should be off
And the preference "Fixed editor toolbar" should be off
Then the preference "Page updates" should be on
Then the preference "Comment mentions" should be on
```

Pattern: `/^the preference "([^"]*)" should be (on|off)$/`

### When I choose the "Dark" theme

Choose the colour theme of the account's preferences ("Light", "Dark", "System settings"); the page is drawn in it at once.

```gherkin
When I choose the "Dark" theme
When I choose the "Light" theme
And we choose the "Dark" theme
When choose the "Light" theme
Then I choose the "Dark" theme
```

Pattern: `/^(?:I |we )*choose the "([^"]*)" theme$/`

### Then the page should be drawn in the dark scheme

The page is drawn in the dark or the light colour scheme (the scheme the app sets on the page's root element).

```gherkin
Then the page should be drawn in the dark scheme
Then the page should be drawn in the light scheme
And the page should be drawn in the dark scheme
Then the page should be drawn in the light scheme
Then the page should be drawn in the dark scheme
```

Pattern: `/^the page should be drawn in the (dark|light) scheme$/`

### When I search the pages for "Getting started"

Search the wiki's pages from the header's "Search" button: the words are typed into the search dialog and the step waits for its count of results.

```gherkin
When I search the pages for "Getting started"
When I search the pages for "handbook"
And we search the pages for "install"
When search the pages for "zzqqxx-nothing"
When I search the pages for "Release"
```

Pattern: `/^(?:I |we )*search the pages for "([^"]*)"$/`

### Then the search should find the page "Getting started"

The open search dialog finds a page by its title (a result link starts with it), or does not; or finds nothing at all.

```gherkin
Then the search should find the page "Getting started"
Then the search should not find the page "webship-test page"
Then the search should find nothing
And the search should find the page "Install"
Then the search should find the page "Release notes"
```

Pattern: `/^the search should(?: find nothing|( not)? find the page "([^"]*)")$/`

### Given I log in as "administrator"

Sign in through the sign-in form as an account of worldParameters.users, by its handle, and prove the session from the account menu of the header (it names the account's email address).

```gherkin
Given I log in as "administrator"
When I log in as "member"
And we log in as "administrator"
Given log in as "member"
When I log in as "administrator"
```

Pattern: `/^(?:I |we )*log in as "([^"]*)"$/`

### Given I am logged in as "administrator"

A session of an account of worldParameters.users, opened through the sign-in form, as the first step of a scenario. The account menu proves it.

```gherkin
Given I am logged in as "administrator"
Given I am logged in as "member"
And we are logged in as "administrator"
Given am logged in as "member"
Given I am logged in as "administrator"
```

Pattern: `/^(?:I |we )*(?:am|are) logged in as "([^"]*)"$/`

### When I try to log in with the email "administrator@example.com" and the password "wrong-password"

Try to sign in with an email address and a password the scenario gives (for the refusals): the step only fills and sends the form; the next step says what the page should show.

```gherkin
When I try to log in with the email "administrator@example.com" and the password "wrong-password"
When I try to log in with the email "nobody@example.com" and the password "Not-the-password-1"
And we try to log in with the email "member@example.com" and the password "12345678"
When try to log in with the email "member@example.com" and the password "not-it-at-all"
When I try to log in with the email "someone@example.org" and the password "secret-words"
```

Pattern: `/^(?:I |we )*try to log in with the email "([^"]*)" and the password "([^"]*)"$/`

### Then the login should be refused with "Email or password does not match"

The sign-in was refused: the page stays on the sign-in form and shows the app's notice with this text.

```gherkin
Then the login should be refused with "Email or password does not match"
Then the login should be refused with "does not match"
And the login should be refused with "Email or password does not match"
Then the login should be refused with "Email or password"
Then the login should be refused with "password does not match"
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

### When I log out

Sign out through the account menu of the header ("Logout"), and prove the session ended: the sign-in form shows.

```gherkin
When I log out
And we log out
When log out
Then I log out
Given I log out
```

Pattern: `/^(?:I |we )*log out$/`

### Then I should be logged in as "administrator"

Who is signed in, from the account menu of the header: an open session (of an account of worldParameters.users, named by its handle), or none (the page shows the sign-in form instead).

```gherkin
Then I should be logged in as "administrator"
Then I should not be logged in
And we should be logged in as "member"
Then I should be logged in
Then should not be logged in as "member"
```

Pattern: `/^(?:I |we )*should( not)? be logged in(?: as "([^"]*)")?$/`

### When I set up the workspace "Webship Wiki" as "administrator"

Set up a new instance: its setup form makes the workspace and its owner, an account of worldParameters.users (its display name is its handle), and opens the owner's session. The setup form shows only while the instance has no workspace (a build with FIRST_RUN=1).

```gherkin
When I set up the workspace "Webship Wiki" as "administrator"
Given we set up the workspace "Team Wiki" as "administrator"
When set up the workspace "Docs" as "owner"
And I set up the workspace "Webship Wiki" as "administrator"
When I set up the workspace "Handbook" as "administrator"
```

Pattern: `/^(?:I |we )*set up the workspace "([^"]*)" as "([^"]*)"$/`

### Then I should see the notice "Page moved to trash"

The app shows a notice (its toast message at the corner of the page) with this text, or none such.

```gherkin
Then I should see the notice "Page moved to trash"
Then I should not see the notice "Comment deleted successfully"
And we should see the notice "Space created successfully"
Then should see the notice "Invitation sent"
Then I should see the notice "Group deleted successfully"
```

Pattern: `/^(?:I |we )*should( not)? see the notice "([^"]*)"$/`

### Then the field "Your Email" should show the error "Email is required"

A field of a form (by its label) shows an error message under it, or shows none: the message the field points to (its aria-describedby) once the form marks it invalid.

```gherkin
Then the field "Your Email" should show the error "Email is required"
Then the field "Space name" should not show the error "Too small"
And the field "Password" should show the error "Password must be at least 8 characters"
Then the field "Your Name" should show the error "Name is required"
Then the field "Space slug" should show the error "must start with a letter or number"
```

Pattern: `/^the field "([^"]*)" should( not)? show the error "([^"]*)"$/`

### When I share the page to the web

Share the page open now to the web, or stop sharing it: the "Share to web" switch of its "Share" dialog ("Publish" tab). Once shared, the dialog shows the public link, which the scenario keeps for "I open the public link of the page"; the dialog is closed again.

```gherkin
When I share the page to the web
When I stop sharing the page to the web
And we share the page to the web
When stop sharing the page to the web
Then I share the page to the web
```

Pattern: `/^(?:I |we )*(share|stop sharing) the page to the web$/`

### Then the page should be shared to the web

The page open now is shared to the web, or is not (its "Share" dialog says so; the dialog is closed again).

```gherkin
Then the page should be shared to the web
Then the page should not be shared to the web
And the page should be shared to the web
Then the page should not be shared to the web
Then the page should be shared to the web
```

Pattern: `/^the page should( not)? be shared to the web$/`

### When I open the public link of the page

Open the public link of the page this scenario shared to the web (as a visitor, when the session was closed first): the shared page shows.

```gherkin
When I open the public link of the page
And we open the public link of the page
When open the public link of the page
Given I open the public link of the page
Then I open the public link of the page
```

Pattern: `/^(?:I |we )*open the public link of the page$/`

### Then I should see the shared page "webship-test page"

The page the browser shows is the public view of a shared page (no sign-in, its own page tree), or is not (the public link leads nowhere once sharing stopped).

```gherkin
Then I should see the shared page "webship-test page"
Then I should not see the shared page "webship-test page"
And we should see the shared page "Getting started"
Then should see the shared page "webship-test page"
Then I should not see the shared page "Getting started"
```

Pattern: `/^(?:I |we )*should( not)? see the shared page "([^"]*)"$/`

### When I open the space "Handbook"

Open a space from the list of spaces, by its name: its sidebar and page tree show.

```gherkin
When I open the space "Handbook"
Given I open the space "General"
And we open the space "Handbook"
When open the space "webship-test space"
When I open the space "Engineering"
```

Pattern: `/^(?:I |we )*open the space "([^"]*)"$/`

### Then the list of spaces should show "Handbook"

The list of spaces (the "Spaces" page) shows a space by its name, or does not.

```gherkin
Then the list of spaces should show "Handbook"
Then the list of spaces should not show "webship-test space"
And the list of spaces should show "General"
Then the list of spaces should show "Engineering"
Then the list of spaces should not show "Archive"
```

Pattern: `/^the list of spaces should( not)? show "([^"]*)"$/`

### When I create the space "webship-test space" with the slug "webship-test-space"

Make a space through the "Create space" dialog of the Spaces page: its name, the slug of its address and, when given, its description. The new space opens.

```gherkin
When I create the space "webship-test space" with the slug "webship-test-space"
When I create the space "Engineering" with the slug "eng" and the description "How we build"
And we create the space "webship-test notes" with the slug "webship-test-notes"
When create the space "Docs" with the slug "docs"
When I create the space "webship-test space" with the slug "webship-test-space" and the description "Made by a test"
```

Pattern: `/^(?:I |we )*create the space "([^"]*)" with the slug "([^"]*)"(?: and the description "([^"]*)")?$/`

### When I try to create the space "" with the slug ""

Open the "Create space" dialog and send it with what the scenario gives (for the errors of the form): the dialog stays open on an error, and the next step reads it.

```gherkin
When I try to create the space "" with the slug ""
When I try to create the space "x" with the slug "-bad"
And we try to create the space "Handbook" with the slug "handbook"
When try to create the space "A" with the slug "a"
When I try to create the space "webship-test space" with the slug "_x"
```

Pattern: `/^(?:I |we )*try to create the space "([^"]*)" with the slug "([^"]*)"$/`

### When I open the "Members" tab of the space settings

Open the settings of the space open now (its "Space settings" dialog) on one of its tabs: "Settings", "Members" or "Security".

```gherkin
When I open the "Members" tab of the space settings
When I open the "Settings" tab of the space settings
And we open the "Members" tab of the space settings
When open the "Security" tab of the space settings
When I open the "Settings" tab of the space settings
```

Pattern: `/^(?:I |we )*open the "([^"]*)" tab of the space settings$/`

### When I add "Everyone" to the members of the space as "Can view"

Add a group or a person to the members of the space open now, with a role ("Full access", "Can edit", "Can view"), through the "Add space members" dialog of its settings: the name is typed and picked from the list the box offers.

```gherkin
When I add "Everyone" to the members of the space as "Can view"
When I add "member" to the members of the space as "Can edit"
And we add "Everyone" to the members of the space as "Can edit"
When add "administrator" to the members of the space as "Full access"
When I add "Writers" to the members of the space as "Can view"
```

Pattern: `/^(?:I |we )*add "([^"]*)" to the members of the space as "([^"]*)"$/`

### Then the members of the space should list "Everyone" as "Can view"

The members of the space open now (the "Members" tab of its settings) list a group or a person, with a role when given, or do not list them.

```gherkin
Then the members of the space should list "Everyone" as "Can view"
Then the members of the space should not list "Everyone"
And the members of the space should list "administrator" as "Full access"
Then the members of the space should list "Everyone"
Then the members of the space should not list "member"
```

Pattern: `/^the members of the space should( not)? list "([^"]*)"(?: as "([^"]*)")?$/`

### When I remove "Everyone" from the members of the space

Remove a group or a person from the members of the space open now, through its "Member actions" menu, and confirm.

```gherkin
When I remove "Everyone" from the members of the space
When I remove "member" from the members of the space
And we remove "Writers" from the members of the space
When remove "Everyone" from the members of the space
When I remove "Readers" from the members of the space
```

Pattern: `/^(?:I |we )*remove "([^"]*)" from the members of the space$/`

### When I move the space to the trash

Move the space open now to the trash, from the "Settings" tab of its settings ("Delete space", then the dialog's "Move to trash"). The space leaves the list of spaces; its pages go with it.

```gherkin
When I move the space to the trash
And we move the space to the trash
When move the space to the trash
Then I move the space to the trash
Given I move the space to the trash
```

Pattern: `/^(?:I |we )*move the space to the trash$/`

### When I delete the space "webship-test space" from the trash for good

Delete a space for good from the trash of spaces (the workspace settings' "Spaces" page, its "Trash" view): its "Permanently delete" action, then its name typed to confirm. Its pages, comments and members go with it.

```gherkin
When I delete the space "webship-test space" from the trash for good
And we delete the space "Engineering" from the trash for good
When delete the space "webship-test notes" from the trash for good
When I delete the space "Docs" from the trash for good
Then I delete the space "webship-test space" from the trash for good
```

Pattern: `/^(?:I |we )*delete the space "([^"]*)" from the trash for good$/`

### Then the trash of spaces should hold "webship-test space"

The trash of spaces (the "Spaces" settings page, its "Trash" view) holds a space, or does not.

```gherkin
Then the trash of spaces should hold "webship-test space"
Then the trash of spaces should not hold "webship-test space"
And the trash of spaces should hold "Engineering"
Then the trash of spaces should not hold "Handbook"
Then the trash of spaces should hold "Docs"
```

Pattern: `/^the trash of spaces should( not)? hold "([^"]*)"$/`
