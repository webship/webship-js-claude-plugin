# @webship-js/phpbb-steps

> Source: @webship-js/phpbb-steps 2.0.4 (npm, MIT), https://github.com/webship/phpbb-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given I am on the board index
- Then the board index should list the forum "General discussion"
- Then the forum "Help and support" on the board index should have 27 topics
- Then the forum "Archive" on the board index should be locked
- When I open the forum "General discussion"
- When I try to open the forum at "/viewforum.php?f=9"
- Then I should be in the forum "General discussion"
- Then the forum should list the topic "Weekend baking thread"
- Then the topic "Board rules" in the forum should be an announcement
- Then the topic "Weekend baking thread" in the forum should have 12 replies
- Then the forum should have 27 topics
- When I go to page 2
- Then I should be on page 2
- When I sort the topics by "Subject" in "Ascending" order
- Then the first topic of the forum should be "A walk along the river"
- Then the breadcrumbs should be "Board index", "Community" and "General discussion"
- Then the board should say "You are not authorised to read this forum."
- Then the board statistics should show "Total members" as "5"
- Given there is no topic "Webship test topic"
- Given there is a topic "Webship test topic" in "General discussion" by "member"
- Given there is a topic "Webship test topic" in "General discussion" by "member" with:
- Given "moderator" replied to the topic "Webship test topic" in "General discussion" with "Webship test reply of the moderator."
- Then an email with the subject "Account password reset" should be sent to "member"
- Then no email should be sent to "nobody@example.com"
- Then the email with the subject "Account password reset" to "member" should contain "Hello member"
- When I open the link of the email with the subject "Account password reset" to "member"
- When I go to my inbox
- Then my messages should list "Welcome to the board"
- Then the message "Webship test message" should be unread
- When I open the message "Welcome to the board"
- Then the message should be from "administrator"
- When I send the message "Webship test message" to "moderator" with "Webship test: a private message."
- When I try to send the message "Webship test message" to "webship-test-nobody" with "Webship test."
- When I reply to the message with "Webship test: an answer."
- When I delete the message "Webship test message"
- Then I should have 1 unread message
- Given "member" has no message "Webship test message"
- Given "moderator" sent the message "Webship test message" to "member" with "Webship test: a word from the moderator."
- When I report post 2 as "off topic"
- Then the open reports should list "Re: Webship test topic"
- When I close the report of "Re: Webship test topic"
- Then the approval queue should list the topic "Webship test topic of a new member"
- When I approve the topic "Webship test topic of a new member"
- When I lock the topic
- When I move the topic to "Help and support"
- When I split the topic from post 2 into "Webship test topic, split"
- When I delete the topic
- Then I should see the moderator tools
- Then the moderator log should show "Locked topic"
- When I go to the user control panel
- When I open "Edit signature" under "Profile" in the user control panel
- Then the control panel should show the page "Edit signature"
- Then the control panel should offer the tab "Moderation queue"
- When I set the setting "Location" to "Webship test town"
- Then the setting "Location" should be "Webship test town"
- When I save the settings
- When I set my signature to "Webship test signature."
- Then my signature should be "Webship test signature."
- When I save the post as a draft
- Then my drafts should list "Webship test draft"
- When I load the draft "Webship test draft"
- When I go to the members list
- Then the members list should list "member"
- When I open the profile of "member"
- Then the profile should show "Username: member"
- When I open the notifications menu
- Then the notifications menu should list "Private Message from moderator"
- Then the board statistic "Board version" should be "3.3"
- Then the forum administration should list "Community"
- When I open "Community" in the forum administration
- Then I should see the link to the moderator control panel
- When I start a new topic in "General discussion"
- When I start a reply to the topic
- When I quote post 1 in a reply
- When I edit the last post
- When I write the subject "Webship test topic" in the editor
- When I write "Webship test: the first post of a topic." in the editor
- Then the editor should have the subject "Re: Weekend baking thread"
- When I preview the post
- Then the preview should show "Webship test: the first post of a topic."
- When I submit the post
- Then the editor should show the error "You must specify a subject when posting a new topic."
- When I attach the file "tests/fixtures/webship-test-picture.png" in the editor
- Then the attachment should be refused with "Invalid file extension"
- Then the editor should list the attachment "webship-test-picture.png"
- When I reply to the topic with "Webship test reply."
- When I quick reply with "Webship test quick reply."
- Then I should see the quick reply
- Then I should not be able to start a topic
- When I delete the last post
- When I search for "sourdough"
- When I search the posts for "sourdough"
- Then the search should find 2 matches
- Then the search results should show "Weekend baking thread"
- Then the search results should highlight "sourdough"
- When I open the search result "Weekend baking thread"
- When I open the quick link "Your posts"
- Then the search page should be "Your posts"
- Given I am a logged in user with the "member" user
- When I log in as "member" with the login form
- When I log in with the username "nobody" and the password "Wrong-password-1"
- Then the login should be refused with "You have specified an incorrect password."
- Given I am not logged in
- When I log out
- Then I should be logged in as "member"
- Then I should be logged in
- Then I should be on the login page
- Then I should not be allowed to open "/mcp.php"
- When I ask for a password reset link for "member"
- When I set the password of "member" on the reset page
- When I open the registration form
- When I try to register with the username "member", the email "someone@example.com" and the passwords "dD.123123ddd" and "dD.123123ddd"
- Then the registration should be refused with "The username you entered is already in use, please select an alternative."
- When I open the topic "Weekend baking thread" in "General discussion"
- Then I should be reading the topic "Weekend baking thread"
- Then the topic should have 13 posts
- Then post 1 should be by "member"
- Then post 1 should read "What is in your oven this weekend?"
- Then the last post should quote "What is in your oven this weekend?"
- Then the last post should show the attachment "webship-test-picture.png"
- Then the topic should be locked
- Then the topic should have the poll "Which season do you like best?"
- When I vote for "Summer" in the poll
- Then the poll should show 1 vote for "Summer"
- When I bookmark the topic
- When I remove the bookmark of the topic
- Then the topic should be bookmarked

Cucumber step definitions for phpBB boards, a plugin for webship-js (Playwright and Cucumber): the board index, forums and topics, posting (a new topic, a reply, a quote, the preview, an edit, attachments, drafts, the quick reply), polls, bookmarks and subscriptions, private messages, search, the user control panel (profile, preferences, signature), the moderator control panel (the approval queue, reports, lock, move, split, delete), the administration control panel (read only), login, logout, the password reset and the refusals of the registration form.

- Install: `npm install --save-dev @webship-js/phpbb-steps`
- npm: https://www.npmjs.com/package/@webship-js/phpbb-steps
- Source: https://github.com/webship/phpbb-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions
- Load it: add `'node_modules/@webship-js/phpbb-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (127)

### Given I am on the board index

Open the board index: the list of the categories and their forums.

```gherkin
Given I am on the board index
When I go to the board index
Given we are on the board index
And we go to the board index
When I go to the board index
```

Pattern: `/^(?:I am|we are|I go|we go) (?:on|to) the board index$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/given-i-am-on-the-board-index

### Then the board index should list the forum "General discussion"

Assert that the board index lists a forum, or does not; with a category, that the forum is in it. A forum the account may not read is not listed.

```gherkin
Then the board index should list the forum "General discussion"
Then the board index should list the forum "Help and support" in the category "Community"
And the board index should not list the forum "Staff room"
Then the board index should list the forum "Staff room" in the category "Staff"
And the board index should list the forum "Your first forum"
```

Pattern: `/^the board index should (not )?list the forum "([^"]*)"(?: in the category "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-board-index-should-list-the-forum

### Then the forum "Help and support" on the board index should have 27 topics

Assert the counter of a forum on the board index: its topics or its posts.

```gherkin
Then the forum "Help and support" on the board index should have 27 topics
Then the forum "Archive" on the board index should have 1 topic
And the forum "Archive" on the board index should have 1 post
Then the forum "Help and support" on the board index should have 27 posts
And the forum "Your first forum" on the board index should have 1 topic
```

Pattern: `/^the forum "([^"]*)" on the board index should have (\d+) (topics?|posts?)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-forum-on-the-board-index-should-have-27-topics

### Then the forum "Archive" on the board index should be locked

Assert a mark of a forum on the board index: locked (no new topics), with unread posts or without, or with a subforum listed under it.

```gherkin
Then the forum "Archive" on the board index should be locked
Then the forum "General discussion" on the board index should not be locked
And the forum "General discussion" on the board index should list the subforum "Introductions"
Then the forum "Help and support" on the board index should be read
Then the forum "Help and support" on the board index should be unread
```

Pattern: `/^the forum "([^"]*)" on the board index should (?:(not )?be (locked|read|unread)|list the subforum "([^"]*)")$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-forum-on-the-board-index-should-be-locked

### When I open the forum "General discussion"

Open a forum by its name: from the board index when it lists it, else from the list of all the forums the account may read. Fails when the account may not read the forum.

```gherkin
When I open the forum "General discussion"
When we open the forum "Help and support"
And I open the forum "Introductions"
Given I open the forum "Archive"
When I open the forum "Staff room"
```

Pattern: `/^(?:I|we) open the forum "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-open-the-forum

### When I try to open the forum at "/viewforum.php?f=9"

Try to open a forum by its address ("/viewforum.php?f=9"), as an account that may not read it would: the step expects nothing. Assert the refusal with the next step.

```gherkin
When I try to open the forum at "/viewforum.php?f=9"
When we try to open the forum at "/viewforum.php?f=8"
And I try to open the forum at "/viewforum.php?f=99999"
When I try to open the forum at "viewforum.php?f=9"
When we try to open the forum at "/viewforum.php?f=7"
```

Pattern: `/^(?:I|we) try to open the forum at "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-try-to-open-the-forum-at

### Then I should be in the forum "General discussion"

Assert that the page is a forum, by its name in the heading of the page.

```gherkin
Then I should be in the forum "General discussion"
Then we should be in the forum "Help and support"
And I should be in the forum "Introductions"
Then I should be in the forum "Archive"
And we should be in the forum "Staff room"
```

Pattern: `/^(?:I|we) should be in the forum "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-i-should-be-in-the-forum

### Then the forum should list the topic "Weekend baking thread"

Assert that the forum on screen lists a topic, a subforum or an announcement, or does not. The step looks through the pages of the forum for a topic.

```gherkin
Then the forum should list the topic "Weekend baking thread"
Then the forum should not list the topic "Webship test topic"
And the forum should list the subforum "Introductions"
Then the forum should list the announcement "Board rules"
And the forum should not list the subforum "Staff room"
```

Pattern: `/^the forum should (not )?list the (topic|subforum|announcement) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-forum-should-list-the-topic

### Then the topic "Board rules" in the forum should be an announcement

Assert a mark of a topic in the list of the forum on screen: an announcement, sticky, locked, moved (the shadow a moved topic leaves), waiting for approval, reported, with a poll or an attachment, or by an author.

```gherkin
Then the topic "Board rules" in the forum should be an announcement
Then the topic "Start here: how this board works" in the forum should be sticky
And the topic "Board rules" in the forum should be locked
Then the topic "Weekend baking thread" in the forum should not be locked
And the topic "Webship test topic" in the forum should be waiting for approval
```

Pattern: `/^the topic "([^"]*)" in the forum should (not )?be (an announcement|sticky|locked|moved|waiting for approval|reported|unread)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-topic-in-the-forum-should-be-an-announcement

### Then the topic "Weekend baking thread" in the forum should have 12 replies

Assert the number of replies of a topic, or its author, in the list of the forum on screen.

```gherkin
Then the topic "Weekend baking thread" in the forum should have 12 replies
Then the topic "A walk along the river" in the forum should have 0 replies
And the topic "Weekend baking thread" in the forum should be by "member"
Then the topic "Board rules" in the forum should be by "administrator"
And the topic "Webship test topic" in the forum should have 1 reply
```

Pattern: `/^the topic "([^"]*)" in the forum should (?:have (\d+) repl(?:y|ies)|be by "([^"]*)")$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-topic-in-the-forum-should-have-12-replies

### Then the forum should have 27 topics

Assert how many topics the forum on screen says it has, beside the page numbers above its list ("27 topics").

```gherkin
Then the forum should have 27 topics
Then the forum should have 1 topic
And the forum should have 4 topics
Then the forum should have 0 topics
And the forum should have 27 topics
```

Pattern: `/^the forum should have (\d+) topics?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-forum-should-have-27-topics

### When I go to page 2

Go to a page of what is on screen (a forum's topics, a topic's posts, search results) by its number, with the page numbers above the list.

```gherkin
When I go to page 2
When we go to page 1
And I go to page 2
When I go to page 3
Then we go to page 2
```

Pattern: `/^(?:I|we) go to page (\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-go-to-page-2

### Then I should be on page 2

Assert the page of the list on screen: the number the page numbers mark as the current one.

```gherkin
Then I should be on page 2
Then we should be on page 1
And I should be on page 2
Then I should be on page 3
And we should be on page 1
```

Pattern: `/^(?:I|we) should be on page (\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-i-should-be-on-page-2

### When I sort the topics by "Subject" in "Ascending" order

Sort the topics of the forum on screen with its "Display and sorting options": by author, post time, replies, subject or views, ascending or descending.

```gherkin
When I sort the topics by "Subject" in "Ascending" order
When we sort the topics by "Replies" in "Descending" order
And I sort the topics by "Author" in "Ascending" order
When I sort the topics by "Post time" in "Descending" order
When I sort the topics by "Views" in "Descending" order
```

Pattern: `/^(?:I|we) sort the topics by "([^"]*)" in "([^"]*)" order$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-sort-the-topics-by-in-order

### Then the first topic of the forum should be "A walk along the river"

Assert the first topic of the list of the forum on screen, after its announcements and sticky topics.

```gherkin
Then the first topic of the forum should be "A walk along the river"
Then the first topic of the forum should be "Weekend baking thread"
And the first topic of the forum should be "Question 01: where do I find my drafts?"
Then the first topic of the forum should be "Which season do you like best?"
And the first topic of the forum should be "Hello from the member"
```

Pattern: `/^the first topic of the forum should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-first-topic-of-the-forum-should-be

### Then the breadcrumbs should be "Board index", "Community" and "General discussion"

Assert the breadcrumbs at the top of the page: the path from the board index to the page, each step in quotes and in order.

```gherkin
Then the breadcrumbs should be "Board index", "Community" and "General discussion"
Then the breadcrumbs should be "Board index"
And the breadcrumbs should be "Board index", "Community", "General discussion" and "Introductions"
Then the breadcrumbs should be "Board index" and "Staff"
And the breadcrumbs should be "Board index", "Community" and "Help and support"
```

Pattern: `/^the breadcrumbs should be ("[^"]*"(?:(?:, | and )"[^"]*")*)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-breadcrumbs-should-be-and

### Then the board should say "You are not authorised to read this forum."

Assert the notice of the board: the page it answers an action with ("Information"), which says what happened ("This post has been deleted successfully.", "You are not authorised to read this forum."), or the message of a control panel. A part of the text is enough. A notice page goes on by itself after three seconds: the step also takes the notice the step before ended on.

```gherkin
Then the board should say "You are not authorised to read this forum."
Then the board should say "This message has been submitted successfully, but it will need to be approved by a moderator"
And the board should say "The requested topic does not exist."
Then the board should say "Your profile has been updated."
And the board should say "This post has been successfully reported."
```

Pattern: `/^the board should say "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-board-should-say

### Then the board statistics should show "Total members" as "5"

Assert the figures of the board at the foot of its index: "Total posts", "Total topics", "Total members" or "Our newest member".

```gherkin
Then the board statistics should show "Total members" as "5"
Then the board statistics should show "Our newest member" as "newmember"
And the board statistics should show "Total topics" as "36"
Then the board statistics should show "Total posts" as "48"
And the board statistics should show "Total members" as "4"
```

Pattern: `/^the board statistics should show "([^"]*)" as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-board-statistics-should-show-as

### Given there is no topic "Webship test topic"

Make sure the board has no topic with a title: the moderating account of the suite (`worldParameters.moderator` in cucumber.js) deletes for good every topic that carries it, in whatever forum and state (waiting for approval, deleted softly). Start a scenario that makes a topic with this step, and end it with it.

```gherkin
Given there is no topic "Webship test topic"
And there is no topic "Webship test question"
Given there is no topic "Webship test topic of a new member"
Then there is no topic "Webship test topic"
And there is no topic "Webship test topic, split"
```

Pattern: `/^there is no topic "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/given-there-is-no-topic

### Given there is a topic "Webship test topic" in "General discussion" by "member"

Make sure a forum has a topic with a title, written by an account of the users registry: when the forum has none, the account posts it (in a browser page of its own, the page of the scenario stays as it is), with a text of the step's own or the one given below it. A topic of a newly registered user waits for approval.

```gherkin
Given there is a topic "Webship test topic" in "General discussion" by "member"
And there is a topic "Webship test question" in "Help and support" by "member"
Given there is a topic "Webship test topic of a new member" in "General discussion" by "newmember"
Given there is a topic "Webship test notes" in "Staff room" by "moderator"
And there is a topic "Webship test topic" in "Introductions" by "member"
```

Pattern: `/^there is a topic "([^"]*)" in "([^"]*)" by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/given-there-is-a-topic-in-by

### Given there is a topic "Webship test topic" in "General discussion" by "member" with:

The same, with the text of the first post given below the step (BBCode as it is written).

```gherkin
Given there is a topic "Webship test topic" in "General discussion" by "member" with:
And there is a topic "Webship test question" in "Help and support" by "member" with:
Given there is a topic "Webship test topic" in "Introductions" by "member" with:
Given there is a topic "Webship test notes" in "Staff room" by "moderator" with:
And there is a topic "Webship test topic of a new member" in "General discussion" by "newmember" with:
```

Pattern: `/^there is a topic "([^"]*)" in "([^"]*)" by "([^"]*)" with:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/given-there-is-a-topic-in-by-with

### Given "moderator" replied to the topic "Webship test topic" in "General discussion" with "Webship test reply of the moderator."

An account of the users registry replied to a topic of a forum with a text: the account posts the reply (in a browser page of its own, the page of the scenario stays as it is).

```gherkin
Given "moderator" replied to the topic "Webship test topic" in "General discussion" with "Webship test reply of the moderator."
And "member" replied to the topic "Webship test topic" in "General discussion" with "Webship test: a second post."
Given "administrator" replied to the topic "Webship test question" in "Help and support" with "Webship test answer."
And "member" replied to the topic "Webship test topic" in "Introductions" with "Webship test: a third post."
Given "newmember" replied to the topic "Webship test topic" in "General discussion" with "Webship test: this reply waits for approval."
```

Pattern: `/^"([^"]*)" replied to the topic "([^"]*)" in "([^"]*)" with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/given-replied-to-the-topic-in-with

### Then an email with the subject "Account password reset" should be sent to "member"

A mail with a subject (a part of it is enough) came to an account of the users registry (its email) or to an address, since the scenario began.

```gherkin
Then an email with the subject "Account password reset" should be sent to "member"
Then an email with the subject "password reset" should be sent to "moderator"
And an email with the subject "Account password reset" should be sent to "newmember"
Then an email with the subject "Account password reset" should be sent to "member@example.com"
Then an email with the subject "Account" should be sent to "administrator"
```

Pattern: `/^an email with the subject "([^"]*)" should be sent to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-an-email-with-the-subject-should-be-sent-to

### Then no email should be sent to "nobody@example.com"

No mail came to an address since the scenario began (the board answers a password reset for an unknown address as for a known one, and sends nothing). The step waits a moment for a mail that is late.

```gherkin
Then no email should be sent to "nobody@example.com"
Then no email should be sent to "member"
And no email should be sent to "nobody@example.com"
Then no email should be sent to "someone-else@example.org"
But no email should be sent to "nobody@example.com"
```

Pattern: `/^no email should be sent to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-no-email-should-be-sent-to

### Then the email with the subject "Account password reset" to "member" should contain "Hello member"

The mail with a subject to an account or an address says a text (in its plain text or its HTML).

```gherkin
Then the email with the subject "Account password reset" to "member" should contain "Hello member"
Then the email with the subject "Account password reset" to "member" should contain "To reset your password, please click the link provided below"
And the email with the subject "Account password reset" to "moderator" should contain "Hello moderator"
Then the email with the subject "password reset" to "member" should contain "Webship test board"
Then the email with the subject "Account password reset" to "member@example.com" should contain "reset_password"
```

Pattern: `/^the email with the subject "([^"]*)" to "([^"]*)" should contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-email-with-the-subject-to-should-contain

### When I open the link of the email with the subject "Account password reset" to "member"

Open in the browser the link of the newest mail with a subject to an account or an address, since the scenario began: its first link to the site, or the one that holds a part of an address ("reset_password").

```gherkin
When I open the link of the email with the subject "Account password reset" to "member"
When I open the "reset_password" link of the email with the subject "Account password reset" to "member"
And we open the link of the email with the subject "Account password reset" to "moderator"
When I open the "/user/reset_password" link of the email with the subject "Account password reset" to "newmember"
When we open the "token=" link of the email with the subject "password reset" to "member"
```

Pattern: `/^(?:I|we) open the (?:"([^"]*)" )?link of the email with the subject "([^"]*)" to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-open-the-link-of-the-email-with-the-subject-to

### When I go to my inbox

Open a folder of the private messages of the account: the inbox, the outbox (what it sent and its recipient has not read yet) or the sent messages.

```gherkin
When I go to my inbox
When I go to my outbox
And we go to my sent messages
Given I go to my inbox
And we go to my outbox
```

Pattern: `/^(?:I|we) go to my (inbox|outbox|sent messages)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-go-to-my-inbox

### Then my messages should list "Welcome to the board"

Assert that the folder of private messages on screen lists a message by its subject, or does not.

```gherkin
Then my messages should list "Welcome to the board"
Then my messages should not list "Webship test message"
And my messages should list "About your first post"
And my messages should list "Webship test message"
Then my messages should not list "Welcome to the board"
```

Pattern: `/^my messages should (not )?list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-my-messages-should-list

### Then the message "Webship test message" should be unread

Assert that a message of the folder on screen is unread (in bold, with the mark of a new message) or read.

```gherkin
Then the message "Webship test message" should be unread
Then the message "Webship test message" should be read
And the message "Welcome to the board" should be read
And the message "About your first post" should be unread
Then the message "Webship test message" should be read
```

Pattern: `/^the message "([^"]*)" should be (unread|read)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-message-should-be-unread

### When I open the message "Welcome to the board"

Open a message of the folder on screen by its subject.

```gherkin
When I open the message "Welcome to the board"
When we open the message "Webship test message"
And I open the message "About your first post"
Then I open the message "Webship test message"
And we open the message "Welcome to the board"
```

Pattern: `/^(?:I|we) open the message "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-open-the-message

### Then the message should be from "administrator"

Assert the private message on screen: who sent it (a handle of the users registry or a user name), or what it says (a part of its text).

```gherkin
Then the message should be from "administrator"
Then the message should read "Read the board rules first"
And the message should be from "moderator"
And the message should read "Webship test: a private message."
Then the message should be from "member"
```

Pattern: `/^the message should (?:be from|(read)) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-message-should-be-from

### When I send the message "Webship test message" to "moderator" with "Webship test: a private message."

Send a private message as a person does: "New PM", the recipient (a handle of the users registry or a user name) added, the subject, the text, "Submit". The step expects the board to send it.

```gherkin
When I send the message "Webship test message" to "moderator" with "Webship test: a private message."
When we send the message "Webship test question" to "administrator" with "Webship test: may I ask something?"
And I send the message "Webship test message" to "member" with "Webship test: an answer."
When I send the message "Webship test message" to "newmember" with "Webship test: welcome."
Then we send the message "Webship test message" to "moderator" with "Webship test: thanks."
```

Pattern: `/^(?:I|we) send the message "([^"]*)" to "([^"]*)" with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-send-the-message-to-with

### When I try to send the message "Webship test message" to "webship-test-nobody" with "Webship test."

Try to send a private message, expecting nothing: the recipient, the subject and the text as given (an unknown recipient, an empty subject). Assert the error of the editor with the next step.

```gherkin
When I try to send the message "Webship test message" to "webship-test-nobody" with "Webship test."
When I try to send the message "" to "moderator" with "Webship test: a message without a subject."
And we try to send the message "Webship test message" to "moderator" with ""
When we try to send the message "Webship test message" to "webship-test-nobody" with "Webship test."
And I try to send the message "" to "administrator" with ""
```

Pattern: `/^(?:I|we) try to send the message "([^"]*)" to "([^"]*)" with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-try-to-send-the-message-to-with

### When I reply to the message with "Webship test: an answer."

Answer the private message on screen: "Reply to message", the text, "Submit". The subject is the board's ("Re: …").

```gherkin
When I reply to the message with "Webship test: an answer."
When we reply to the message with "Webship test: thank you."
And I reply to the message with "Webship test: yes."
Then I reply to the message with "Webship test: an answer."
And we reply to the message with "Webship test: no."
```

Pattern: `/^(?:I|we) reply to the message with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-reply-to-the-message-with

### When I delete the message "Webship test message"

Delete a message of the folder on screen by its subject: the message opened, "Delete message", the confirmation. The message goes from this account's folder; the other side keeps its copy.

```gherkin
When I delete the message "Webship test message"
When we delete the message "Re: Webship test message"
And I delete the message "Webship test message"
Then I delete the message "Webship test question"
And we delete the message "Webship test message"
```

Pattern: `/^(?:I|we) delete the message "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-delete-the-message

### Then I should have 1 unread message

Assert the counter of unread private messages at the top of the page, beside "Private messages".

```gherkin
Then I should have 1 unread message
Then I should have 0 unread messages
And we should have 2 unread messages
And I should have 1 unread message
Then we should have 0 unread messages
```

Pattern: `/^(?:I|we) should have (\d+) unread messages?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-i-should-have-1-unread-message

### Given "member" has no message "Webship test message"

Make sure an account of the users registry has no private message with a subject (or its answer, "Re: …"), in any of its folders: the account deletes them (in a browser page of its own, the page of the scenario stays as it is). Start and end a scenario that sends a message with this step, for both sides.

```gherkin
Given "member" has no message "Webship test message"
And "moderator" has no message "Webship test message"
Given "administrator" has no message "Webship test question"
Then "member" has no message "Webship test message"
And "newmember" has no message "Webship test message"
```

Pattern: `/^"([^"]*)" has no message "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/given-has-no-message

### Given "moderator" sent the message "Webship test message" to "member" with "Webship test: a word from the moderator."

An account of the users registry sent a private message to another (in a browser page of its own, the page of the scenario stays as it is).

```gherkin
Given "moderator" sent the message "Webship test message" to "member" with "Webship test: a word from the moderator."
And "administrator" sent the message "Webship test message" to "member" with "Webship test: a word from the administrator."
Given "member" sent the message "Webship test question" to "moderator" with "Webship test: a question."
Given "member" sent the message "Webship test message" to "newmember" with "Webship test: hello."
And "moderator" sent the message "Webship test message" to "administrator" with "Webship test: a note."
```

Pattern: `/^"([^"]*)" sent the message "([^"]*)" to "([^"]*)" with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/given-sent-the-message-to-with

### When I report post 2 as "off topic"

Report a post of the topic on screen to the moderators (the post by its number on the page, or the last one): "Report this post", a reason by a part of its text ("off topic", "advertise"), optionally more information, "Submit". The step ends on the topic.

```gherkin
When I report post 2 as "off topic"
When I report the last post as "advertise" with "Webship test report: this is advertising."
And we report post 1 as "does not fit into any other category" with "Webship test report."
And I report the last post as "off topic"
When we report post 3 as "illegal or pirated software"
```

Pattern: `/^(?:I|we) report (?:post (\d+)|the last post) as "([^"]*)"(?: with "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-report-post-2-as

### Then the open reports should list "Re: Webship test topic"

Assert that the open reports of the moderator control panel list a report of a post, by the subject of the post, or do not.

```gherkin
Then the open reports should list "Re: Webship test topic"
Then the open reports should not list "Re: Webship test topic"
And the open reports should list "Webship test topic"
And the open reports should not list "Webship test topic"
Then the open reports should list "Re: Weekend baking thread"
```

Pattern: `/^the open reports should (not )?list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-open-reports-should-list

### When I close the report of "Re: Webship test topic"

Close or delete the open report of a post in the moderator control panel, by the subject of the post: the report marked, "Close reports" or "Delete reports", the confirmation. A closed report moves to the closed reports; a deleted one is gone.

```gherkin
When I close the report of "Re: Webship test topic"
When I delete the report of "Re: Webship test topic"
And we close the report of "Webship test topic"
And we delete the report of "Webship test topic"
Then I delete the report of "Re: Weekend baking thread"
```

Pattern: `/^(?:I|we) (close|delete) the report of "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-close-the-report-of

### Then the approval queue should list the topic "Webship test topic of a new member"

Assert that the approval queue of the moderator control panel lists a topic or a post that waits for approval, by its subject, or does not.

```gherkin
Then the approval queue should list the topic "Webship test topic of a new member"
Then the approval queue should not list the topic "Webship test topic of a new member"
And the approval queue should list the post "Re: Webship test topic"
And the approval queue should not list the post "Re: Webship test topic"
Then the approval queue should not list the topic "Webship test topic"
```

Pattern: `/^the approval queue should (not )?list the (topic|post) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-approval-queue-should-list-the-topic

### When I approve the topic "Webship test topic of a new member"

Approve or disapprove a topic or a post of the approval queue, by its subject: the entry marked, "Approve" or "Disapprove", the confirmation. An approved post shows to everyone; a disapproved one is deleted.

```gherkin
When I approve the topic "Webship test topic of a new member"
When I disapprove the topic "Webship test topic of a new member"
And we approve the post "Re: Webship test topic"
And we disapprove the post "Re: Webship test topic"
Then I approve the topic "Webship test topic of a new member"
```

Pattern: `/^(?:I|we) (approve|disapprove) the (topic|post) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-approve-the-topic

### When I lock the topic

Lock or unlock the topic on screen with its quick moderator tools: the tool, then the confirmation the board asks in the page. The page loads again with the topic in its new state.

```gherkin
When I lock the topic
When I unlock the topic
And we lock the topic
And we unlock the topic
Then I unlock the topic
```

Pattern: `/^(?:I|we) (lock|unlock) the topic$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-lock-the-topic

### When I move the topic to "Help and support"

Move the topic on screen to another forum with its quick moderator tools: "Move topic", the forum, the confirmation. With "leaving a shadow topic", the old forum keeps a link to it. The step ends on the topic, in its new forum.

```gherkin
When I move the topic to "Help and support"
When I move the topic to "Introductions" leaving a shadow topic
And we move the topic to "General discussion"
And we move the topic to "Staff room"
Then I move the topic to "Archive"
```

Pattern: `/^(?:I|we) move the topic to "([^"]*)"( leaving a shadow topic)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-move-the-topic-to

### When I split the topic from post 2 into "Webship test topic, split"

Split the topic on screen in two with its quick moderator tools: "Split topic", the post from which the new topic starts (by its number on the page), the title of the new topic and, optionally, its forum. The step ends on the new topic.

```gherkin
When I split the topic from post 2 into "Webship test topic, split"
When I split the topic from post 3 into "Webship test topic, split" in "Help and support"
And we split the topic from post 2 into "Webship test topic, split" in "Introductions"
And we split the topic from post 2 into "Webship test question, split"
Then I split the topic from post 4 into "Webship test topic, split"
```

Pattern: `/^(?:I|we) split the topic from post (\d+) into "([^"]*)"(?: in "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-split-the-topic-from-post-2-into

### When I delete the topic

Delete the topic on screen with its quick moderator tools: "Delete topic", then the confirmation the board asks in the page. With "permanently" the topic is removed; without, it is deleted softly and stays for the moderators, who can restore it. The step ends on the forum of the topic.

```gherkin
When I delete the topic
When I delete the topic permanently
And we delete the topic
And we delete the topic permanently
Then I delete the topic permanently
```

Pattern: `/^(?:I|we) delete the topic( permanently)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-delete-the-topic

### Then I should see the moderator tools

Assert that the topic on screen offers the account its quick moderator tools (the gavel under its posts), or does not.

```gherkin
Then I should see the moderator tools
Then I should not see the moderator tools
And we should see the moderator tools
And we should not see the moderator tools
Then I should not see the moderator tools
```

Pattern: `/^(?:I|we) should (not )?see the moderator tools$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-i-should-see-the-moderator-tools

### Then the moderator log should show "Locked topic"

Assert that the moderator log (the moderator control panel, Moderator logs) holds an entry that says a text (a part of it: the action, the title it was about), among its newest.

```gherkin
Then the moderator log should show "Locked topic"
Then the moderator log should show "Webship test topic"
And the moderator log should show "Moved topic"
And the moderator log should show "Unlocked topic"
Then the moderator log should show "Closed report"
```

Pattern: `/^the moderator log should show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-moderator-log-should-show

### When I go to the user control panel

Open a control panel of the board: the user control panel of the account, the moderator control panel ("MCP" at the top of the page) or the administration control panel (its link at the foot of the page, and the password of the account once more, which the board asks for).

```gherkin
When I go to the user control panel
When I go to the moderator control panel
And we go to the administration control panel
Given I go to the administration control panel
And we go to the user control panel
```

Pattern: `/^(?:I|we) go to the (user|moderator|administration) control panel$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-go-to-the-user-control-panel

### When I open "Edit signature" under "Profile" in the user control panel

Open a page of a control panel as a person does: its tab, then its entry in the menu of the tab. Without "under", the entry is one of the tab that is open. The step opens the control panel first when the page is not in it.

```gherkin
When I open "Edit signature" under "Profile" in the user control panel
When I open "Edit global settings" under "Board preferences" in the user control panel
And I open "Posts awaiting approval" under "Moderation queue" in the moderator control panel
When we open "Board settings" under "General" in the administration control panel
And I open "Manage drafts" in the user control panel
```

Pattern: `/^(?:I|we) open "([^"]*)"(?: under "([^"]*)")? in the (user|moderator|administration) control panel$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-open-under-in-the-user-control-panel

### Then the control panel should show the page "Edit signature"

Assert the page of the control panel on screen, by its heading ("Edit signature", "Board settings", "Topics awaiting approval").

```gherkin
Then the control panel should show the page "Edit signature"
Then the control panel should show the page "Board settings"
And the control panel should show the page "Topics awaiting approval"
Then the control panel should show the page "Front page"
And the control panel should show the page "Forum administration"
```

Pattern: `/^the control panel should show the page "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-control-panel-should-show-the-page

### Then the control panel should offer the tab "Moderation queue"

Assert that a control panel offers a tab or a page of the tab that is open, or does not (what an account may do decides what its control panel offers).

```gherkin
Then the control panel should offer the tab "Moderation queue"
Then the control panel should offer the page "Edit signature"
And the control panel should not offer the tab "Banning"
And the control panel should offer the tab "Private messages"
Then the control panel should not offer the page "Edit avatar"
```

Pattern: `/^the control panel should (not )?offer the (tab|page) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-control-panel-should-offer-the-tab

### When I set the setting "Location" to "Webship test town"

Change a setting of the page of the control panel on screen, by its label without the colon: a field takes the text, a list or a group of choices the choice named ("Yes", "No", an option). Save the page with the next step.

```gherkin
When I set the setting "Location" to "Webship test town"
When I set the setting "Hide my online status" to "Yes"
And I set the setting "My date format" to "D M d, Y g:i a"
And we set the setting "Users can contact me by email" to "No"
When I set the setting "Website" to "https://example.com"
```

Pattern: `/^(?:I|we) set the setting "([^"]*)" to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-set-the-setting-to

### Then the setting "Location" should be "Webship test town"

Assert a setting of the page of the control panel on screen, by its label without the colon: the text of a field, the choice of a list or of a group of choices.

```gherkin
Then the setting "Location" should be "Webship test town"
Then the setting "Site name" should be "Webship test board"
And the setting "Hide my online status" should be "No"
And the setting "Default language" should be "British English"
Then the setting "Disable board" should be "No"
```

Pattern: `/^the setting "([^"]*)" should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-setting-should-be

### When I save the settings

Save the page of the user control panel on screen: "Submit". The step expects the board to take it and ends on its notice ("Your profile has been updated.", "Your preferences have been updated.").

```gherkin
When I save the settings
When we save the settings
And I save the settings
Then I save the settings
And we save the settings
```

Pattern: `/^(?:I|we) save the settings$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-save-the-settings

### When I set my signature to "Webship test signature."

Set the signature of the account in its user control panel (Profile, Edit signature): the text in place of what is there, "Submit". An empty text takes the signature away. BBCode is written as it is.

```gherkin
When I set my signature to "Webship test signature."
When I set my signature to ""
And we set my signature to "Webship test signature with [i]italics[/i]."
And I set my signature to ""
Then we set my signature to "Webship test signature."
```

Pattern: `/^(?:I|we) set my signature to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-set-my-signature-to

### Then my signature should be "Webship test signature."

Assert the signature of the account, as its user control panel holds it (Profile, Edit signature): the text as it was written, or none ("").

```gherkin
Then my signature should be "Webship test signature."
Then my signature should be ""
And my signature should be "Webship test signature with [i]italics[/i]."
And my signature should be ""
Then my signature should be "Webship test signature."
```

Pattern: `/^my signature should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-my-signature-should-be

### When I save the post as a draft

Keep the post in the editor that is open as a draft: "Save draft", then the confirmation. The board keeps the subject and the message, and answers "Draft successfully saved.".

```gherkin
When I save the post as a draft
When we save the post as a draft
And I save the post as a draft
Then I save the post as a draft
And we save the post as a draft
```

Pattern: `/^(?:I|we) save the post as a draft$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-save-the-post-as-a-draft

### Then my drafts should list "Webship test draft"

Assert that the drafts of the account (its user control panel, Overview, Manage drafts) list a draft by its subject, or do not.

```gherkin
Then my drafts should list "Webship test draft"
Then my drafts should not list "Webship test draft"
And my drafts should list "Webship test draft"
And my drafts should not list "Webship test topic"
Then my drafts should list "Re: Webship test topic"
```

Pattern: `/^my drafts should (not )?list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-my-drafts-should-list

### When I load the draft "Webship test draft"

Open a draft of the account in the editor again ("Load draft" in the list of drafts), or delete it ("Delete marked"), by its subject.

```gherkin
When I load the draft "Webship test draft"
When I delete the draft "Webship test draft"
And we load the draft "Webship test draft"
And we delete the draft "Webship test draft"
Then I delete the draft "Re: Webship test topic"
```

Pattern: `/^(?:I|we) (load|delete) the draft "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-load-the-draft

### When I go to the members list

Open the members list of the board.

```gherkin
When I go to the members list
When we go to the members list
And I go to the members list
Given I go to the members list
Then we go to the members list
```

Pattern: `/^(?:I|we) go to the members list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-go-to-the-members-list

### Then the members list should list "member"

Assert that the members list on screen lists an account (a handle of the users registry or a user name), or does not.

```gherkin
Then the members list should list "member"
Then the members list should not list "webship-test-nobody"
And the members list should list "administrator"
And the members list should list "newmember"
Then the members list should list "moderator"
```

Pattern: `/^the members list should (not )?list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-members-list-should-list

### When I open the profile of "member"

Open the profile of an account (a handle of the users registry or a user name), from the members list.

```gherkin
When I open the profile of "member"
When we open the profile of "administrator"
And I open the profile of "moderator"
Then I open the profile of "newmember"
And we open the profile of "member"
```

Pattern: `/^(?:I|we) open the profile of "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-open-the-profile-of

### Then the profile should show "Username: member"

Assert what the profile on screen shows: a text (a part of what the page says: a user name, a group, a location, the number of posts).

```gherkin
Then the profile should show "Username: member"
Then the profile should show "Registered users"
And the profile should show "Location: Webship test town"
And the profile should show "Global moderators"
Then the profile should show "Administrators"
```

Pattern: `/^the profile should (not )?show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-profile-should-show

### When I open the notifications menu

Open the notifications menu at the top of the page (the bell).

```gherkin
When I open the notifications menu
When we open the notifications menu
And I open the notifications menu
Then I open the notifications menu
And we open the notifications menu
```

Pattern: `/^(?:I|we) open the notifications menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-open-the-notifications-menu

### Then the notifications menu should list "Private Message from moderator"

Assert that the notifications menu lists a notification that says a text (a part of it: who, what, the title it is about), or lists none that does.

```gherkin
Then the notifications menu should list "Private Message from moderator"
Then the notifications menu should list "Webship test message"
And the notifications menu should not list "Webship test message"
And the notifications menu should list "Post approval"
Then the notifications menu should list "Quoted by moderator"
```

Pattern: `/^the notifications menu should (not )?list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-notifications-menu-should-list

### Then the board statistic "Board version" should be "3.3"

Assert a figure of the board on the first page of the administration control panel ("Board version", "Database server", "PHP version", "Number of posts"), or a part of it.

```gherkin
Then the board statistic "Board version" should be "3.3"
Then the board statistic "Number of users" should be "5"
And the board statistic "GZip compression" should be "Off"
And the board statistic "Database server" should be "MySQL"
Then the board statistic "PHP version" should be "8."
```

Pattern: `/^the board statistic "([^"]*)" should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-board-statistic-should-be

### Then the forum administration should list "Community"

Assert that the forum administration on screen (the administration control panel, Forums) lists a category or a forum of the level it shows, or does not.

```gherkin
Then the forum administration should list "Community"
Then the forum administration should list "General discussion"
And the forum administration should not list "Webship test forum"
And the forum administration should list "Staff"
Then the forum administration should list "Help and support"
```

Pattern: `/^the forum administration should (not )?list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-forum-administration-should-list

### When I open "Community" in the forum administration

Open a category or a forum in the forum administration on screen, to see the forums it holds.

```gherkin
When I open "Community" in the forum administration
When we open "Staff" in the forum administration
And I open "General discussion" in the forum administration
Then I open "Your first category" in the forum administration
And we open "Community" in the forum administration
```

Pattern: `/^(?:I|we) open "([^"]*)" in the forum administration$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-open-in-the-forum-administration

### Then I should see the link to the moderator control panel

Assert that the page offers the account the way into a control panel of the staff, or does not: "MCP" at the top of the page for the moderator control panel, the link at the foot of the page for the administration control panel.

```gherkin
Then I should see the link to the moderator control panel
Then I should not see the link to the moderator control panel
And I should see the link to the administration control panel
And we should not see the link to the administration control panel
Then we should see the link to the moderator control panel
```

Pattern: `/^(?:I|we) should (not )?see the link to the (moderator|administration) control panel$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-i-should-see-the-link-to-the-moderator-control-panel

### When I start a new topic in "General discussion"

Open the editor for a new topic in a forum, as a person does: the forum, then "New Topic".

```gherkin
When I start a new topic in "General discussion"
When we start a new topic in "Help and support"
And I start a new topic in "Introductions"
When I start a new topic in "Staff room"
Given I start a new topic in "General discussion"
```

Pattern: `/^(?:I|we) start a new topic in "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-start-a-new-topic-in

### When I start a reply to the topic

Open the editor for a reply to the topic on screen: "Post Reply".

```gherkin
When I start a reply to the topic
When we start a reply to the topic
And I start a reply to the topic
Given I start a reply to the topic
Then we start a reply to the topic
```

Pattern: `/^(?:I|we) start a reply to the topic$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-start-a-reply-to-the-topic

### When I quote post 1 in a reply

Open the editor for a reply that quotes a post of the topic on screen (the post by its number on the page, or the last one): "Reply with quote" on the post. The editor opens with the quote in it.

```gherkin
When I quote post 1 in a reply
When I quote the last post in a reply
And we quote post 2 in a reply
When we quote the last post in a reply
And I quote post 3 in a reply
```

Pattern: `/^(?:I|we) quote (?:post (\d+)|the last post) in a reply$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-quote-post-1-in-a-reply

### When I edit the last post

Open the editor on a post of the topic on screen to change it: "Edit post" on the post (the post by its number on the page, or the last one).

```gherkin
When I edit the last post
When I edit post 1
And we edit the last post
When we edit post 2
And I edit post 1
```

Pattern: `/^(?:I|we) edit (?:post (\d+)|the last post)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-edit-the-last-post

### When I write the subject "Webship test topic" in the editor

Write the subject in the editor that is open (the title of a new topic, the subject of a reply or a private message).

```gherkin
When I write the subject "Webship test topic" in the editor
When we write the subject "Webship test question" in the editor
And I write the subject "" in the editor
And we write the subject "Webship test topic, renamed" in the editor
When I write the subject "Webship test message" in the editor
```

Pattern: `/^(?:I|we) write the subject "([^"]*)" in the editor$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-write-the-subject-in-the-editor

### When I write "Webship test: the first post of a topic." in the editor

Write the message in the editor that is open, in place of what it holds; "add" writes after what it holds (a quote, the text of the post being edited). BBCode is written as it is: "[b]bold[/b]".

```gherkin
When I write "Webship test: the first post of a topic." in the editor
When I add "Webship test: an answer to the quote." to the editor
And we write "A [b]bold[/b] word." in the editor
And we add "Webship test: one more line." to the editor
When I write "" in the editor
```

Pattern: `/^(?:I|we) (write|add) "([^"]*)" (?:in|to) the editor$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-write-in-the-editor

### Then the editor should have the subject "Re: Weekend baking thread"

Assert what the editor that is open holds: its subject, or a text in its message (a part of it: the quote a "Reply with quote" starts with, the text of the post being edited).

```gherkin
Then the editor should have the subject "Re: Weekend baking thread"
Then the editor should contain "[quote=member"
And the editor should contain "What is in your oven this weekend?"
And the editor should have the subject "Webship test topic"
Then the editor should contain "Webship test"
```

Pattern: `/^the editor should (?:have the subject|(contain)) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-editor-should-have-the-subject

### When I preview the post

Show the preview of the post in the editor that is open: "Preview". The board draws the post above the editor and keeps what was written.

```gherkin
When I preview the post
When we preview the post
And I preview the post
Then I preview the post
And we preview the post
```

Pattern: `/^(?:I|we) preview the post$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-preview-the-post

### Then the preview should show "Webship test: the first post of a topic."

Assert what the preview above the editor shows: a text (a part of it), and with "in bold", "in italics", "as a quote" or "as a link", that the BBCode around it was drawn so.

```gherkin
Then the preview should show "Webship test: the first post of a topic."
Then the preview should show "bold" in bold
And the preview should show "slanted" in italics
And the preview should show "quoted" as a quote
Then the preview should show "a link" as a link
```

Pattern: `/^the preview should show "([^"]*)"( in bold| in italics| as a quote| as a link)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-preview-should-show

### When I submit the post

Send the editor that is open: "Submit". The step expects the board to take the post: it ends on the topic, or on the notice of the board when the post waits for approval. "try to" expects nothing: assert the errors of the editor with the next step.

```gherkin
When I submit the post
When I try to submit the post
And we submit the post
And we try to submit the post
Then I submit the post
```

Pattern: `/^(?:I|we) (try to )?submit the post$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-submit-the-post

### Then the editor should show the error "You must specify a subject when posting a new topic."

Assert an error of the editor that is open, shown above its fields (a part of it is enough).

```gherkin
Then the editor should show the error "You must specify a subject when posting a new topic."
Then the editor should show the error "Your message contains too few characters."
And the editor should show the error "too few characters"
Then the editor should show the error "You must specify a subject when composing a new message."
And the editor should show the error "The requested users to be added do not exist."
```

Pattern: `/^the editor should show the error "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-editor-should-show-the-error

### When I attach the file "tests/fixtures/webship-test-picture.png" in the editor

Attach a file to the post in the editor that is open, with the uploader of its "Attachments" tab. The path is from the folder the suite runs in. The step expects the board to take the file; "try to" expects nothing: assert the refusal with the next step.

```gherkin
When I attach the file "tests/fixtures/webship-test-picture.png" in the editor
When I try to attach the file "tests/fixtures/webship-test-notes.txt" in the editor
And we attach the file "tests/fixtures/webship-test-picture.png" in the editor
And we try to attach the file "tests/fixtures/webship-test-notes.txt" in the editor
Then I attach the file "tests/fixtures/webship-test-picture.png" in the editor
```

Pattern: `/^(?:I|we) (try to )?attach the file "([^"]*)" in the editor$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-attach-the-file-in-the-editor

### Then the attachment should be refused with "Invalid file extension"

Assert that the board refused the file of the step before with an error (a part of it is enough), which its uploader shows in an alert over the page. The step closes the alert.

```gherkin
Then the attachment should be refused with "Invalid file extension"
Then the attachment should be refused with "Invalid file extension: webship-test-notes.txt"
And the attachment should be refused with "Invalid file extension"
Then the attachment should be refused with "is too large"
And the attachment should be refused with "extension"
```

Pattern: `/^the attachment should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-attachment-should-be-refused-with

### Then the editor should list the attachment "webship-test-picture.png"

Assert that the editor that is open lists an attachment under its "Attachments" tab, by its file name, or does not.

```gherkin
Then the editor should list the attachment "webship-test-picture.png"
Then the editor should not list the attachment "webship-test-notes.txt"
And the editor should list the attachment "webship-test-picture.png"
And the editor should not list the attachment "webship-test-picture.png"
Then the editor should list the attachment "photo.jpg"
```

Pattern: `/^the editor should (not )?list the attachment "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-editor-should-list-the-attachment

### When I reply to the topic with "Webship test reply."

Reply to the topic on screen in one step, as a person does: "Post Reply", the message, "Submit". The step ends on the topic, at the new post, or on the notice of the board when the post waits for approval.

```gherkin
When I reply to the topic with "Webship test reply."
When we reply to the topic with "Webship test: a second reply."
And I reply to the topic with "Webship test reply with [b]bold[/b]."
And we reply to the topic with "Webship test reply."
Then I reply to the topic with "Webship test: thanks."
```

Pattern: `/^(?:I|we) reply to the topic with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-reply-to-the-topic-with

### When I quick reply with "Webship test quick reply."

Reply to the topic on screen with the quick reply under its posts: the message, "Submit". The step ends on the topic, at the new post.

```gherkin
When I quick reply with "Webship test quick reply."
When we quick reply with "Webship test: a short answer."
And I quick reply with "Webship test quick reply."
And we quick reply with "Webship test: yes."
Then I quick reply with "Webship test quick reply."
```

Pattern: `/^(?:I|we) quick reply with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-quick-reply-with

### Then I should see the quick reply

Assert that the page offers the quick reply under the topic, or does not (a locked topic, a visitor).

```gherkin
Then I should see the quick reply
Then I should not see the quick reply
And we should see the quick reply
And we should not see the quick reply
Then I should not see the quick reply
```

Pattern: `/^(?:I|we) should (not )?see the quick reply$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-i-should-see-the-quick-reply

### Then I should not be able to start a topic

Assert that the forum or the topic on screen takes no new post from the account: it offers no "New Topic" (a forum) or no "Post Reply" (a topic), and with "because it is locked", it shows "Locked" instead.

```gherkin
Then I should not be able to start a topic
Then I should not be able to reply
And I should not be able to start a topic because it is locked
And we should not be able to reply because it is locked
Then we should not be able to start a topic
```

Pattern: `/^(?:I|we) should not be able to (start a topic|reply)( because it is locked)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-i-should-not-be-able-to-start-a-topic

### When I delete the last post

Delete a post of the topic on screen (the post by its number on the page, or the last one): "Delete post" on the post, then the confirmation. With "permanently" the post is removed; without, it is deleted softly: it stays for the moderators, who can restore it. The step ends on the topic, or on the forum when the topic went with its only post.

```gherkin
When I delete the last post
When I delete the last post permanently
And we delete post 2
And we delete post 2 permanently
Then I delete the last post permanently
```

Pattern: `/^(?:I|we) delete (?:post (\d+)|the last post)( permanently)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-delete-the-last-post

### When I search for "sourdough"

Search the board with the search box at the top of the page: the keywords, then its button. The board lists the posts that match.

```gherkin
When I search for "sourdough"
When we search for "bagels"
And I search for "webship-test-nothing-to-find"
When I search for "drafts"
Then we search for "cinnamon rolls"
```

Pattern: `/^(?:I|we) search for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-search-for

### When I search the posts for "sourdough"

Search with the advanced search: the keywords, shown as posts or as topics, and optionally by an author (a handle of the users registry or a user name) and in a forum.

```gherkin
When I search the posts for "sourdough"
When I search the topics for "sourdough"
And we search the posts for "flour" by "member"
When I search the topics for "drafts" in "Help and support"
When we search the posts for "weekend" by "moderator" in "General discussion"
```

Pattern: `/^(?:I|we) search the (posts|topics) for "([^"]*)"(?: by "([^"]*)")?(?: in "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-search-the-posts-for

### Then the search should find 2 matches

Assert how many matches the search found, as the heading of the results says ("Search found 2 matches").

```gherkin
Then the search should find 2 matches
Then the search should find 1 match
And the search should find 0 matches
Then the search should find 27 matches
And the search should find 3 matches
```

Pattern: `/^the search should find (\d+) match(?:es)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-search-should-find-2-matches

### Then the search results should show "Weekend baking thread"

Assert that the search results on screen show a text (in the title or the text of a result), or do not.

```gherkin
Then the search results should show "Weekend baking thread"
Then the search results should not show "Board rules"
And the search results should show "The sourdough came out well"
And the search results should not show "Moderation notes"
Then the search results should show "No suitable matches were found."
```

Pattern: `/^the search results should (not )?show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-search-results-should-show

### Then the search results should highlight "sourdough"

Assert that the search results on screen mark a word as found (the board highlights the keywords in the text of each result).

```gherkin
Then the search results should highlight "sourdough"
Then the search results should highlight "bagels"
And the search results should highlight "drafts"
And the search results should highlight "flour"
Then the search results should highlight "rye"
```

Pattern: `/^the search results should highlight "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-search-results-should-highlight

### When I open the search result "Weekend baking thread"

Open a result of the search on screen by its title (the first that carries it): the post or the topic.

```gherkin
When I open the search result "Weekend baking thread"
When we open the search result "Re: Weekend baking thread"
And I open the search result "Question 01: where do I find my drafts?"
Then I open the search result "Weekend baking thread"
And we open the search result "Hello from the member"
```

Pattern: `/^(?:I|we) open the search result "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-open-the-search-result

### When I open the quick link "Your posts"

Open a quick link of the board, from the "Quick links" menu at the top of the page: "Your posts", "New posts", "Unread posts", "Unanswered topics", "Active topics", "Members", "The team".

```gherkin
When I open the quick link "Your posts"
When we open the quick link "Unanswered topics"
And I open the quick link "Active topics"
When I open the quick link "The team"
And we open the quick link "Members"
```

Pattern: `/^(?:I|we) open the quick link "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-open-the-quick-link

### Then the search page should be "Your posts"

Assert the heading of the page of search results or of a quick link ("Your posts", "Unanswered topics").

```gherkin
Then the search page should be "Your posts"
Then the search page should be "Unanswered topics"
And the search page should be "Active topics"
Then the search page should be "Search found 2 matches: sourdough"
And the search page should be "New posts"
```

Pattern: `/^the search page should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-search-page-should-be

### Given I am a logged in user with the "member" user

Log in to the board as an account of the users registry (`worldParameters.users` in cucumber.js), by its handle. An account that logged in earlier in the run takes its session over; otherwise the step logs in through the login form. The step ends on the board index.

```gherkin
Given I am a logged in user with the "member" user
Given we are a logged in user with the "administrator" user
Given I am a logged in user with "moderator"
And I am a logged in user with the "newmember" user
Given we are a logged in user with the "moderator" user
```

Pattern: `/^(I am |we are )*a logged in user with( the)* "([^"]*)"( user)*$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/given-i-am-a-logged-in-user-with-the-user

### When I log in as "member" with the login form

Log in through the login form as an account of the users registry, as a person does: a new session, never one taken over. For the scenarios that test the form itself; the step fails when the board refuses the login. On the login page a visitor was sent to, the step uses that form, so the board goes on to the page asked for.

```gherkin
When I log in as "member" with the login form
When we log in as "moderator" with the login form
And I log in as "administrator" with the login form
When I log in as "newmember" with the login form
Then we log in as "member" with the login form
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the login form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-log-in-as-with-the-login-form

### When I log in with the username "nobody" and the password "Wrong-password-1"

Send the login form with a user name and a password. The step does not expect the login to succeed: assert the outcome with the next step.

```gherkin
When I log in with the username "nobody" and the password "Wrong-password-1"
When we log in with the username "member" and the password "Not-the-password-2"
And I log in with the username "member" and the password ""
When I log in with the username "" and the password ""
When we log in with the username "moderator" and the password "wrong"
```

Pattern: `/^(I |we )*log in with the username "([^"]*)" and the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-log-in-with-the-username-and-the-password

### Then the login should be refused with "You have specified an incorrect password."

Assert that the login page refused the login with an error (or a part of it), and that nobody is logged in. The board says which of the two was wrong ("You have specified an incorrect password.", "… an incorrect username."), and "You cannot login without a password." for an empty one.

```gherkin
Then the login should be refused with "You have specified an incorrect password."
Then the login should be refused with "You have specified an incorrect username."
And the login should be refused with "incorrect password"
Then the login should be refused with "You cannot login without a password."
Then the login should be refused with "Please check your username and try again."
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-login-should-be-refused-with

### Given I am not logged in

Start as a visitor of the board: no session (the cookies of the browser cleared), on the board index.

```gherkin
Given I am not logged in
Given we are not logged in
And I am not logged in
Given I am not logged in
When we are not logged in
```

Pattern: `/^(I am |we are )*not logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/given-i-am-not-logged-in

### When I log out

Log out as a person does: "Logout" in the menu under the user name at the top of the page; the board answers with its index, as a visitor sees it. On a page without that menu, the step opens the board index first.

```gherkin
When I log out
When we log out
And I log out
Then I log out
Given I log out
```

Pattern: `/^(I |we )*log out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-log-out

### Then I should be logged in as "member"

Assert who is logged in to the board: a handle of the users registry (its user name) or a user name, as the board shows it at the top of its pages.

```gherkin
Then I should be logged in as "member"
Then we should be logged in as "administrator"
And I should be logged in as "moderator"
Then I should be logged in as "newmember"
And we should be logged in as "member"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-i-should-be-logged-in-as

### Then I should be logged in

Assert that someone is, or nobody is, logged in to the board (the top of the page shows a user name, or "Login").

```gherkin
Then I should be logged in
Then I should not be logged in
And we should be logged in
And we should not be logged in
Then I should not be logged in
```

Pattern: `/^(I |we )*should( not)* be logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-i-should-be-logged-in

### Then I should be on the login page

Assert that the page is the login page of the board (the form with "Username" and "Password"), which a visitor is sent to for a page that needs an account. With a text, the page also says it ("The board requires you to be registered and logged in to view this forum.").

```gherkin
Then I should be on the login page
Then we should be on the login page
And I should be on the login page saying "The board requires you to be registered and logged in to view this forum."
Then I should be on the login page saying "you must re-authenticate yourself"
And we should be on the login page
```

Pattern: `/^(?:I|we) should be on the login page(?: saying "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-i-should-be-on-the-login-page

### Then I should not be allowed to open "/mcp.php"

Assert that the account of this browser may not open a page of the board: the board answers "You are not authorised …" (403), sends a visitor to the login page, or sends the account back to the board index (the administration control panel does that).

```gherkin
Then I should not be allowed to open "/mcp.php"
Then we should not be allowed to open "/adm/index.php"
And I should not be allowed to open "/viewforum.php?f=9"
Then I should not be allowed to open "/ucp.php?i=pm"
Then I should not be allowed to open "/memberlist.php?mode=email&u=2"
```

Pattern: `/^(I |we )*should not be allowed to open "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-i-should-not-be-allowed-to-open

### When I ask for a password reset link for "member"

Ask for a password reset as a person does: "I forgot my password" on the login page, the email address of an account of the users registry (or an address), "Submit". The board answers every address alike ("If your account exists, a password reset link was sent to your registered email address.").

```gherkin
When I ask for a password reset link for "member"
When we ask for a password reset link for "moderator"
And I ask for a password reset link for "nobody@example.com"
When I ask for a password reset link for "newmember"
When I ask for a password reset link for "member@example.com"
```

Pattern: `/^(I |we )*ask for a password reset link for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-ask-for-a-password-reset-link-for

### When I set the password of "member" on the reset page

On the page a reset link opens ("Reset password"), set the password of an account of the users registry as its new password, as a person does: "New password", "Confirm password", "Submit". The account keeps the password the registry knows, so the suite can go on logging in with it; no password is written in the feature.

```gherkin
When I set the password of "member" on the reset page
When we set the password of "moderator" on the reset page
And I set the password of "member" on the reset page
When I set the password of "newmember" on the reset page
When we set the password of "member" on the reset page
```

Pattern: `/^(?:I|we) set the password of "([^"]*)" on the reset page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-set-the-password-of-on-the-reset-page

### When I open the registration form

Open the registration form as a visitor does: "Register", then "I agree to these terms" under the terms of the board. The step fills in nothing: the suite never completes a registration.

```gherkin
When I open the registration form
When we open the registration form
And I open the registration form
Given I open the registration form
Given we open the registration form
```

Pattern: `/^(?:I|we) open the registration form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-open-the-registration-form

### When I try to register with the username "member", the email "someone@example.com" and the passwords "dD.123123ddd" and "dD.123123ddd"

Fill in the registration form and send it, expecting the board to refuse it: a taken user name or address, two passwords that differ, a missing field. Assert the refusal with the next step. The step fails when the board accepts the registration, since a suite never makes an account.

```gherkin
When I try to register with the username "member", the email "someone@example.com" and the passwords "dD.123123ddd" and "dD.123123ddd"
When I try to register with the username "webship-test-nobody", the email "member@example.com" and the passwords "dD.123123ddd" and "dD.123123ddd"
When we try to register with the username "webship-test-nobody", the email "someone@example.com" and the passwords "dD.123123ddd" and "different-9"
And I try to register with the username "", the email "" and the passwords "" and ""
When I try to register with the username "ab", the email "not-an-address" and the passwords "short" and "short"
```

Pattern: `/^(?:I|we) try to register with the username "([^"]*)", the email "([^"]*)" and the passwords "([^"]*)" and "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-try-to-register-with-the-username-the-email-and-the-passwords-and

### Then the registration should be refused with "The username you entered is already in use, please select an alternative."

Assert that the registration form was refused with an error (or a part of it), shown above its fields.

```gherkin
Then the registration should be refused with "The username you entered is already in use, please select an alternative."
Then the registration should be refused with "The entered email address is already in use."
And the registration should be refused with "The passwords you entered do not match."
Then the registration should be refused with "The email address you entered is invalid."
Then the registration should be refused with "already in use"
```

Pattern: `/^the registration should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-registration-should-be-refused-with

### When I open the topic "Weekend baking thread" in "General discussion"

Open a topic by its title: in the list of the forum on screen, or in the forum named. The step looks through the pages of the forum.

```gherkin
When I open the topic "Weekend baking thread" in "General discussion"
When I open the topic "Board rules"
And we open the topic "Hello from the member" in "Introductions"
When I open the topic "Which season do you like best?" in "General discussion"
When we open the topic "Old announcements" in "Archive"
```

Pattern: `/^(?:I|we) open the topic "([^"]*)"(?: in "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-open-the-topic-in

### Then I should be reading the topic "Weekend baking thread"

Assert that the page is a topic, by its title in the heading of the page.

```gherkin
Then I should be reading the topic "Weekend baking thread"
Then we should be reading the topic "Board rules"
And I should be reading the topic "Webship test topic"
Then I should be reading the topic "Which season do you like best?"
And we should be reading the topic "Hello from the member"
```

Pattern: `/^(?:I|we) should be reading the topic "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-i-should-be-reading-the-topic

### Then the topic should have 13 posts

Assert how many posts the topic on screen says it has, beside the page numbers above its posts ("13 posts").

```gherkin
Then the topic should have 13 posts
Then the topic should have 1 post
And the topic should have 2 posts
Then the topic should have 3 posts
And the topic should have 13 posts
```

Pattern: `/^the topic should have (\d+) posts?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-topic-should-have-13-posts

### Then post 1 should be by "member"

Assert the author of a post of the topic on screen: the post by its number on the page (from 1), or the last one. The author is a handle of the users registry or a user name.

```gherkin
Then post 1 should be by "member"
Then the last post should be by "administrator"
And post 2 should be by "moderator"
Then the last post should be by "member"
And post 3 should be by "administrator"
```

Pattern: `/^(?:post (\d+)|the last post) should be by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-post-1-should-be-by

### Then post 1 should read "What is in your oven this weekend?"

Assert what a post of the topic on screen says: a part of its text is enough.

```gherkin
Then post 1 should read "What is in your oven this weekend?"
Then the last post should read "Boil them before you bake them."
And post 2 should read "A tray of cinnamon rolls here."
Then the last post should read "Webship test reply"
And post 1 should read "sourdough"
```

Pattern: `/^(?:post (\d+)|the last post) should read "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-post-1-should-read

### Then the last post should quote "What is in your oven this weekend?"

Assert that a post of the topic on screen quotes a text (a part of it), and with an author, whom it quotes.

```gherkin
Then the last post should quote "What is in your oven this weekend?"
Then the last post should quote "What is in your oven this weekend?" by "member"
And post 2 should quote "A tray of cinnamon rolls here." by "moderator"
Then the last post should quote "Webship test"
And post 3 should quote "sourdough" by "member"
```

Pattern: `/^(?:post (\d+)|the last post) should quote "([^"]*)"(?: by "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-last-post-should-quote

### Then the last post should show the attachment "webship-test-picture.png"

Assert that a post of the topic on screen shows an attachment, by its file name.

```gherkin
Then the last post should show the attachment "webship-test-picture.png"
Then post 1 should show the attachment "webship-test-picture.png"
And the last post should show the attachment "webship-test-picture.png"
Then post 2 should show the attachment "notes.zip"
And the last post should show the attachment "photo.jpg"
```

Pattern: `/^(?:post (\d+)|the last post) should show the attachment "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-last-post-should-show-the-attachment

### Then the topic should be locked

Assert that the topic on screen is locked (its reply button says "Locked") or open.

```gherkin
Then the topic should be locked
Then the topic should be open
And the topic should be locked
And the topic should be open
Then the topic should be locked
```

Pattern: `/^the topic should be (locked|open)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-topic-should-be-locked

### Then the topic should have the poll "Which season do you like best?"

Assert that the topic on screen has a poll with a question, and with options, those options in order.

```gherkin
Then the topic should have the poll "Which season do you like best?"
Then the topic should have the poll "Which season do you like best?" with the options "Spring", "Summer", "Autumn" and "Winter"
And the topic should have the poll "Which season do you like best?"
Then the topic should have the poll "Webship test poll" with the options "Yes" and "No"
And the topic should have the poll "Webship test poll"
```

Pattern: `/^the topic should have the poll "([^"]*)"(?: with the options ("[^"]*"(?:(?:, | and )"[^"]*")*))?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-topic-should-have-the-poll

### When I vote for "Summer" in the poll

Vote in the poll of the topic on screen for an option, as a person does: the option, then "Submit vote". The board counts the vote in the page and says "Your vote has been cast."; an account that voted before changes its vote, where the poll allows that.

```gherkin
When I vote for "Summer" in the poll
When we vote for "Winter" in the poll
And I vote for "Spring" in the poll
When I vote for "Autumn" in the poll
Then we vote for "Summer" in the poll
```

Pattern: `/^(?:I|we) vote for "([^"]*)" in the poll$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-vote-for-in-the-poll

### Then the poll should show 1 vote for "Summer"

Assert the votes of an option of the poll of the topic on screen, or that the account's own vote is for it.

```gherkin
Then the poll should show 1 vote for "Summer"
Then the poll should show 0 votes for "Winter"
And the poll should show my vote for "Summer"
Then the poll should show 2 votes for "Spring"
And the poll should show my vote for "Autumn"
```

Pattern: `/^the poll should show (?:(\d+) votes?|my vote) for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-poll-should-show-1-vote-for

### When I bookmark the topic

Bookmark the topic on screen or subscribe to it, with the tools of the topic (the wrench above its posts). The board does it in the page and confirms it; nothing happens when it is so already.

```gherkin
When I bookmark the topic
When I subscribe to the topic
And we bookmark the topic
And we subscribe to the topic
Then I bookmark the topic
```

Pattern: `/^(?:I|we) (bookmark|subscribe to) the topic$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-bookmark-the-topic

### When I remove the bookmark of the topic

Take the bookmark of the topic on screen away, or unsubscribe from it, with the tools of the topic. Nothing happens when there is none.

```gherkin
When I remove the bookmark of the topic
When I unsubscribe from the topic
And we remove the bookmark of the topic
And we unsubscribe from the topic
Then I remove the bookmark of the topic
```

Pattern: `/^(?:I|we) (remove the bookmark of|unsubscribe from) the topic$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/when-i-remove-the-bookmark-of-the-topic

### Then the topic should be bookmarked

Assert that the topic on screen is bookmarked or subscribed to by the account, or is not: what the tools of the topic offer says so ("Remove from bookmarks", "Unsubscribe topic").

```gherkin
Then the topic should be bookmarked
Then the topic should not be bookmarked
And the topic should be subscribed to
And the topic should not be subscribed to
Then the topic should be bookmarked
```

Pattern: `/^the topic should (not )?be (bookmarked|subscribed to)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/phpbb-step-definitions/then-the-topic-should-be-bookmarked
