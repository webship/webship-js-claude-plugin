# @webship-js/penpot-steps

> Source: @webship-js/penpot-steps 2.0.2 (npm, MIT), https://github.com/webship/penpot-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I open the profile menu
- When I point at "Help & Learning" in the profile menu
- When I choose "Your account" in the profile menu
- Then the profile menu should offer "Help Center"
- Then the release notes should show "Version 2.19"
- When I read the release notes to the end
- When I go to "Settings" in my account
- Then the setting "UI theme" should be "Penpot Dark (default)"
- When I search the shortcuts for "Rectangle"
- Then the shortcuts should list "Rectangle"
- When I add the comment "Webship test comment" on the board "Footer"
- Then the comments should list "Can the hero be taller?"
- When I close the comments panel
- Then the page should show 1 comment bubble
- Then the inspect panel "Size and position" should show "Width" as "300px"
- When I switch the inspect panel to "Code"
- Then the inspect code should contain "width: 120px;"
- When I create a "Color" token "webship.test.red" with the value "#ff0000"
- When I try to create a "Color" token "webship.test.red" with the value "1"
- Then the tokens should list "webship.test.red"
- When I apply the token "webship.test.red" to the selection as "Fill"
- Then the token "webship.test.red" should be applied to the "Fill"
- Then the token set "Global" should be active
- Given there is no project "Webship test project"
- Given there is a project "Webship test project"
- Given there is no file "Webship test file"
- Given there is a new file "Webship test file" in the project "Webship test project"
- Given there is no team "Webship test team"
- Given there is no invitation to "webship-test-invite@example.com"
- Given there is no comment that says "Webship test comment" on the file "Homepage"
- When I open the team "Design team"
- When I go to "Drafts" in the dashboard
- Then the page heading should be "Projects"
- Then the dashboard should show the project "Website redesign"
- Then the project "Website redesign" should list the file "Homepage"
- When I create the project "Webship test project"
- When I rename the project "Webship test project" to "Webship test renamed project"
- When I open the options of the project "Website redesign"
- Then the menu should offer "Rename"
- When I choose "Rename" in the menu
- When I choose "Delete" in the options of the project "Webship test project"
- Then the options of the project "Website redesign" should offer "Rename"
- Then the site should say "Your project has been deleted successfully"
- Then the site should ask "Are you sure you want to delete this file?"
- Then the dialog should say "2 of 2 elements selected"
- Then the button "Export" of the dialog should be disabled
- When I press "Delete file" in the dialog
- When I close the dialog
- When I close the menu
- Then no dialog should be open
- When I create a file in the project "Webship test project"
- When I open the file "Homepage" from the dashboard
- When I rename the file "New File 1" to "Webship test file"
- When I select the files "Homepage" and "Pricing page"
- When I right-click the selected file "Homepage"
- When I search the dashboard for "Homepage"
- Then the page should list the file "Homepage"
- Then the trash should list the file "Webship test file"
- Then the pinned projects should list "Website redesign"
- Then the page should offer the button "+ New project"
- When I save a version named "Webship test version"
- Then the history should list the version "Webship test version"
- When I restore the version "Webship test version"
- When I press "Export" in the dialog to download a file
- When I press the button "Export 1 element" to download a file
- When I download the open file
- Then the downloaded file should be a PDF of 1 page
- Then the downloaded file should be a PNG image of 300 by 200 pixels
- Then an email with the subject "Password reset" should have been sent to "designer"
- Then the email with the subject "Password reset" to "designer" should say "We received a request to reset your password"
- When I open the link of the email with the subject "Password reset" to "designer"
- Given I am a logged in user with the "owner" user
- When I log in as "designer" with the login form
- When I log in with the email "designer@example.com" and the password "Wrong-password-1"
- Then the login should be refused with "Email or password is incorrect."
- Given I am not logged in
- When I log out
- Then I should be logged in as "designer"
- Then I should be logged in
- Then I should be on the login page
- Then I should be on the registration page
- When I ask for a password reset link for "designer"
- When I set the password of "designer" on the reset page
- When I try to register with the name "Webship test", the email "owner@example.com" and the password "dD.123123ddd"
- Then the registration should be refused with "Email already used"
- Given "developer" has not done the onboarding yet
- Then the onboarding should ask "Help us get to know you"
- When I choose "Personal" in the onboarding
- When I answer "Webship test" in the box "Other (specify)" of the onboarding
- When I press "Next" in the onboarding
- Then the button "Next" of the onboarding should be disabled
- Then the onboarding should be over
- When I create the team "Webship test team"
- Then the team switch should list "Design team"
- When I choose "Delete team" in the team options
- Then the team options should offer "Delete team"
- Then the member "designer" should have the role "Editor"
- Then the role of the member "owner" should not be changeable
- When I change the role of the member "developer" to "Editor"
- When I invite "webship-test-invite@example.com" to the team as "Viewer"
- When I start an invitation to "designer"
- When I add "webship-test-invite@example.com" to the invitation
- Then the invitations should list "webship-test-invite@example.com" as "Pending"
- When I select the invitation to "webship-test-invite@example.com"
- When I delete the invitation to "webship-test-invite@example.com"
- When I open the view mode
- Then the view mode should show the board "Footer"
- Then the view mode should show the board 1 of 2
- When I go to the next board
- When I set the zoom of the view mode to "Fit"
- When I open the "Comments" section of the view mode
- When I add an export in the view mode
- When I create a share link
- When I destroy the share link
- Then a visitor should see the file "Homepage" with the share link
- When I go back to the dashboard from the view mode
- When I open the file "Homepage"
- When I open the file "Homepage" at a page that does not exist
- Then the open page should be "Page 1"
- Then the pages should list "Page 1"
- When I add a page
- When I open the page "Page 1"
- When I rename the page "Page 2" to "Webship test page"
- When I draw a "Board" on the canvas
- When I draw a "Rectangle" in the board "Board"
- When I write the text "Webship test text" on the canvas
- When I draw a path on the canvas
- Then the layers should list "Board"
- Then the layer "Board" should be selected
- When I select the layer "Board"
- When I rename the layer "Board" to "Webship test board"
- When I delete the layer "Ellipse"
- When I group the selection
- When I make the selection a component
- Then the layer "Rectangle" should be a component
- When I undo the last change
- Then the design value "Width" should be "300"
- When I set the design value "Width" to "300"
- Then the selection should measure "300 x 200"
- When I add a "stroke" to the selection
- Then the main menu "File" should offer "Add as Shared Library"
- When I choose "Export boards as PDF" in the main menu "File"
- Then the workspace should show the drawing tools
- When I open the "Inspect" tab
- Then the side panel should offer the tab "Design"
- Then the assets should list the component "Rectangle"
- Then the assets should show "Local library"
- When I connect the library "Style guide"
- When I disconnect the library "Style guide"
- Given "designer" has the file "Homepage" open
- When "designer" closes the file
- Then the file should show "designer" among its users

Cucumber step definitions for Penpot, the open-source design and prototyping platform, with webship-js: the session, the dashboard and its projects and files, teams and their members, the design workspace, comments, the view mode and its shared links, exports, libraries, and the mail.

- Install: `npm install --save-dev @webship-js/penpot-steps`
- npm: https://www.npmjs.com/package/@webship-js/penpot-steps
- Source: https://github.com/webship/penpot-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions
- Load it: add `'node_modules/@webship-js/penpot-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (152)

### When I open the profile menu

Open the menu of the profile (the button with the account's name at the bottom of the dashboard's side bar).

```gherkin
When I open the profile menu
When we open the profile menu
And I open the profile menu
Then I open the profile menu
When I open the profile menu
```

Pattern: `/^(?:I|we) open the profile menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-open-the-profile-menu

### When I point at "Help & Learning" in the profile menu

Point at an item of the profile menu: an item with a submenu ("Help & Learning", "Community & Contributions", "About Penpot …") opens it.

```gherkin
When I point at "Help & Learning" in the profile menu
When I point at "Community & Contributions" in the profile menu
And I point at "About" in the profile menu
When we point at "Your account" in the profile menu
When I point at "Help & Learning" in the profile menu
```

Pattern: `/^(?:I|we) point at "([^"]*)" in the profile menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-point-at-in-the-profile-menu

### When I choose "Your account" in the profile menu

Choose an item of the profile menu or of its open submenu ("Your account", "Logout", "Version … notes").

```gherkin
When I choose "Your account" in the profile menu
When I choose "Version 2.19.4 notes" in the profile menu
And I choose "Your account" in the profile menu
When we choose "Your account" in the profile menu
When I choose "Version 2.19.4 notes" in the profile menu
```

Pattern: `/^(?:I|we) choose "([^"]*)" in the profile menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-choose-in-the-profile-menu

### Then the profile menu should offer "Help Center"

Assert what the profile menu and its open submenu offer, or that an item is not there.

```gherkin
Then the profile menu should offer "Help Center"
Then the profile menu should offer "Penpot Changelog"
And the profile menu should not offer "Help Center"
Then the profile menu should offer "Your account"
Then the profile menu should offer "Github repository"
```

Pattern: `/^the profile menu should( not)? offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-profile-menu-should-offer

### Then the release notes should show "Version 2.19"

Assert what the release notes on show say (their first page names the version), or a part of it.

```gherkin
Then the release notes should show "Version 2.19"
Then the release notes should show "What’s new in Penpot?"
And the release notes should show "Version 2.19"
Then the release notes should show "Version 2.19"
Then the release notes should show "new in"
```

Pattern: `/^the release notes should show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-release-notes-should-show

### When I read the release notes to the end

Go through the release notes to their end ("Continue" on each page, then the last button), so they close.

```gherkin
When I read the release notes to the end
When we read the release notes to the end
And I read the release notes to the end
Then I read the release notes to the end
When I read the release notes to the end
```

Pattern: `/^(?:I|we) read the release notes to the end$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-read-the-release-notes-to-the-end

### When I go to "Settings" in my account

Go to a page of the account ("Profile", "Password", "Notifications", "Shortcuts", "Settings") from its side bar, through "Your account" of the profile menu when the account's pages are not open.

```gherkin
When I go to "Settings" in my account
When I go to "Shortcuts" in my account
And I go to "Password" in my account
When we go to "Profile" in my account
When I go to "Notifications" in my account
```

Pattern: `/^(?:I|we) go to "([^"]*)" in my account$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-go-to-in-my-account

### Then the setting "UI theme" should be "Penpot Dark (default)"

Assert a setting of the account's page "Settings" by its heading ("Language", "UI theme"): the choice its list shows.

```gherkin
Then the setting "UI theme" should be "Penpot Dark (default)"
Then the setting "Language" should be "Auto (browser)"
And the setting "UI theme" should be "Penpot Dark (default)"
Then the setting "Language" should be "English"
Then the setting "UI theme" should be "Penpot Light"
```

Pattern: `/^the setting "([^"]*)" should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-setting-should-be

### When I search the shortcuts for "Rectangle"

Search the shortcuts of the account's page "Shortcuts" ("Search shortcuts").

```gherkin
When I search the shortcuts for "Rectangle"
When we search the shortcuts for "Board"
And I search the shortcuts for "Undo"
When I search the shortcuts for "Zoom"
When I search the shortcuts for "nothing like this"
```

Pattern: `/^(?:I|we) search the shortcuts for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-search-the-shortcuts-for

### Then the shortcuts should list "Rectangle"

Assert that the shortcuts listed (by the tab on show and the search) include an action, or do not.

```gherkin
Then the shortcuts should list "Rectangle"
Then the shortcuts should not list "Ellipse"
And the shortcuts should list "Board"
Then the shortcuts should list "Undo"
But the shortcuts should not list "Rectangle"
```

Pattern: `/^the shortcuts should( not)? list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-shortcuts-should-list

### When I add the comment "Webship test comment" on the board "Footer"

Write a comment on a board of the open file: the comments mode, a click in the board (30 px in from its top left corner), the words typed, "Post". The thread is listed in the comments panel.

```gherkin
When I add the comment "Webship test comment" on the board "Footer"
When we add the comment "Webship test: make it blue" on the board "Hero"
And I add the comment "Webship test comment" on the board "Board"
When I add the comment "Webship test note" on the board "Footer"
When I add the comment "Webship test comment" on the board "Hero"
```

Pattern: `/^(?:I|we) add the comment "([^"]*)" on the board "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-add-the-comment-on-the-board

### Then the comments should list "Can the hero be taller?"

Assert that the comments panel of the open file lists a thread with a text, or does not (the comments mode is turned on first).

```gherkin
Then the comments should list "Can the hero be taller?"
Then the comments should not list "Webship test comment"
And the comments should list "Webship test comment"
Then the comments should list "Webship test note"
But the comments should not list "Webship test note"
```

Pattern: `/^the comments should( not)? list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-comments-should-list

### When I close the comments panel

Turn the comments mode of the workspace off (the "Close" of the comments panel): the bubbles then follow the setting of the View menu ("Hide comments", "Show comments"), which the comments mode overrides while it is on.

```gherkin
When I close the comments panel
And I close the comments panel
When we close the comments panel
Then I close the comments panel
When I close the comments panel
```

Pattern: `/^(?:I|we) close the comments panel$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-close-the-comments-panel

### Then the page should show 1 comment bubble

Assert how many comment bubbles the canvas shows (in the workspace or in the view mode's comments): none once the comments are hidden from the View menu.

```gherkin
Then the page should show 1 comment bubble
Then the page should show 2 comment bubbles
And the page should show 0 comment bubbles
Then the page should show 2 comment bubbles
Then the page should show 1 comment bubble
```

Pattern: `/^the page should show (\d+) comment bubbles?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-page-should-show-1-comment-bubble

### Then the inspect panel "Size and position" should show "Width" as "300px"

Assert a row of a panel of the Inspect tab (or of the view mode's inspect) for the selection: the panel by its title ("Size and position", "Fill", "Stroke", "Shadow", "Blur"), the row by its name ("Width", "Background", "Border width"), its value (or a part of it).

```gherkin
Then the inspect panel "Size and position" should show "Width" as "300px"
Then the inspect panel "Fill" should show "Background" as "#B1B2B5 100%"
And the inspect panel "Stroke" should show "Border width" as "1px"
Then the inspect panel "Shadow" should show "Drop shadow" as "4px 4px 4px 0px"
Then the inspect panel "Blur" should show "Filter" as "blur(4px)"
```

Pattern: `/^the inspect panel "([^"]*)" should show "([^"]*)" as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-inspect-panel-should-show-as

### When I switch the inspect panel to "Code"

Switch what the Inspect tab shows: "Styles", "Computed" or "Code".

```gherkin
When I switch the inspect panel to "Code"
When I switch the inspect panel to "Styles"
And I switch the inspect panel to "Computed"
When we switch the inspect panel to "Code"
When I switch the inspect panel to "Styles"
```

Pattern: `/^(?:I|we) switch the inspect panel to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-switch-the-inspect-panel-to

### Then the inspect code should contain "width: 120px;"

Assert that the code the Inspect tab shows (its CSS and its HTML) contains a text.

```gherkin
Then the inspect code should contain "width: 120px;"
Then the inspect code should contain "background: #B1B2B5FF;"
And the inspect code should contain "<div class=\"shape rect"
Then the inspect code should contain "height: 80px;"
Then the inspect code should contain "position: absolute;"
```

Pattern: `/^the inspect code should contain "((?:[^"\\]|\\.)*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-inspect-code-should-contain

### When I create a "Color" token "webship.test.red" with the value "#ff0000"

Make a design token of a type in the open file: the Tokens tab, "Add token: <type>", its name and value, "Save". The first token of a file makes its set "Global", active.

```gherkin
When I create a "Color" token "webship.test.red" with the value "#ff0000"
When we create a "Border Radius" token "webship.test.round" with the value "8"
And I create a "Color" token "webship.test.blue" with the value "#0000ff"
When I create a "Dimensions" token "webship.test.size" with the value "120"
When I create a "Color" token "webship.test.alias" with the value "{webship.test.red}"
```

Pattern: `/^(?:I|we) create a "([^"]*)" token "([^"]*)" with the value "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-create-a-token-with-the-value

### When I try to create a "Color" token "webship.test.red" with the value "1"

Fill in the token form of a type without saving it: to see what the form refuses ("Invalid color value: 1").

```gherkin
When I try to create a "Color" token "webship.test.red" with the value "1"
When we try to create a "Color" token "webship.test.self" with the value "{webship.test.self}"
And I try to create a "Color" token "webship.test.missing" with the value "{webship.test.nothing}"
When I try to create a "Color" token "" with the value "#ff0000"
When I try to create a "Color" token "webship.test.red" with the value "1"
```

Pattern: `/^(?:I|we) try to create a "([^"]*)" token "([^"]*)" with the value "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-try-to-create-a-token-with-the-value

### Then the tokens should list "webship.test.red"

Assert that the Tokens tab lists a token by its name, or does not.

```gherkin
Then the tokens should list "webship.test.red"
Then the tokens should not list "webship.test.red"
And the tokens should list "webship.test.blue"
Then the tokens should list "webship.test.round"
But the tokens should not list "webship.test.blue"
```

Pattern: `/^the tokens should( not)? list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-tokens-should-list

### When I apply the token "webship.test.red" to the selection as "Fill"

Apply a token to the selected layer through its menu (a right click on its pill): "Fill", "Stroke", or another property the menu offers for its type.

```gherkin
When I apply the token "webship.test.red" to the selection as "Fill"
When I apply the token "webship.test.red" to the selection as "Stroke"
And I apply the token "webship.test.blue" to the selection as "Fill"
When we apply the token "webship.test.round" to the selection as "All"
When I apply the token "webship.test.red" to the selection as "Fill"
```

Pattern: `/^(?:I|we) apply the token "([^"]*)" to the selection as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-apply-the-token-to-the-selection-as

### Then the token "webship.test.red" should be applied to the "Fill"

Assert that a token is applied to a property of the selection: its name in the section of the Design tab ("Fill", "Stroke").

```gherkin
Then the token "webship.test.red" should be applied to the "Fill"
Then the token "webship.test.red" should be applied to the "Stroke"
And the token "webship.test.blue" should be applied to the "Fill"
Then the token "webship.test.red" should be applied to the "Fill"
Then the token "webship.test.blue" should be applied to the "Stroke"
```

Pattern: `/^the token "([^"]*)" should be applied to the "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-token-should-be-applied-to-the

### Then the token set "Global" should be active

Assert that a set of tokens is active in the open file (its box ticked in the sets of the Tokens tab).

```gherkin
Then the token set "Global" should be active
And the token set "Global" should be active
Then the token set "Global" should be active
Then the token set "Webship test set" should be active
But the token set "Global" should be active
```

Pattern: `/^the token set "([^"]*)" should be active$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-token-set-should-be-active

### Given there is no project "Webship test project"

Make sure a team has no project of a name (with its files): deleted, and its files taken out of the trash for good.

```gherkin
Given there is no project "Webship test project"
Given there is no project "Webship test renamed project" in the team "Design team"
And there is no project "Webship test brand"
Given there is no project "Webship test project" in the team "Design team"
Given there is no project "Webship test 2"
```

Pattern: `/^there is no project "([^"]*)"(?: in the team "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/given-there-is-no-project

### Given there is a project "Webship test project"

Make sure a team has a project of a name (made when it is not there).

```gherkin
Given there is a project "Webship test project"
Given there is a project "Webship test project" in the team "Design team"
And there is a project "Webship test brand"
Given there is a project "Webship test project"
Given there is a project "Webship test second project" in the team "Design team"
```

Pattern: `/^there is a project "([^"]*)"(?: in the team "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/given-there-is-a-project

### Given there is no file "Webship test file"

Make sure a team has no file of a name, in any of its projects: deleted, and taken out of the trash for good.

```gherkin
Given there is no file "Webship test file"
Given there is no file "Webship test renamed file" in the team "Design team"
And there is no file "New File 1"
Given there is no file "Webship test second file"
Given there is no file "Webship test file" in the team "Design team"
```

Pattern: `/^there is no file "([^"]*)"(?: in the team "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/given-there-is-no-file

### Given there is a new file "Webship test file" in the project "Webship test project"

Make sure a project of the scenario's team holds a new, empty file of a name: one of that name there before is deleted first, so the scenario starts from a blank file. The project is made when it is not there. After the scenario, whatever its outcome, the file goes, and the project too when this step made it and it holds no other file.

```gherkin
Given there is a new file "Webship test file" in the project "Webship test project"
Given there is a new file "Webship test second file" in the project "Webship test project"
And there is a new file "Webship test file" in the project "Webship test project"
Given there is a new file "Webship test library" in the project "Webship test project"
Given there is a new file "Webship test file" in the project "Drafts"
```

Pattern: `/^there is a new file "([^"]*)" in the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/given-there-is-a-new-file-in-the-project

### Given there is no team "Webship test team"

Make sure no account of the users registry owns a team of a name (a team a scenario made): deleted, with its projects and files.

```gherkin
Given there is no team "Webship test team"
Given there is no team "Webship test agency"
And there is no team "Webship test team"
Given there is no team "Webship test studio"
Given there is no team "Webship test team"
```

Pattern: `/^there is no team "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/given-there-is-no-team

### Given there is no invitation to "webship-test-invite@example.com"

Make sure a team has no invitation to an address (deleted when it is there).

```gherkin
Given there is no invitation to "webship-test-invite@example.com"
Given there is no invitation to "webship-test-join@example.com" in the team "Design team"
And there is no invitation to "webship-test-invite@example.com"
Given there is no invitation to "webship-test-other@example.com"
Given there is no invitation to "webship-test-invite@example.com" in the team "Design team"
```

Pattern: `/^there is no invitation to "([^"]*)"(?: in the team "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/given-there-is-no-invitation-to

### Given there is no comment that says "Webship test comment" on the file "Homepage"

Make sure a file has no comment thread that says a text (deleted when there is one).

```gherkin
Given there is no comment that says "Webship test comment" on the file "Homepage"
Given there is no comment that says "Webship test note" on the file "Homepage"
And there is no comment that says "Webship test comment" on the file "Pricing page"
Given there is no comment that says "Webship test comment" on the file "Webship test file"
Given there is no comment that says "Webship test" on the file "Homepage"
```

Pattern: `/^there is no comment that says "([^"]*)" on the file "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/given-there-is-no-comment-that-says-on-the-file

### When I open the team "Design team"

Open the dashboard of a team the account is in, by its name ("Personal Projects" for the account's own): the projects of the team. The team is the one the steps after work in.

```gherkin
When I open the team "Design team"
When we open the team "Personal Projects"
And I open the team "Design team"
Given I open the team "Design team"
When I open the team "Webship test team"
```

Pattern: `/^(?:I|we) open the team "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-open-the-team

### When I go to "Drafts" in the dashboard

Go to a section of the dashboard's side bar: "Projects", "Drafts", "Fonts" or "Libraries".

```gherkin
When I go to "Drafts" in the dashboard
When we go to "Libraries" in the dashboard
And I go to "Projects" in the dashboard
When I go to "Fonts" in the dashboard
When I go to "Drafts" in the dashboard
```

Pattern: `/^(?:I|we) go to "([^"]*)" in the dashboard$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-go-to-in-the-dashboard

### Then the page heading should be "Projects"

Assert the heading of the screen (its first visible h1): "Projects", "Drafts", "Libraries", "Fonts", "Members", "Search results", "Your account".

```gherkin
Then the page heading should be "Projects"
Then the page heading should be "Drafts"
And the page heading should be "Members"
Then the page heading should be "Search results"
Then the page heading should be "Personal Projects"
```

Pattern: `/^the page heading should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-page-heading-should-be

### Then the dashboard should show the project "Website redesign"

Assert that the dashboard shows a project's card, or does not.

```gherkin
Then the dashboard should show the project "Website redesign"
Then the dashboard should not show the project "Webship test project"
And the dashboard should show the project "Brand"
Then the dashboard should show the project "Drafts"
But the dashboard should not show the project "Webship test renamed project"
```

Pattern: `/^the dashboard should( not)? show the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-dashboard-should-show-the-project

### Then the project "Website redesign" should list the file "Homepage"

Assert that a project's card lists a file, or does not.

```gherkin
Then the project "Website redesign" should list the file "Homepage"
Then the project "Website redesign" should not list the file "Webship test file"
And the project "Brand" should list the file "Style guide"
Then the project "Drafts" should list the file "Sketches"
Then the project "Webship test project" should list the file "Webship test file"
```

Pattern: `/^the project "([^"]*)" should( not)? list the file "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-project-should-list-the-file

### When I create the project "Webship test project"

Make a project in the team that is open: "+ New project", its name typed in place of "New Project 1", Enter.

```gherkin
When I create the project "Webship test project"
When we create the project "Webship test campaign"
And I create the project "Webship test project"
When I create the project "Webship test brand"
When I create the project "Webship test project"
```

Pattern: `/^(?:I|we) create the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-create-the-project

### When I rename the project "Webship test project" to "Webship test renamed project"

Rename a project: "Rename" in the options of its card, the new name typed in place of the old one, Enter.

```gherkin
When I rename the project "Webship test project" to "Webship test renamed project"
When we rename the project "Webship test project" to "Webship test brand"
And I rename the project "Webship test brand" to "Webship test project"
When I rename the project "Webship test project" to "Webship test 2"
When I rename the project "Webship test 2" to "Webship test project"
```

Pattern: `/^(?:I|we) rename the project "([^"]*)" to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-rename-the-project-to

### When I open the options of the project "Website redesign"

Open the menu of a project or of a file on the dashboard: its "…" button ("Options"), or a right click on it. The menu stays open for the steps after it ("Then the menu should offer …", "When I choose … in the menu").

```gherkin
When I open the options of the project "Website redesign"
When I right-click the project "Brand"
And I open the options of the file "Style guide"
When I right-click the file "Homepage"
When we open the options of the project "Drafts"
```

Pattern: `/^(?:I|we) (open the options of|right-click) the (project|file) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-open-the-options-of-the-project

### Then the menu should offer "Rename"

Assert what the open menu offers, or that it does not offer an item (a viewer's menus hold fewer; the team's drafts cannot be renamed or deleted).

```gherkin
Then the menu should offer "Rename"
Then the menu should not offer "Delete"
And the menu should offer "Add as Shared Library"
Then the menu should offer "Delete 2 files"
Then the menu should offer "Personal Projects"
```

Pattern: `/^the menu should( not)? offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-menu-should-offer

### When I choose "Rename" in the menu

Choose an item of the open menu by its words; an item that holds a menu of its own ("Move to") opens it.

```gherkin
When I choose "Rename" in the menu
When I choose "Move to" in the menu
And I choose "Delete 2 files" in the menu
When we choose "Duplicate" in the menu
When I choose "Pin/Unpin" in the menu
```

Pattern: `/^(?:I|we) choose "([^"]*)" in the menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-choose-in-the-menu

### When I choose "Delete" in the options of the project "Webship test project"

Choose an action of a project's options or of a file's menu: "Rename", "Duplicate", "Pin/Unpin", "Move to", "Delete", "Add as Shared Library". A delete asks first: answer with the step of the dialog.

```gherkin
When I choose "Delete" in the options of the project "Webship test project"
When I choose "Delete" in the options of the file "Webship test file"
And I choose "Duplicate" in the options of the file "Webship test file"
When I choose "Pin/Unpin" in the options of the project "Webship test project"
When we choose "Add as Shared Library" in the options of the file "Webship test file"
```

Pattern: `/^(?:I|we) choose "([^"]*)" in the options of the (project|file) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-choose-in-the-options-of-the-project

### Then the options of the project "Website redesign" should offer "Rename"

Assert the actions the options of a project or the menu of a file offer, or that one is not offered; the menu is closed again after.

```gherkin
Then the options of the project "Website redesign" should offer "Rename"
Then the options of the project "Drafts" should not offer "Delete"
And the options of the file "Homepage" should offer "Duplicate"
Then the options of the file "Homepage" should not offer "Delete"
Then the options of the file "Style guide" should offer "Unpublish Library"
```

Pattern: `/^the options of the (project|file) "([^"]*)" should( not)? offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-options-of-the-project-should-offer

### Then the site should say "Your project has been deleted successfully"

Assert the message the site answered with ("Your file has been deleted successfully", "Invitation sent successfully"), or a part of it: the message at the bottom of the page, recorded as it came.

```gherkin
Then the site should say "Your project has been deleted successfully"
Then the site should say "Your file has been deleted successfully"
And the site should say "Invitation sent successfully"
Then the site should say "Team created successfully"
Then the site should say "Password recovery link sent to your inbox."
```

Pattern: `/^the site should say "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-site-should-say

### Then the site should ask "Are you sure you want to delete this file?"

Assert the question of the dialog the site asks before it acts ("Are you sure you want to delete this file?"), or a part of it.

```gherkin
Then the site should ask "Are you sure you want to delete this file?"
Then the site should ask "Are you sure you want to delete this project?"
And the site should ask "Are you sure you want to delete this team?"
Then the site should ask "Are you sure you want to remove this link?"
Then the site should ask "Do you want to restore this version?"
```

Pattern: `/^the site should ask "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-site-should-ask

### Then the dialog should say "2 of 2 elements selected"

Assert what the open dialog says, or that it does not say a text ("2 of 2 elements selected", "Some members are already on the team").

```gherkin
Then the dialog should say "2 of 2 elements selected"
Then the dialog should say "Some members are already on the team. We'll invite the rest."
And the dialog should not say "Some members are already on the team"
Then the dialog should say "Invalid color value: 1"
Then the dialog should say "Anyone with link will have access"
```

Pattern: `/^the dialog should( not)? say "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-dialog-should-say

### Then the button "Export" of the dialog should be disabled

Assert that a button of the open dialog is enabled or disabled.

```gherkin
Then the button "Export" of the dialog should be disabled
Then the button "Send invitation" of the dialog should be enabled
And the button "Save" of the dialog should be disabled
Then the button "Send invitation" of the dialog should be disabled
Then the button "Export" of the dialog should be enabled
```

Pattern: `/^the button "([^"]*)" of the dialog should be (enabled|disabled)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-button-of-the-dialog-should-be-disabled

### When I press "Delete file" in the dialog

Press a button of the open dialog by its words: "Delete file", "Delete project", "Cancel", "Send invitation", "Export", or a board of the export's list.

```gherkin
When I press "Delete file" in the dialog
When we press "Delete project" in the dialog
And I press "Cancel" in the dialog
When I press "Send invitation" in the dialog
When I press "Hero" in the dialog
```

Pattern: `/^(?:I|we) press "([^"]*)" in the dialog$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-press-in-the-dialog

### When I close the dialog

Close the open dialog as a person does with the keyboard (Escape).

```gherkin
When I close the dialog
And I close the dialog
When we close the dialog
Then I close the dialog
When I close the dialog
```

Pattern: `/^(?:I|we) close the dialog$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-close-the-dialog

### When I close the menu

Close the menus that are open as a person does with the keyboard (Escape), a submenu first.

```gherkin
When I close the menu
And I close the menu
When we close the menu
Then I close the menu
When I close the menu
```

Pattern: `/^(?:I|we) close the menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-close-the-menu

### Then no dialog should be open

Assert that no dialog is open (the one of the action before closed).

```gherkin
Then no dialog should be open
And no dialog should be open
Then no dialog should be open
But no dialog should be open
Then no dialog should be open
```

Pattern: `/^no dialog should be open$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-no-dialog-should-be-open

### When I create a file in the project "Webship test project"

Make a file in a project of the team that is open: "+ New File" on its card. The workspace opens on the new file ("New File 1"); its name is changed with the step that renames the file.

```gherkin
When I create a file in the project "Webship test project"
When we create a file in the project "Webship test project"
And I create a file in the project "Drafts"
When I create a file in the project "Webship test project"
When I create a file in the project "Webship test brand"
```

Pattern: `/^(?:I|we) create a file in the project "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-create-a-file-in-the-project

### When I open the file "Homepage" from the dashboard

Open a file from the dashboard as a person does: a double click on its card. The workspace opens on it.

```gherkin
When I open the file "Homepage" from the dashboard
When we open the file "Sketches" from the dashboard
And I open the file "Style guide" from the dashboard
When I open the file "Pricing page" from the dashboard
When I open the file "Webship test file" from the dashboard
```

Pattern: `/^(?:I|we) open the file "([^"]*)" from the dashboard$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-open-the-file-from-the-dashboard

### When I rename the file "New File 1" to "Webship test file"

Rename a file: from the dashboard, "Rename" in its menu; in the workspace, a double click on its name at the top of the left side bar. The new name typed in place of the old one, Enter.

```gherkin
When I rename the file "New File 1" to "Webship test file"
When we rename the file "Webship test file" to "Webship test home"
And I rename the file "Webship test home" to "Webship test file"
When I rename the file "Webship test file" to "Webship test renamed file"
When I rename the file "Webship test renamed file" to "Webship test file"
```

Pattern: `/^(?:I|we) rename the file "([^"]*)" to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-rename-the-file-to

### When I select the files "Homepage" and "Pricing page"

Select files on the screen as a person does: a click on the first, a click with Shift on each other.

```gherkin
When I select the files "Homepage" and "Pricing page"
When we select the files "Webship test file" and "Webship test second file"
And I select the files "Homepage" and "Pricing page"
When I select the files "Sketches" and "Webship test file"
When I select the files "Pricing page" and "Homepage"
```

Pattern: `/^(?:I|we) select the files "([^"]*)" and "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-select-the-files-and

### When I right-click the selected file "Homepage"

Open the menu of the files that are selected: a right click on the first of them.

```gherkin
When I right-click the selected file "Homepage"
When we right-click the selected file "Pricing page"
And I right-click the selected file "Homepage"
When I right-click the selected file "Webship test file"
When I right-click the selected file "Sketches"
```

Pattern: `/^(?:I|we) right-click the selected file "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-right-click-the-selected-file

### When I search the dashboard for "Homepage"

Search the files of the team that is open with the dashboard's search box ("Search…"): the results replace the projects as the words are typed.

```gherkin
When I search the dashboard for "Homepage"
When we search the dashboard for "Style"
And I search the dashboard for "Webship test"
When I search the dashboard for "Pricing"
When I search the dashboard for "nothing like this"
```

Pattern: `/^(?:I|we) search the dashboard for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-search-the-dashboard-for

### Then the page should list the file "Homepage"

Assert that the screen lists a file, or does not: the cards of a project's files, the drafts, the shared libraries, the results of a search.

```gherkin
Then the page should list the file "Homepage"
Then the page should not list the file "Style guide"
And the page should list the file "Sketches"
Then the page should list the file "Style guide"
But the page should not list the file "Webship test file"
```

Pattern: `/^the page should( not)? list the file "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-page-should-list-the-file

### Then the trash should list the file "Webship test file"

Assert that the trash of the team (the tab "Deleted" of its projects) lists a file, or does not.

```gherkin
Then the trash should list the file "Webship test file"
Then the trash should not list the file "Homepage"
And the trash should list the file "Webship test file"
Then the trash should not list the file "Webship test file"
Then the trash should list the file "Webship test second file"
```

Pattern: `/^the trash should( not)? list the file "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-trash-should-list-the-file

### Then the pinned projects should list "Website redesign"

Assert the projects pinned in the side bar of the dashboard ("Pinned Projects").

```gherkin
Then the pinned projects should list "Website redesign"
Then the pinned projects should not list "Brand"
And the pinned projects should list "Webship test project"
Then the pinned projects should not list "Webship test project"
Then the pinned projects should list "Website redesign"
```

Pattern: `/^the pinned projects should( not)? list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-pinned-projects-should-list

### Then the page should offer the button "+ New project"

Assert that the screen offers a button by its words, or does not ("+ New project", "+ New File", "Add custom font", "Invite people"): what a viewer of a team does not get.

```gherkin
Then the page should offer the button "+ New project"
Then the page should not offer the button "+ New project"
And the page should offer the button "Add custom font"
Then the page should not offer the button "Add custom font"
Then the page should offer the button "Invite people"
```

Pattern: `/^the page should( not)? offer the button "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-page-should-offer-the-button

### When I save a version named "Webship test version"

Save a version of the open file with a name: the History panel, "Save version", the name typed in, Enter.

```gherkin
When I save a version named "Webship test version"
When we save a version named "Webship test before"
And I save a version named "Webship test version"
When I save a version named "Webship test first"
When I save a version named "Webship test version"
```

Pattern: `/^(?:I|we) save a version named "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-save-a-version-named

### Then the history should list the version "Webship test version"

Assert that the History panel of the open file lists a version, or does not.

```gherkin
Then the history should list the version "Webship test version"
Then the history should not list the version "Webship test version"
And the history should list the version "Webship test before"
Then the history should list the version "Webship test first"
But the history should not list the version "Webship test first"
```

Pattern: `/^the history should( not)? list the version "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-history-should-list-the-version

### When I restore the version "Webship test version"

Restore a version of the open file: its menu in the History panel, "Restore", then "Restore" in the bar that asks. The file goes back to what it was then.

```gherkin
When I restore the version "Webship test version"
When we restore the version "Webship test before"
And I restore the version "Webship test version"
When I restore the version "Webship test first"
When I restore the version "Webship test version"
```

Pattern: `/^(?:I|we) restore the version "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-restore-the-version

### When I press "Export" in the dialog to download a file

Press a button of the open dialog that downloads a file ("Export" of the PDF export): the file is kept for webship-js's download steps ("the downloaded file name should be …").

```gherkin
When I press "Export" in the dialog to download a file
When we press "Export" in the dialog to download a file
And I press "Export" in the dialog to download a file
When I press "Export" in the dialog to download a file
When I press "Download" in the dialog to download a file
```

Pattern: `/^(?:I|we) press "([^"]*)" in the dialog to download a file$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-press-in-the-dialog-to-download-a-file

### When I press the button "Export 1 element" to download a file

Press a button of the page that downloads a file ("Export 1 element" of the view mode's inspect): the file is kept for webship-js's download steps.

```gherkin
When I press the button "Export 1 element" to download a file
When we press the button "Export 1 element" to download a file
And I press the button "Export 1 element" to download a file
When I press the button "Export 2 elements" to download a file
When I press the button "Export 1 element" to download a file
```

Pattern: `/^(?:I|we) press the button "([^"]*)" to download a file$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-press-the-button-to-download-a-file

### When I download the open file

Download the open file as a file of the site's own format, from the main menu (File, the download of the file): the file is kept for webship-js's download steps, and the dialog the site shows is closed.

```gherkin
When I download the open file
When we download the open file
And I download the open file
Then I download the open file
When I download the open file
```

Pattern: `/^(?:I|we) download the open file$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-download-the-open-file

### Then the downloaded file should be a PDF of 1 page

Assert that the downloaded file is a PDF of a number of pages (the PDF export makes a page of each board).

```gherkin
Then the downloaded file should be a PDF of 1 page
Then the downloaded file should be a PDF of 2 pages
And the downloaded file should be a PDF of 2 pages
Then the downloaded file should be a PDF of 3 pages
Then the downloaded file should be a PDF of 1 page
```

Pattern: `/^the downloaded file should be a PDF of (\d+) pages?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-downloaded-file-should-be-a-pdf-of-1-page

### Then the downloaded file should be a PNG image of 300 by 200 pixels

Assert that the downloaded file is a PNG image of a size in pixels (an export of a board at 1x).

```gherkin
Then the downloaded file should be a PNG image of 300 by 200 pixels
Then the downloaded file should be a PNG image of 300 by 60 pixels
And the downloaded file should be a PNG image of 300 by 200 pixels
Then the downloaded file should be a PNG image of 220 by 140 pixels
Then the downloaded file should be a PNG image of 120 by 80 pixels
```

Pattern: `/^the downloaded file should be a PNG image of (\d+) by (\d+) pixels$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-downloaded-file-should-be-a-png-image-of-300-by-200-pixels

### Then an email with the subject "Password reset" should have been sent to "designer"

Assert that the site sent an email with a subject (or a part of it) to an account of the registry (by its handle) or an address, since the scenario began.

```gherkin
Then an email with the subject "Password reset" should have been sent to "designer"
Then an email with the subject "has invited you to join the team" should have been sent to "webship-test-invite@example.com"
And an email with the subject "Password reset" should have been sent to "developer"
Then an email with the subject "Design team" should have been sent to "webship-test-join@example.com"
Then an email with the subject "Password reset" should have been sent to "designer@example.com"
```

Pattern: `/^an email with the subject "([^"]*)" should have been sent to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-an-email-with-the-subject-should-have-been-sent-to

### Then the email with the subject "Password reset" to "designer" should say "We received a request to reset your password"

Assert what an email the site sent says (its text, or a part of it).

```gherkin
Then the email with the subject "Password reset" to "designer" should say "We received a request to reset your password"
Then the email with the subject "has invited you" to "webship-test-invite@example.com" should say "Accept invitation using this link"
And the email with the subject "Password reset" to "developer" should say "Hello Developer Test!"
Then the email with the subject "Password reset" to "designer" should say "Hello Designer Test!"
Then the email with the subject "has invited you" to "webship-test-join@example.com" should say "Design team"
```

Pattern: `/^the email with the subject "([^"]*)" to "([^"]*)" should say "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-email-with-the-subject-to-should-say

### When I open the link of the email with the subject "Password reset" to "designer"

Open the link of an email the site sent (the first link to the site in it) in the scenario's browser: a password reset's link opens its page, an invitation's link its registration form.

```gherkin
When I open the link of the email with the subject "Password reset" to "designer"
When I open the link of the email with the subject "has invited you" to "webship-test-invite@example.com"
And I open the link of the email with the subject "Password reset" to "developer"
When we open the link of the email with the subject "Password reset" to "designer"
When I open the link of the email with the subject "Design team" to "webship-test-join@example.com"
```

Pattern: `/^(?:I|we) open the link of the email with the subject "([^"]*)" to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-open-the-link-of-the-email-with-the-subject-to

### Given I am a logged in user with the "owner" user

Log in as an account of the users registry, by its handle: the session the account opened earlier in the run when there is one, else the login form.

```gherkin
Given I am a logged in user with the "owner" user
Given we are a logged in user with the "designer" user
And I am a logged in user with the "developer" user
Given I am a logged in user with the "admin" user
Given I am a logged in user with "designer"
```

Pattern: `/^(I am |we are )*a logged in user with( the)* "([^"]*)"( user)*$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/given-i-am-a-logged-in-user-with-the-user

### When I log in as "designer" with the login form

Log in through the login form as an account of the users registry: its address and its password typed in, as a person does. The session is kept for the scenarios after.

```gherkin
When I log in as "designer" with the login form
When we log in as "owner" with the login form
And I log in as "developer" with the login form
When I log in as "admin" with the login form
Given I log in as "designer" with the login form
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the login form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-log-in-as-with-the-login-form

### When I log in with the email "designer@example.com" and the password "Wrong-password-1"

Fill in the login form with an address and a password as they are, and send it when it can be sent: to see a login refused (a malformed address keeps the button disabled). A suite logs in by a handle; a password here is only ever a wrong one.

```gherkin
When I log in with the email "designer@example.com" and the password "Wrong-password-1"
When we log in with the email "nobody@example.com" and the password "Wrong-password-2"
And I log in with the email "not-an-address" and the password "Wrong-password-3"
When I log in with the email address "owner@example.com" and the password "Wrong-password-4"
When I log in with the email "designer@example.com" and the password "x"
```

Pattern: `/^(I |we )*log in with the (?:email address|email) "([^"]*)" and the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-log-in-with-the-email-and-the-password

### Then the login should be refused with "Email or password is incorrect."

Assert that the login form refused the login, with a message (or a part of it): the message the login page writes above its fields, or the error under a field. Nobody is logged in and the page is still the login page.

```gherkin
Then the login should be refused with "Email or password is incorrect."
Then the login should be refused with "Enter a valid email please"
And the login should be refused with "is incorrect"
Then the login should be refused with "Email or password"
Then the login should be refused with "valid email"
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-login-should-be-refused-with

### Given I am not logged in

Start as a visitor: no session (the cookies of the browser cleared), on the login page.

```gherkin
Given I am not logged in
Given we are not logged in
And I am not logged in
When I am not logged in
Given I am not logged in
```

Pattern: `/^(I am |we are )*not logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/given-i-am-not-logged-in

### When I log out

Log out through the menu of the account (the button with its name at the bottom of the dashboard's side bar): "Logout". The session of the account is forgotten.

```gherkin
When I log out
When we log out
And I log out
Then I log out
Given I log out
```

Pattern: `/^(I |we )*log out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-log-out

### Then I should be logged in as "designer"

Assert who is logged in: the profile of the browser's session, against an account of the users registry (its handle) or an address.

```gherkin
Then I should be logged in as "designer"
Then we should be logged in as "owner"
And I should be logged in as "developer@example.com"
Then I should be logged in as "admin"
Then I should be logged in as "designer@example.com"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-i-should-be-logged-in-as

### Then I should be logged in

Assert that somebody is logged in, or nobody: the profile of the browser's session.

```gherkin
Then I should be logged in
Then I should not be logged in
And we should be logged in
Then we should not be logged in
But I should not be logged in
```

Pattern: `/^(I |we )*should( not)* be logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-i-should-be-logged-in

### Then I should be on the login page

Assert that the page is the login page (its heading "Log into my account"), with a message on it when one is named. An old address of the login page (with a "#/" part) lands there too, the "#" part gone.

```gherkin
Then I should be on the login page
Then we should be on the login page
And I should be on the login page
Then I should be on the login page saying "Email or password is incorrect."
Then we should be on the login page saying "incorrect"
```

Pattern: `/^(I |we )*should be on the login page(?: saying "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-i-should-be-on-the-login-page

### Then I should be on the registration page

Assert that the page is the registration form (its heading "Create an account"): the link "Create an account" of the login page and the link of an invitation mail lead there.

```gherkin
Then I should be on the registration page
Then we should be on the registration page
And I should be on the registration page
Then I should be on the registration page
But I should be on the registration page
```

Pattern: `/^(I |we )*should be on the registration page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-i-should-be-on-the-registration-page

### When I ask for a password reset link for "designer"

Ask for a password recovery link on the page "Forgot password?" for an account of the registry (by its handle) or an address: the address typed in and "Recover password" pressed. The site says it sent the link.

```gherkin
When I ask for a password reset link for "designer"
When we ask for a password reset link for "developer"
And I ask for a password reset link for "nobody@example.com"
When I ask for a password reset link for "admin"
When I ask for a password reset link for "designer@example.com"
```

Pattern: `/^(I |we )*ask for a password reset link for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-ask-for-a-password-reset-link-for

### When I set the password of "designer" on the reset page

On the page the recovery mail links to, set the account's password to the one the users registry gives it (so the suite can run again), twice, and send it: the site takes the browser to the login page.

```gherkin
When I set the password of "designer" on the reset page
When we set the password of "developer" on the reset page
And I set the password of "designer" on the reset page
When I set the password of "admin" on the reset page
Then we set the password of "designer" on the reset page
```

Pattern: `/^(?:I|we) set the password of "([^"]*)" on the reset page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-set-the-password-of-on-the-reset-page

### When I try to register with the name "Webship test", the email "owner@example.com" and the password "dD.123123ddd"

Fill in the registration form ("Create an account") and send it when it can be sent: to see it refused. The form of the page when it is open already (the link of an invitation opens it), else a new one for a visitor. A suite never completes a registration: accounts are made by the build of the site.

```gherkin
When I try to register with the name "Webship test", the email "owner@example.com" and the password "dD.123123ddd"
When we try to register with the name "Webship test", the email "not-an-address" and the password "Webship-test-1"
And I try to register with the name "Webship test", the email "webship-test@example.com" and the password "short"
When I try to register with the name "Webship test", the email "webship-test-other@example.com" and the password "Webship-test-1"
When I try to register with the name "Webship test", the email "designer@example.com" and the password "Webship-test-2"
```

Pattern: `/^(?:I|we) try to register with the name "([^"]*)", the email "([^"]*)" and the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-try-to-register-with-the-name-the-email-and-the-password

### Then the registration should be refused with "Email already used"

Assert that the registration form refused what it was given, with a message (or a part of it): an error under a field, while the page stays the registration form.

```gherkin
Then the registration should be refused with "Email already used"
Then the registration should be refused with "Enter a valid email please"
And the registration should be refused with "Email does not match the invitation."
Then the registration should be refused with "Password should at least be 8 characters"
Then the registration should be refused with "already used"
```

Pattern: `/^the registration should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-registration-should-be-refused-with

### Given "developer" has not done the onboarding yet

Make an account meet the onboarding again: the questionnaire when the account never answered it, else the choice of a team. Set through the site's API as the account itself; put back after the scenario, whatever its outcome. (Answers sent with "Start" stay on the account for good: a suite walks the questionnaire without sending them.)

```gherkin
Given "developer" has not done the onboarding yet
Given "designer" has not done the onboarding yet
And "developer" has not done the onboarding yet
Given "admin" has not done the onboarding yet
Given "developer" has not done the onboarding yet
```

Pattern: `/^"([^"]*)" has not done the onboarding yet$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/given-has-not-done-the-onboarding-yet

### Then the onboarding should ask "Help us get to know you"

Assert what the onboarding asks: one of its headings ("Help us get to know you", "Which one of these tools do you use the most?", "Welcome to Penpot!"), or a part of it.

```gherkin
Then the onboarding should ask "Help us get to know you"
Then the onboarding should ask "Which one of these tools do you use the most?"
And the onboarding should ask "Where would you like to get started?"
Then the onboarding should ask "What kind of work do you do?"
Then the onboarding should ask "What's a team?"
```

Pattern: `/^the onboarding should ask "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-onboarding-should-ask

### When I choose "Personal" in the onboarding

Choose an answer of the onboarding's questionnaire: a choice by its words, or an entry of its list ("What kind of work do you do?"), which the step opens first.

```gherkin
When I choose "Personal" in the onboarding
When I choose "Product Management" in the onboarding
And I choose "Other" in the onboarding
When we choose "Prototyping" in the onboarding
When I choose "Work" in the onboarding
```

Pattern: `/^(?:I|we) choose "([^"]*)" in the onboarding$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-choose-in-the-onboarding

### When I answer "Webship test" in the box "Other (specify)" of the onboarding

Type an answer in a box of the onboarding by its name ("Other (specify)", "Team name").

```gherkin
When I answer "Webship test" in the box "Other (specify)" of the onboarding
When we answer "Webship test team" in the box "Team name" of the onboarding
And I answer "Webship test" in the box "Other (specify)" of the onboarding
When I answer "Testing" in the box "Other (specify)" of the onboarding
When I answer "Webship test" in the box "Other (specify)" of the onboarding
```

Pattern: `/^(?:I|we) answer "([^"]*)" in the box "([^"]*)" of the onboarding$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-answer-in-the-box-of-the-onboarding

### When I press "Next" in the onboarding

Press a button or a link of the onboarding by its words: "Next", "Previous", "Start", "Continue without team".

```gherkin
When I press "Next" in the onboarding
When I press "Start" in the onboarding
And I press "Continue without team" in the onboarding
When we press "Previous" in the onboarding
When I press "Next" in the onboarding
```

Pattern: `/^(?:I|we) press "([^"]*)" in the onboarding$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-press-in-the-onboarding

### Then the button "Next" of the onboarding should be disabled

Assert that a button of the onboarding is enabled or disabled (it waits for the answers of its step).

```gherkin
Then the button "Next" of the onboarding should be disabled
Then the button "Next" of the onboarding should be enabled
And the button "Start" of the onboarding should be disabled
Then the button "Start" of the onboarding should be enabled
But the button "Next" of the onboarding should be disabled
```

Pattern: `/^the button "([^"]*)" of the onboarding should be (enabled|disabled)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-button-of-the-onboarding-should-be-disabled

### Then the onboarding should be over

Assert that the onboarding is over: none of its steps is on show and the dashboard is there.

```gherkin
Then the onboarding should be over
And the onboarding should be over
Then the onboarding should be over
But the onboarding should be over
Then the onboarding should be over
```

Pattern: `/^the onboarding should be over$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-onboarding-should-be-over

### When I create the team "Webship test team"

Make a team from the team switch: "Create new team", its name, "Create new team". The dashboard of the new team opens, and the steps after work in it.

```gherkin
When I create the team "Webship test team"
When we create the team "Webship test team"
And I create the team "Webship test agency"
When I create the team "Webship test team"
When I create the team "Webship test studio"
```

Pattern: `/^(?:I|we) create the team "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-create-the-team

### Then the team switch should list "Design team"

Assert the teams the team switch of the side bar lists, or that it does not list one (a deleted team leaves it).

```gherkin
Then the team switch should list "Design team"
Then the team switch should not list "Webship test team"
And the team switch should list "Personal Projects"
Then the team switch should list "Webship test team"
But the team switch should not list "Webship test agency"
```

Pattern: `/^the team switch should( not)? list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-team-switch-should-list

### When I choose "Delete team" in the team options

Choose an item of the options of the team that is open (the button beside its name): "Members", "Invitations", "Settings", "Rename", "Leave team", "Delete team".

```gherkin
When I choose "Delete team" in the team options
When I choose "Members" in the team options
And I choose "Invitations" in the team options
When we choose "Settings" in the team options
When I choose "Leave team" in the team options
```

Pattern: `/^(?:I|we) choose "([^"]*)" in the team options$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-choose-in-the-team-options

### Then the team options should offer "Delete team"

Assert what the options of the team that is open offer, or that one is not offered (a viewer cannot invite, rename or delete the team).

```gherkin
Then the team options should offer "Delete team"
Then the team options should not offer "Invitations"
And the team options should offer "Leave team"
Then the team options should not offer "Delete team"
Then the team options should offer "Members"
```

Pattern: `/^the team options should( not)? offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-team-options-should-offer

### Then the member "designer" should have the role "Editor"

Assert the role of a member of the team that is open (a handle of the registry or an address), on its Members section: "Owner", "Admin", "Editor" or "Viewer".

```gherkin
Then the member "designer" should have the role "Editor"
Then the member "owner" should have the role "Owner"
And the member "developer" should have the role "Viewer"
Then the member "admin" should have the role "Admin"
Then the member "developer@example.com" should have the role "Editor"
```

Pattern: `/^the member "([^"]*)" should have the role "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-member-should-have-the-role

### Then the role of the member "owner" should not be changeable

Assert that the role of a member can be changed on the Members section (it has a list of roles), or cannot (the owner's, or every role for a member who is not an admin).

```gherkin
Then the role of the member "owner" should not be changeable
Then the role of the member "designer" should be changeable
And the role of the member "developer" should be changeable
Then the role of the member "designer" should not be changeable
Then the role of the member "admin" should be changeable
```

Pattern: `/^the role of the member "([^"]*)" should( not)? be changeable$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-role-of-the-member-should-not-be-changeable

### When I change the role of the member "developer" to "Editor"

Change the role of a member on the Members section: its list of roles, then the new role. The role goes back after the scenario, whatever its outcome.

```gherkin
When I change the role of the member "developer" to "Editor"
When we change the role of the member "designer" to "Viewer"
And I change the role of the member "developer" to "Viewer"
When I change the role of the member "admin" to "Editor"
When I change the role of the member "developer" to "Admin"
```

Pattern: `/^(?:I|we) change the role of the member "([^"]*)" to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-change-the-role-of-the-member-to

### When I invite "webship-test-invite@example.com" to the team as "Viewer"

Invite an address to the team that is open, from its Invitations section: "Invite people", the role, the address (Enter makes it a chip), "Send invitation". A scenario invites only "webship-test-…" addresses.

```gherkin
When I invite "webship-test-invite@example.com" to the team as "Viewer"
When we invite "webship-test-invite@example.com" to the team as "Editor"
And I invite "webship-test-join@example.com" to the team as "Admin"
When I invite "webship-test-invite@example.com" to the team as "Editor"
When I invite "webship-test-other@example.com" to the team as "Viewer"
```

Pattern: `/^(?:I|we) invite "([^"]*)" to the team as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-invite-to-the-team-as

### When I start an invitation to "designer"

Open the invitation's dialog and type an address in it, without sending: to see what the dialog says of it (an address of a member is not invited again).

```gherkin
When I start an invitation to "designer"
When we start an invitation to "developer@example.com"
And I start an invitation to "webship-test-invite@example.com"
When I start an invitation to "admin"
When I start an invitation to "designer@example.com"
```

Pattern: `/^(?:I|we) start an invitation to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-start-an-invitation-to

### When I add "webship-test-invite@example.com" to the invitation

Add an address to the invitation's dialog that is open (Enter makes it a chip).

```gherkin
When I add "webship-test-invite@example.com" to the invitation
When we add "webship-test-join@example.com" to the invitation
And I add "designer" to the invitation
When I add "webship-test-other@example.com" to the invitation
When I add "webship-test-invite@example.com" to the invitation
```

Pattern: `/^(?:I|we) add "([^"]*)" to the invitation$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-add-to-the-invitation

### Then the invitations should list "webship-test-invite@example.com" as "Pending"

Assert that the Invitations section of the team that is open lists an address, with its status when one is named ("Pending"), or does not list it.

```gherkin
Then the invitations should list "webship-test-invite@example.com" as "Pending"
Then the invitations should not list "webship-test-invite@example.com"
And the invitations should list "webship-test-invite@example.com"
Then the invitations should list "webship-test-join@example.com" as "Pending"
But the invitations should not list "webship-test-join@example.com"
```

Pattern: `/^the invitations should( not)? list "([^"]*)"(?: as "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-invitations-should-list-as

### When I select the invitation to "webship-test-invite@example.com"

Tick the invitation of an address on the Invitations section: the actions for the ticked ones come ("Resend invitation", "Delete invitation") with their count ("1 invitation selected").

```gherkin
When I select the invitation to "webship-test-invite@example.com"
When we select the invitation to "webship-test-join@example.com"
And I select the invitation to "webship-test-invite@example.com"
When I select the invitation to "webship-test-other@example.com"
When I select the invitation to "webship-test-invite@example.com"
```

Pattern: `/^(?:I|we) select the invitation to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-select-the-invitation-to

### When I delete the invitation to "webship-test-invite@example.com"

Delete the invitation of an address: its row ticked, "Delete invitation", "Continue" in the dialog that asks.

```gherkin
When I delete the invitation to "webship-test-invite@example.com"
When we delete the invitation to "webship-test-join@example.com"
And I delete the invitation to "webship-test-invite@example.com"
When I delete the invitation to "webship-test-other@example.com"
When I delete the invitation to "webship-test-invite@example.com"
```

Pattern: `/^(?:I|we) delete the invitation to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-delete-the-invitation-to

### When I open the view mode

Open the view mode of the open file (the button "View mode" at the top right of the workspace): it opens in a new tab, which the steps after work in.

```gherkin
When I open the view mode
When we open the view mode
And I open the view mode
Then I open the view mode
When I open the view mode
```

Pattern: `/^(?:I|we) open the view mode$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-open-the-view-mode

### Then the view mode should show the board "Footer"

Assert the board the view mode shows (its name in the header).

```gherkin
Then the view mode should show the board "Footer"
Then the view mode should show the board "Hero"
And the view mode should show the board "Footer"
Then the view mode should show the board "Board"
Then the view mode should show the board "Hero"
```

Pattern: `/^the view mode should show the board "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-view-mode-should-show-the-board

### Then the view mode should show the board 1 of 2

Assert the position of the board the view mode shows among the boards of the page ("2 / 2").

```gherkin
Then the view mode should show the board 1 of 2
Then the view mode should show the board 2 of 2
And the view mode should show the board 1 of 1
Then the view mode should show the board 2 of 3
Then the view mode should show the board 1 of 2
```

Pattern: `/^the view mode should show the board (\d+) of (\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-view-mode-should-show-the-board-1-of-2

### When I go to the next board

Show the next board, or the one before, with the arrows of the view mode ("Next", "Previous").

```gherkin
When I go to the next board
When I go to the previous board
And we go to the next board
When I go to the next board
When I go to the previous board
```

Pattern: `/^(?:I|we) go to the (next|previous) board$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-go-to-the-next-board

### When I set the zoom of the view mode to "Fit"

Set the zoom of the view mode from its list (the zoom in the header): "Fit" (scale down to fit), "Fill" (scale to fill), and the like. The address keeps it.

```gherkin
When I set the zoom of the view mode to "Fit"
When I set the zoom of the view mode to "Fill"
And we set the zoom of the view mode to "Fit"
When I set the zoom of the view mode to "Fill"
When I set the zoom of the view mode to "Fit"
```

Pattern: `/^(?:I|we) set the zoom of the view mode to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-set-the-zoom-of-the-view-mode-to

### When I open the "Comments" section of the view mode

Open a section of the view mode with its button in the header: "Interactions", "Comments" or "Inspect".

```gherkin
When I open the "Comments" section of the view mode
When I open the "Inspect" section of the view mode
And I open the "Interactions" section of the view mode
When we open the "Inspect" section of the view mode
When I open the "Comments" section of the view mode
```

Pattern: `/^(?:I|we) open the "([^"]*)" section of the view mode$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-open-the-section-of-the-view-mode

### When I add an export in the view mode

Add an export to the board the view mode's inspect shows ("Add export"): its button "Export 1 element" comes.

```gherkin
When I add an export in the view mode
When we add an export in the view mode
And I add an export in the view mode
Then I add an export in the view mode
When I add an export in the view mode
```

Pattern: `/^(?:I|we) add an export in the view mode$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-add-an-export-in-the-view-mode

### When I create a share link

Make a link that shares the view mode of the file with anyone: "Share", then "Get link". The link is kept for the steps after.

```gherkin
When I create a share link
When we create a share link
And I create a share link
Then I create a share link
When I create a share link
```

Pattern: `/^(?:I|we) create a share link$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-create-a-share-link

### When I destroy the share link

Destroy the share link of the file: "Destroy link" in the share dialog, then "Destroy link" again where it asks.

```gherkin
When I destroy the share link
When we destroy the share link
And I destroy the share link
Then I destroy the share link
When I destroy the share link
```

Pattern: `/^(?:I|we) destroy the share link$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-destroy-the-share-link

### Then a visitor should see the file "Homepage" with the share link

Assert what a person with no account sees with the share link (in a browser of their own): the view mode of the file, or, once the link is destroyed, the login form and no file.

```gherkin
Then a visitor should see the file "Homepage" with the share link
Then a visitor should not see the file "Homepage" with the share link
And a visitor should see the file "Homepage" with the share link
Then a visitor should see the file "Webship test file" with the share link
But a visitor should not see the file "Webship test file" with the share link
```

Pattern: `/^a visitor should( not)? see the file "([^"]*)" with the share link$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-a-visitor-should-see-the-file-with-the-share-link

### When I go back to the dashboard from the view mode

Go back from the view mode to the dashboard of the file's team with the logo at the top left.

```gherkin
When I go back to the dashboard from the view mode
When we go back to the dashboard from the view mode
And I go back to the dashboard from the view mode
Then I go back to the dashboard from the view mode
When I go back to the dashboard from the view mode
```

Pattern: `/^(?:I|we) go back to the dashboard from the view mode$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-go-back-to-the-dashboard-from-the-view-mode

### When I open the file "Homepage"

Open a file in the workspace by its name, as the logged in account (any team it is in).

```gherkin
When I open the file "Homepage"
When we open the file "Webship test file"
And I open the file "Style guide"
Given I open the file "Homepage"
When I open the file "Pricing page"
```

Pattern: `/^(?:I|we) open the file "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-open-the-file

### When I open the file "Homepage" at a page that does not exist

Open a file in the workspace at an address whose page does not exist: the workspace opens its first page and puts that page in the address.

```gherkin
When I open the file "Homepage" at a page that does not exist
When we open the file "Webship test file" at a page that does not exist
And I open the file "Homepage" at a page that does not exist
When I open the file "Pricing page" at a page that does not exist
When I open the file "Style guide" at a page that does not exist
```

Pattern: `/^(?:I|we) open the file "([^"]*)" at a page that does not exist$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-open-the-file-at-a-page-that-does-not-exist

### Then the open page should be "Page 1"

Assert the page of the file the workspace shows (the item of the side bar that is open), and that the address names it.

```gherkin
Then the open page should be "Page 1"
Then the open page should be "Webship test page"
And the open page should be "Page 2"
Then the open page should be "Page 1"
Then the open page should be "Webship test page"
```

Pattern: `/^the open page should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-open-page-should-be

### Then the pages should list "Page 1"

Assert that the file's pages list a page, or do not.

```gherkin
Then the pages should list "Page 1"
Then the pages should not list "Page 2"
And the pages should list "Webship test page"
Then the pages should list "Page 2"
But the pages should not list "Webship test page"
```

Pattern: `/^the pages should( not)? list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-pages-should-list

### When I add a page

Add a page to the file ("Add page") and open it.

```gherkin
When I add a page
When we add a page
And I add a page
Then I add a page
When I add a page
```

Pattern: `/^(?:I|we) add a page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-add-a-page

### When I open the page "Page 1"

Open a page of the file by its name.

```gherkin
When I open the page "Page 1"
When we open the page "Webship test page"
And I open the page "Page 2"
When I open the page "Page 1"
When I open the page "Webship test page"
```

Pattern: `/^(?:I|we) open the page "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-open-the-page

### When I rename the page "Page 2" to "Webship test page"

Rename a page: a double click on its name, the new name typed in place of the old one, Enter.

```gherkin
When I rename the page "Page 2" to "Webship test page"
When we rename the page "Page 1" to "Webship test page"
And I rename the page "Webship test page" to "Page 2"
When I rename the page "Page 2" to "Webship test second page"
When I rename the page "Webship test page" to "Webship test renamed page"
```

Pattern: `/^(?:I|we) rename the page "([^"]*)" to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-rename-the-page-to

### When I draw a "Board" on the canvas

Draw a shape on an empty part of the canvas with a tool of the toolbar: "Board", "Rectangle" or "Ellipse" (the ellipse sits in the flyout of the rectangle). The new layer is selected.

```gherkin
When I draw a "Board" on the canvas
When I draw a "Rectangle" on the canvas
And I draw an "Ellipse" on the canvas
When we draw a "Board" on the canvas
When I draw a "Rectangle" on the canvas
```

Pattern: `/^(?:I|we) draw an? "(Board|Rectangle|Ellipse)" on the canvas$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-draw-a-on-the-canvas

### When I draw a "Rectangle" in the board "Board"

Draw a shape inside a board, 20 px in from its top left corner: it becomes a layer of the board.

```gherkin
When I draw a "Rectangle" in the board "Board"
When I draw an "Ellipse" in the board "Board"
And I draw a "Rectangle" in the board "Hero"
When we draw a "Board" in the board "Board"
When I draw an "Ellipse" in the board "Webship test board"
```

Pattern: `/^(?:I|we) draw an? "(Board|Rectangle|Ellipse)" in the board "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-draw-a-in-the-board

### When I write the text "Webship test text" on the canvas

Write a text with the text tool, on an empty part of the canvas or in a board: a text layer named by its words.

```gherkin
When I write the text "Webship test text" on the canvas
When I write the text "Webship test title" in the board "Board"
And we write the text "Webship test text" on the canvas
When I write the text "Webship test caption" in the board "Hero"
When I write the text "Webship test text" in the board "Board"
```

Pattern: `/^(?:I|we) write the text "([^"]*)" (?:on the canvas|in the board "([^"]*)")$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-write-the-text-on-the-canvas

### When I draw a path on the canvas

Draw a path with the path tool on an empty part of the canvas: three points clicked, then Enter. A layer "Path".

```gherkin
When I draw a path on the canvas
When we draw a path on the canvas
And I draw a path on the canvas
Then I draw a path on the canvas
When I draw a path on the canvas
```

Pattern: `/^(?:I|we) draw a path on the canvas$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-draw-a-path-on-the-canvas

### Then the layers should list "Board"

Assert that the layers of the open page list a layer, or do not (folded parents are opened first).

```gherkin
Then the layers should list "Board"
Then the layers should not list "Ellipse"
And the layers should list "Webship test text"
Then the layers should list "Hero"
Then the layers should list "Value 1"
```

Pattern: `/^the layers should( not)? list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-layers-should-list

### Then the layer "Board" should be selected

Assert that a layer is selected (its row is checked in the layer tree), or is not.

```gherkin
Then the layer "Board" should be selected
Then the layer "Rectangle" should not be selected
And the layer "Group" should be selected
Then the layer "Webship test text" should be selected
Then the layer "Value 2" should be selected
```

Pattern: `/^the layer "([^"]*)" should( not)? be selected$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-layer-should-be-selected

### When I select the layer "Board"

Select a layer by its row in the layer tree, or add it to the selection (Shift).

```gherkin
When I select the layer "Board"
When I add the layer "Ellipse" to the selection
And I select the layer "Hero"
When we select the layer "Rectangle"
When I add the layer "Rectangle" to the selection
```

Pattern: `/^(?:I|we) (select|add) the layer "([^"]*)"(?: to the selection)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-select-the-layer

### When I rename the layer "Board" to "Webship test board"

Rename a layer: a double click on its row, the new name typed in place of the old one, Enter.

```gherkin
When I rename the layer "Board" to "Webship test board"
When we rename the layer "Rectangle" to "Webship test button"
And I rename the layer "Webship test board" to "Board"
When I rename the layer "Ellipse" to "Webship test dot"
When I rename the layer "Group" to "Webship test group"
```

Pattern: `/^(?:I|we) rename the layer "([^"]*)" to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-rename-the-layer-to

### When I delete the layer "Ellipse"

Delete a layer: selected, then the Delete key. Its row leaves the layer tree.

```gherkin
When I delete the layer "Ellipse"
When we delete the layer "Rectangle"
And I delete the layer "Webship test text"
When I delete the layer "Board"
When I delete the layer "Path"
```

Pattern: `/^(?:I|we) delete the layer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-delete-the-layer

### When I group the selection

Group the layers that are selected (Ctrl+G): a layer "Group" holds them and is selected.

```gherkin
When I group the selection
When we group the selection
And I group the selection
Then I group the selection
When I group the selection
```

Pattern: `/^(?:I|we) group the selection$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-group-the-selection

### When I make the selection a component

Make the selection a component (Ctrl+K); a component made a component again becomes the container of two variants ("Value 1" and "Value 2").

```gherkin
When I make the selection a component
When we make the selection a component
And I make the selection a component
Then I make the selection a component
When I make the selection a component
```

Pattern: `/^(?:I|we) make the selection a component$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-make-the-selection-a-component

### Then the layer "Rectangle" should be a component

Assert that a layer is a component (a main component, its icon in the layer tree) or a variant, or is not.

```gherkin
Then the layer "Rectangle" should be a component
Then the layer "Value 1" should be a variant
And the layer "Value 2" should be a variant
Then the layer "Ellipse" should not be a component
Then the layer "Board" should be a component
```

Pattern: `/^the layer "([^"]*)" should( not)? be a (component|variant)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-layer-should-be-a-component

### When I undo the last change

Undo the last change (Ctrl+Z).

```gherkin
When I undo the last change
When we undo the last change
And I undo the last change
Then I undo the last change
When I undo the last change
```

Pattern: `/^(?:I|we) undo the last change$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-undo-the-last-change

### Then the design value "Width" should be "300"

Assert a value of the Design tab for the selection: "Width", "Height", "X axis", "Y axis", "Rotation", "Radius", "Opacity"; "Mixed" when the selected layers differ.

```gherkin
Then the design value "Width" should be "300"
Then the design value "Height" should be "Mixed"
And the design value "Rotation" should be "45"
Then the design value "X axis" should be "20"
Then the design value "Opacity" should be "100"
```

Pattern: `/^the design value "([^"]*)" should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-design-value-should-be

### When I set the design value "Width" to "300"

Set a value of the Design tab for the selection: typed in its box, then Enter.

```gherkin
When I set the design value "Width" to "300"
When I set the design value "Rotation" to "45"
And I set the design value "Height" to "200"
When we set the design value "X axis" to "20"
When I set the design value "Opacity" to "50"
```

Pattern: `/^(?:I|we) set the design value "([^"]*)" to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-set-the-design-value-to

### Then the selection should measure "300 x 200"

Assert the size the canvas shows under the selection (its badge, "width x height").

```gherkin
Then the selection should measure "300 x 200"
Then the selection should measure "220 x 80"
And the selection should measure "300 x 60"
Then the selection should measure "120 x 80"
Then the selection should measure "300 x 200"
```

Pattern: `/^the selection should measure "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-selection-should-measure

### When I add a "stroke" to the selection

Add a fill, a stroke, a shadow or a blur to the selection with the "+" of its section of the Design tab.

```gherkin
When I add a "stroke" to the selection
When I add a "shadow" to the selection
And I add a "blur" to the selection
When we add a "fill" to the selection
When I add a "stroke" to the selection
```

Pattern: `/^(?:I|we) add a "(fill|stroke|shadow|blur)" to the selection$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-add-a-to-the-selection

### Then the main menu "File" should offer "Add as Shared Library"

Assert what a submenu of the workspace's main menu offers ("File", "Edit", "View"), or that an item is not there (a viewer has no "Add as Shared Library", no "Undo").

```gherkin
Then the main menu "File" should offer "Add as Shared Library"
Then the main menu "Edit" should not offer "Undo"
And the main menu "File" should offer "Export boards as PDF"
Then the main menu "Edit" should offer "Redo"
Then the main menu "View" should offer "Hide comments"
```

Pattern: `/^the main menu "([^"]*)" should( not)? offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-main-menu-should-offer

### When I choose "Export boards as PDF" in the main menu "File"

Choose an item of a submenu of the workspace's main menu: "Export boards as PDF" of "File", "Undo" of "Edit", "Hide comments" of "View".

```gherkin
When I choose "Export boards as PDF" in the main menu "File"
When I choose "Hide comments" in the main menu "View"
And I choose "Show comments" in the main menu "View"
When we choose "Redo" in the main menu "Edit"
When I choose "Add as Shared Library" in the main menu "File"
```

Pattern: `/^(?:I|we) choose "([^"]*)" in the main menu "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-choose-in-the-main-menu

### Then the workspace should show the drawing tools

Assert that the workspace shows the toolbar "Drawing tools", or does not (a viewer of the team gets none).

```gherkin
Then the workspace should show the drawing tools
Then the workspace should not show the drawing tools
And the workspace should show the drawing tools
But the workspace should not show the drawing tools
Then the workspace should show the drawing tools
```

Pattern: `/^the workspace should( not)? show the drawing tools$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-workspace-should-show-the-drawing-tools

### When I open the "Inspect" tab

Open a tab by its name: of the workspace's side bars ("Layers", "Assets", "Tokens", "Design", "Inspect"), of the shortcuts ("All", "Custom", "Disabled"), of a dialog ("LIBRARIES", "This file").

```gherkin
When I open the "Inspect" tab
When I open the "Assets" tab
And I open the "Tokens" tab
When we open the "Custom" tab
When I open the "Layers" tab
```

Pattern: `/^(?:I|we) open the "([^"]*)" tab$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-open-the-tab

### Then the side panel should offer the tab "Design"

Assert that the side bars of the workspace offer a tab, or do not (a viewer has no "Design" and no "Layers" to edit).

```gherkin
Then the side panel should offer the tab "Design"
Then the side panel should not offer the tab "Design"
And the side panel should offer the tab "Inspect"
Then the side panel should offer the tab "Tokens"
But the side panel should not offer the tab "Prototype"
```

Pattern: `/^the side panel should( not)? offer the tab "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-side-panel-should-offer-the-tab

### Then the assets should list the component "Rectangle"

Assert that the Assets tab lists a component (of the file, or of a library it uses), or does not. Folded groups are opened.

```gherkin
Then the assets should list the component "Rectangle"
Then the assets should list the component "Logo"
And the assets should not list the component "Logo"
Then the assets should list the component "Hero"
Then the assets should list the component "Board"
```

Pattern: `/^the assets should( not)? list the component "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-assets-should-list-the-component

### Then the assets should show "Local library"

Assert what the Assets tab shows ("Local library", "Components", "Colors", "Typographies", the name of a connected library), or does not.

```gherkin
Then the assets should show "Local library"
Then the assets should show "Typographies"
And the assets should show "Style guide"
Then the assets should not show "Style guide"
Then the assets should show "Colors"
```

Pattern: `/^the assets should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-assets-should-show

### When I connect the library "Style guide"

Connect a shared library of the team to the open file: the libraries dialog, its tab "LIBRARIES", "Connect library" on the library, then the dialog closed.

```gherkin
When I connect the library "Style guide"
When we connect the library "Style guide"
And I connect the library "Style guide"
When I connect the library "Webship test library"
When I connect the library "Style guide"
```

Pattern: `/^(?:I|we) connect the library "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-connect-the-library

### When I disconnect the library "Style guide"

Disconnect a library from the open file: the libraries dialog, "Disconnect library" on it, then the dialog closed.

```gherkin
When I disconnect the library "Style guide"
When we disconnect the library "Style guide"
And I disconnect the library "Style guide"
When I disconnect the library "Webship test library"
When I disconnect the library "Style guide"
```

Pattern: `/^(?:I|we) disconnect the library "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-i-disconnect-the-library

### Given "designer" has the file "Homepage" open

Have another account of the registry open a file in a browser of its own, as a second person working in it.

```gherkin
Given "designer" has the file "Homepage" open
Given "admin" has the file "Homepage" open
And "designer" has the file "Webship test file" open
Given "developer" has the file "Homepage" open
Given "designer" has the file "Pricing page" open
```

Pattern: `/^"([^"]*)" has the file "([^"]*)" open$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/given-has-the-file-open

### When "designer" closes the file

Close the file another account opened (its page closes): it leaves the people of the file.

```gherkin
When "designer" closes the file
When "admin" closes the file
And "designer" closes the file
When "developer" closes the file
Then "designer" closes the file
```

Pattern: `/^"([^"]*)" closes the file$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/when-closes-the-file

### Then the file should show "designer" among its users

Assert that the people working in the open file (their pictures at the top right) include an account, by its handle or its name, or do not.

```gherkin
Then the file should show "designer" among its users
Then the file should not show "designer" among its users
And the file should show "Owner Test" among its users
Then the file should show "admin" among its users
Then the file should not show "Designer Test" among its users
```

Pattern: `/^the file should( not)? show "([^"]*)" among its users$/`

Docs: https://webship.co/docs/webship-js/2.0.x/penpot-step-definitions/then-the-file-should-show-among-its-users
