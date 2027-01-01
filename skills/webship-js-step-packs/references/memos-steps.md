# @webship-js/memos-steps

> Source: @webship-js/memos-steps 2.0.1 (npm, MIT), https://github.com/webship/memos-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I search the notes for "plan"
- When I filter the notes by the tag "#work"
- Then the notes should be filtered by "plan"
- When I clear the note filters
- Then the tag "#work" should be listed with 1 note
- When I go to the notes of "user"
- When I go to the public notes
- When I go to the timeline
- When I go to the archive
- Then I should see the note "Weekly plan"
- Then I should see 3 notes
- Then the note "Weekly plan" should show the tag "#work"
- Then the note "Webship test markdown" should show "important" as bold
- Then the note "Weekly plan" should be visible to "Signed-in users"
- When I edit the note "Webship test hello" to read "Webship test hello again"
- When I change the visibility of the note "Webship test hello" to "Everyone"
- When I pin the note "Webship test hello"
- Then the note "Webship test hello" should be pinned
- Then the note "Webship test hello" should be the first note
- When I archive the note "Webship test hello"
- When I restore the note "Webship test hello"
- Then the note "Webship test hello" should be in the archive
- When I delete the note "Webship test hello"
- When I tick the task "buy milk" of the note "Webship test list"
- Then the task "buy milk" of the note "Webship test list" should be done
- Given I am a logged in user with the "user" user
- When I log in with the "user" user
- When I log in as "nobody" with the password "not-the-right-one"
- Given I am not logged in
- Then I should be logged in as "user"
- Then I should not be logged in
- When I log out
- Then the login should be refused with "Incorrect username or password"
- When I try to sign up as "user" with the password "dD.123123ddd"
- Then the sign-up should be refused with "username is already in use"
- Then the sign-up page should be open
- Then the first administrator should be set up
- When I go to the settings section "My Account"
- Then the settings should offer the section "Member"
- When I change my nickname to "Webship test nickname"
- Then my nickname should be "Webship test nickname"
- When I try to change my password to "new-password-1" and "new-password-2"
- Then the password change should be refused with "Passwords do not match"
- When I set the default visibility of my notes to "Everyone"
- Then the member "user" should be listed as "User"
- When I try to add the member "user" with the password "dD.123123ddd"
- Then the new member should be refused with "username is already in use"
- When I turn on "Allow public access" in the system settings
- Then "Allow public access" should be off in the system settings
- When I open the note "Weekly plan"
- When I comment "Webship test see you there" on the note "Team lunch"
- Then the note "Team lunch" should have the comment "Webship test see you there"
- Then the note "Team lunch" should have 1 comment
- When I react with "thumbs up" to the note "Team lunch"
- When I take back my reaction "thumbs up" to the note "Team lunch"
- Then the note "Team lunch" should have the reaction "thumbs up"
- When I attach the file "tests/fixtures/webship-test-note.txt" to the note
- Then the note "Webship test with a file" should have the attachment "webship-test-note.txt"
- When I go to the attachments
- Then the attachments should list "webship-test-note.txt"
- When I write the note "Webship test shopping #groceries"
- When I write the note:
- When I set the visibility of the note to "Everyone"
- When I save the note
- When I post the note "Webship test hello #team"
- Then a new note should start as "Only me"
- Then an empty note should not be saved

Cucumber step definitions for self-hosted notes apps of the Memos kind, a pack for webship-js (Playwright and Cucumber): signing in and its refusals, the first administrator, sign-up refusals and whether sign-up is open, writing a note with tags and markdown, its visibility (only me, signed-in users, everyone), pin, archive, restore and delete, tasks, search and the tag filter, another account's notes and the public ones a visitor sees, comments and reactions, attachments, the account's settings, and the administrator's members and instance switches. What a scenario makes is removed at its end.

- Install: `npm install --save-dev @webship-js/memos-steps`
- npm: https://www.npmjs.com/package/@webship-js/memos-steps
- Source: https://github.com/webship/memos-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/memos-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (67)

### When I search the notes for "plan"

Search the notes for a text: the sidebar's Search opens the search dialog; the text is sent with Enter, and the timeline shows the notes that hold it.

```gherkin
When I search the notes for "plan"
When we search the notes for "Webship test"
And I search the notes for "reading"
When search the notes for "lunch"
And I search the notes for "nothing like this"
```

Pattern: `/^(I |we )*search the notes for "([^"]*)"$/`

### When I filter the notes by the tag "#work"

Filter the timeline by a tag: the tag in the sidebar's list of tags ("#work, 1 memos"), or in a note's text when the list does not show it.

```gherkin
When I filter the notes by the tag "#work"
When we filter the notes by the tag "books"
And I filter the notes by the tag "#team"
When filter the notes by the tag "personal"
And I filter the notes by the tag "#announcement"
```

Pattern: `/^(I |we )*filter the notes by the tag "#?([^"]*)"$/`

### Then the notes should be filtered by "plan"

Assert that the timeline is filtered by a text or a tag: the filter bar over the notes shows it.

```gherkin
Then the notes should be filtered by "plan"
Then the notes should be filtered by "work"
And the notes should be filtered by "Webship test"
But the notes should be filtered by "books"
Then the notes should be filtered by "team"
```

Pattern: `/^the notes should be filtered by "([^"]*)"$/`

### When I clear the note filters

Remove every filter of the timeline (each one's "Remove filter" button): it shows all the notes again.

```gherkin
When I clear the note filters
When we clear the note filters
And I clear the note filters
When clear the note filters
Then I clear the note filters
```

Pattern: `/^(I |we )*clear the note filters$/`

### Then the tag "#work" should be listed with 1 note

Assert that the sidebar lists a tag with the number of notes that carry it.

```gherkin
Then the tag "#work" should be listed with 1 note
Then the tag "books" should be listed with 1 note
And the tag "#walk" should be listed with 2 notes
But the tag "#team" should be listed with 1 note
Then the tag "personal" should be listed with 1 note
```

Pattern: `/^the tag "#?([^"]*)" should be listed with (\d+) notes?$/`

### When I go to the notes of "user"

Open the notes of an account of the users registry (by its handle): what the session may read of them, the ones for "Signed-in users" and "Everyone", or all of them for the account itself.

```gherkin
When I go to the notes of "user"
When we go to the notes of "administrator"
And I go to the notes of "user2"
When go to the notes of "user"
Given I go to the notes of "administrator"
```

Pattern: `/^(I |we )*go to the notes of "([^"]*)"$/`

### When I go to the public notes

Open the public notes as a visitor sees them (the explore page): the notes for "Everyone", when the instance lets visitors in ("Allow public access").

```gherkin
When I go to the public notes
When we go to the public notes
And I go to the public notes
Given I go to the public notes
When go to the public notes
```

Pattern: `/^(I |we )*go to the public notes$/`

### When I go to the timeline

Open the timeline: the account's own notes, pinned ones first, under the composer.

```gherkin
When I go to the timeline
When we go to the timeline
And I go to the timeline
Given I go to the timeline
When go to the timeline
```

Pattern: `/^(I |we )*go to the timeline$/`

### When I go to the archive

Open the archive: the account's archived notes, each with Restore and Delete in its menu.

```gherkin
When I go to the archive
When we go to the archive
And I go to the archive
Given I go to the archive
When go to the archive
```

Pattern: `/^(I |we )*go to the archive$/`

### Then I should see the note "Weekly plan"

Assert that a note of the page holds a text (letter case ignored), or that none does. "not" waits a moment for a note that is going away.

```gherkin
Then I should see the note "Weekly plan"
Then I should not see the note "Gift ideas"
And we should see the note "Webship test hello"
But I should not see the note "Webship test archived"
Then should see the note "Reading list"
```

Pattern: `/^(I |we )*should( not)? see the note "([^"]*)"$/`

### Then I should see 3 notes

Assert how many notes the page shows (the notes of its list, not counting the composer).

```gherkin
Then I should see 3 notes
Then we should see 1 note
And I should see 0 notes
Then should see 2 notes
But I should see 4 notes
```

Pattern: `/^(I |we )*should see (\d+) notes?$/`

### Then the note "Weekly plan" should show the tag "#work"

Assert that a note shows a tag (with or without its "#"), as the app draws a tag in its text.

```gherkin
Then the note "Weekly plan" should show the tag "#work"
Then the note "Reading list" should show the tag "books"
And the note "Webship test hello" should show the tag "#team"
But the note "Gift ideas" should show the tag "#personal"
Then the note "Webship test idea" should show the tag "work"
```

Pattern: `/^the note "([^"]*)" should show the tag "#?([^"]*)"$/`

### Then the note "Webship test markdown" should show "important" as bold

Assert that a note shows a text in a shape of its markdown: bold, italic, a heading, a quote, code, a task, a link or a list item.

```gherkin
Then the note "Webship test markdown" should show "important" as bold
Then the note "Webship test markdown" should show "Agenda" as a heading
And the note "Reading list" should show "The Art of Testing" as italic
And the note "Webship test markdown" should show "buy milk" as a task
Then the note "Webship test markdown" should show "example" as a link
```

Pattern: `/^the note "([^"]*)" should show "([^"]*)" as (bold|italic|a heading|a quote|code|a task|a link|a list item)$/`

### Then the note "Weekly plan" should be visible to "Signed-in users"

Assert who may read a note, by its visibility badge: "Only me", "Signed-in users" or "Everyone".

```gherkin
Then the note "Weekly plan" should be visible to "Signed-in users"
Then the note "Reading list" should be visible to "Everyone"
And the note "Gift ideas" should be visible to "Only me"
But the note "Webship test hello" should be visible to "everyone"
Then the note "Webship test team" should be visible to "Signed-in users"
```

Pattern: `/^the note "([^"]*)" should be visible to "([^"]*)"$/`

### When I edit the note "Webship test hello" to read "Webship test hello again"

Edit a note (its menu, "Edit"): replace its whole text with another, and update it. The new text must start with "Webship test".

```gherkin
When I edit the note "Webship test hello" to read "Webship test hello again"
When we edit the note "Webship test draft" to read "Webship test final"
And I edit the note "Webship test one" to read "Webship test two #done"
When edit the note "Webship test a" to read "Webship test b"
And I edit the note "Webship test old" to read "Webship test new"
```

Pattern: `/^(I |we )*edit the note "([^"]*)" to read "([^"]*)"$/`

### When I change the visibility of the note "Webship test hello" to "Everyone"

Change who may read a note through its edit form ("Only me", "Signed-in users" or "Everyone"), and update it.

```gherkin
When I change the visibility of the note "Webship test hello" to "Everyone"
When we change the visibility of the note "Webship test team" to "Only me"
And I change the visibility of the note "Webship test idea" to "Signed-in users"
When change the visibility of the note "Webship test x" to "everyone"
And I change the visibility of the note "Webship test y" to "Only me"
```

Pattern: `/^(I |we )*change the visibility of the note "([^"]*)" to "([^"]*)"$/`

### When I pin the note "Webship test hello"

Pin or unpin a note (its menu, "Pin" or "Unpin"): a pinned note stays on top of the timeline, marked "Pinned".

```gherkin
When I pin the note "Webship test hello"
When I unpin the note "Webship test hello"
And we pin the note "Webship test important"
When pin the note "Webship test top"
And I unpin the note "Webship test top"
```

Pattern: `/^(I |we )*(pin|unpin) the note "([^"]*)"$/`

### Then the note "Webship test hello" should be pinned

Assert that a note is pinned (marked "Pinned", on top of the timeline), or not.

```gherkin
Then the note "Webship test hello" should be pinned
Then the note "Webship test hello" should not be pinned
And the note "Welcome to the team notes" should be pinned
But the note "Weekly plan" should not be pinned
Then the note "Webship test top" should be pinned
```

Pattern: `/^the note "([^"]*)" should( not)? be pinned$/`

### Then the note "Webship test hello" should be the first note

Assert that a note is the first of the list (where a pinned note goes).

```gherkin
Then the note "Webship test hello" should be the first note
And the note "Welcome to the team notes" should be the first note
Then the note "Webship test top" should be the first note
But the note "Webship test new" should be the first note
Then the note "Weekly plan" should be the first note
```

Pattern: `/^the note "([^"]*)" should be the first note$/`

### When I archive the note "Webship test hello"

Archive a note (its menu, "Archive"): it leaves the timeline for the archive.

```gherkin
When I archive the note "Webship test hello"
When we archive the note "Webship test old"
And I archive the note "Webship test done"
When archive the note "Webship test later"
Then I archive the note "Webship test x"
```

Pattern: `/^(I |we )*archive the note "([^"]*)"$/`

### When I restore the note "Webship test hello"

Restore an archived note (in the archive, its menu, "Restore"): it goes back to the timeline. The step opens the archive when the page is another one.

```gherkin
When I restore the note "Webship test hello"
When we restore the note "Webship test old"
And I restore the note "Webship test done"
When restore the note "Webship test later"
Then I restore the note "Webship test x"
```

Pattern: `/^(I |we )*restore the note "([^"]*)"$/`

### Then the note "Webship test hello" should be in the archive

Assert that a note is in the archive, or not: the step opens the archive and looks for it there.

```gherkin
Then the note "Webship test hello" should be in the archive
Then the note "Webship test hello" should not be in the archive
And the note "Webship test old" should be in the archive
But the note "Weekly plan" should not be in the archive
Then the note "Webship test done" should be in the archive
```

Pattern: `/^the note "([^"]*)" should( not)? be in the archive$/`

### When I delete the note "Webship test hello"

Delete a note (its menu, "Delete") and confirm in the dialog that asks; it is gone for good.

```gherkin
When I delete the note "Webship test hello"
When we delete the note "Webship test old"
And I delete the note "Webship test done"
When delete the note "Webship test later"
Then I delete the note "Webship test x"
```

Pattern: `/^(I |we )*delete the note "([^"]*)"$/`

### When I tick the task "buy milk" of the note "Webship test list"

Tick or untick a task of a note (its checkbox in the note's text): the app saves the note at once.

```gherkin
When I tick the task "buy milk" of the note "Webship test list"
When I untick the task "buy milk" of the note "Webship test list"
And we tick the task "call home" of the note "Webship test todo"
When tick the task "one" of the note "Webship test tasks"
And I untick the task "two" of the note "Webship test tasks"
```

Pattern: `/^(I |we )*(tick|untick) the task "([^"]*)" of the note "([^"]*)"$/`

### Then the task "buy milk" of the note "Webship test list" should be done

Assert whether a task of a note is done (ticked) or open.

```gherkin
Then the task "buy milk" of the note "Webship test list" should be done
Then the task "buy milk" of the note "Webship test list" should be open
And the task "call home" of the note "Webship test todo" should be done
But the task "one" of the note "Webship test tasks" should be open
Then the task "two" of the note "Webship test tasks" should be done
```

Pattern: `/^the task "([^"]*)" of the note "([^"]*)" should be (done|open)$/`

### Given I am a logged in user with the "user" user

Sign in with an account of the users registry in cucumber.js (`worldParameters.users`), by its handle, through the sign-in form, and make sure the session is that account's. It does nothing when the page's session is already it.

```gherkin
Given I am a logged in user with the "user" user
Given we are a logged in user with the "administrator" user
And I am a logged in user with the "user2" user
When I am a logged in user with the "administrator" user
Given I am a logged in user with the "editor" user
```

Pattern: `/^(I am|we are) a logged in user with the "([^"]*)" user$/`

### When I log in with the "user" user

Sign in through the sign-in form with the username and the password of an account of the users registry, and assert nothing: the step to use when the scenario is about signing in itself.

```gherkin
When I log in with the "user" user
When I log in with the "administrator" user
When we log in with the "user2" user
And I log in with the "user" user
When log in with the "administrator" user
```

Pattern: `/^(I |we )*log in with the "([^"]*)" user$/`

### When I log in as "nobody" with the password "not-the-right-one"

Fill in the sign-in form with a username and a password as typed in the step, and send it. It asserts nothing.

```gherkin
When I log in as "nobody" with the password "not-the-right-one"
When I log in as "user" with the password "wrong-password"
When we log in as "administrator" with the password "whatever123"
And I log in as "someone" with the password "nope12345"
When log in as "nobody" with the password "not-it-either"
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the password "([^"]*)"$/`

### Given I am not logged in

Make sure the browser has no session with the app: its stored token and its cookies are dropped, and the sign-in page is opened.

```gherkin
Given I am not logged in
Given we are not logged in
And I am not logged in
When I am not logged in
Given I am not logged in
```

Pattern: `/^(I am|we are) not logged in$/`

### Then I should be logged in as "user"

Assert that the page's session is the account of the users registry with that handle (the app's own "who am I").

```gherkin
Then I should be logged in as "user"
Then we should be logged in as "administrator"
And I should be logged in as "user2"
Then should be logged in as "user"
Then I should be logged in as "administrator"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

### Then I should not be logged in

Assert that the browser has no session with the app: the app's "who am I" knows no account, and the page asks to sign in.

```gherkin
Then I should not be logged in
Then we should not be logged in
And I should not be logged in
Then should not be logged in
But I should not be logged in
```

Pattern: `/^(I |we )*should not be logged in$/`

### When I log out

Sign out through the account menu at the foot of the sidebar ("Sign out"), and wait for the sign-in page.

```gherkin
When I log out
When we log out
And I log out
When log out
Then I log out
```

Pattern: `/^(I |we )*log out$/`

### Then the login should be refused with "Incorrect username or password"

Assert that the sign-in was refused with a message (part of it, letter case ignored), and that the page still asks to sign in.

```gherkin
Then the login should be refused with "Incorrect username or password"
Then the login should be refused with "incorrect username"
And the login should be refused with "Incorrect username or password."
Then the login should be refused with "password"
But the login should be refused with "Incorrect"
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

### When I try to sign up as "user" with the password "dD.123123ddd"

Fill in the sign-up form with a username and a password and send it, as a visitor. Use it for the form's refusals only (a taken username, a missing field): a suite never makes an account, so a sign-up that succeeds fails the step.

```gherkin
When I try to sign up as "user" with the password "dD.123123ddd"
When we try to sign up as "administrator" with the password "whatever123"
And I try to sign up as "user2" with the password "another-one"
When I try to sign up as "" with the password "something"
When try to sign up as "user" with the password "x"
```

Pattern: `/^(I |we )*try to sign up as "([^"]*)" with the password "([^"]*)"$/`

### Then the sign-up should be refused with "username is already in use"

Assert that the sign-up was refused with a message (part of it, letter case ignored), the page still on the form.

```gherkin
Then the sign-up should be refused with "username is already in use"
Then the sign-up should be refused with "already in use"
And the sign-up should be refused with "username is already in use"
Then the sign-up should be refused with "invalid username"
But the sign-up should be refused with "already"
```

Pattern: `/^the sign-up should be refused with "([^"]*)"$/`

### Then the sign-up page should be open

Assert whether a visitor may sign up: "open" when the sign-up page shows its form, "closed" when it sends the visitor to the sign-in page with the notice that new accounts are off.

```gherkin
Then the sign-up page should be open
Then the sign-up page should be closed
And the sign-up page should be open
But the sign-up page should be closed
Then the sign-up page should be open
```

Pattern: `/^the sign-up page should be (open|closed)$/`

### Then the first administrator should be set up

Assert that the instance has its first administrator: a visitor on the sign-up page no longer sees the page that makes the first account ("Set up your instance").

```gherkin
Then the first administrator should be set up
And the first administrator should be set up
Then the first administrator should be set up
Given the first administrator should be set up
But the first administrator should be set up
```

Pattern: `/^the first administrator should be set up$/`

### When I go to the settings section "My Account"

Open the settings at a section of its menu: "My Account", "Preferences", "Access Tokens", "Tags", and for an administrator "Member", "System", "Storage", "SSO" and the others.

```gherkin
When I go to the settings section "My Account"
When I go to the settings section "Preferences"
And we go to the settings section "Member"
When go to the settings section "System"
Given I go to the settings section "Tags"
```

Pattern: `/^(I |we )*go to the settings section "([^"]*)"$/`

### Then the settings should offer the section "Member"

Assert that the settings menu offers a section, or does not (an account that is not an administrator has no "Member" or "System").

```gherkin
Then the settings should offer the section "Member"
Then the settings should not offer the section "System"
And the settings should offer the section "Preferences"
But the settings should not offer the section "Member"
Then the settings should offer the section "My Account"
```

Pattern: `/^the settings should( not)? offer the section "([^"]*)"$/`

### When I change my nickname to "Webship test nickname"

Change the session account's nickname (My Account, "Edit", the Nickname field, "Save"); it is put back at the end of the scenario.

```gherkin
When I change my nickname to "Webship test nickname"
When we change my nickname to "Webship test team"
And I change my nickname to "Webship test reader"
When change my nickname to "Webship test x"
And I change my nickname to "Webship test writer"
```

Pattern: `/^(I |we )*change my nickname to "([^"]*)"$/`

### Then my nickname should be "Webship test nickname"

Assert the nickname the session account shows (My Account's account information).

```gherkin
Then my nickname should be "Webship test nickname"
Then my nickname should be "User"
And my nickname should be "Webship test team"
But my nickname should be "Administrator"
Then my nickname should be "User Two"
```

Pattern: `/^my nickname should be "([^"]*)"$/`

### When I try to change my password to "new-password-1" and "new-password-2"

Fill in the password form of My Account ("Change password") with two passwords that differ, and send it: its refusal only. A suite never changes an account's password, so the step refuses two passwords that are the same.

```gherkin
When I try to change my password to "new-password-1" and "new-password-2"
When we try to change my password to "one-password" and "another-one"
And I try to change my password to "abcdefgh1" and "abcdefgh2"
When try to change my password to "first-try" and "second-try"
And I try to change my password to "x1" and "x2"
```

Pattern: `/^(I |we )*try to change my password to "([^"]*)" and "([^"]*)"$/`

### Then the password change should be refused with "Passwords do not match"

Assert that the password form refused, with a message (part of it, letter case ignored).

```gherkin
Then the password change should be refused with "Passwords do not match"
Then the password change should be refused with "do not match"
And the password change should be refused with "match"
But the password change should be refused with "Passwords do not match"
Then the password change should be refused with "not match"
```

Pattern: `/^the password change should be refused with "([^"]*)"$/`

### When I set the default visibility of my notes to "Everyone"

Pick the visibility the account's new notes start with (Preferences, "Default memo visibility": "Private", "Protected" or "Public", or the composer's words "Only me", "Signed-in users", "Everyone"); it is put back at the end of the scenario.

```gherkin
When I set the default visibility of my notes to "Everyone"
When we set the default visibility of my notes to "Signed-in users"
And I set the default visibility of my notes to "Only me"
When set the default visibility of my notes to "Public"
And I set the default visibility of my notes to "Private"
```

Pattern: `/^(I |we )*set the default visibility of my notes to "([^"]*)"$/`

### Then the member "user" should be listed as "User"

Assert that the member list (Member section) shows an account of the users registry, with its role ("Admin" or "User") and, when the step names one, its state ("Active" or "Archived").

```gherkin
Then the member "user" should be listed as "User"
Then the member "administrator" should be listed as "Admin"
And the member "user2" should be listed as "User" and "Active"
But the member "user" should be listed as "User" and "Active"
Then the member "administrator" should be listed as "Admin" and "Active"
```

Pattern: `/^the member "([^"]*)" should be listed as "([^"]*)"(?: and "([^"]*)")?$/`

### When I try to add the member "user" with the password "dD.123123ddd"

Fill in the new-member form of the Member section ("Create": username, password) and confirm, for its refusals only (a taken username): a suite never makes an account, so a member that is made fails the step.

```gherkin
When I try to add the member "user" with the password "dD.123123ddd"
When we try to add the member "administrator" with the password "whatever123"
And I try to add the member "user2" with the password "another-one"
When try to add the member "user" with the password "x"
And I try to add the member "administrator" with the password "dD.123123ddd"
```

Pattern: `/^(I |we )*try to add the member "([^"]*)" with the password "([^"]*)"$/`

### Then the new member should be refused with "username is already in use"

Assert that the new-member form was refused, with a message (part of it, letter case ignored).

```gherkin
Then the new member should be refused with "username is already in use"
Then the new member should be refused with "already in use"
And the new member should be refused with "username is already in use"
But the new member should be refused with "invalid"
Then the new member should be refused with "already"
```

Pattern: `/^the new member should be refused with "([^"]*)"$/`

### When I turn on "Allow public access" in the system settings

Turn a switch of the System section on or off ("Allow public access", "Disallow user registration", "Disallow changing username", "Disallow changing nickname") and save; the instance's setting is put back at the end of the scenario.

```gherkin
When I turn on "Allow public access" in the system settings
When I turn off "Allow public access" in the system settings
And we turn on "Disallow user registration" in the system settings
When turn on "Disallow changing nickname" in the system settings
And I turn off "Disallow user registration" in the system settings
```

Pattern: `/^(I |we )*turn (on|off) "([^"]*)" in the system settings$/`

### Then "Allow public access" should be off in the system settings

Assert whether a switch of the System section is on or off.

```gherkin
Then "Allow public access" should be off in the system settings
Then "Allow public access" should be on in the system settings
And "Disallow user registration" should be off in the system settings
But "Disallow changing nickname" should be off in the system settings
Then "Disallow user registration" should be on in the system settings
```

Pattern: `/^"([^"]*)" should be (on|off) in the system settings$/`

### When I open the note "Weekly plan"

Open the page of a note of the list (the link of its time): the note, its reactions and its comments.

```gherkin
When I open the note "Weekly plan"
When we open the note "Webship test hello"
And I open the note "Reading list"
When open the note "Team lunch"
Given I open the note "Welcome to the team notes"
```

Pattern: `/^(I |we )*open the note "([^"]*)"$/`

### When I comment "Webship test see you there" on the note "Team lunch"

Write a comment on a note (on the note's page: "Write a comment", then "Comment"). The step opens the note's page when the page is the list. The comment must start with "Webship test".

```gherkin
When I comment "Webship test see you there" on the note "Team lunch"
When we comment "Webship test agreed" on the note "Weekly plan"
And I comment "Webship test thanks" on the note "Webship test hello"
When comment "Webship test +1" on the note "Reading list"
And I comment "Webship test noted" on the note "Welcome to the team notes"
```

Pattern: `/^(I |we )*comment "([^"]*)" on the note "([^"]*)"$/`

### Then the note "Team lunch" should have the comment "Webship test see you there"

Assert that a note has a comment (part of its text, letter case ignored) on its page; the step opens the page.

```gherkin
Then the note "Team lunch" should have the comment "Webship test see you there"
Then the note "Weekly plan" should have the comment "agreed"
And the note "Webship test hello" should have the comment "Webship test thanks"
But the note "Reading list" should have the comment "+1"
Then the note "Welcome to the team notes" should have the comment "noted"
```

Pattern: `/^the note "([^"]*)" should have the comment "([^"]*)"$/`

### Then the note "Team lunch" should have 1 comment

Assert how many comments a note has (the count next to "Comments" on its page); the step opens the page.

```gherkin
Then the note "Team lunch" should have 1 comment
Then the note "Weekly plan" should have 0 comments
And the note "Webship test hello" should have 2 comments
But the note "Reading list" should have 0 comments
Then the note "Welcome to the team notes" should have 1 comment
```

Pattern: `/^the note "([^"]*)" should have (\d+) comments?$/`

### When I react with "thumbs up" to the note "Team lunch"

React to a note with an emoji, by the name the emoji picker gives it ("thumbs up", "red heart", "party popper", "rocket", ...): the note's "Add reaction" button, then the emoji.

```gherkin
When I react with "thumbs up" to the note "Team lunch"
When we react with "red heart" to the note "Weekly plan"
And I react with "party popper" to the note "Webship test hello"
When react with "rocket" to the note "Reading list"
And I react with "eyes" to the note "Welcome to the team notes"
```

Pattern: `/^(I |we )*react with "([^"]*)" to the note "([^"]*)"$/`

### When I take back my reaction "thumbs up" to the note "Team lunch"

Take back a reaction the session gave to a note (its reaction button, pressed, is pressed again).

```gherkin
When I take back my reaction "thumbs up" to the note "Team lunch"
When we take back my reaction "red heart" to the note "Weekly plan"
And I take back my reaction "party popper" to the note "Webship test hello"
When take back my reaction "rocket" to the note "Reading list"
And I take back my reaction "eyes" to the note "Welcome to the team notes"
```

Pattern: `/^(I |we )*take back my reaction "([^"]*)" to the note "([^"]*)"$/`

### Then the note "Team lunch" should have the reaction "thumbs up"

Assert that a note has a reaction (by the emoji's name), from an account of the users registry when the step names one, or that it has none of it.

```gherkin
Then the note "Team lunch" should have the reaction "thumbs up"
Then the note "Team lunch" should have the reaction "thumbs up" from "user"
And the note "Weekly plan" should not have the reaction "red heart"
But the note "Webship test hello" should have the reaction "party popper" from "administrator"
Then the note "Reading list" should not have the reaction "rocket"
```

Pattern: `/^the note "([^"]*)" should( not)? have the reaction "([^"]*)"(?: from "([^"]*)")?$/`

### When I attach the file "tests/fixtures/webship-test-note.txt" to the note

Add a file to the note of the composer (its Add menu, "Add attachment"): a path from the project's root, such as a fixture this pack ships (tests/fixtures/webship-test-note.txt). The app uploads it when the note is saved.

```gherkin
When I attach the file "tests/fixtures/webship-test-note.txt" to the note
When we attach the file "tests/fixtures/webship-test-note.txt" to the note
And I attach the file "tests/fixtures/webship-test-note.txt" to the note
When attach the file "fixtures/report.txt" to the note
And I attach the file "tests/fixtures/webship-test-note.txt" to the note
```

Pattern: `/^(I |we )*attach the file "([^"]*)" to the note$/`

### Then the note "Webship test with a file" should have the attachment "webship-test-note.txt"

Assert that a note has an attachment, by its file name (the file's link on the note).

```gherkin
Then the note "Webship test with a file" should have the attachment "webship-test-note.txt"
And the note "Webship test report" should have the attachment "webship-test-note.txt"
Then the note "Webship test files" should have the attachment "webship-test-note.txt"
But the note "Webship test x" should have the attachment "report.txt"
Then the note "Webship test notes" should have the attachment "webship-test-note.txt"
```

Pattern: `/^the note "([^"]*)" should have the attachment "([^"]*)"$/`

### When I go to the attachments

Open the Attachments page of the session's account: every file of its notes, with the note each belongs to.

```gherkin
When I go to the attachments
When we go to the attachments
And I go to the attachments
Given I go to the attachments
When go to the attachments
```

Pattern: `/^(I |we )*go to the attachments$/`

### Then the attachments should list "webship-test-note.txt"

Assert that the Attachments page lists a file (by its name), or not.

```gherkin
Then the attachments should list "webship-test-note.txt"
Then the attachments should not list "webship-test-note.txt"
And the attachments should list "webship-test-note.txt"
But the attachments should not list "report.txt"
Then the attachments should list "report.txt"
```

Pattern: `/^the attachments should( not)? list "([^"]*)"$/`

### When I write the note "Webship test shopping #groceries"

Type a note into the composer of the timeline as rich text, the way a person types: "#word" becomes a tag, and the editor shapes markdown it knows as it goes. The text must start with "Webship test". It does not save.

```gherkin
When I write the note "Webship test shopping #groceries"
When we write the note "Webship test idea #work"
And I write the note "Webship test **bold** words"
When write the note "Webship test plain text"
When I write the note "Webship test for later #todo #home"
```

Pattern: `/^(I |we )*write the note "([^"]*)"$/`

### When I write the note:

Type a note into the composer as plain text that the app reads as markdown (the composer's "Markdown mode", turned on for the note and put back afterwards): headings, emphasis, lists, tasks, quotes, code and links, one line after another. The first line must start with "Webship test". It does not save.

```gherkin
When I write the note:
When we write the note:
And I write the note:
When write the note:
Given I write the note:
```

Pattern: `/^(I |we )*write the note:$/`

### When I set the visibility of the note to "Everyone"

Pick who may read the note in the composer: "Only me", "Signed-in users" or "Everyone" (its visibility menu).

```gherkin
When I set the visibility of the note to "Everyone"
When we set the visibility of the note to "Signed-in users"
And I set the visibility of the note to "Only me"
When set the visibility of the note to "everyone"
And I set the visibility of the note to "Signed-in users"
```

Pattern: `/^(I |we )*set the visibility of the note to "([^"]*)"$/`

### When I save the note

Save the note of the composer (its Save button), and wait for the app to take it and show it in the timeline.

```gherkin
When I save the note
When we save the note
And I save the note
When save the note
Then I save the note
```

Pattern: `/^(I |we )*save the note$/`

### When I post the note "Webship test hello #team"

Write a note as rich text and save it, in one step; the visibility is the composer's default unless the step names one ("Only me", "Signed-in users" or "Everyone"). The text must start with "Webship test".

```gherkin
When I post the note "Webship test hello #team"
When we post the note "Webship test for all" for "Everyone"
And I post the note "Webship test for the team" for "Signed-in users"
When post the note "Webship test mine" for "Only me"
Given I post the note "Webship test pinned soon"
```

Pattern: `/^(I |we )*post the note "([^"]*)"(?: for "([^"]*)")?$/`

### Then a new note should start as "Only me"

Assert the visibility the composer starts a new note with ("Only me", "Signed-in users" or "Everyone"): the account's default, from its Preferences.

```gherkin
Then a new note should start as "Only me"
Then a new note should start as "Everyone"
And a new note should start as "Signed-in users"
But a new note should start as "only me"
Then a new note should start as "Signed-in users"
```

Pattern: `/^a new note should start as "([^"]*)"$/`

### Then an empty note should not be saved

Assert that the composer refuses to save an empty note: its Save button is off and it says why.

```gherkin
Then an empty note should not be saved
And an empty note should not be saved
Then an empty note should not be saved
But an empty note should not be saved
Given an empty note should not be saved
```

Pattern: `/^an empty note should not be saved$/`
