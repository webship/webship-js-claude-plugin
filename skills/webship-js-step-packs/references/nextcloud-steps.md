# @webship-js/nextcloud-steps

> Source: @webship-js/nextcloud-steps 2.0.3 (npm, MIT), https://github.com/webship/nextcloud-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I go to the accounts page
- Then the account list should show "editor"
- Then the account "administrator" should be in the group "admin"
- When I search the accounts for "edit"
- When I open the "Admins" account list
- When I try to create the account "editor"
- Then the new account should be refused with "User already exists"
- When I go to the activity stream
- When I filter the activity stream by "File changes"
- Then the newest activity should be "You created meeting-notes.md"
- Then the activity stream should show "You created meeting-notes.md"
- When I open the "Files" app
- Then I should be in the "Files" app
- Then the apps menu should list "Files"
- Then the user menu should offer "Accounts"
- When I choose "Settings" in the user menu
- When I set my status to "Away"
- Then my status should be "Away"
- Then I should see the error page "Access forbidden"
- When I go to the dashboard
- Then the dashboard should greet "User"
- Then the dashboard should show the "Recommended files" widget
- When I add the "Favorite files" widget to the dashboard
- Then the "Favorite files" widget should list "meeting-notes.md"
- Given "user" has the file "meeting-notes.md"
- Given "user" has the folder "Project files"
- Given "user" has shared the file "meeting-notes.md" with "editor"
- When I go to the files
- When I go to the folder "Project files"
- When I open the folder "Project files"
- When I open the "Favorites" files view
- When I go to the deleted files
- Then the file list should show "meeting-notes.md"
- Then the file list should be empty
- When I upload the file "meeting-notes.md"
- When I create the folder "Project files"
- When I rename "meeting-notes.md" to "minutes.md"
- When I move "meeting-notes.md" to the folder "Project files"
- When I copy "meeting-notes.md" to the folder "Project files"
- When I delete "meeting-notes.md"
- Then the deleted files should list "meeting-notes.md"
- When I restore "meeting-notes.md" from the deleted files
- When I add "meeting-notes.md" to the favorites
- Then "meeting-notes.md" should be marked as a favorite
- When I open the details of "meeting-notes.md"
- Then the details should show "meeting-notes.md"
- When I open the "Activity" tab of the details
- Then the details tab should show "You created meeting-notes.md"
- When I close the details
- Then a message "Delete file: done" should pop up
- Given "user" has the notification "Quarterly review is due"
- When I open the notifications
- Then the notifications should show "Quarterly review is due"
- When I dismiss the notification "Quarterly review is due"
- When I dismiss all notifications
- Then I should have no notifications
- When I ask for a password reset link for "user"
- Then an email about "password reset" should be sent to "user"
- Then no email should be sent to "nobody@example.com"
- When I open the password reset link of the email to "user"
- When I choose the new password "Webship-New-Pass-1"
- When I search for "team" in the unified search
- Then the unified search should find "team-photo.png" in "Files"
- Then the unified search should find nothing
- When I open the search result "team-photo.png"
- Given I am a logged in user with the "user" user
- Given I am not logged in
- Given I am on the login page
- When I go to the login page
- When I log in as "user" with the login form
- When I log in with the username "user" and the password "Wrong-password-1"
- Then the login should be refused with "Wrong login or password."
- When I log out
- Then I should be logged in
- Then I should be logged in as "user"
- Then I should not be logged in
- Then I should be on the login page
- When I go to the personal settings
- When I open the "Security" section of the personal settings
- When I set my "Headline" to "Planning lead"
- Then my "Headline" should be "Planning lead"
- When I change my password to "Webship-Changed-2026"
- When I change my password with the wrong current password "Wrong-password-1"
- When I choose the "Dark theme" appearance
- Then the "Dark theme" appearance should be in use
- When I share "meeting-notes.md" with "editor"
- Then "meeting-notes.md" should be shared with "editor"
- When I create a public link for "team-photo.png"
- When I protect the public link of "team-photo.png" with the password "Webship-Share-2026"
- When I set the public link of "team-photo.png" to expire in 30 days
- Then the public link of "team-photo.png" should expire in 30 days
- When I open the public link of "team-photo.png" as a visitor
- Then I should be asked for the password of the share
- When I enter the share password "Webship-Share-2026"
- Then the share password should be refused
- Then the shared file "team-photo.png" should be shown
- When I open the file "team-photo.png"
- Then the viewer should show the image "team-photo.png"
- Then the viewer should show the PDF "annual-report.pdf"
- Then the PDF should have 2 pages
- Then the PDF should show "Annual report 2026"
- Then the viewer should show the text "Meeting notes"
- When I close the viewer

Cucumber step definitions for testing a Nextcloud file and collaboration server, a plugin for webship-js (Playwright and Cucumber): the login and its refusal, logging out and the forgotten password through the mail catcher, the header (apps menu, user menu, online status, error pages) and the dashboard with its widgets, Files (upload, new folder, rename, move or copy, delete and restore from the deleted files, favorites, the details sidebar and its tabs), sharing with an account and a public link with a password and an expiration date opened as a visitor, the viewers for pictures, PDF and text, the unified search, notifications, the activity stream, the personal settings (profile, password, theme) and the administrator's accounts page, read only or with its refusals.

- Install: `npm install --save-dev @webship-js/nextcloud-steps`
- npm: https://www.npmjs.com/package/@webship-js/nextcloud-steps
- Source: https://github.com/webship/nextcloud-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions
- Load it: add `'node_modules/@webship-js/nextcloud-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (103)

### When I go to the accounts page

Go to the accounts page of the site (the administrator's list of accounts). Another account gets the server's "Access forbidden" page, which the step leaves on screen.

```gherkin
When I go to the accounts page
When we go to the accounts page
And I go to the accounts page
When I go to the accounts page
When I go to the accounts page
```

Pattern: `/^(?:I|we) go to the accounts page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-go-to-the-accounts-page

### Then the account list should show "editor"

The accounts list shows an account (a handle of the registry, by its username) — or does not.

```gherkin
Then the account list should show "editor"
Then the account list should show "administrator"
Then the account list should not show "editor"
And the account list should show "user"
But the account list should not show "user"
```

Pattern: `/^the account list should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-the-account-list-should-show

### Then the account "administrator" should be in the group "admin"

The row of an account in the accounts list names a group of the account (its "Groups" column).

```gherkin
Then the account "administrator" should be in the group "admin"
Then the account "editor" should not be in the group "admin"
And the account "administrator" should be in the group "admin"
Then the account "user" should not be in the group "admin"
But the account "editor" should not be in the group "admin"
```

Pattern: `/^the account "([^"]*)" should( not)? be in the group "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-the-account-should-be-in-the-group

### When I search the accounts for "edit"

Search the accounts list (its box "Search accounts and groups…"); the step waits for the server's answer.

```gherkin
When I search the accounts for "edit"
When I search the accounts for "administrator"
When we search the accounts for "user"
And I search the accounts for "example.com"
When I search the accounts for "nobody"
```

Pattern: `/^(?:I|we) search the accounts for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-search-the-accounts-for

### When I open the "Admins" account list

Show one list of the accounts navigation by its words: All accounts, Admins, Recently active, Disabled accounts, a group.

```gherkin
When I open the "Admins" account list
When I open the "All accounts" account list
When I open the "Recently active" account list
When we open the "Admins" account list
And I open the "All accounts" account list
```

Pattern: `/^(?:I|we) open the "([^"]*)" account list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-open-the-account-list

### When I try to create the account "editor"

Try to make an account with a name that is taken, as a person does ("New account", its name and a password, "Add new account"): for the refusal. The server refuses it and the dialog stays open; no account is made.

```gherkin
When I try to create the account "editor"
When I try to create the account "user"
When we try to create the account "administrator"
And I try to create the account "editor"
When I try to create the account "user"
```

Pattern: `/^(?:I|we) try to create the account "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-try-to-create-the-account

### Then the new account should be refused with "User already exists"

The new account was refused, with the server's words (as a part of the message that popped up); the dialog is still open, and the step closes it.

```gherkin
Then the new account should be refused with "User already exists"
Then the new account should be refused with "already exists"
And the new account should be refused with "User already exists"
Then the new account should be refused with "User already exists"
Then the new account should be refused with "Unable to proceed"
```

Pattern: `/^the new account should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-the-new-account-should-be-refused-with

### When I go to the activity stream

Go to the activity stream (all activities).

```gherkin
When I go to the activity stream
When we go to the activity stream
And I go to the activity stream
When I go to the activity stream
When I go to the activity stream
```

Pattern: `/^(?:I|we) go to the activity stream$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-go-to-the-activity-stream

### When I filter the activity stream by "File changes"

Show the activities of one filter of the activity navigation, by its words: All activities, By you, By others, Favorites, File changes, File shares, Security and the others it lists.

```gherkin
When I filter the activity stream by "File changes"
When I filter the activity stream by "By you"
When I filter the activity stream by "File shares"
When we filter the activity stream by "Favorites"
And I filter the activity stream by "All activities"
```

Pattern: `/^(?:I|we) filter the activity stream by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-filter-the-activity-stream-by

### Then the newest activity should be "You created meeting-notes.md"

The newest activity of the stream on screen reads as given (the words a person reads, as the whole subject): "You created meeting-notes.md", "You shared team-photo.png with Editor".

```gherkin
Then the newest activity should be "You created meeting-notes.md"
Then the newest activity should be "You shared team-photo.png with Editor"
And the newest activity should be "You deleted budget.txt"
Then the newest activity should be "You renamed meeting-notes.md to minutes.md"
Then the newest activity should be "You restored budget.txt"
```

Pattern: `/^the newest activity should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-the-newest-activity-should-be

### Then the activity stream should show "You created meeting-notes.md"

The activity stream on screen lists an activity (the words given, as a part of its subject) — or does not.

```gherkin
Then the activity stream should show "You created meeting-notes.md"
Then the activity stream should show "with Editor"
Then the activity stream should not show "You deleted meeting-notes.md"
And the activity stream should show "You restored"
But the activity stream should not show "shared"
```

Pattern: `/^the activity stream should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-the-activity-stream-should-show

### When I open the "Files" app

Open an app with the apps menu of the header, as a person does: the menu opened, the app chosen; the step waits for the app's page.

```gherkin
When I open the "Files" app
When I open the "Activity" app
When I open the "Dashboard" app
When we open the "Photos" app
And I open the "Files" app
```

Pattern: `/^(?:I|we) open the "([^"]*)" app$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-open-the-app

### Then I should be in the "Files" app

The app on screen is the one named: the header says it ("Open apps menu, currently in Files").

```gherkin
Then I should be in the "Files" app
Then I should be in the "Dashboard" app
Then we should be in the "Activity" app
And I should be in the "Files" app
Then I should be in the "Files" app
```

Pattern: `/^(?:I|we) should be in the "([^"]*)" app$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-i-should-be-in-the-app

### Then the apps menu should list "Files"

The apps menu of the header lists an app — or does not.

```gherkin
Then the apps menu should list "Files"
Then the apps menu should list "Activity"
Then the apps menu should not list "Mail"
And the apps menu should list "Photos"
But the apps menu should not list "Calendar"
```

Pattern: `/^the apps menu should( not)? list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-the-apps-menu-should-list

### Then the user menu should offer "Accounts"

The user menu of the header offers an entry (Settings, Accounts, Administration settings, Log out…) — or does not. An administrator's menu offers more than an account's.

```gherkin
Then the user menu should offer "Accounts"
Then the user menu should offer "Administration settings"
Then the user menu should not offer "Accounts"
And the user menu should offer "Log out"
But the user menu should not offer "Administration settings"
```

Pattern: `/^the user menu should( not)? offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-the-user-menu-should-offer

### When I choose "Settings" in the user menu

Choose an entry of the user menu of the header (Settings, Appearance and accessibility, Accounts…); the step waits for its page.

```gherkin
When I choose "Settings" in the user menu
When I choose "Accounts" in the user menu
When I choose "Appearance and accessibility" in the user menu
When we choose "Personal settings" in the user menu
And I choose "Help & privacy" in the user menu
```

Pattern: `/^(?:I|we) choose "([^"]*)" in the user menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-choose-in-the-user-menu

### When I set my status to "Away"

Set the account's online status (Online, Away, Busy, Do not disturb, Invisible) with the status entry of the user menu and its "Online status" dialog. The status the account had is put back after the scenario.

```gherkin
When I set my status to "Away"
When I set my status to "Do not disturb"
When I set my status to "Online"
When we set my status to "Busy"
And I set my status to "Invisible"
```

Pattern: `/^(?:I|we) set my status to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-set-my-status-to

### Then my status should be "Away"

The account's online status is the one named, as the header says it to a screen reader ("Avatar of User — Away").

```gherkin
Then my status should be "Away"
Then my status should be "Online"
And my status should be "Do not disturb"
Then my status should be "Away"
Then my status should be "Busy"
```

Pattern: `/^my status should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-my-status-should-be

### Then I should see the error page "Access forbidden"

The server shows one of its error pages, by its heading: "Access forbidden" (a page the account may not open), "Page not found".

```gherkin
Then I should see the error page "Access forbidden"
Then I should see the error page "Page not found"
Then we should see the error page "Access forbidden"
Then I should see the error page "Access forbidden"
And I should see the error page "Page not found"
```

Pattern: `/^(?:I|we) should see the error page "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-i-should-see-the-error-page

### When I go to the dashboard

Go to the dashboard of the account.

```gherkin
When I go to the dashboard
When we go to the dashboard
And I go to the dashboard
When I go to the dashboard
When I go to the dashboard
```

Pattern: `/^(?:I|we) go to the dashboard$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-go-to-the-dashboard

### Then the dashboard should greet "User"

The dashboard greets the account by its name ("Good morning, User": the time of day changes, the name does not).

```gherkin
Then the dashboard should greet "User"
Then the dashboard should greet "Editor"
Then the dashboard should greet "Administrator"
And the dashboard should greet "User"
Then the dashboard should greet "Editor"
```

Pattern: `/^the dashboard should greet "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-the-dashboard-should-greet

### Then the dashboard should show the "Recommended files" widget

The dashboard shows a widget (by its title) — or does not.

```gherkin
Then the dashboard should show the "Recommended files" widget
Then the dashboard should show the "Favorite files" widget
Then the dashboard should not show the "Favorite files" widget
And the dashboard should show the "Recent activity" widget
But the dashboard should not show the "Recent activity" widget
```

Pattern: `/^the dashboard should( not)? show the "([^"]*)" widget$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-the-dashboard-should-show-the-widget

### When I add the "Favorite files" widget to the dashboard

Add a widget to the dashboard, or remove one, as a person does: "Customize", the widget ticked or unticked, "Close". The step waits for the server to save the layout; the layout the account had is put back after the scenario.

```gherkin
When I add the "Favorite files" widget to the dashboard
When I add the "Recent activity" widget to the dashboard
When I remove the "Recommended files" widget from the dashboard
When we add the "Favorite files" widget to the dashboard
When I remove the "Favorite files" widget from the dashboard
```

Pattern: `/^(?:I|we) (add|remove) the "([^"]*)" widget (?:to|from) the dashboard$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-add-the-widget-to-the-dashboard

### Then the "Favorite files" widget should list "meeting-notes.md"

A widget of the dashboard lists an item (a file, an activity) — or, with "say", shows a note ("No favorites").

```gherkin
Then the "Favorite files" widget should list "meeting-notes.md"
Then the "Favorite files" widget should say "No favorites"
Then the "Recent activity" widget should list "meeting-notes.md"
And the "Recommended files" widget should say "No recommendations yet"
Then the "Favorite files" widget should list "Project files"
```

Pattern: `/^the "([^"]*)" widget should (list|say) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-the-widget-should-list

### Given "user" has the file "meeting-notes.md"

Give an account of the registry a file of the fixtures, at the top of its files or in a folder (made when it is not there), as test data. The file is removed after the scenario.

```gherkin
Given "user" has the file "meeting-notes.md"
Given "user" has the file "team-photo.png" in the folder "Project files"
Given "editor" has the file "annual-report.pdf"
And "user" has the file "budget.txt" in the folder "Project files/Reports"
Given "administrator" has the file "meeting-notes.md"
```

Pattern: `/^"([^"]*)" has the file "([^"]*)"(?: in the folder "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/given-has-the-file

### Given "user" has the folder "Project files"

Give an account of the registry a folder (by its path from the top; the folders above it are made too), as test data. The folder is removed after the scenario.

```gherkin
Given "user" has the folder "Project files"
Given "user" has the folder "Project files/Reports"
Given "editor" has the folder "Archive"
And "user" has the folder "Meeting minutes"
Given "administrator" has the folder "Project files"
```

Pattern: `/^"([^"]*)" has the folder "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/given-has-the-folder

### Given "user" has shared the file "meeting-notes.md" with "editor"

As test data, an account of the registry has shared one of its files (by its path from the top; uploaded from the fixtures when it does not have it) with another account of the registry, through the server's sharing API. The file and the share are removed after the scenario.

```gherkin
Given "user" has shared the file "meeting-notes.md" with "editor"
Given "user" has shared the file "Project files/team-photo.png" with "editor"
Given "editor" has shared the file "annual-report.pdf" with "user"
And "user" has shared the file "budget.txt" with "administrator"
Given "administrator" has shared the file "meeting-notes.md" with "user"
```

Pattern: `/^"([^"]*)" has shared the file "([^"]*)" with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/given-has-shared-the-file-with

### When I go to the files

Go to the file list at the top of the account's files ("All files").

```gherkin
When I go to the files
When we go to the files
When I go to the files
And I go to the files
When I go to the files
```

Pattern: `/^(?:I|we) go to the files$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-go-to-the-files

### When I go to the folder "Project files"

Go straight to a folder of the account's files by its path from the top (a/b for a folder in a folder).

```gherkin
When I go to the folder "Project files"
When I go to the folder "Project files/Reports"
When we go to the folder "Project files"
And I go to the folder "Project files"
When I go to the folder "Archive"
```

Pattern: `/^(?:I|we) go to the folder "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-go-to-the-folder

### When I open the folder "Project files"

Open a folder of the list, as a person does: its name, clicked. The list then shows what is in it.

```gherkin
When I open the folder "Project files"
When we open the folder "Project files"
And I open the folder "Reports"
When I open the folder "Project files"
When I open the folder "Archive"
```

Pattern: `/^(?:I|we) open the folder "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-open-the-folder

### When I open the "Favorites" files view

Open one of the views of the files navigation by its words: Recent, Favorites, Shares, Shared with you, Shared with others, Shared by link, Tags, Deleted files and the others the navigation lists. A view of the Shares menu opens the menu first.

```gherkin
When I open the "Favorites" files view
When I open the "Shared with you" files view
When I open the "Recent" files view
When we open the "Deleted files" files view
When I open the "Shared with others" files view
```

Pattern: `/^(?:I|we) open the "([^"]*)" files view$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-open-the-files-view

### When I go to the deleted files

Go to the deleted files of the account (its trash bin).

```gherkin
When I go to the deleted files
When we go to the deleted files
And I go to the deleted files
When I go to the deleted files
When I go to the deleted files
```

Pattern: `/^(?:I|we) go to the deleted files$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-go-to-the-deleted-files

### Then the file list should show "meeting-notes.md"

The file list shows a file or folder (by the name a person reads, with its extension) — or does not.

```gherkin
Then the file list should show "meeting-notes.md"
Then the file list should show "Project files"
Then the file list should not show "meeting-notes.md"
And the file list should show "team-photo.png"
But the file list should not show "minutes.md"
```

Pattern: `/^the file list should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-the-file-list-should-show

### Then the file list should be empty

The file list of the folder or view on screen is empty (its note "No files in here", or the empty note of a view).

```gherkin
Then the file list should be empty
And the file list should be empty
Then the file list should be empty
Then the file list should be empty
But the file list should be empty
```

Pattern: `/^the file list should be empty$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-the-file-list-should-be-empty

### When I upload the file "meeting-notes.md"

Upload a file into the folder on screen, as a person does: "New", "Upload files" and the file chosen. The file is one of the project's (tests/assets/, tests/fixtures/, or a path from the project) or one of the pack's own: meeting-notes.md, budget.txt, team-photo.png, annual-report.pdf. The step waits for the server to store it (its WebDAV PUT) and for the list to show it. What the scenario uploads is removed after it.

```gherkin
When I upload the file "meeting-notes.md"
When I upload the file "team-photo.png"
When I upload the file "annual-report.pdf"
When we upload the file "budget.txt"
When I upload the file "tests/assets/report.pdf"
```

Pattern: `/^(?:I|we) upload the file "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-upload-the-file

### When I create the folder "Project files"

Make a folder in the folder on screen, as a person does: "New", "New folder", its name, "Create". The step waits for the server (its WebDAV MKCOL) and for the list to show it. The folder is removed after the scenario.

```gherkin
When I create the folder "Project files"
When I create the folder "Reports"
When we create the folder "Project files"
And I create the folder "Archive"
When I create the folder "Meeting minutes"
```

Pattern: `/^(?:I|we) create the folder "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-create-the-folder

### When I rename "meeting-notes.md" to "minutes.md"

Rename a file or folder of the list, as a person does: "Actions", "Rename", the new name, Enter. The step waits for the server (its WebDAV MOVE) and for the list to show the new name.

```gherkin
When I rename "meeting-notes.md" to "minutes.md"
When I rename "Project files" to "Projects"
When we rename "budget.txt" to "budget-2027.txt"
And I rename "team-photo.png" to "team.png"
When I rename "minutes.md" to "meeting-notes.md"
```

Pattern: `/^(?:I|we) rename "([^"]*)" to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-rename-to

### When I move "meeting-notes.md" to the folder "Project files"

Move a file or folder of the list into a folder (by its path from the top), with "Actions", "Move or copy" and the destination chosen in its dialog; the step waits for the server (its WebDAV MOVE).

```gherkin
When I move "meeting-notes.md" to the folder "Project files"
When I move "team-photo.png" to the folder "Project files/Reports"
When we move "budget.txt" to the folder "Project files"
And I move "minutes.md" to the folder "Archive"
When I move "Reports" to the folder "Project files"
```

Pattern: `/^(?:I|we) move "([^"]*)" to the folder "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-move-to-the-folder

### When I copy "meeting-notes.md" to the folder "Project files"

Copy a file or folder of the list into a folder (by its path from the top), with "Actions", "Move or copy" and the destination chosen in its dialog; the step waits for the server (its WebDAV COPY).

```gherkin
When I copy "meeting-notes.md" to the folder "Project files"
When I copy "team-photo.png" to the folder "Project files/Reports"
When we copy "budget.txt" to the folder "Project files"
And I copy "minutes.md" to the folder "Archive"
When I copy "Reports" to the folder "Project files"
```

Pattern: `/^(?:I|we) copy "([^"]*)" to the folder "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-copy-to-the-folder

### When I delete "meeting-notes.md"

Delete a file or folder of the list with its "Actions" menu ("Delete file" or "Delete folder"); it goes to the deleted files. The step waits for the server (its WebDAV DELETE) and for the row to leave the list.

```gherkin
When I delete "meeting-notes.md"
When I delete "Project files"
When we delete "budget.txt"
And I delete "team-photo.png"
When I delete "minutes.md"
```

Pattern: `/^(?:I|we) delete "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-delete

### Then the deleted files should list "meeting-notes.md"

The deleted files (the trash bin, on screen) list a file or folder by the name it had — or do not.

```gherkin
Then the deleted files should list "meeting-notes.md"
Then the deleted files should list "Project files"
Then the deleted files should not list "meeting-notes.md"
And the deleted files should list "budget.txt"
But the deleted files should not list "budget.txt"
```

Pattern: `/^the deleted files should( not)? list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-the-deleted-files-should-list

### When I restore "meeting-notes.md" from the deleted files

Restore a file or folder from the deleted files (on screen) with its "Restore" button; the step waits for the server (its WebDAV MOVE back) and for the row to leave the deleted files.

```gherkin
When I restore "meeting-notes.md" from the deleted files
When I restore "Project files" from the deleted files
When we restore "budget.txt" from the deleted files
And I restore "team-photo.png" from the deleted files
When I restore "minutes.md" from the deleted files
```

Pattern: `/^(?:I|we) restore "([^"]*)" from the deleted files$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-restore-from-the-deleted-files

### When I add "meeting-notes.md" to the favorites

Add a file or folder of the list to the favorites, or remove it, with its "Actions" menu; the step waits for the server (its favorites call) and for the star of the row.

```gherkin
When I add "meeting-notes.md" to the favorites
When I add "Project files" to the favorites
When I remove "meeting-notes.md" from the favorites
When we add "budget.txt" to the favorites
When I remove "Project files" from the favorites
```

Pattern: `/^(?:I|we) (add|remove) "([^"]*)" (?:to|from) the favorites$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-add-to-the-favorites

### Then "meeting-notes.md" should be marked as a favorite

A file or folder of the list carries the favorite star — or does not.

```gherkin
Then "meeting-notes.md" should be marked as a favorite
Then "Project files" should be marked as a favorite
Then "meeting-notes.md" should not be marked as a favorite
And "budget.txt" should be marked as a favorite
But "Project files" should not be marked as a favorite
```

Pattern: `/^"([^"]*)" should( not)? be marked as a favorite$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-should-be-marked-as-a-favorite

### When I open the details of "meeting-notes.md"

Open the details of a file or folder of the list (its "Actions" menu, "Details"): the sidebar with its name, its size, its date and its owner, and its tabs (Sharing, Activity, Versions). The step waits for the sidebar's own requests (its shares).

```gherkin
When I open the details of "meeting-notes.md"
When I open the details of "Project files"
When we open the details of "team-photo.png"
And I open the details of "budget.txt"
When I open the details of "minutes.md"
```

Pattern: `/^(?:I|we) open the details of "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-open-the-details-of

### Then the details should show "meeting-notes.md"

The header of the details sidebar shows a text: the name, or a part of its line of size, date and owner ("115 B", "User").

```gherkin
Then the details should show "meeting-notes.md"
Then the details should show "User"
Then the details should show "< 1 KB"
And the details should show "Project files"
Then the details should show "Editor"
```

Pattern: `/^the details should show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-the-details-should-show

### When I open the "Activity" tab of the details

Open a tab of the details sidebar by its words (Sharing, Activity, Versions); the step waits for its content.

```gherkin
When I open the "Activity" tab of the details
When I open the "Sharing" tab of the details
When I open the "Versions" tab of the details
When we open the "Activity" tab of the details
And I open the "Sharing" tab of the details
```

Pattern: `/^(?:I|we) open the "([^"]*)" tab of the details$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-open-the-tab-of-the-details

### Then the details tab should show "You created meeting-notes.md"

The tab of the details sidebar on screen shows a text (the words given, as a part of its content): an activity, a share, a version.

```gherkin
Then the details tab should show "You created meeting-notes.md"
Then the details tab should show "Editor"
Then the details tab should show "Current version"
And the details tab should show "You renamed"
Then the details tab should show "Share link"
```

Pattern: `/^the details tab should show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-the-details-tab-should-show

### When I close the details

Close the details sidebar with its "Close sidebar" button.

```gherkin
When I close the details
When we close the details
And I close the details
When I close the details
Then I close the details
```

Pattern: `/^(?:I|we) close the details$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-close-the-details

### Then a message "Delete file: done" should pop up

A message pops up after the action (the words given, as a part of it): "Created new folder", "Delete file: done", "Wrong password". The messages stay a few seconds, so this step follows the action at once.

```gherkin
Then a message "Delete file: done" should pop up
Then a message "Created new folder" should pop up
Then a message "Wrong password" should pop up
And a message "Restore: done" should pop up
Then a message "User already exists" should pop up
```

Pattern: `/^a message "([^"]*)" should pop up$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-a-message-should-pop-up

### Given "user" has the notification "Quarterly review is due"

Give an account of the registry a notification, as test data: the server's notice from an administrator (its subject and, with "saying", its message), sent through the server's API as the data administrator. The account reads it in its notifications menu; it is removed after the scenario.

```gherkin
Given "user" has the notification "Quarterly review is due"
Given "user" has the notification "Quarterly review is due" saying "Please send your figures by Friday."
Given "editor" has the notification "Budget meeting moved"
And "user" has the notification "Server maintenance tonight"
Given "administrator" has the notification "Backup finished" saying "All files were saved."
```

Pattern: `/^"([^"]*)" has the notification "([^"]*)"(?: saying "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/given-has-the-notification

### When I open the notifications

Open the notifications menu of the header; the step waits for the server's list of notifications.

```gherkin
When I open the notifications
When we open the notifications
And I open the notifications
When I open the notifications
Then I open the notifications
```

Pattern: `/^(?:I|we) open the notifications$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-open-the-notifications

### Then the notifications should show "Quarterly review is due"

The notifications menu lists a notification by its subject (or a part of its message) — or does not.

```gherkin
Then the notifications should show "Quarterly review is due"
Then the notifications should show "Please send your figures by Friday."
Then the notifications should not show "Quarterly review is due"
And the notifications should show "Budget meeting moved"
But the notifications should not show "Budget meeting moved"
```

Pattern: `/^the notifications should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-the-notifications-should-show

### When I dismiss the notification "Quarterly review is due"

Dismiss a notification of the open menu (by its subject) with its "Dismiss" button; the step waits for the server (its DELETE) and for the notification to leave the menu.

```gherkin
When I dismiss the notification "Quarterly review is due"
When we dismiss the notification "Budget meeting moved"
And I dismiss the notification "Quarterly review is due"
When I dismiss the notification "Quarterly review is due"
When I dismiss the notification "Server maintenance tonight"
```

Pattern: `/^(?:I|we) dismiss the notification "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-dismiss-the-notification

### When I dismiss all notifications

Dismiss every notification of the open menu ("Dismiss all notifications"); the step waits for the server.

```gherkin
When I dismiss all notifications
When we dismiss all notifications
And I dismiss all notifications
When I dismiss all notifications
Then I dismiss all notifications
```

Pattern: `/^(?:I|we) dismiss all notifications$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-dismiss-all-notifications

### Then I should have no notifications

The notifications menu has no notification ("No notifications").

```gherkin
Then I should have no notifications
Then we should have no notifications
And I should have no notifications
Then I should have no notifications
But I should have no notifications
```

Pattern: `/^(?:I|we) should have no notifications$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-i-should-have-no-notifications

### When I ask for a password reset link for "user"

Ask for a password reset link on the login page ("Forgot password?", the login or email, "Reset password"); the step waits for the server's answer and for its note. A handle of the users registry stands for its username; anything else is typed as it is.

```gherkin
When I ask for a password reset link for "user"
When I ask for a password reset link for "editor"
When I ask for a password reset link for "nobody@example.com"
When we ask for a password reset link for "user"
When I ask for a password reset link for "user"
```

Pattern: `/^(?:I|we) ask for a password reset link for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-ask-for-a-password-reset-link-for

### Then an email about "password reset" should be sent to "user"

A mail came to an account of the registry (or an address) since the scenario began whose subject has the words given ("password reset"), as the mail catcher of the site has it.

```gherkin
Then an email about "password reset" should be sent to "user"
Then an email about "password reset" should be sent to "editor"
And an email about "password reset" should be sent to "user@example.com"
Then an email about "password reset" should be sent to "user"
Then an email about "reset" should be sent to "user"
```

Pattern: `/^an email about "([^"]*)" should be sent to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-an-email-about-should-be-sent-to

### Then no email should be sent to "nobody@example.com"

No mail came to an address (or an account of the registry) since the scenario began: the server answers every reset the same way, and sends a mail only to an account that exists.

```gherkin
Then no email should be sent to "nobody@example.com"
Then no email should be sent to "user"
And no email should be sent to "nobody@example.com"
Then no email should be sent to "nobody@example.com"
But no email should be sent to "editor"
```

Pattern: `/^no email should be sent to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-no-email-should-be-sent-to

### When I open the password reset link of the email to "user"

Open the password reset link of the newest mail about the password reset to an account of the registry, as a person does from their mailbox.

```gherkin
When I open the password reset link of the email to "user"
When I open the password reset link of the email to "editor"
When we open the password reset link of the email to "user"
And I open the password reset link of the email to "user"
When I open the password reset link of the email to "user"
```

Pattern: `/^(?:I|we) open the password reset link of the email to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-open-the-password-reset-link-of-the-email-to

### When I choose the new password "Webship-New-Pass-1"

Choose a new password on the page of the reset link ("New password", "Reset password"); the server takes it and sends the browser to the login page. Later steps of the scenario log in with it; the registry's password is put back after the scenario.

```gherkin
When I choose the new password "Webship-New-Pass-1"
When we choose the new password "Webship-New-Pass-1"
And I choose the new password "Another-New-Pass-2"
When I choose the new password "Webship-New-Pass-1"
When I choose the new password "Webship-New-Pass-3"
```

Pattern: `/^(?:I|we) choose the new password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-choose-the-new-password

### When I search for "team" in the unified search

Search for a term with the unified search of the header, as a person does: the box clicked, the term typed. The step waits for every provider's search request and for the status line of the results.

```gherkin
When I search for "team" in the unified search
When I search for "annual" in the unified search
When we search for "meeting" in the unified search
And I search for "budget" in the unified search
When I search for "no such thing" in the unified search
```

Pattern: `/^(?:I|we) search for "([^"]*)" in the unified search$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-search-for-in-the-unified-search

### Then the unified search should find "team-photo.png" in "Files"

The unified search found a result under a provider's heading (Files, Apps, Settings) — or did not.

```gherkin
Then the unified search should find "team-photo.png" in "Files"
Then the unified search should find "Teams" in "Apps"
Then the unified search should not find "budget.txt" in "Files"
And the unified search should find "annual-report.pdf" in "Files"
Then the unified search should find "Security" in "Settings"
```

Pattern: `/^the unified search should( not)? find "([^"]*)" in "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-the-unified-search-should-find-in

### Then the unified search should find nothing

The unified search found nothing ("No matching results").

```gherkin
Then the unified search should find nothing
And the unified search should find nothing
Then the unified search should find nothing
But the unified search should find nothing
Then the unified search should find nothing
```

Pattern: `/^the unified search should find nothing$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-the-unified-search-should-find-nothing

### When I open the search result "team-photo.png"

Open a result of the unified search by its words (a file opens in the Files app, in the viewer when it can).

```gherkin
When I open the search result "team-photo.png"
When I open the search result "annual-report.pdf"
When we open the search result "Teams"
And I open the search result "meeting-notes.md"
When I open the search result "Security"
```

Pattern: `/^(?:I|we) open the search result "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-open-the-search-result

### Given I am a logged in user with the "user" user

Log in as an account of the users registry (worldParameters.users) and land where the site sends a logged-in account (its default app): an account that logged in earlier in the run gets its session back; otherwise the login form is filled in and sent.

```gherkin
Given I am a logged in user with the "user" user
Given I am a logged in user with the "editor" user
Given I am a logged in user with the "administrator" user
Given we are a logged in user with the "user" user
When I am a logged in user with the "editor" user
```

Pattern: `/^(?:I am|we are) a logged in user with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/given-i-am-a-logged-in-user-with-the-user

### Given I am not logged in

Make the browser a visitor: its cookies are dropped (the sessions on the server live on for a later scenario), then the site's front page opens, which sends a visitor to the login page.

```gherkin
Given I am not logged in
Given we are not logged in
When I am not logged in
Given I am not logged in
Given I am not logged in
```

Pattern: `/^(?:I am|we are) not logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/given-i-am-not-logged-in

### Given I am on the login page

Be a visitor on the login page: the browser's cookies dropped, then the login page opened.

```gherkin
Given I am on the login page
Given we are on the login page
Given I am on the login page
Given I am on the login page
When I am on the login page
```

Pattern: `/^(?:I am|we are) on the login page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/given-i-am-on-the-login-page

### When I go to the login page

Go to the login page as a person does, with the browser as it is: a browser that is logged in already is sent past it to the site, and the step says so.

```gherkin
When I go to the login page
When we go to the login page
When I go to the login page
When I go to the login page
And I go to the login page
```

Pattern: `/^(?:I|we) go to the login page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-go-to-the-login-page

### When I log in as "user" with the login form

Log in as an account of the users registry with the login form, always (no session taken over): the browser's cookies are dropped first, the login page opened, the form filled in and sent; the step fails when the site refuses the login.

```gherkin
When I log in as "user" with the login form
When I log in as "editor" with the login form
When I log in as "administrator" with the login form
When we log in as "user" with the login form
When I log in as "user" with the login form
```

Pattern: `/^(?:I|we) log in as "([^"]*)" with the login form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-log-in-as-with-the-login-form

### When I log in with the username "user" and the password "Wrong-password-1"

Fill the login form in with a username (or email address) and a password as given, and send it: for the refusals. A handle of the users registry stands for its username.

```gherkin
When I log in with the username "user" and the password "Wrong-password-1"
When I log in with the username "nobody" and the password "Wrong-password-1"
When I log in with the username "user@example.com" and the password "Wrong-password-1"
When we log in with the username "editor" and the password "Wrong-password-1"
When I log in with the username "user" and the password "Wrong-password-1"
```

Pattern: `/^(?:I|we) log in with the username "([^"]*)" and the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-log-in-with-the-username-and-the-password

### Then the login should be refused with "Wrong login or password."

The site refused the login: the login form is on the page again, with the message (the words given, as a part of the message under the fields).

```gherkin
Then the login should be refused with "Wrong login or password."
Then the login should be refused with "Wrong login or password"
And the login should be refused with "Wrong login or password."
Then the login should be refused with "Wrong login or password."
But the login should be refused with "Wrong login"
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-the-login-should-be-refused-with

### When I log out

Log out with the user menu (its "Log out" link), as a person does; the server ends the session and shows the login page. The session the run kept for the account is forgotten.

```gherkin
When I log out
When we log out
And I log out
When I log out
When I log out
```

Pattern: `/^(?:I|we) log out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-log-out

### Then I should be logged in

The server says the browser is logged in (to any account).

```gherkin
Then I should be logged in
Then we should be logged in
And I should be logged in
Then I should be logged in
But I should be logged in
```

Pattern: `/^(?:I|we) should be logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-i-should-be-logged-in

### Then I should be logged in as "user"

The server says the browser is logged in as an account of the users registry (by its username).

```gherkin
Then I should be logged in as "user"
Then I should be logged in as "editor"
Then I should be logged in as "administrator"
Then we should be logged in as "user"
And I should be logged in as "user"
```

Pattern: `/^(?:I|we) should be logged in as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-i-should-be-logged-in-as

### Then I should not be logged in

The server says the browser is not logged in.

```gherkin
Then I should not be logged in
Then we should not be logged in
And I should not be logged in
Then I should not be logged in
But I should not be logged in
```

Pattern: `/^(?:I|we) should not be logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-i-should-not-be-logged-in

### Then I should be on the login page

The login page is on screen: its address and its login form.

```gherkin
Then I should be on the login page
Then we should be on the login page
And I should be on the login page
Then I should be on the login page
Then I should be on the login page
```

Pattern: `/^(?:I|we) should be on the login page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-i-should-be-on-the-login-page

### When I go to the personal settings

Go to the personal settings of the account ("Profile & contact").

```gherkin
When I go to the personal settings
When we go to the personal settings
And I go to the personal settings
When I go to the personal settings
When I go to the personal settings
```

Pattern: `/^(?:I|we) go to the personal settings$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-go-to-the-personal-settings

### When I open the "Security" section of the personal settings

Open a section of the personal settings by the words of its entry in the navigation: Profile & contact, Language & locale, Security, Notifications, Appearance and accessibility, Sharing, Availability, Privacy.

```gherkin
When I open the "Security" section of the personal settings
When I open the "Appearance and accessibility" section of the personal settings
When I open the "Profile & contact" section of the personal settings
When we open the "Sharing" section of the personal settings
And I open the "Notifications" section of the personal settings
```

Pattern: `/^(?:I|we) open the "([^"]*)" section of the personal settings$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-open-the-section-of-the-personal-settings

### When I set my "Headline" to "Planning lead"

Set a field of "Profile & contact" (Full name, Headline, Organisation, Role, Location, Phone number, Website…), as a person does: the field changed; the page saves it by itself a moment later, and the step waits for the server and for the field's check mark. The value the account had is put back after the scenario.

```gherkin
When I set my "Headline" to "Planning lead"
When I set my "Organisation" to "Webship"
When I set my "Role" to "Coordinator"
When I set my "Location" to "Amman"
When we set my "Full name" to "User Webship"
```

Pattern: `/^(?:I|we) set my "([^"]*)" to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-set-my-to

### Then my "Headline" should be "Planning lead"

A field of "Profile & contact" holds a value (as the page shows it after a reload: what the server saved).

```gherkin
Then my "Headline" should be "Planning lead"
Then my "Organisation" should be "Webship"
Then my "Full name" should be "User"
And my "Role" should be "Coordinator"
Then my "Primary email address" should be "user@example.com"
```

Pattern: `/^my "([^"]*)" should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-my-should-be

### When I change my password to "Webship-Changed-2026"

Change the account's password in "Security", with its current password: the step types the password the account has, then the new one. Later steps of the scenario log in with the new password; the registry's password is put back after the scenario.

```gherkin
When I change my password to "Webship-Changed-2026"
When we change my password to "Webship-Changed-2026"
And I change my password to "Another-Changed-2026"
When I change my password to "Webship-Changed-2026"
When I change my password to "Webship-Changed-2027"
```

Pattern: `/^(?:I|we) change my password to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-change-my-password-to

### When I change my password with the wrong current password "Wrong-password-1"

Try to change the account's password in "Security" with a current password that is wrong: for the refusal (the message "Wrong password" pops up; the password stays as it was).

```gherkin
When I change my password with the wrong current password "Wrong-password-1"
When we change my password with the wrong current password "Wrong-password-1"
And I change my password with the wrong current password "Not-my-password-2"
When I change my password with the wrong current password "Wrong-password-1"
When I change my password with the wrong current password "Wrong-password-3"
```

Pattern: `/^(?:I|we) change my password with the wrong current password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-change-my-password-with-the-wrong-current-password

### When I choose the "Dark theme" appearance

Choose a theme in "Appearance and accessibility" (System default theme, Light theme, Dark theme, High contrast mode, Dark theme with high contrast mode); the step waits for the server and for the page to take it. The theme the account had is put back after the scenario.

```gherkin
When I choose the "Dark theme" appearance
When I choose the "Light theme" appearance
When I choose the "High contrast mode" appearance
When we choose the "System default theme" appearance
And I choose the "Dark theme with high contrast mode" appearance
```

Pattern: `/^(?:I|we) choose the "([^"]*)" appearance$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-choose-the-appearance

### Then the "Dark theme" appearance should be in use

The theme named is the one in use: its choice is ticked, and the page wears it (the body's themes).

```gherkin
Then the "Dark theme" appearance should be in use
Then the "System default theme" appearance should be in use
And the "Light theme" appearance should be in use
Then the "Dark theme" appearance should be in use
Then the "High contrast mode" appearance should be in use
```

Pattern: `/^the "([^"]*)" appearance should be in use$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-the-appearance-should-be-in-use

### When I share "meeting-notes.md" with "editor"

Share a file or folder of the list with an account of the site (a handle of the users registry), as a person does in the Sharing tab of its details: the account searched, chosen, its permission ("View only", "Allow editing", or the server's default when none is given), "Save share". The share is removed after the scenario.

```gherkin
When I share "meeting-notes.md" with "editor"
When I share "meeting-notes.md" with "editor" as "View only"
When I share "Project files" with "editor" as "Allow editing"
When we share "team-photo.png" with "user"
When I share "budget.txt" with "administrator" as "View only"
```

Pattern: `/^(?:I|we) share "([^"]*)" with "([^"]*)"(?: as "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-share-with

### Then "meeting-notes.md" should be shared with "editor"

The Sharing tab of a file or folder of the list shows a share with an account (by its display name) — or does not; with a permission given, the share has it ("View only", "Can edit").

```gherkin
Then "meeting-notes.md" should be shared with "editor"
Then "meeting-notes.md" should be shared with "editor" as "View only"
Then "meeting-notes.md" should not be shared with "editor"
And "Project files" should be shared with "user" as "Can edit"
Then "team-photo.png" should not be shared with "administrator"
```

Pattern: `/^"([^"]*)" should( not)? be shared with "([^"]*)"(?: as "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-should-be-shared-with

### When I create a public link for "team-photo.png"

Make a public link for a file or folder of the list ("Create a new share link" in its Sharing tab); the step waits for the server and for the link. The link is removed after the scenario.

```gherkin
When I create a public link for "team-photo.png"
When I create a public link for "Project files"
When we create a public link for "meeting-notes.md"
And I create a public link for "annual-report.pdf"
When I create a public link for "budget.txt"
```

Pattern: `/^(?:I|we) create a public link for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-create-a-public-link-for

### When I protect the public link of "team-photo.png" with the password "Webship-Share-2026"

Protect the public link of a file or folder with a password: its details ("Customize link"), "Set password", the password, "Update share".

```gherkin
When I protect the public link of "team-photo.png" with the password "Webship-Share-2026"
When I protect the public link of "Project files" with the password "Webship-Share-2026"
When we protect the public link of "meeting-notes.md" with the password "Webship-Share-2026"
And I protect the public link of "annual-report.pdf" with the password "Another-Share-2026"
When I protect the public link of "budget.txt" with the password "Webship-Share-2026"
```

Pattern: `/^(?:I|we) protect the public link of "([^"]*)" with the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-protect-the-public-link-of-with-the-password

### When I set the public link of "team-photo.png" to expire in 30 days

Give the public link of a file or folder an expiration date a number of days from today: its details ("Customize link"), "Set expiration date", the date, "Update share".

```gherkin
When I set the public link of "team-photo.png" to expire in 30 days
When I set the public link of "Project files" to expire in 7 days
When we set the public link of "meeting-notes.md" to expire in 30 days
And I set the public link of "annual-report.pdf" to expire in 1 day
When I set the public link of "budget.txt" to expire in 14 days
```

Pattern: `/^(?:I|we) set the public link of "([^"]*)" to expire in (\d+) days?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-set-the-public-link-of-to-expire-in-30-days

### Then the public link of "team-photo.png" should expire in 30 days

The public link of a file or folder expires on the day a number of days from today: the date its entry shows ("Share expiration: …"), as the browser writes that day.

```gherkin
Then the public link of "team-photo.png" should expire in 30 days
Then the public link of "Project files" should expire in 7 days
And the public link of "meeting-notes.md" should expire in 30 days
Then the public link of "annual-report.pdf" should expire in 1 day
Then the public link of "budget.txt" should expire in 14 days
```

Pattern: `/^the public link of "([^"]*)" should expire in (\d+) days?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-the-public-link-of-should-expire-in-30-days

### When I open the public link of "team-photo.png" as a visitor

Open the public link of a file or folder as a visitor: the link's address read from its entry in the Sharing tab, then a browser of its own with no cookie of the site (a person who got the link). The steps after it work in that browser.

```gherkin
When I open the public link of "team-photo.png" as a visitor
When I open the public link of "Project files" as a visitor
When we open the public link of "meeting-notes.md" as a visitor
And I open the public link of "annual-report.pdf" as a visitor
When I open the public link of "budget.txt" as a visitor
```

Pattern: `/^(?:I|we) open the public link of "([^"]*)" as a visitor$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-open-the-public-link-of-as-a-visitor

### Then I should be asked for the password of the share

The public link asks the visitor for its password (its page "This share is password-protected").

```gherkin
Then I should be asked for the password of the share
Then we should be asked for the password of the share
And I should be asked for the password of the share
Then I should be asked for the password of the share
Then I should be asked for the password of the share
```

Pattern: `/^(?:I|we) should be asked for the password of the share$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-i-should-be-asked-for-the-password-of-the-share

### When I enter the share password "Webship-Share-2026"

Type a password on the public link's password page and send it.

```gherkin
When I enter the share password "Webship-Share-2026"
When I enter the share password "Wrong-password-1"
When we enter the share password "Webship-Share-2026"
And I enter the share password "Another-Share-2026"
When I enter the share password "Webship-Share-2026"
```

Pattern: `/^(?:I|we) enter the share password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-enter-the-share-password

### Then the share password should be refused

The public link refused the password: its password page again, with its message ("The password is wrong or expired.").

```gherkin
Then the share password should be refused
And the share password should be refused
Then the share password should be refused
Then the share password should be refused
But the share password should be refused
```

Pattern: `/^the share password should be refused$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-the-share-password-should-be-refused

### Then the shared file "team-photo.png" should be shown

The public link shows the visitor the shared file or folder: its page named after it, or its row in the list of the share.

```gherkin
Then the shared file "team-photo.png" should be shown
Then the shared file "annual-report.pdf" should be shown
And the shared file "meeting-notes.md" should be shown
Then the shared file "team-photo.png" should be shown
Then the shared file "budget.txt" should be shown
```

Pattern: `/^the shared file "([^"]*)" should be shown$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-the-shared-file-should-be-shown

### When I open the file "team-photo.png"

Open a file of the list in the viewer, as a person does: its name, clicked. The step waits for the viewer and for what it shows: a picture loaded, a PDF's pages counted, the text editor ready.

```gherkin
When I open the file "team-photo.png"
When I open the file "annual-report.pdf"
When I open the file "meeting-notes.md"
When we open the file "budget.txt"
And I open the file "team-photo.png"
```

Pattern: `/^(?:I|we) open the file "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-open-the-file

### Then the viewer should show the image "team-photo.png"

The viewer shows a picture: the viewer is open on the file, with the picture loaded (its alternative text is the file's name).

```gherkin
Then the viewer should show the image "team-photo.png"
And the viewer should show the image "team-photo.png"
Then the viewer should show the image "team.png"
Then the viewer should show the image "team-photo.png"
Then the viewer should show the image "photo.jpg"
```

Pattern: `/^the viewer should show the image "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-the-viewer-should-show-the-image

### Then the viewer should show the PDF "annual-report.pdf"

The viewer shows a PDF: the viewer is open on the file, with the PDF viewer's document loaded.

```gherkin
Then the viewer should show the PDF "annual-report.pdf"
And the viewer should show the PDF "annual-report.pdf"
Then the viewer should show the PDF "report.pdf"
Then the viewer should show the PDF "annual-report.pdf"
Then the viewer should show the PDF "manual.pdf"
```

Pattern: `/^the viewer should show the PDF "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-the-viewer-should-show-the-pdf

### Then the PDF should have 2 pages

The PDF in the viewer has a number of pages, as the PDF viewer counts them.

```gherkin
Then the PDF should have 2 pages
Then the PDF should have 1 page
And the PDF should have 2 pages
Then the PDF should have 2 pages
Then the PDF should have 12 pages
```

Pattern: `/^the PDF should have (\d+) pages?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-the-pdf-should-have-2-pages

### Then the PDF should show "Annual report 2026"

The PDF in the viewer shows a text (the words given, in the text of its rendered pages).

```gherkin
Then the PDF should show "Annual report 2026"
Then the PDF should show "Annual report"
And the PDF should show "Annual report 2026"
Then the PDF should show "Annual report 2026"
Then the PDF should show "the figures"
```

Pattern: `/^the PDF should show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-the-pdf-should-show

### Then the viewer should show the text "Meeting notes"

The text editor in the viewer shows a text (the words given, as a part of the document).

```gherkin
Then the viewer should show the text "Meeting notes"
Then the viewer should show the text "Budget 2027"
And the viewer should show the text "Send the minutes"
Then the viewer should show the text "Meeting notes"
Then the viewer should show the text "Travel: 1200"
```

Pattern: `/^the viewer should show the text "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/then-the-viewer-should-show-the-text

### When I close the viewer

Close the viewer with its "Close" button; the list is on screen again.

```gherkin
When I close the viewer
When we close the viewer
And I close the viewer
When I close the viewer
Then I close the viewer
```

Pattern: `/^(?:I|we) close the viewer$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nextcloud-step-definitions/when-i-close-the-viewer
