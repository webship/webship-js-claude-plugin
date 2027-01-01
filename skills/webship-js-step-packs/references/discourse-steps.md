# @webship-js/discourse-steps

> Source: @webship-js/discourse-steps 2.0.3 (npm, MIT), https://github.com/webship/discourse-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I go to the admin dashboard
- Then the admin dashboard should show "Site traffic"
- When I search the site settings for "title"
- Then the site settings should list "title"
- Then the site setting "title" should be "Webship test forum"
- Then I should not be allowed to open "/admin"
- When I open the composer for a new topic
- When I write the title "A topic the member writes today" in the composer
- When I write "A body written by the suite for this scenario." in the composer
- When I add "I agree with this answer." to the composer
- When I choose the category "Support" in the composer
- When I add the tag "howto" in the composer
- When I submit the composer
- When I try to submit the composer
- Then the composer should show the error "Title must be at least 15 characters"
- Then the composer should show "The body of a draft that the suite saves and resumes."
- Then the composer should have the title "A draft that is never posted"
- When I show the composer preview
- Then the composer preview should show "written by the suite"
- When I save the draft and close the composer
- When I resume the draft "A draft that is never posted"
- When I discard the composer
- Then the composer should be closed
- Given there is a topic "A topic the suite reads today" in "General" by "moderator"
- Given there is a topic "A topic with tags for the suite" in "Support" by "member" with:
- Given there is a message "A message the member reads today" from "moderator" to "member"
- Given "moderator" replied to the topic "A topic the suite reads today" with "A reply of the moderator for the suite."
- Given there is no topic "A topic the member writes today"
- Then there should be a topic "A topic the member writes today"
- Given I am on the "Latest" topic list
- Then the topic list should be "All latest topics"
- Then the topic list should show "How to install the product on a laptop"
- Then the topic list should show the topics:
- Then the first topic of the list should be "How to install the product on a laptop"
- Then the topic list should be empty
- Then the topic "Where are the nightly backups kept" in the list should be in the category "Support"
- Then the topic "How to install the product on a laptop" in the list should have the tag "howto"
- Then the topic "Favourite keyboard shortcuts of the team" in the list should have 3 replies
- Then the topic "A topic the suite reads today" in the list should be new
- When I open "How to install the product on a laptop" from the list
- Then the categories page should list "Support"
- When I go to the category "Support"
- Then the tags page should list "howto"
- When I go to my messages
- Then my messages should list "A message the member reads today"
- When I open the composer for a new message
- When I add the recipient "moderator" in the composer
- When I send the message "A message the member sends today" to "moderator" with "A message written by the suite for this scenario."
- Then the message should be between "member" and "moderator"
- Then I should not be able to start a message
- When I close the topic
- When I pin the topic until "Next month"
- When I pin the topic globally until "Two weeks"
- When I unpin the topic
- When I try to pin the topic without a time
- Then the pin dialog should show the error "A date is required to pin this topic."
- When I unlist the topic
- Then the topic should be closed
- Then the topic should show the action "Closed"
- Then I should not see the topic admin menu
- When I go to the review queue
- Then the review queue should list the flagged post "A reply the member flags as off-topic."
- When I answer "Keep post" to the flagged post "A reply the member flags as off-topic."
- When I open the notifications menu
- Then the notifications menu should list "moderator A topic with a mention in it"
- When I open the notification "A topic with a mention in it"
- Then the avatar should show "1 new message notification"
- When I open the profile of "member"
- Then the profile should show the name "Member Webship"
- Then the profile should show "Amman test office"
- When I go to my "Profile" preferences
- When I set the preference "Location" to "Amman test office"
- When I save my preferences
- Then the preference "Location" should be "Amman test office"
- When I search for "backups"
- Then the quick search should show "Where are the nightly backups kept"
- When I search the full page for "backups"
- When I filter the search by the category "Support"
- Then the search should find 1 result
- Then the search results should show "Where are the nightly backups kept"
- Then the search field should read "backups #support"
- Given I am a logged in user with the "member" user
- Given I am not logged in
- When I log in as "member" with the login form
- When I log in with the username "member" and the password "Wrong-password-1"
- Then the login should be refused with "Incorrect username, email or password"
- When I log out
- Then I should be logged in
- Then I should not be logged in
- Then I should be on the login page
- When I open the topic "How to install the product on a laptop"
- Then I should be reading the topic "How to install the product on a laptop"
- When I read the topic
- When I set the notifications of the topic to "Tracking"
- Then the notifications of the topic should be "Tracking"
- Then the topic should have 3 posts
- Then post 1 should be by "member"
- Then post 1 should read "Which keyboard shortcuts do you use every day?"
- When I reply to the topic with "A reply written by the suite for this scenario."
- When I quote post 2 in a reply
- Then the last post should quote "moderator"
- When I like post 2
- Then post 2 should have 1 like
- When I bookmark post 1
- Then post 1 should be bookmarked
- When I flag post 2 as "It's Off-Topic"
- Then post 2 should show "You flagged this as off-topic"

Cucumber step definitions for a Discourse forum, a plugin for webship-js (Playwright and Cucumber): the session; the topic lists (Latest, New, Unread, Top, Categories); a topic, read, replied to, quoted, liked, bookmarked and flagged; the composer with its preview and its draft; mentions and the notifications menu; personal messages; the quick and the full-page search with its filters; the profile and the preferences; the category and tag pages; the moderator's actions (close, pin, unlist); the admin dashboard, the site settings and the review queue.

- Install: `npm install --save-dev @webship-js/discourse-steps`
- npm: https://www.npmjs.com/package/@webship-js/discourse-steps
- Source: https://github.com/webship/discourse-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/discourse-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (107)

### When I go to the admin dashboard

Open the admin dashboard.

```gherkin
When I go to the admin dashboard
When we go to the admin dashboard
When I go to the admin dashboard
When I go to the admin dashboard
When I go to the admin dashboard
```

Pattern: `/^(?:I|we) go to the admin dashboard$/`

### Then the admin dashboard should show "Site traffic"

The admin dashboard shows a section by its heading ("Site traffic" on every release; "Highlights", "Reports", "Engagement" on the monthly releases, "Community health" on the extended support release).

```gherkin
Then the admin dashboard should show "Site traffic"
Then the admin dashboard should show "Community health"
Then the admin dashboard should show "Reports"
Then the admin dashboard should show "Highlights"
Then the admin dashboard should show "Search"
```

Pattern: `/^the admin dashboard should show "([^"]*)"$/`

### When I search the site settings for "title"

Search the site settings: the admin's "All site settings" page, its filter field, and the "All" category of the results.

```gherkin
When I search the site settings for "title"
When I search the site settings for "rate limit"
When we search the site settings for "min password length"
When I search the site settings for "tagging"
When I search the site settings for "nothing is called like this"
```

Pattern: `/^(?:I|we) search the site settings for "([^"]*)"$/`

### Then the site settings should list "title"

The site settings on screen list a setting, by its name or its label, and how many they list.

```gherkin
Then the site settings should list "title"
Then the site settings should list "Min password length"
Then the site settings should list "rate_limit_create_post"
Then the site settings should list no setting
Then the site settings should list "tagging_enabled"
```

Pattern: `/^the site settings should list (?:"([^"]*)"|no setting)$/`

### Then the site setting "title" should be "Webship test forum"

The value of a site setting on screen, by its name or its label.

```gherkin
Then the site setting "title" should be "Webship test forum"
Then the site setting "min_topic_title_length" should be "15"
Then the site setting "Min post length" should be "20"
Then the site setting "tagging_enabled" should be "true"
Then the site setting "Title" should be "Webship test forum"
```

Pattern: `/^the site setting "([^"]*)" should be "([^"]*)"$/`

### Then I should not be allowed to open "/admin"

The account the browser is logged in as (or a visitor) may not open an address of the forum: the forum answers with its "page doesn't exist or is private" page, or "You're not allowed to view that".

```gherkin
Then I should not be allowed to open "/admin"
Then I should not be allowed to open "/review"
Then I should not be allowed to open "/admin/site_settings"
Then we should not be allowed to open "/admin/users/list/active"
Then I should not be allowed to open "/u/moderator/messages"
```

Pattern: `/^(?:I|we) should not be allowed to open "([^"]*)"$/`

### When I open the composer for a new topic

Open the composer for a new topic with the "New Topic" button of a topic list.

```gherkin
When I open the composer for a new topic
When we open the composer for a new topic
When I open the composer for a new topic
When I open the composer for a new topic
When I open the composer for a new topic
```

Pattern: `/^(?:I|we) open the composer for a new topic$/`

### When I write the title "A topic the member writes today" in the composer

Write the title of the topic or the message in the composer.

```gherkin
When I write the title "A topic the member writes today" in the composer
When I write the title "A message the member sends today" in the composer
When I write the title "Too short" in the composer
When we write the title "A question about the installer" in the composer
When I write the title "A draft that is never posted" in the composer
```

Pattern: `/^(?:I|we) write the title "([^"]*)" in the composer$/`

### When I write "A body written by the suite for this scenario." in the composer

Write a text in the composer's editor, in place of what it holds (the rich text editor or the Markdown one, whichever the account uses).

```gherkin
When I write "A body written by the suite for this scenario." in the composer
When I write "A reply with **bold words** written by the suite." in the composer
When I write "Short" in the composer
When we write "Hello @moderator, the suite mentions you here." in the composer
When I write "The body of a draft that the suite saves and resumes." in the composer
```

Pattern: `/^(?:I|we) write "([^"]*)" in the composer$/`

### When I add "I agree with this answer." to the composer

Add a text at the end of what the composer holds (after a quotation).

```gherkin
When I add "I agree with this answer." to the composer
When I add "Thanks for the tip." to the composer
When we add "A second paragraph written by the suite." to the composer
When I add "That is how I do it too." to the composer
When I add "One more sentence after the quotation." to the composer
```

Pattern: `/^(?:I|we) add "([^"]*)" to the composer$/`

### When I choose the category "Support" in the composer

Choose the category of the new topic in the composer's category chooser.

```gherkin
When I choose the category "Support" in the composer
When I choose the category "Off-topic" in the composer
When I choose the category "Installation" in the composer
When we choose the category "General" in the composer
When I choose the category "Announcements" in the composer
```

Pattern: `/^(?:I|we) choose the category "([^"]*)" in the composer$/`

### When I add the tag "howto" in the composer

Add a tag to the new topic in the composer's tag chooser.

```gherkin
When I add the tag "howto" in the composer
When I add the tag "question" in the composer
When we add the tag "backups" in the composer
When I add the tag "release-notes" in the composer
When I add the tag "howto" in the composer
```

Pattern: `/^(?:I|we) add the tag "([^"]*)" in the composer$/`

### When I submit the composer

Send what the composer holds: the topic, the reply or the message. The step waits for the forum's answer and for the composer to close; a refusal fails the step with the forum's message. What it makes is deleted after the scenario.

```gherkin
When I submit the composer
When we submit the composer
When I submit the composer
And I submit the composer
When I submit the composer
```

Pattern: `/^(?:I|we) submit the composer$/`

### When I try to submit the composer

Try to send what the composer holds, for a refusal: the composer's own check, or the forum's answer. The next step reads the message.

```gherkin
When I try to submit the composer
When we try to submit the composer
And I try to submit the composer
When I try to submit the composer
When I try to submit the composer
```

Pattern: `/^(?:I|we) try to submit the composer$/`

### Then the composer should show the error "Title must be at least 15 characters"

The composer (or the forum's error dialog over it) shows a refusal.

```gherkin
Then the composer should show the error "Title must be at least 15 characters"
Then the composer should show the error "Post must be at least 20 characters"
Then the composer should show the error "Sorry, you cannot send a personal message to that user."
Then the composer should show the error "must be at least 15 characters"
Then the composer should show the error "Sorry, new users can only put"
```

Pattern: `/^the composer should show the error "([^"]*)"$/`

### Then the composer should show "The body of a draft that the suite saves and resumes."

The composer's editor holds a text (a draft resumed, a quotation).

```gherkin
Then the composer should show "The body of a draft that the suite saves and resumes."
Then the composer should show "The question mark opens the list"
Then the composer should show "moderator"
Then the composer should show "A reply written by the suite"
Then the composer should show "bold words"
```

Pattern: `/^the composer should show "([^"]*)"$/`

### Then the composer should have the title "A draft that is never posted"

The title field of the composer holds a title (a draft resumed).

```gherkin
Then the composer should have the title "A draft that is never posted"
Then the composer should have the title "A topic the member writes today"
Then the composer should have the title "A message the member sends today"
Then the composer should have the title "A question about the installer"
Then the composer should have the title "A draft that is never posted"
```

Pattern: `/^the composer should have the title "([^"]*)"$/`

### When I show the composer preview

Show the composer's preview: the editor turns to Markdown (the rich text editor has no preview) and the preview beside it shows what the forum will make of the text.

```gherkin
When I show the composer preview
When we show the composer preview
And I show the composer preview
When I show the composer preview
When I show the composer preview
```

Pattern: `/^(?:I|we) show the composer preview$/`

### Then the composer preview should show "written by the suite"

The composer's preview shows a text (in bold, when asked: the preview turns Markdown's **...** into bold text).

```gherkin
Then the composer preview should show "written by the suite"
Then the composer preview should show "bold words" in bold
Then the composer preview should show "A reply with"
Then the composer preview should show "important" in bold
Then the composer preview should show "the preview"
```

Pattern: `/^the composer preview should show "([^"]*)"( in bold)?$/`

### When I save the draft and close the composer

Save what the composer holds as a draft and close it, with its "Save and close" button; the step waits for the forum to keep the draft. The draft is deleted after the scenario.

```gherkin
When I save the draft and close the composer
When we save the draft and close the composer
And I save the draft and close the composer
When I save the draft and close the composer
When I save the draft and close the composer
```

Pattern: `/^(?:I|we) save the draft and close the composer$/`

### When I resume the draft "A draft that is never posted"

Resume a draft of a new topic from the drafts menu beside the "New Topic" button, by its title; the composer opens with it.

```gherkin
When I resume the draft "A draft that is never posted"
When we resume the draft "A draft that is never posted"
When I resume the draft "A topic the member writes today"
When I resume the draft "A question about the installer"
When I resume the draft "A draft that is never posted"
```

Pattern: `/^(?:I|we) resume the draft "([^"]*)"$/`

### When I discard the composer

Discard what the composer holds (the forum asks to confirm; the draft goes too).

```gherkin
When I discard the composer
When we discard the composer
And I discard the composer
When we discard the composer
When I discard the composer
```

Pattern: `/^(?:I|we) discard the composer$/`

### Then the composer should be closed

Whether the composer is open or closed.

```gherkin
Then the composer should be closed
Then the composer should be open
But the composer should be closed
Then the composer should be open
And the composer should be closed
```

Pattern: `/^the composer should be (open|closed)$/`

### Given there is a topic "A topic the suite reads today" in "General" by "moderator"

Make a topic through the forum's API as an account of the users registry, in a category, with a body of the suite's own; it is deleted after the scenario.

```gherkin
Given there is a topic "A topic the suite reads today" in "General" by "moderator"
Given there is a topic "Question about the nightly backups" in "Support" by "member"
Given there is a topic "A topic for the moderator to close" in "General" by "member"
Given there is a topic "Installing on a second laptop" in "Support > Installation" by "member"
Given there is a topic "An announcement for the next release" in "Announcements" by "administrator"
```

Pattern: `/^there is a topic "([^"]*)" in "([^"]*)" by "([^"]*)"$/`

### Given there is a topic "A topic with tags for the suite" in "Support" by "member" with:

Make a topic as above, with a body and tags from a table (`body`, `tags` with commas).

```gherkin
Given there is a topic "A topic with tags for the suite" in "Support" by "member" with:
Given there is a topic "A topic with a mention in it" in "General" by "moderator" with:
Given there is a topic "A topic for the search to find" in "General" by "member" with:
Given there is a topic "A topic tagged for the tag page" in "Support" by "moderator" with:
Given there is a topic "A topic with a long body to read" in "Off-topic" by "member" with:
```

Pattern: `/^there is a topic "([^"]*)" in "([^"]*)" by "([^"]*)" with:$/`

### Given there is a message "A message the member reads today" from "moderator" to "member"

Make a personal message through the forum's API from an account of the users registry to one or more others; it is deleted after the scenario.

```gherkin
Given there is a message "A message the member reads today" from "moderator" to "member"
Given there is a message "About the meetup next week" from "member" to "moderator"
Given there is a message "A message to two of the staff" from "member" to "moderator" and "administrator"
Given there is a message "A question for the moderator" from "member" to "moderator"
Given there is a message "A note from the administrator" from "administrator" to "member"
```

Pattern: `/^there is a message "([^"]*)" from "([^"]*)" to ("[^"]*"(?:(?:, | and )"[^"]*")*)$/`

### Given "moderator" replied to the topic "A topic the suite reads today" with "A reply of the moderator for the suite."

Add a reply to a topic through the forum's API as an account of the users registry; it goes with the topic, or alone, after the scenario.

```gherkin
Given "moderator" replied to the topic "A topic the suite reads today" with "A reply of the moderator for the suite."
Given "member" replied to the topic "Question about the nightly backups" with "Thanks, that answers my question."
Given "administrator" replied to the topic "A topic for the moderator to close" with "The administrator adds a reply here."
Given "moderator" replied to the topic "A topic with a mention in it" with "Hello @member, here is a second mention."
Given "member" replied to the topic "A message the member reads today" with "A reply in the personal message."
```

Pattern: `/^"([^"]*)" replied to the topic "([^"]*)" with "([^"]*)"$/`

### Given there is no topic "A topic the member writes today"

Delete what is left of a topic or a message with this title (from a run that stopped before its clean-up), as the data administrator, so a scenario can make it again.

```gherkin
Given there is no topic "A topic the member writes today"
Given there is no topic "A message the member sends today"
Given there is no topic "Question about the nightly backups"
Given there is no topic "A topic made in the composer"
Given there is no topic "A draft that is never posted"
```

Pattern: `/^there is no topic "([^"]*)"$/`

### Then there should be a topic "A topic the member writes today"

The forum has (or has no) topic with this title, as its search finds it for the data administrator.

```gherkin
Then there should be a topic "A topic the member writes today"
Then there should be no topic "A draft that is never posted"
Then there should be a topic "How to install the product on a laptop"
Then there should be a topic "A message the member sends today"
Then there should be no topic "A topic that was deleted"
```

Pattern: `/^there should be (a|no) topic "([^"]*)"$/`

### Given I am on the "Latest" topic list

Open a topic list of the forum by its name, from its navigation when the page offers it, or at its address (Top and Unread are not in the default menu).

```gherkin
Given I am on the "Latest" topic list
Given I am on the "New" topic list
When I go to the "Unread" topic list
When I go to the "Top" topic list
When we go to the "Categories" topic list
```

Pattern: `/^(?:I am|we are|I go|we go) (?:on|to) the "([^"]*)" topic list$/`

### Then the topic list should be "All latest topics"

The page on screen is a topic list, with its heading ("All latest topics", "Latest topics in Support", "Latest topics tagged howto").

```gherkin
Then the topic list should be "All latest topics"
Then the topic list should be "All new topics"
Then the topic list should be "Latest topics in Support"
Then the topic list should be "Latest topics tagged howto"
Then the topic list should be "All top topics"
```

Pattern: `/^the topic list should be "([^"]*)"$/`

### Then the topic list should show "How to install the product on a laptop"

The topic list on screen shows (or does not show) a topic, by its title.

```gherkin
Then the topic list should show "How to install the product on a laptop"
Then the topic list should show "Where are the nightly backups kept"
Then the topic list should not show "The old server is retired this month"
Then the topic list should not show "Your account on the test forum"
Then the topic list should show "A topic the suite reads today"
```

Pattern: `/^the topic list should (not )?show "([^"]*)"$/`

### Then the topic list should show the topics:

The topic list on screen shows every topic of the table, by its title (first column), in any order.

```gherkin
Then the topic list should show the topics:
Then the topic list should show the topics:
Then the topic list should show the topics:
Then the topic list should show the topics:
Then the topic list should show the topics:
```

Pattern: `/^the topic list should show the topics:$/`

### Then the first topic of the list should be "How to install the product on a laptop"

The first topic of the list on screen (the pinned topics of the forum left out with "unpinned").

```gherkin
Then the first topic of the list should be "How to install the product on a laptop"
Then the first unpinned topic of the list should be "A topic the suite reads today"
Then the first topic of the list should be "Welcome to Webship test forum!"
Then the first unpinned topic of the list should be "Ideas for the next community meetup"
Then the first topic of the list should be "Where are the nightly backups kept"
```

Pattern: `/^the first (unpinned )?topic of the list should be "([^"]*)"$/`

### Then the topic list should be empty

The topic list on screen shows no topic.

```gherkin
Then the topic list should be empty
And the topic list should be empty
Then the topic list should be empty
But the topic list should be empty
Then the topic list should be empty
```

Pattern: `/^the topic list should be empty$/`

### Then the topic "Where are the nightly backups kept" in the list should be in the category "Support"

The category of a topic in the list on screen, as the list shows it beside the title (a subcategory by its own name).

```gherkin
Then the topic "Where are the nightly backups kept" in the list should be in the category "Support"
Then the topic "How to install the product on a laptop" in the list should be in the category "Installation"
Then the topic "Release notes for the spring update" in the list should be in the category "Announcements"
Then the topic "Favourite keyboard shortcuts of the team" in the list should be in the category "Off-topic"
Then the topic "A topic the suite reads today" in the list should be in the category "General"
```

Pattern: `/^the topic "([^"]*)" in the list should be in the category "([^"]*)"$/`

### Then the topic "How to install the product on a laptop" in the list should have the tag "howto"

A tag of a topic in the list on screen.

```gherkin
Then the topic "How to install the product on a laptop" in the list should have the tag "howto"
Then the topic "Where are the nightly backups kept" in the list should have the tag "backups"
Then the topic "Where are the nightly backups kept" in the list should have the tag "question"
Then the topic "Release notes for the spring update" in the list should have the tag "release-notes"
Then the topic "A topic with tags for the suite" in the list should have the tag "howto"
```

Pattern: `/^the topic "([^"]*)" in the list should have the tag "([^"]*)"$/`

### Then the topic "Favourite keyboard shortcuts of the team" in the list should have 3 replies

The number of replies of a topic in the list on screen (the first post is not a reply).

```gherkin
Then the topic "Favourite keyboard shortcuts of the team" in the list should have 3 replies
Then the topic "How to install the product on a laptop" in the list should have 2 replies
Then the topic "Where are the nightly backups kept" in the list should have 1 reply
Then the topic "Release notes for the spring update" in the list should have 0 replies
Then the topic "A topic the suite reads today" in the list should have one reply
```

Pattern: `/^the topic "([^"]*)" in the list should have (\w+) repl(?:y|ies)$/`

### Then the topic "A topic the suite reads today" in the list should be new

The state of a topic in the list on screen, as the forum marks its row: new (never opened by the account), unread (new replies), closed, pinned or read.

```gherkin
Then the topic "A topic the suite reads today" in the list should be new
Then the topic "A topic the suite reads today" in the list should be unread
Then the topic "The old server is retired this month" in the list should be closed
Then the topic "Welcome to Webship test forum!" in the list should be pinned
Then the topic "Favourite keyboard shortcuts of the team" in the list should be read
```

Pattern: `/^the topic "([^"]*)" in the list should be (new|unread|closed|pinned|read)$/`

### When I open "How to install the product on a laptop" from the list

Open a topic from the list on screen, by its title, as a person does.

```gherkin
When I open "How to install the product on a laptop" from the list
When I open "Where are the nightly backups kept" from the list
When I open "A topic the suite reads today" from the list
When I open "Your account on the test forum" from the list
When we open "Favourite keyboard shortcuts of the team" from the list
```

Pattern: `/^(?:I|we) open "([^"]*)" from the list$/`

### Then the categories page should list "Support"

The categories page lists a category, or a category with its subcategory.

```gherkin
Then the categories page should list "Support"
Then the categories page should list "Announcements"
Then the categories page should list "Support" with the subcategory "Installation"
Then the categories page should list "Off-topic"
Then the categories page should list "General"
```

Pattern: `/^the categories page should list "([^"]*)"(?: with the subcategory "([^"]*)")?$/`

### When I go to the category "Support"

Open a category's page, or a tag's page, by its name, at the address the forum gives it.

```gherkin
When I go to the category "Support"
When I go to the category "Support > Installation"
When I go to the tag "howto"
When I go to the tag "release-notes"
When we go to the category "Announcements"
```

Pattern: `/^(?:I|we) go to the (category|tag) "([^"]*)"$/`

### Then the tags page should list "howto"

The tags page lists a tag, with the number of topics it is on when given.

```gherkin
Then the tags page should list "howto"
Then the tags page should list "release-notes" on 2 topics
Then the tags page should list "backups" on 1 topic
Then the tags page should list "question"
Then the tags page should list "howto" on 1 topic
```

Pattern: `/^the tags page should list "([^"]*)"(?: on (\d+) topics?)?$/`

### When I go to my messages

Open the messages of the account the browser is logged in as (its inbox), or one of their lists ("Sent", "New", "Unread", "Archive").

```gherkin
When I go to my messages
When I go to my "Sent" messages
When I go to my "Archive" messages
When we go to my messages
When I go to my "New" messages
```

Pattern: `/^(?:I|we) go to my (?:"([^"]*)" )?messages$/`

### Then my messages should list "A message the member reads today"

The messages list on screen shows (or does not show) a message by its title.

```gherkin
Then my messages should list "A message the member reads today"
Then my messages should list "Your account on the test forum"
Then my messages should not list "A message the member sends today"
Then my messages should list "A message the member sends today"
Then my messages should not list "A note from the administrator"
```

Pattern: `/^my messages should (not )?list "([^"]*)"$/`

### When I open the composer for a new message

Open the composer of a new message from the messages page ("New Message").

```gherkin
When I open the composer for a new message
When we open the composer for a new message
And I open the composer for a new message
When I open the composer for a new message
When I open the composer for a new message
```

Pattern: `/^(?:I|we) open the composer for a new message$/`

### When I add the recipient "moderator" in the composer

Add a recipient to the message in the composer, by a handle of the users registry or a username, with the composer's recipients chooser.

```gherkin
When I add the recipient "moderator" in the composer
When I add the recipient "member" in the composer
When I add the recipient "administrator" in the composer
When we add the recipient "moderator" in the composer
When I add the recipient "member" in the composer
```

Pattern: `/^(?:I|we) add the recipient "([^"]*)" in the composer$/`

### When I send the message "A message the member sends today" to "moderator" with "A message written by the suite for this scenario."

Send a message from the composer, in one step: a new message to a recipient, with a title and a body; the step waits until the forum opens it. It is deleted after the scenario.

```gherkin
When I send the message "A message the member sends today" to "moderator" with "A message written by the suite for this scenario."
When we send the message "A question for the moderator" to "moderator" with "Can you look at the backups topic, please?"
When I send the message "A note to the administrator" to "administrator" with "A note written by the suite for this scenario."
When I send the message "A message to the member" to "member" with "Hello member, the suite writes to you."
When I send the message "A message the member sends today" to "moderator" with "Another message written by the suite."
```

Pattern: `/^(?:I|we) send the message "([^"]*)" to "([^"]*)" with "([^"]*)"$/`

### Then the message should be between "member" and "moderator"

The message on screen is a personal message between these accounts (its participants, by handle or username, in any order).

```gherkin
Then the message should be between "member" and "moderator"
Then the message should be between "administrator" and "member"
Then the message should be between "member", "moderator" and "administrator"
Then the message should be between "moderator" and "member"
Then the message should be between "member" and "administrator"
```

Pattern: `/^the message should be between ("[^"]*"(?:(?:, | and )"[^"]*")*)$/`

### Then I should not be able to start a message

The account the browser is logged in as may not start a message: its messages page offers no "New Message" button.

```gherkin
Then I should not be able to start a message
Then we should not be able to start a message
And I should not be able to start a message
But I should not be able to start a message
Then I should not be able to start a message
```

Pattern: `/^(?:I|we) should not be able to start a message$/`

### When I close the topic

Close the topic on screen, or open it again, from its admin menu; the topic gets its state back after the scenario.

```gherkin
When I close the topic
When I open the topic again
When we close the topic
When I close the topic
When I open the topic again
```

Pattern: `/^(?:I|we) (close the topic|open the topic again)$/`

### When I pin the topic until "Next month"

Pin the topic on screen in its category until a time the pin dialog offers ("Tomorrow", "Two weeks", "Next month", "Forever", ...), from its admin menu; the topic gets its state back after the scenario.

```gherkin
When I pin the topic until "Next month"
When I pin the topic until "Two weeks"
When we pin the topic until "Tomorrow"
When I pin the topic until "Forever"
When I pin the topic until "Next month"
```

Pattern: `/^(?:I|we) pin the topic until "([^"]*)"$/`

### When I pin the topic globally until "Two weeks"

Pin the topic on screen globally (at the top of every topic list) until a time the pin dialog offers; the topic gets its state back after the scenario.

```gherkin
When I pin the topic globally until "Two weeks"
When I pin the topic globally until "Tomorrow"
When we pin the topic globally until "Next month"
When I pin the topic globally until "Forever"
When I pin the topic globally until "Two weeks"
```

Pattern: `/^(?:I|we) pin the topic globally until "([^"]*)"$/`

### When I unpin the topic

Unpin the topic on screen ("Un-Pin Topic…" of its admin menu, then the pin dialog's "Un-Pin Topic"); the topic gets its state back after the scenario.

```gherkin
When I unpin the topic
When we unpin the topic
When I unpin the topic
When I unpin the topic
When I unpin the topic
```

Pattern: `/^(?:I|we) unpin the topic$/`

### When I try to pin the topic without a time

Try to pin the topic on screen without choosing until when, for the pin dialog's refusal; the next step reads it, and the dialog is closed after it.

```gherkin
When I try to pin the topic without a time
When we try to pin the topic without a time
When I try to pin the topic without a time
And I try to pin the topic without a time
When I try to pin the topic without a time
```

Pattern: `/^(?:I|we) try to pin the topic without a time$/`

### Then the pin dialog should show the error "A date is required to pin this topic."

The pin dialog shows a refusal; the dialog is closed after the check.

```gherkin
Then the pin dialog should show the error "A date is required to pin this topic."
Then the pin dialog should show the error "A date is required"
Then the pin dialog should show the error "Pin until: A date is required to pin this topic."
Then the pin dialog should show the error "required to pin this topic"
Then the pin dialog should show the error "A date is required to pin this topic."
```

Pattern: `/^the pin dialog should show the error "([^"]*)"$/`

### When I unlist the topic

Unlist the topic on screen (it leaves the topic lists; its address still works), or list it again, from its admin menu; the topic gets its state back after the scenario.

```gherkin
When I unlist the topic
When I list the topic again
When we unlist the topic
When I unlist the topic
When I list the topic again
```

Pattern: `/^(?:I|we) (unlist the topic|list the topic again)$/`

### Then the topic should be closed

The state of the topic on screen, as the forum keeps it; the title's status icon is checked too where the forum draws it at once (closed, unlisted).

```gherkin
Then the topic should be closed
Then the topic should be open
Then the topic should be pinned
Then the topic should not be pinned
Then the topic should be unlisted
```

Pattern: `/^the topic should (be closed|be open|be pinned|not be pinned|be unlisted|be listed)$/`

### Then the topic should show the action "Closed"

The topic on screen shows the note of a moderator's action ("Closed", "Opened", "Pinned", "Unpinned", "Unlisted", "Listed").

```gherkin
Then the topic should show the action "Closed"
Then the topic should show the action "Opened"
Then the topic should show the action "Pinned"
Then the topic should show the action "Unlisted"
Then the topic should show the action "Listed"
```

Pattern: `/^the topic should show the action "([^"]*)"$/`

### Then I should not see the topic admin menu

The account the browser is logged in as sees no topic admin menu on the topic on screen (a member, a new user, a visitor).

```gherkin
Then I should not see the topic admin menu
Then we should not see the topic admin menu
And I should not see the topic admin menu
But I should not see the topic admin menu
Then I should not see the topic admin menu
```

Pattern: `/^(?:I|we) should not see the topic admin menu$/`

### When I go to the review queue

Open the review queue (the pending items, the newest first).

```gherkin
When I go to the review queue
When we go to the review queue
And I go to the review queue
When I go to the review queue
When I go to the review queue
```

Pattern: `/^(?:I|we) go to the review queue$/`

### Then the review queue should list the flagged post "A reply the member flags as off-topic."

The review queue on screen lists (or does not list) a flagged post by a text of the post, as pending.

```gherkin
Then the review queue should list the flagged post "A reply the member flags as off-topic."
Then the review queue should list the flagged post "flags as off-topic"
Then the review queue should not list the flagged post "A reply the member flags as off-topic."
Then the review queue should list the flagged post "A post flagged by the suite"
Then the review queue should not list the flagged post "A post flagged by the suite"
```

Pattern: `/^the review queue should (not )?list the flagged post "([^"]*)"$/`

### When I answer "Keep post" to the flagged post "A reply the member flags as off-topic."

Decide on a flagged post of the review queue on screen with one of the queue's answers ("Keep post", "Do nothing", "Hide post", ...), by a text of the post; the step waits for the forum's answer.

```gherkin
When I answer "Keep post" to the flagged post "A reply the member flags as off-topic."
When I answer "Do nothing" to the flagged post "A post flagged by the suite"
When we answer "Keep post" to the flagged post "flags as off-topic"
When I answer "Hide post" to the flagged post "A post flagged by the suite"
When I answer "Keep post" to the flagged post "A post flagged by the suite"
```

Pattern: `/^(?:I|we) answer "([^"]*)" to the flagged post "([^"]*)"$/`

### When I open the notifications menu

Open the notifications menu of the header (the avatar), on one of its tabs when given ("Replies", "Likes", "Personal messages", "Bookmarks", "Other notifications").

```gherkin
When I open the notifications menu
When I open the "Personal messages" tab of the notifications menu
When I open the "Replies" tab of the notifications menu
When we open the notifications menu
When I open the "Likes" tab of the notifications menu
```

Pattern: `/^(?:I|we) open the (?:"([^"]*)" tab of the )?notifications menu$/`

### Then the notifications menu should list "moderator A topic with a mention in it"

The open notifications menu lists a notification: the account that acted and the topic, as the menu reads ("moderator A topic the suite reads today"), of a kind when given (as the forum names it: "mentioned", "new reply", "new personal message", "liked").

```gherkin
Then the notifications menu should list "moderator A topic with a mention in it"
Then the notifications menu should list a "mentioned" notification for "A topic with a mention in it"
Then the notifications menu should list a "new reply" notification for "A topic the suite reads today"
Then the notifications menu should list a "new personal message" notification for "A message the member reads today"
Then the notifications menu should list "administrator Your account on the test forum"
```

Pattern: `/^the notifications menu should list (?:"([^"]*)"|a "([^"]*)" notification for "([^"]*)")$/`

### When I open the notification "A topic with a mention in it"

Open a notification of the open notifications menu by its text (the topic's title); the forum opens the topic at the post it is about.

```gherkin
When I open the notification "A topic with a mention in it"
When I open the notification "A message the member reads today"
When we open the notification "A topic the suite reads today"
When I open the notification "Your account on the test forum"
When I open the notification "moderator A topic with a mention in it"
```

Pattern: `/^(?:I|we) open the notification "([^"]*)"$/`

### Then the avatar should show "1 new message notification"

The avatar of the header shows the count of new notifications: its badge's own words ("2 new message notifications"), or none.

```gherkin
Then the avatar should show "1 new message notification"
Then the avatar should show "2 new message notifications"
Then the avatar should show no new notification
Then the avatar should show "new message notification"
Then the avatar should show "unread notification"
```

Pattern: `/^the avatar should show (?:"([^"]*)"|no new notification)$/`

### When I open the profile of "member"

Open the profile of an account (its summary), by a handle of the users registry or a username.

```gherkin
When I open the profile of "member"
When I open the profile of "moderator"
When we open the profile of "administrator"
When I open the profile of "newuser"
When I open the profile of "member"
```

Pattern: `/^(?:I|we) open the profile of "([^"]*)"$/`

### Then the profile should show the name "Member Webship"

The profile on screen shows the account's username or full name.

```gherkin
Then the profile should show the name "Member Webship"
Then the profile should show the username "member"
Then the profile should show the name "Moderator Webship"
Then the profile should show the username "moderator"
Then the profile should show the name "New User Webship"
```

Pattern: `/^the profile should show the (name|username) "([^"]*)"$/`

### Then the profile should show "Amman test office"

The profile on screen shows a text in its details or statistics (the location, "read time", a title); its header is expanded first when it is folded, as a person does to read the location.

```gherkin
Then the profile should show "Amman test office"
Then the profile should show "read time"
Then the profile should show "posts created"
Then the profile should show "days visited"
Then the profile should show "Moderator"
```

Pattern: `/^the profile should show "([^"]*)"$/`

### When I go to my "Profile" preferences

Open a page of the preferences of the account the browser is logged in as ("Account", "Profile", "Emails", "Notifications", "Tracking", "Interface").

```gherkin
When I go to my "Profile" preferences
When I go to my "Interface" preferences
When I go to my "Notifications" preferences
When we go to my "Account" preferences
When I go to my "Emails" preferences
```

Pattern: `/^(?:I|we) go to my "([^"]*)" preferences$/`

### When I set the preference "Location" to "Amman test office"

Change a preference of the page on screen by its label (a text field, or a box to tick: "yes" / "no"); "When I save my preferences" saves it. The value it had is put back after the scenario.

```gherkin
When I set the preference "Location" to "Amman test office"
When I set the preference "Web Site" to "https://example.com"
When I set the preference "About me" to "I test the forum with the suite."
When we set the preference "Location" to "A test office"
When I set the preference "Hide my public profile" to "no"
```

Pattern: `/^(?:I|we) set the preference "([^"]*)" to "([^"]*)"$/`

### When I save my preferences

Save the preferences page on screen ("Save Changes"); the step waits for the forum's answer and its "Saved!".

```gherkin
When I save my preferences
When we save my preferences
And I save my preferences
When I save my preferences
When I save my preferences
```

Pattern: `/^(?:I|we) save my preferences$/`

### Then the preference "Location" should be "Amman test office"

A preference of the page on screen has a value (a text field), or is ticked ("yes" / "no").

```gherkin
Then the preference "Location" should be "Amman test office"
Then the preference "Web Site" should be "https://example.com"
Then the preference "About me" should be "I test the forum with the suite."
Then the preference "Location" should be ""
Then the preference "Hide my public profile" should be "no"
```

Pattern: `/^the preference "([^"]*)" should be "([^"]*)"$/`

### When I search for "backups"

Search with the quick search: the search field of the welcome banner on a topic list, or the header's search button elsewhere; the words are typed and Enter pressed, and the step waits for the forum's results.

```gherkin
When I search for "backups"
When I search for "keyboard shortcuts"
When we search for "laptop"
When I search for "zeppelin"
When I search for "nothing matches these words"
```

Pattern: `/^(?:I|we) search for "([^"]*)"$/`

### Then the quick search should show "Where are the nightly backups kept"

The quick search's results show (or do not show) a topic by its title.

```gherkin
Then the quick search should show "Where are the nightly backups kept"
Then the quick search should show "Favourite keyboard shortcuts of the team"
Then the quick search should not show "How to install the product on a laptop"
Then the quick search should show "A topic for the search to find"
Then the quick search should not show "Where are the nightly backups kept"
```

Pattern: `/^the quick search should (not )?show "([^"]*)"$/`

### When I search the full page for "backups"

Search on the full search page for some words (its own field and its Search button); the step waits for the forum's results.

```gherkin
When I search the full page for "backups"
When I search the full page for "keyboard"
When I search the full page for "nothing matches these words"
When we search the full page for "laptop"
When I search the full page for "zeppelin"
```

Pattern: `/^(?:I|we) search the full page for "([^"]*)"$/`

### When I filter the search by the category "Support"

Narrow the full-page search with one of its advanced filters, then search again: a category ("Categorized"), a tag ("Tagged"), an author ("Posted by", a handle of the users registry or a username).

```gherkin
When I filter the search by the category "Support"
When I filter the search by the tag "howto"
When I filter the search by the author "member"
When we filter the search by the category "Off-topic"
When I filter the search by the author "moderator"
```

Pattern: `/^(?:I|we) filter the search by the (category|tag|author) "([^"]*)"$/`

### Then the search should find 1 result

The full-page search found a number of results, as its count reads.

```gherkin
Then the search should find 1 result
Then the search should find 2 results
Then the search should find no results
Then the search should find one result
Then the search should find 3 results
```

Pattern: `/^the search should find (\w+) results?$/`

### Then the search results should show "Where are the nightly backups kept"

The full-page search's results show (or do not show) a topic by its title.

```gherkin
Then the search results should show "Where are the nightly backups kept"
Then the search results should show "Favourite keyboard shortcuts of the team"
Then the search results should not show "How to install the product on a laptop"
Then the search results should show "A topic for the search to find"
Then the search results should not show "Ideas for the next community meetup"
```

Pattern: `/^the search results should (not )?show "([^"]*)"$/`

### Then the search field should read "backups #support"

The field of the full search page holds the words and the filters it searches for (a filter chosen in the advanced filters adds its term: "#support", "tags:howto", "@member").

```gherkin
Then the search field should read "backups #support"
Then the search field should read "keyboard @member"
Then the search field should read "laptop tags:howto"
Then the search field should read "backups"
Then the search field should read "backups #support @member"
```

Pattern: `/^the search field should read "([^"]*)"$/`

### Given I am a logged in user with the "member" user

Log in as an account of the users registry (worldParameters.users), then open the forum's home page. An account that logged in earlier in the run gets its session back; otherwise it logs in through the forum's own session endpoint, the request the login form sends.

```gherkin
Given I am a logged in user with the "member" user
Given I am a logged in user with the "moderator" user
Given I am a logged in user with the "administrator" user
Given I am a logged in user with the "newuser" user
Given we are a logged in user with the "member" user
```

Pattern: `/^(?:I am|we are) a logged in user with the "([^"]*)" user$/`

### Given I am not logged in

Make the browser a visitor of the forum: its session cookies are dropped (the account's session on the server lives on for a later scenario), then the home page opens.

```gherkin
Given I am not logged in
Given we are not logged in
When I am not logged in
Given I am not logged in
Given I am not logged in
```

Pattern: `/^(?:I am|we are) not logged in$/`

### When I log in as "member" with the login form

Log in through the forum's login page as an account of the users registry, with its username and password, as a person does.

```gherkin
When I log in as "member" with the login form
When I log in as "moderator" with the login form
When I log in as "administrator" with the login form
When I log in as "newuser" with the login form
When we log in as "member" with the login form
```

Pattern: `/^(?:I|we) log in as "([^"]*)" with the login form$/`

### When I log in with the username "member" and the password "Wrong-password-1"

Fill the login form in with a username (or email) and a password, and send it, for a login the forum must refuse. Nothing is remembered.

```gherkin
When I log in with the username "member" and the password "Wrong-password-1"
When I log in with the username "nobody" and the password "Some-password-1"
When I log in with the username "member@example.com" and the password "Wrong-password-1"
When I log in with the username "" and the password ""
When we log in with the username "moderator" and the password "Not-the-password-9"
```

Pattern: `/^(?:I|we) log in with the username "([^"]*)" and the password "([^"]*)"$/`

### Then the login should be refused with "Incorrect username, email or password"

The login page shows the forum's refusal, with its message.

```gherkin
Then the login should be refused with "Incorrect username, email or password"
Then the login should be refused with "Incorrect username"
Then the login should be refused with "Incorrect username, email or password"
Then the login should be refused with "email or password"
Then the login should be refused with "Please enter your email or username"
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

### When I log out

Log out through the user menu: the avatar, the "Profile" tab, "Log Out". The forum ends the session and reloads its home page.

```gherkin
When I log out
When we log out
And I log out
When I log out
When I log out
```

Pattern: `/^(?:I|we) log out$/`

### Then I should be logged in

The forum knows the browser as a logged-in account (any, or the one of a handle of the users registry), and the header shows its avatar button.

```gherkin
Then I should be logged in
Then I should be logged in as "member"
Then I should be logged in as "moderator"
Then we should be logged in as "administrator"
Then I should be logged in as "newuser"
```

Pattern: `/^(?:I|we) should be logged in(?: as "([^"]*)")?$/`

### Then I should not be logged in

The browser is a visitor: the forum knows no account, and the header offers "Log In".

```gherkin
Then I should not be logged in
Then we should not be logged in
And I should not be logged in
But I should not be logged in
Then I should not be logged in
```

Pattern: `/^(?:I|we) should not be logged in$/`

### Then I should be on the login page

The page on screen is the forum's login page.

```gherkin
Then I should be on the login page
Then we should be on the login page
And I should be on the login page
But I should be on the login page
Then I should be on the login page
```

Pattern: `/^(?:I|we) should be on the login page$/`

### When I open the topic "How to install the product on a laptop"

Open a topic (or a message) by its title, at the address the forum gives it, found through the forum's own search.

```gherkin
When I open the topic "How to install the product on a laptop"
When I open the topic "Where are the nightly backups kept"
When I open the topic "A topic the suite reads today"
When I open the topic "A message the member reads today"
Given I open the topic "Favourite keyboard shortcuts of the team"
```

Pattern: `/^(?:I|we) open the topic "([^"]*)"$/`

### Then I should be reading the topic "How to install the product on a laptop"

The page on screen is a topic with this title.

```gherkin
Then I should be reading the topic "How to install the product on a laptop"
Then I should be reading the topic "A topic the suite reads today"
Then we should be reading the topic "Where are the nightly backups kept"
Then I should be reading the topic "A message the member reads today"
Then I should be reading the topic "A topic the member writes today"
```

Pattern: `/^(?:I|we) should be reading the topic "([^"]*)"$/`

### When I read the topic

Read the topic on screen to its last post, the way the forum counts reading: the posts are brought into the window and the step waits until the forum has taken the reading time of the account (its own POST /topics/timings). From then the topic is no longer new for the account, and a later reply makes it unread.

```gherkin
When I read the topic
When we read the topic
When I read the topic
When I read the topic
When I read the topic
```

Pattern: `/^(?:I|we) read the topic$/`

### When I set the notifications of the topic to "Tracking"

Set how the forum tells the account about the topic on screen, with the topic's notifications button: "Watching" (every reply), "Tracking" (a count of new replies: a reply makes the topic unread), "Normal", "Muted".

```gherkin
When I set the notifications of the topic to "Tracking"
When I set the notifications of the topic to "Watching"
When I set the notifications of the topic to "Normal"
When we set the notifications of the topic to "Muted"
When I set the notifications of the topic to "Tracking"
```

Pattern: `/^(?:I|we) set the notifications of the topic to "([^"]*)"$/`

### Then the notifications of the topic should be "Tracking"

The notification level of the topic on screen, as its button reads.

```gherkin
Then the notifications of the topic should be "Tracking"
Then the notifications of the topic should be "Watching"
Then the notifications of the topic should be "Normal"
Then the notifications of the topic should be "Muted"
Then the notifications of the topic should be "Watching"
```

Pattern: `/^the notifications of the topic should be "([^"]*)"$/`

### Then the topic should have 3 posts

The number of posts of the topic on screen (the first post and the replies, the small notes of a moderator's action left out).

```gherkin
Then the topic should have 3 posts
Then the topic should have 1 post
Then the topic should have two posts
Then the topic should have 4 posts
Then the topic should have 2 posts
```

Pattern: `/^the topic should have (\w+) posts?$/`

### Then post 1 should be by "member"

Who wrote a post of the topic on screen, by its number.

```gherkin
Then post 1 should be by "member"
Then post 2 should be by "moderator"
Then post 3 should be by "administrator"
Then the last post should be by "member"
Then post 2 should be by "member"
```

Pattern: `/^(?:post (\d+)|the last post) should be by "([^"]*)"$/`

### Then post 1 should read "Which keyboard shortcuts do you use every day?"

The text of a post of the topic on screen contains a text.

```gherkin
Then post 1 should read "Which keyboard shortcuts do you use every day?"
Then post 2 should read "The question mark opens the list"
Then the last post should read "A reply written by the suite."
Then post 3 should read "opens the reply composer"
Then the last post should read "bold words"
```

Pattern: `/^(?:post (\d+)|the last post) should read "([^"]*)"$/`

### When I reply to the topic with "A reply written by the suite for this scenario."

Reply to the topic on screen, or to one of its posts, with a text: the composer opens, the text is written in it, the reply is sent, and the step waits until the forum shows it in the topic. It is deleted after the scenario.

```gherkin
When I reply to the topic with "A reply written by the suite for this scenario."
When I reply to post 2 with "A reply to the moderator, written by the suite."
When we reply to the topic with "Thanks, this answers my question about the backups."
When I reply to post 1 with "A reply to the first post of the topic, by the suite."
When I reply to the topic with "Hello @moderator, the suite mentions you in this reply."
```

Pattern: `/^(?:I|we) reply to (?:the topic|post (\d+)) with "([^"]*)"$/`

### When I quote post 2 in a reply

Quote a post of the topic on screen in a new reply, the way the forum does it: the post's text is selected and its "Quote" button pressed; the composer opens with the quotation in it. The step selects the first paragraph of the post. The forum takes out of a reply a quotation of the whole post just above it (the site setting "remove full quote"), a moment after the reply is posted.

```gherkin
When I quote post 2 in a reply
When I quote post 1 in a reply
When we quote post 3 in a reply
When I quote post 2 in a reply
When I quote post 1 in a reply
```

Pattern: `/^(?:I|we) quote post (\d+) in a reply$/`

### Then the last post should quote "moderator"

A post of the topic on screen quotes a post of an account (the forum's quotation box, with the name of the quoted account).

```gherkin
Then the last post should quote "moderator"
Then post 3 should quote "member"
Then the last post should quote "administrator"
Then post 2 should quote "member"
Then the last post should quote "member"
```

Pattern: `/^(?:post (\d+)|the last post) should quote "([^"]*)"$/`

### When I like post 2

Like a post of the topic on screen, or take the like back; the step waits for the forum's answer. A like is taken back after the scenario.

```gherkin
When I like post 2
When I remove my like from post 2
When we like post 3
When I like post 1
When I remove my like from post 3
```

Pattern: `/^(?:I|we) (like|remove my like from) post (\d+)$/`

### Then post 2 should have 1 like

The number of likes a post of the topic on screen shows, and whether the account liked it.

```gherkin
Then post 2 should have 1 like
Then post 1 should have 4 likes
Then post 2 should have no likes
Then post 2 should be liked by me
Then post 3 should not be liked by me
```

Pattern: `/^post (\d+) should (?:have (\w+) likes?|(be|not be) liked by me)$/`

### When I bookmark post 1

Bookmark a post of the topic on screen (the forum makes the bookmark at once and offers a reminder, which the step leaves alone), or delete its bookmark. A bookmark is deleted after the scenario.

```gherkin
When I bookmark post 1
When I delete the bookmark of post 1
When we bookmark post 2
When I bookmark post 3
When I delete the bookmark of post 2
```

Pattern: `/^(?:I|we) (bookmark|delete the bookmark of) post (\d+)$/`

### Then post 1 should be bookmarked

Whether a post of the topic on screen is bookmarked by the account.

```gherkin
Then post 1 should be bookmarked
Then post 1 should not be bookmarked
Then post 2 should be bookmarked
Then post 3 should not be bookmarked
Then post 2 should not be bookmarked
```

Pattern: `/^post (\d+) should (not )?be bookmarked$/`

### When I flag post 2 as "It's Off-Topic"

Flag a post of the topic on screen for the moderators, with one of the forum's reasons ("It's Off-Topic", "It's Inappropriate", "It's Spam", "Something Else" needs a message and is not covered).

```gherkin
When I flag post 2 as "It's Off-Topic"
When I flag post 1 as "It's Inappropriate"
When I flag post 2 as "It's Spam"
When we flag post 3 as "It's Off-Topic"
When I flag post 1 as "It's Off-Topic"
```

Pattern: `/^(?:I|we) flag post (\d+) as "([^"]*)"$/`

### Then post 2 should show "You flagged this as off-topic"

A post of the topic on screen says the account flagged it ("You flagged this as off-topic").

```gherkin
Then post 2 should show "You flagged this as off-topic"
Then post 1 should show "You flagged this as inappropriate"
Then post 2 should show "You flagged this as spam"
Then post 3 should show "You flagged this"
Then post 2 should show "flagged this as off-topic"
```

Pattern: `/^post (\d+) should show "([^"]*)"$/`
