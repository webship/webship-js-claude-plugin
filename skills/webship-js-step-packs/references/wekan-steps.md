# @webship-js/wekan-steps

> Source: @webship-js/wekan-steps 2.0.4 (npm, MIT), https://github.com/webship/wekan-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given there is a card "Webship test work" in the list "To Do" of the board "Webship site"
- Given there is no card "Webship test new" on the board "Webship site"
- When I open the card "Webship test work"
- When I move the card to the list "Doing"
- Then the card should be in the list "Doing"
- When I add the comment "Checked on the test site" to the card
- Then the card should show the comment "Checked on the test site"
- Then the card should show the comment "Checked on the test site" by "Member Test"
- When I add the label "bug" to the card
- Then the card should have the label "bug"
- When I assign the card to "Owner Test"
- Then the card should be assigned to "Owner Test"
- Then the card should be created by "Owner Test"
- Then the card should have the checklist item "Fix the spelling in greeting.sh"
- Then the card should show the time "0.5 h" logged by "Member Test"
- When I archive the card
- Given I am a logged in user with the "member" user
- When I log in with the "member" user
- When I log in as "member" with the password "not-the-right-password"
- Given I am not logged in
- When I log out
- Then I should be logged in as "Member Test"
- Then I should not be logged in
- Then the login should be refused with "Incorrect password"
- When I open the board "Webship site"
- Then the list "Doing" should show the card "The greeting script says Helo instead of Hello"
- When I add the card "Webship test new" to the list "To Do"
- Then I should be refused the board "Webship site"
- Then I should not be able to add a card to the list "To Do"
- Then I should not be able to change the card
- Then I should not be able to comment on the card
- When I open the sprints of the board "Webship site"
- Then the sprint "Sprint 1" should be active
- Then the sprint "Sprint 1" should have the card "The greeting script says Helo instead of Hello"

Cucumber step definitions for Wekan, the open-source kanban board, a pack for webship-js (Playwright and Cucumber): signing in and out and its refusal, a board and who may open it, its lists, one card (its comments, labels, assignee, checklist, creator and the time logged on it, a move to another list, archiving), a new card, the board's sprints, and what a read-only member of the board or someone it does not have may not do. Test content is made and removed through the site's own REST API, so a run leaves the site as it found it.

- Install: `npm install --save-dev @webship-js/wekan-steps`
- npm: https://www.npmjs.com/package/@webship-js/wekan-steps
- Source: https://github.com/webship/wekan-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions
- Load it: add `'node_modules/@webship-js/wekan-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (34)

### Given there is a card "Webship test work" in the list "To Do" of the board "Webship site"

A card of the scenario's own, made through the site's API as the managing account in a list of a board; it goes after the scenario. Name it "Webship test …".

```gherkin
Given there is a card "Webship test work" in the list "To Do" of the board "Webship site"
Given there is a card "Webship test move" in the list "Doing" of the board "Webship site"
And there is a card "Webship test work" in the list "To Do" of the board "Webship site"
And there is a card "Webship test archive" in the list "Done" of the board "Webship site"
When there is a card "Webship test label" in the list "To Do" of the board "Webship site"
```

Pattern: `/^there is a card "([^"]*)" in the list "([^"]*)" of the board "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/given-there-is-a-card-in-the-list-of-the-board

### Given there is no card "Webship test new" on the board "Webship site"

No open card of this title on a board: the ones a stopped run left are removed first, as the managing account.

```gherkin
Given there is no card "Webship test new" on the board "Webship site"
Given there is no card "Webship test made" on the board "Webship site"
And there is no card "Webship test new" on the board "Webship site"
And there is no card "Webship test made" on the board "Webship site"
When there is no card "Webship test new" on the board "Webship site"
```

Pattern: `/^there is no card "([^"]*)" on the board "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/given-there-is-no-card-on-the-board

### When I open the card "Webship test work"

Open a card by its title, on the scenario's board (the one a step named last, else the default board): its panel over the board.

```gherkin
When I open the card "Webship test work"
When I open the card "The greeting script says Helo instead of Hello"
And I open the card "Webship test work"
And we open the card "The usage line spells greeting as greting"
Given I open the card "Webship test work"
```

Pattern: `/^(I |we )*open the card "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/when-i-open-the-card

### When I move the card to the list "Doing"

Move the open card to another list of its board, with its list picker.

```gherkin
When I move the card to the list "Doing"
When I move the card to the list "Done"
And I move the card to the list "Doing"
And we move the card to the list "To Do"
Then I move the card to the list "Done"
```

Pattern: `/^(I |we )*move the card to the list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/when-i-move-the-card-to-the-list

### Then the card should be in the list "Doing"

The open card is in a list: the list its panel names (the site's own answer when the account may not move it).

```gherkin
Then the card should be in the list "Doing"
Then the card should be in the list "Done"
And the card should be in the list "Doing"
But the card should be in the list "To Do"
Given the card should be in the list "Doing"
```

Pattern: `/^the card should be in the list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/then-the-card-should-be-in-the-list

### When I add the comment "Checked on the test site" to the card

Comment on the open card: its comment box, then Comment; the step waits for the comment in the card.

```gherkin
When I add the comment "Checked on the test site" to the card
When we add the comment "Webship test: a note" to the card
And I add the comment "Checked on the test site" to the card
And we add the comment "Webship test: a note" to the card
Then I add the comment "Checked on the test site" to the card
```

Pattern: `/^(I |we )*add the comment "([^"]*)" to the card$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/when-i-add-the-comment-to-the-card

### Then the card should show the comment "Checked on the test site"

The open card shows a comment.

```gherkin
Then the card should show the comment "Checked on the test site"
Then the card should show the comment "Seen on the test site: the greeting prints Helo."
And the card should show the comment "Checked on the test site"
But the card should show the comment "Seen on the test site"
Given the card should show the comment "Checked on the test site"
```

Pattern: `/^the card should show the comment "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/then-the-card-should-show-the-comment

### Then the card should show the comment "Checked on the test site" by "Member Test"

The open card shows a comment by a person, as the site names them.

```gherkin
Then the card should show the comment "Checked on the test site" by "Member Test"
Then the card should show the comment "Seen on the test site" by "Owner Test"
And the card should show the comment "Checked on the test site" by "Member Test"
But the card should show the comment "Seen on the test site" by "Owner Test"
Given the card should show the comment "Checked on the test site" by "Member Test"
```

Pattern: `/^the card should show the comment "([^"]*)" by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/then-the-card-should-show-the-comment-by

### When I add the label "bug" to the card

Put a label of the board on the open card: its Labels popup, then the label. A board's labels are its own.

```gherkin
When I add the label "bug" to the card
When we add the label "bug" to the card
And I add the label "bug" to the card
And we add the label "bug" to the card
Then I add the label "bug" to the card
```

Pattern: `/^(I |we )*add the label "([^"]*)" to the card$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/when-i-add-the-label-to-the-card

### Then the card should have the label "bug"

The open card has a label, or has not.

```gherkin
Then the card should have the label "bug"
Then the card should not have the label "bug"
And the card should have the label "bug"
But the card should not have the label "bug"
Given the card should have the label "bug"
```

Pattern: `/^the card should( not)? have the label "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/then-the-card-should-have-the-label

### When I assign the card to "Owner Test"

Assign the open card to a member of its board, by their full name: its Assignee popup, then the person.

```gherkin
When I assign the card to "Owner Test"
When we assign the card to "Member Test"
And I assign the card to "Owner Test"
And we assign the card to "Member Test"
Then I assign the card to "Owner Test"
```

Pattern: `/^(I |we )*assign the card to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/when-i-assign-the-card-to

### Then the card should be assigned to "Owner Test"

The open card is assigned to a person, by their full name.

```gherkin
Then the card should be assigned to "Owner Test"
Then the card should be assigned to "Member Test"
And the card should be assigned to "Owner Test"
But the card should be assigned to "Member Test"
Given the card should be assigned to "Owner Test"
```

Pattern: `/^the card should be assigned to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/then-the-card-should-be-assigned-to

### Then the card should be created by "Owner Test"

The open card was made by a person, as its panel's Creator names them.

```gherkin
Then the card should be created by "Owner Test"
Then the card should be created by "Member Test"
And the card should be created by "Owner Test"
But the card should be created by "Member Test"
Given the card should be created by "Owner Test"
```

Pattern: `/^the card should be created by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/then-the-card-should-be-created-by

### Then the card should have the checklist item "Fix the spelling in greeting.sh"

The open card has an item in one of its checklists.

```gherkin
Then the card should have the checklist item "Fix the spelling in greeting.sh"
Then the card should have the checklist item "Fix the spelling"
And the card should have the checklist item "Fix the spelling in greeting.sh"
But the card should have the checklist item "Fix the spelling"
Given the card should have the checklist item "Fix the spelling in greeting.sh"
```

Pattern: `/^the card should have the checklist item "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/then-the-card-should-have-the-checklist-item

### Then the card should show the time "0.5 h" logged by "Member Test"

The open card shows time logged on it by a person: its Spent time menu lists the days, each with its hours and who logged them. The step reads them and closes the popup; it logs nothing.

```gherkin
Then the card should show the time "0.5 h" logged by "Member Test"
Then the card should show the time "1 h" logged by "Owner Test"
And the card should show the time "0.5 h" logged by "Member Test"
But the card should show the time "1 h" logged by "Owner Test"
Given the card should show the time "0.5 h" logged by "Member Test"
```

Pattern: `/^the card should show the time "([^"]*)" logged by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/then-the-card-should-show-the-time-logged-by

### When I archive the card

Move the open card to the archive: its Card Actions, Move Card to Archive, and the confirmation. The card leaves its board.

```gherkin
When I archive the card
When we archive the card
And I archive the card
And we archive the card
Then I archive the card
```

Pattern: `/^(I |we )*archive the card$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/when-i-archive-the-card

### Given I am a logged in user with the "member" user

Sign in as an account of the users registry (cucumber.js, worldParameters.users), or keep its session when it is the browser's already.

```gherkin
Given I am a logged in user with the "member" user
Given we are a logged in user with the "owner" user
And I am a logged in user with the "member" user
And we are a logged in user with the "owner" user
Given we are a logged in user with the "member" user
```

Pattern: `/^(I am|we are) a logged in user with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/given-i-am-a-logged-in-user-with-the-user

### When I log in with the "member" user

Sign in through the form as an account of the users registry: a new session, whatever the browser held.

```gherkin
When I log in with the "member" user
When log in with the "reader" user
And I log in with the "member" user
And log in with the "reader" user
When we log in with the "member" user
```

Pattern: `/^(I |we )*log in with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/when-i-log-in-with-the-user

### When I log in as "member" with the password "not-the-right-password"

Sign in through the form with a username and a password that need not be right: the step asserts nothing, a refusal is read by the steps after it.

```gherkin
When I log in as "member" with the password "not-the-right-password"
When log in as "nobody" with the password "dD.123123ddd"
And I log in as "member" with the password "not-the-right-password"
And log in as "nobody" with the password "dD.123123ddd"
When we log in as "member" with the password "not-the-right-password"
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/when-i-log-in-as-with-the-password

### Given I am not logged in

Start without a session: the browser holds none of the site's.

```gherkin
Given I am not logged in
Given we are not logged in
And I am not logged in
And we are not logged in
When I am not logged in
```

Pattern: `/^(I am|we are) not logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/given-i-am-not-logged-in

### When I log out

Sign out, the way the site does it (the person's menu, their name at the top right, then Log Out), and wait until the session is gone.

```gherkin
When I log out
When we log out
And I log out
And we log out
Then I log out
```

Pattern: `/^(I |we )*log out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/when-i-log-out

### Then I should be logged in as "Member Test"

The browser's session is an account's: its full name as the site shows it, or its username.

```gherkin
Then I should be logged in as "Member Test"
Then I should be logged in as "member"
And I should be logged in as "Member Test"
But I should be logged in as "member"
Then we should be logged in as "Member Test"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/then-i-should-be-logged-in-as

### Then I should not be logged in

The browser holds no session of the site's.

```gherkin
Then I should not be logged in
Then we should not be logged in
And I should not be logged in
But we should not be logged in
Given I should not be logged in
```

Pattern: `/^(I |we )*should not be logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/then-i-should-not-be-logged-in

### Then the login should be refused with "Incorrect password"

The sign-in form stayed, with the site's message: the account was refused.

```gherkin
Then the login should be refused with "Incorrect password"
Then the login should be refused with "User not found"
And the login should be refused with "Incorrect password"
But the login should be refused with "User not found"
Given the login should be refused with "Incorrect password"
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/then-the-login-should-be-refused-with

### When I open the board "Webship site"

Open a board by its title: its lists.

```gherkin
When I open the board "Webship site"
When we open the board "Webship site"
And I open the board "Webship site"
And we open the board "Webship site"
Given I open the board "Webship site"
```

Pattern: `/^(I |we )*open the board "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/when-i-open-the-board

### Then the list "Doing" should show the card "The greeting script says Helo instead of Hello"

A list of the open board shows a card, or does not.

```gherkin
Then the list "Doing" should show the card "The greeting script says Helo instead of Hello"
Then the list "To Do" should not show the card "Webship test archive"
And the list "To Do" should show the card "The usage line spells greeting as greting"
But the list "Done" should not show the card "The greeting script says Helo instead of Hello"
Given the list "Done" should show the card "Add a test for the greeting"
```

Pattern: `/^the list "([^"]*)" should( not)? show the card "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/then-the-list-should-show-the-card

### When I add the card "Webship test new" to the list "To Do"

Add a card to a list of the open board, the way a person does: the list's "Add Card", its title, Add. It goes after the scenario. Name it "Webship test …".

```gherkin
When I add the card "Webship test new" to the list "To Do"
When we add the card "Webship test made" to the list "Doing"
And I add the card "Webship test new" to the list "To Do"
And we add the card "Webship test made" to the list "Doing"
Then I add the card "Webship test new" to the list "To Do"
```

Pattern: `/^(I |we )*add the card "([^"]*)" to the list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/when-i-add-the-card-to-the-list

### Then I should be refused the board "Webship site"

The browser's account may not open a board: the site says "Board not found", and shows none of its lists.

```gherkin
Then I should be refused the board "Webship site"
Then we should be refused the board "Webship site"
And I should be refused the board "Webship site"
But we should be refused the board "Webship site"
Given I should be refused the board "Webship site"
```

Pattern: `/^(I |we )*should be refused the board "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/then-i-should-be-refused-the-board

### Then I should not be able to add a card to the list "To Do"

The browser's account may not add a card to a list of the open board: the list has no "Add Card".

```gherkin
Then I should not be able to add a card to the list "To Do"
Then we should not be able to add a card to the list "Doing"
And I should not be able to add a card to the list "To Do"
But we should not be able to add a card to the list "Doing"
Given I should not be able to add a card to the list "To Do"
```

Pattern: `/^(I |we )*should not be able to add a card to the list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/then-i-should-not-be-able-to-add-a-card-to-the-list

### Then I should not be able to change the card

The browser's account may not change the open card: its panel has no list picker, no Labels popup and no Assignee popup.

```gherkin
Then I should not be able to change the card
Then we should not be able to change the card
And I should not be able to change the card
But we should not be able to change the card
Given I should not be able to change the card
```

Pattern: `/^(I |we )*should not be able to change the card$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/then-i-should-not-be-able-to-change-the-card

### Then I should not be able to comment on the card

The browser's account may not comment on the open card: its panel has no comment box.

```gherkin
Then I should not be able to comment on the card
Then we should not be able to comment on the card
And I should not be able to comment on the card
But we should not be able to comment on the card
Given I should not be able to comment on the card
```

Pattern: `/^(I |we )*should not be able to comment on the card$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/then-i-should-not-be-able-to-comment-on-the-card

### When I open the sprints of the board "Webship site"

Open the Sprints of a board's Scrum planning, through the board's view menu; the view the person had is put back after the scenario.

```gherkin
When I open the sprints of the board "Webship site"
When we open the sprints of the board "Webship site"
And I open the sprints of the board "Webship site"
And we open the sprints of the board "Webship site"
Given I open the sprints of the board "Webship site"
```

Pattern: `/^(I |we )*open the sprints of the board "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/when-i-open-the-sprints-of-the-board

### Then the sprint "Sprint 1" should be active

A sprint of the open Sprints is active: the sprint list marks it "(Active)".

```gherkin
Then the sprint "Sprint 1" should be active
Then the sprint "Sprint 2" should be active
And the sprint "Sprint 1" should be active
But the sprint "Sprint 2" should be active
Given the sprint "Sprint 1" should be active
```

Pattern: `/^the sprint "([^"]*)" should be active$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/then-the-sprint-should-be-active

### Then the sprint "Sprint 1" should have the card "The greeting script says Helo instead of Hello"

A sprint of the open Sprints has a card: the sprint is chosen, and its table lists the card in it.

```gherkin
Then the sprint "Sprint 1" should have the card "The greeting script says Helo instead of Hello"
Then the sprint "Sprint 1" should have the card "The usage line spells greeting as greting"
And the sprint "Sprint 1" should have the card "The greeting script says Helo instead of Hello"
But the sprint "Sprint 1" should have the card "Add a test for the greeting"
Given the sprint "Sprint 1" should have the card "The greeting script says Helo instead of Hello"
```

Pattern: `/^the sprint "([^"]*)" should have the card "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/wekan-step-definitions/then-the-sprint-should-have-the-card
