# @webship-js/bbpress-steps

> Source: @webship-js/bbpress-steps 2.0.3 (npm, MIT), https://github.com/webship/bbpress-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then the topics list should include "Welcome to the forums"
- Then the topic "The spring meetup is over" should be closed in the topics list
- When I close the topic "Webship test topic" from the topics list
- When I restore the topic "Webship test topic" from the topics trash
- When I turn the forum feature "Favorites" off
- Then the forum feature "Favorites" should be on
- When I run the forum repair tool "Recount topics in each forum"
- Then the users screen should show the forum role "Moderator" for "moderator"
- When I change the forum role of "spectator" to "Participant"
- Given there is no topic "Webship test topic"
- Given there is a topic "Webship test topic" in "General discussion" by "participant"
- Given there is a topic "Webship test topic" in "General discussion" by "participant" with:
- Given "moderator" replied to the topic "Webship test topic" with "Webship test reply of the moderator."
- Given I am on the forum index
- Then the forum index should list the forum "Showcase"
- Then the forum "Showcase" should have 16 topics in the list
- Then the forum "Archive" should be closed in the list
- When I open the forum "General discussion"
- Then I should be in the forum "General discussion"
- Then the forum should list the topic "Welcome to the forums"
- Then the topic "Welcome to the forums" should be sticky in the list
- Then the topic "Welcome to the forums" should have 2 replies in the list
- Then the forum should have 4 topics
- Then the first topic of the forum should be "Forum rules"
- When I go to page 2
- Then I should be on page 2
- Then the forum breadcrumbs should be "Home", "Forums" and "Showcase"
- Then the forums should say "You must be logged in to reply to this topic."
- Then I should be able to start a topic
- Then I should not be allowed to open "/forums/forum/staff-room/"
- Then a forum notification with the subject "Webship test topic" should be sent to "participant"
- Then no forum notification should be sent to "moderator"
- Then the forum notification with the subject "Webship test topic" to "participant" should contain "moderator wrote:"
- When I close the topic
- When I stick the topic to the front
- When I delete the topic permanently
- When I merge the topic into "Webship test topic"
- When I split the topic from post 3 into "Webship test split"
- When I move the topic to "Help and support"
- When I unapprove the last post
- When I delete the last post permanently
- Then the last post should be pending
- When I move the last post to a new topic "Webship test: moved reply"
- When I show the hidden posts
- Then I should see the moderator tools
- When I subscribe to the topic
- When I favorite the topic
- Then the topic should be subscribed to
- Then my favorites should list "Welcome to the forums"
- When I remove "Welcome to the forums" from my favorites
- Given I have no favorites
- When I open the forum profile of "participant"
- When I open "Topics Started" in the forum profile
- Then the forum profile should offer the page "Subscriptions"
- Then the forum profile should show "Forum Role: Participant"
- Then the forum role of "moderator" should be "Moderator"
- When I save my forum profile
- When I search the forums for "marigolds"
- Then the search should find 2 matches
- Then the search results should show "A community garden in spring"
- Then the search result "A community garden in spring" should be a topic in "General discussion"
- When I open the search result "A community garden in spring"
- When I open the topic tag "spring"
- When I open the forum view "Most popular topics"
- When I open the topic "Welcome to the forums" in "General discussion"
- Then I should be reading the topic "Welcome to the forums"
- Then the topic should have 3 posts
- Then post 1 should be by "keymaster"
- Then the author of post 1 should be a "Keymaster"
- Then post 1 should read "Say hello and tell us what you are working on."
- Then the last post should show "bold words" in bold
- Then the edit log of post 1 should show "Reason: Clearer title"
- Then the topic should be closed
- Then the topic should be tagged "welcome"
- When I start a new topic in "General discussion"
- When I write the topic title "Webship test topic"
- When I write "Webship test: the first post of the topic." in the editor
- When I add "bold words" to the editor with the "b" button
- Then the editor should contain "Webship test: the first post of the topic."
- When I tag the topic with "webship, test"
- When I choose the topic type "Sticky"
- When I give the edit reason "Clearer title"
- When I submit the post
- Then the editor should show the error "Your topic needs a title."
- When I reply to the topic with "Webship test reply."
- When I edit post 1
- Then post 1 should offer the link "Edit"

Cucumber step definitions for forums on WordPress with bbPress, a plugin for webship-js (Playwright and Cucumber): the forum index, a forum and its topics, a topic and its posts, the topic and reply forms (tags, formatting, an edit with its reason), subscriptions and favorites, the forum profile, the forum search, topic tags and views, moderation (close, stick, approve, spam, trash, merge, split, move), what each forum role may do, the forums' administration screens and settings, and the notification e-mails. It brings @webship-js/wordpress-steps along for the login and the administration area.

- Install: `npm install --save-dev @webship-js/bbpress-steps`
- npm: https://www.npmjs.com/package/@webship-js/bbpress-steps
- Source: https://github.com/webship/bbpress-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions
- Load it: add `'node_modules/@webship-js/bbpress-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (87)

### Then the topics list should include "Welcome to the forums"

Assert the forums, topics or replies list of the administration has (or has not) an item, by its title; the step opens the list, searched for the title, with every item that is not in the trash.

```gherkin
Then the topics list should include "Welcome to the forums"
And the forums list should include "General discussion"
Then the topics list should not include "Webship test topic"
Then the replies list should include "Reply To: Welcome to the forums"
And the forums list should not include "Webship test forum"
```

Pattern: `/^the (forums|topics|replies) list should( not)* include "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-the-topics-list-should-include

### Then the topic "The spring meetup is over" should be closed in the topics list

Assert the state of a topic or a forum in its list of the administration: open, closed, sticky (a topic), pending, spam, or in the trash.

```gherkin
Then the topic "The spring meetup is over" should be closed in the topics list
And the topic "Welcome to the forums" should be sticky in the topics list
Then the forum "Archive" should be closed in the forums list
Then the topic "Webship test topic" should be in the trash in the topics list
And the topic "A community garden in spring" should not be closed in the topics list
```

Pattern: `/^the (topic|forum) "([^"]*)" should( not)* be (open|closed|sticky|pending|spam|in the trash) in the (?:topics|forums) list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-the-topic-should-be-closed-in-the-topics-list

### When I close the topic "Webship test topic" from the topics list

Follow an action of a row of the topics or forums list of the administration: close or open, stick or unstick a topic, unapprove or approve it, mark it as spam or not, move it to the trash. The step waits for the list and its notice.

```gherkin
When I close the topic "Webship test topic" from the topics list
And I open the topic "Webship test topic" from the topics list
When I stick the topic "Webship test topic" from the topics list
When we trash the topic "Webship test topic" from the topics list
And I close the forum "Showcase" from the forums list
When I open the forum "Showcase" from the forums list
```

Pattern: `/^(I |we )*(close|open|stick|unstick|unapprove|approve|spam|unspam|trash) the (topic|forum) "([^"]*)" from the (?:topics|forums) list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-close-the-topic-from-the-topics-list

### When I restore the topic "Webship test topic" from the topics trash

Restore a topic from the trash of the topics list, or delete it there for good.

```gherkin
When I restore the topic "Webship test topic" from the topics trash
And I delete the topic "Webship test topic" from the topics trash
When we restore the topic "Webship test question" from the topics trash
When we delete the topic "Webship test question" from the topics trash
And I restore the topic "Webship test announcement" from the topics trash
```

Pattern: `/^(I |we )*(restore|delete) the topic "([^"]*)" from the topics trash$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-restore-the-topic-from-the-topics-trash

### When I turn the forum feature "Favorites" off

Turn a feature of the forums on or off on their settings screen, by the name of its row (Favorites, Subscriptions, Topic tags, Search, Revisions, Reply Threading, Anonymous, Flooding, Editing, …), without saving. Follow it with "I save the settings".

```gherkin
When I turn the forum feature "Favorites" off
And I turn the forum feature "Favorites" on
When we turn the forum feature "Subscriptions" off
When I turn the forum feature "Search" off
And we turn the forum feature "Topic tags" on
```

Pattern: `/^(I |we )*turn the forum feature "([^"]*)" (on|off)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-turn-the-forum-feature-off

### Then the forum feature "Favorites" should be on

Assert a feature of the forums is on (or off) on their settings screen, by the name of its row.

```gherkin
Then the forum feature "Favorites" should be on
And the forum feature "Anonymous" should be off
Then the forum feature "Subscriptions" should be on
Then the forum feature "Search" should be on
And the forum feature "Reply Threading" should be off
```

Pattern: `/^the forum feature "([^"]*)" should be (on|off)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-the-forum-feature-should-be-on

### When I run the forum repair tool "Recount topics in each forum"

Run a repair tool of the forums by its name on the tools screen, and wait for its answer ("… Complete!").

```gherkin
When I run the forum repair tool "Recount topics in each forum"
And I run the forum repair tool "Recount replies in each topic"
When we run the forum repair tool "Recalculate last activity in each topic and forum"
When I run the forum repair tool "Recount topics for each user"
And we run the forum repair tool "Recalculate private and hidden forums"
```

Pattern: `/^(I |we )*run the forum repair tool "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-run-the-forum-repair-tool

### Then the users screen should show the forum role "Moderator" for "moderator"

Assert the forum role the users screen of the administration shows for an account (a handle of the users registry, or a login name), in its "Forum Role" column.

```gherkin
Then the users screen should show the forum role "Moderator" for "moderator"
And the users screen should show the forum role "Keymaster" for "admin"
Then the users screen should show the forum role "Blocked" for "blocked"
Then the users screen should show the forum role "Spectator" for "spectator"
And the users screen should show the forum role "Participant" for "participant"
```

Pattern: `/^the users screen should show the forum role "([^"]*)" for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-the-users-screen-should-show-the-forum-role-for

### When I change the forum role of "spectator" to "Participant"

Change the forum role of an account on the users screen of the administration, with "Change forum role to…". Put it back in the same scenario: accounts are configuration.

```gherkin
When I change the forum role of "spectator" to "Participant"
And I change the forum role of "spectator" to "Spectator"
When we change the forum role of "participant" to "Moderator"
When I change the forum role of "participant" to "Participant"
And we change the forum role of "blocked" to "Blocked"
```

Pattern: `/^(I |we )*change the forum role of "([^"]*)" to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-change-the-forum-role-of-to

### Given there is no topic "Webship test topic"

Make sure the forums have no topic of a title, whatever state it is in: each goes to the trash and is deleted for good, with its replies. The account `worldParameters.forums.moderator` names does it in the administration; the scenario's own session stays.

```gherkin
Given there is no topic "Webship test topic"
And there is no topic "Webship test question"
Given there is no topic "Webship test split"
Then there is no topic "Webship test topic"
And there is no topic "Webship test: moved reply"
```

Pattern: `/^there is no topic "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/given-there-is-no-topic

### Given there is a topic "Webship test topic" in "General discussion" by "participant"

Make sure a forum has one topic of a title, posted by an account (a handle of the users registry) through the forum's own form: a topic an earlier run left under that title is removed first. The doc string is the text of the topic; without one it gets a line that says it is test content.

```gherkin
Given there is a topic "Webship test topic" in "General discussion" by "participant"
And there is a topic "Webship test question" in "Help and support" by "participant"
Given there is a topic "Webship test announcement" in "General discussion" by "moderator"
Given there is a topic "Webship test destination" in "General discussion" by "moderator"
And there is a topic "Webship test members topic" in "Members lounge" by "participant"
```

Pattern: `/^there is a topic "([^"]*)" in "([^"]*)" by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/given-there-is-a-topic-in-by

### Given there is a topic "Webship test topic" in "General discussion" by "participant" with:

The same, with the text of the topic given as a doc string.

```gherkin
Given there is a topic "Webship test topic" in "General discussion" by "participant" with:
And there is a topic "Webship test question" in "Help and support" by "participant" with:
Given there is a topic "Webship test announcement" in "General discussion" by "moderator" with:
Given there is a topic "Webship test destination" in "General discussion" by "moderator" with:
And there is a topic "Webship test members topic" in "Members lounge" by "participant" with:
```

Pattern: `/^there is a topic "([^"]*)" in "([^"]*)" by "([^"]*)" with:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/given-there-is-a-topic-in-by-with

### Given "moderator" replied to the topic "Webship test topic" with "Webship test reply of the moderator."

Have an account (a handle of the users registry) reply to a topic through its own reply form: a topic a Given step of the scenario made, or any topic the account finds by its title.

```gherkin
Given "moderator" replied to the topic "Webship test topic" with "Webship test reply of the moderator."
And "participant" replied to the topic "Webship test topic" with "Webship test: thank you."
Given "keymaster" replied to the topic "Webship test question" with "Webship test: see the forum rules."
Given "moderator" replied to the topic "Webship test question" with "Webship test: open your profile."
And "participant" replied to the topic "Webship test announcement" with "Webship test: noted."
```

Pattern: `/^"([^"]*)" replied to the topic "([^"]*)" with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/given-replied-to-the-topic-with

### Given I am on the forum index

Open the forum index: the page that lists the forums of the site ("/forums/"; `worldParameters.forums.root` names another root).

```gherkin
Given I am on the forum index
When I go to the forum index
Given we are on the forum index
And I go to the forum index
When we go to the forum index
```

Pattern: `/^(?:(?:I am |we are )+on|(?:I |we )*go to) the forum index$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/given-i-am-on-the-forum-index

### Then the forum index should list the forum "Showcase"

Assert the forum index lists (or does not list) a forum by its name, as a row or as a subforum under one; with a category, under that category.

```gherkin
Then the forum index should list the forum "Showcase"
And the forum index should list the forum "General discussion" in the category "Community"
Then the forum index should not list the forum "Staff room"
And the forum index should not list the forum "Members lounge"
Then the forum index should list the forum "Help and support" in the category "Community"
```

Pattern: `/^the forum index should( not)* list the forum "([^"]*)"(?: in the category "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-the-forum-index-should-list-the-forum

### Then the forum "Showcase" should have 16 topics in the list

Assert a counter of a forum's row: its topics, or its posts (topics and replies together, the column the forums head "Posts").

```gherkin
Then the forum "Showcase" should have 16 topics in the list
And the forum "Showcase" should have 16 posts in the list
Then the forum "Archive" should have 1 topic in the list
And the forum "Archive" should have 2 posts in the list
Then the forum "Community" should have 7 topics in the list
```

Pattern: `/^the forum "([^"]*)" should have (\d+) (topics?|posts?) in the list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-the-forum-should-have-16-topics-in-the-list

### Then the forum "Archive" should be closed in the list

Assert a mark of a forum's row: a category, closed, private or hidden.

```gherkin
Then the forum "Archive" should be closed in the list
And the forum "Community" should be a category in the list
Then the forum "Members lounge" should be private in the list
And the forum "Staff room" should be hidden in the list
Then the forum "Showcase" should not be closed in the list
```

Pattern: `/^the forum "([^"]*)" should( not)* be (a category|closed|private|hidden) in the list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-the-forum-should-be-closed-in-the-list

### When I open the forum "General discussion"

Open a forum by its name, as a person does: from the page when it lists the forum, else from the forum index.

```gherkin
When I open the forum "General discussion"
And I open the forum "Showcase"
When we open the forum "Help and support"
When I open the forum "Members lounge"
And we open the forum "Archive"
```

Pattern: `/^(I |we )*open the forum "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-open-the-forum

### Then I should be in the forum "General discussion"

Assert the page is a forum, by its name.

```gherkin
Then I should be in the forum "General discussion"
And I should be in the forum "Showcase"
Then we should be in the forum "Help and support"
Then I should be in the forum "Members lounge"
And we should be in the forum "Archive"
```

Pattern: `/^(I |we )*should be in the forum "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-i-should-be-in-the-forum

### Then the forum should list the topic "Welcome to the forums"

Assert the list on the page has (or has not) a topic, by its title, or the forum a subforum, by its name. The list is the one of a forum, a topic tag, a view or a page of a profile.

```gherkin
Then the forum should list the topic "Welcome to the forums"
And the forum should not list the topic "Staff only: the moderation notes"
Then the forum should list the subforum "General discussion"
And the forum should list the topic "Forum rules"
Then the forum should not list the subforum "Showcase"
```

Pattern: `/^the forum should( not)* list the (topic|subforum) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-the-forum-should-list-the-topic

### Then the topic "Welcome to the forums" should be sticky in the list

Assert a mark of a topic in the list on the page: sticky (in its forum), super sticky (in every forum), closed, pending, spam or in the trash.

```gherkin
Then the topic "Welcome to the forums" should be sticky in the list
And the topic "Forum rules" should be super sticky in the list
Then the topic "The spring meetup is over" should be closed in the list
And the topic "A community garden in spring" should not be sticky in the list
Then the topic "A community garden in spring" should not be closed in the list
```

Pattern: `/^the topic "([^"]*)" should( not)* be (sticky|super sticky|closed|pending|spam|in the trash) in the list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-the-topic-should-be-sticky-in-the-list

### Then the topic "Welcome to the forums" should have 2 replies in the list

Assert what the row of a topic says: its replies (the "Posts" column counts the topic's own post too), its voices (the accounts that wrote in it), or who started it.

```gherkin
Then the topic "Welcome to the forums" should have 2 replies in the list
And the topic "Welcome to the forums" should have 3 voices in the list
Then the topic "Forum rules" should be by "keymaster" in the list
And the topic "Forum rules" should have 0 replies in the list
Then the topic "A community garden in spring" should have 1 reply in the list
```

Pattern: `/^the topic "([^"]*)" should (?:have (\d+) (repl(?:y|ies)|voices?)|be by "([^"]*)") in the list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-the-topic-should-have-2-replies-in-the-list

### Then the forum should have 4 topics

Assert how many topics the list of the page counts in all, over its pages ("Viewing 15 topics - 1 through 15 (of 17 total)").

```gherkin
Then the forum should have 4 topics
And the forum should have 17 topics
Then the forum should have 1 topic
Then the forum should have 0 topics
And the forum should have 3 topics
```

Pattern: `/^the forum should have (\d+) topics?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-the-forum-should-have-4-topics

### Then the first topic of the forum should be "Forum rules"

Assert which topic the list on the page shows first.

```gherkin
Then the first topic of the forum should be "Forum rules"
And the first topic of the forum should be "Welcome to the forums"
Then the first topic of the forum should be "Showcase entry 16"
Then the first topic of the forum should be "A long conversation"
And the first topic of the forum should be "The forums opened"
```

Pattern: `/^the first topic of the forum should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-the-first-topic-of-the-forum-should-be

### When I go to page 2

Go to a page of the list that is open (the topics of a forum, the posts of a topic, the search results), through the page links the forums print.

```gherkin
When I go to page 2
And I go to page 1
When we go to page 2
When I go to page 3
And we go to page 1
```

Pattern: `/^(I |we )*go to page (\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-go-to-page-2

### Then I should be on page 2

Assert which page of a list the browser shows.

```gherkin
Then I should be on page 2
And I should be on page 1
Then we should be on page 2
Then I should be on page 3
And we should be on page 1
```

Pattern: `/^(I |we )*should be on page (\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-i-should-be-on-page-2

### Then the forum breadcrumbs should be "Home", "Forums" and "Showcase"

Assert the breadcrumbs the forums print above a page, in order.

```gherkin
Then the forum breadcrumbs should be "Home", "Forums" and "Showcase"
And the forum breadcrumbs should be "Home" and "Forums"
Then the forum breadcrumbs should be "Home", "Forums", "Community" and "General discussion"
Then the forum breadcrumbs should be "Home", "Forums", "Community", "General discussion" and "Forum rules"
And the forum breadcrumbs should be "Home", "Forums" and "Topic Tag: spring"
```

Pattern: `/^the forum breadcrumbs should be ("[^"]*"(?:(?:, | and )"[^"]*")*)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-the-forum-breadcrumbs-should-be-and

### Then the forums should say "You must be logged in to reply to this topic."

Assert a notice of the forums on the page holds (or holds not) a text: what a forum or a topic says about itself ("This forum has 4 topics, …"), a refusal ("You must be logged in to reply to this topic."), a mark ("This topic is marked as spam."), an empty list.

```gherkin
Then the forums should say "You must be logged in to reply to this topic."
And the forums should say "This forum has 4 topics, 4 replies"
Then the forums should not say "You cannot reply to this topic."
And the forums should say "is closed to new replies"
Then the forums should say "Oh, bother! No topics were found here."
```

Pattern: `/^the forums should( not)* say "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-the-forums-should-say

### Then I should be able to start a topic

Assert the account may (or may not) start a topic or reply on the page: whether the forums print the form for it.

```gherkin
Then I should be able to start a topic
And I should not be able to reply
Then I should not be able to start a topic
And we should be able to reply
Then we should not be able to reply
```

Pattern: `/^(I |we )*should( not)* be able to (start a topic|reply)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-i-should-be-able-to-start-a-topic

### Then I should not be allowed to open "/forums/forum/staff-room/"

Assert the forums do not let the account open a page: the address answers "not found" or "forbidden", or sends the browser to the login page.

```gherkin
Then I should not be allowed to open "/forums/forum/staff-room/"
And I should not be allowed to open "/forums/forum/members-lounge/"
Then we should not be allowed to open "/forums/"
Then I should not be allowed to open "/wp-admin/edit.php?post_type=topic"
And I should not be allowed to open "/forums/topic/forum-rules/edit/"
```

Pattern: `/^(I |we )*should not be allowed to open "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-i-should-not-be-allowed-to-open

### Then a forum notification with the subject "Webship test topic" should be sent to "participant"

Assert the forums sent a notification whose subject holds a text to an account (a handle of the users registry, or an address) since the scenario began; the step waits for it to arrive.

```gherkin
Then a forum notification with the subject "Webship test topic" should be sent to "participant"
And a forum notification with the subject "[Help and support]" should be sent to "participant"
Then a forum notification with the subject "Webship test question" should be sent to "moderator"
Then a forum notification with the subject "[General discussion] Webship test topic" should be sent to "participant@example.com"
And a forum notification with the subject "Webship test" should be sent to "keymaster"
```

Pattern: `/^a forum notification with the subject "([^"]*)" should be sent to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-a-forum-notification-with-the-subject-should-be-sent-to

### Then no forum notification should be sent to "moderator"

Assert the forums sent no notification to an account since the scenario began. The forums send their mail in the request that takes a post, so the mail catcher is read at once.

```gherkin
Then no forum notification should be sent to "moderator"
And no forum notification should be sent to "participant"
Then no forum notification should be sent to "spectator"
Then no forum notification should be sent to "nobody@example.com"
But no forum notification should be sent to "keymaster"
```

Pattern: `/^no forum notification should be sent to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-no-forum-notification-should-be-sent-to

### Then the forum notification with the subject "Webship test topic" to "participant" should contain "moderator wrote:"

Assert a notification whose subject holds a text, to an account, holds a text in its body: who wrote, what, the link of the post.

```gherkin
Then the forum notification with the subject "Webship test topic" to "participant" should contain "moderator wrote:"
And the forum notification with the subject "Webship test topic" to "participant" should contain "Webship test reply"
Then the forum notification with the subject "[Help and support]" to "participant" should contain "Topic Link:"
Then the forum notification with the subject "Webship test topic" to "participant" should contain "Post Link:"
And the forum notification with the subject "Webship test" to "participant@example.com" should contain "You are receiving this email because you subscribed to a forum topic."
```

Pattern: `/^the forum notification with the subject "([^"]*)" to "([^"]*)" should contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-the-forum-notification-with-the-subject-to-should-contain

### When I close the topic

Follow a moderation link of the topic that is open: close or open it, stick or unstick it, unapprove or approve it, mark it as spam or not, put it in the trash or restore it. The step checks the topic took the state.

```gherkin
When I close the topic
And I open the topic
When I stick the topic
When we unapprove the topic
And I trash the topic
When I restore the topic
```

Pattern: `/^(I |we )*(close|open|stick|unstick|unapprove|approve|spam|unspam|trash|restore) the topic$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-close-the-topic

### When I stick the topic to the front

Stick the topic that is open to the front: on top of every forum (a super sticky topic).

```gherkin
When I stick the topic to the front
And I stick the topic to the front
When we stick the topic to the front
And we stick the topic to the front
When I stick the topic to the front of every forum
```

Pattern: `/^(I |we )*stick the topic to the front(?: of every forum)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-stick-the-topic-to-the-front

### When I delete the topic permanently

Delete the topic that is open for good, from the trash: the forums ask "are you sure", the step says yes, and the topic and its replies are gone.

```gherkin
When I delete the topic permanently
And I delete the topic permanently
When we delete the topic permanently
And we delete the topic permanently
When I delete the topic permanently
```

Pattern: `/^(I |we )*delete the topic permanently$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-delete-the-topic-permanently

### When I merge the topic into "Webship test topic"

Merge the topic that is open into another topic of the same forum: it becomes a reply there, with its replies; the browser lands on that topic.

```gherkin
When I merge the topic into "Webship test topic"
And I merge the topic into "A community garden in spring"
When we merge the topic into "Welcome to the forums"
When I merge the topic into "Webship test destination"
And we merge the topic into "Forum rules"
```

Pattern: `/^(I |we )*merge the topic into "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-merge-the-topic-into

### When I split the topic from post 3 into "Webship test split"

Split the topic that is open at a post of the page: that reply and every later one go to a new topic of the same forum with the title given; the browser lands on the new topic.

```gherkin
When I split the topic from post 3 into "Webship test split"
And I split the topic from post 2 into "Webship test: a new question"
When we split the topic from post 4 into "Webship test split"
When I split the topic from post 2 into "Webship test: off topic"
And we split the topic from post 3 into "Webship test: the second half"
```

Pattern: `/^(I |we )*split the topic from post (\d+) into "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-split-the-topic-from-post-3-into

### When I move the topic to "Help and support"

Move the topic that is open to another forum, through its edit form.

```gherkin
When I move the topic to "Help and support"
And I move the topic to "General discussion"
When we move the topic to "Showcase"
When I move the topic to "Staff room"
And we move the topic to "Members lounge"
```

Pattern: `/^(I |we )*move the topic to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-move-the-topic-to

### When I unapprove the last post

Follow a moderation link of a post of the page, by its number or the last one: unapprove or approve it, mark it as spam or not, put it in the trash or restore it. The step checks the post took the state.

```gherkin
When I unapprove the last post
And I approve the last post
When I spam post 2
When we unspam post 2
And I trash the last post
When I restore the last post
```

Pattern: `/^(I |we )*(unapprove|approve|spam|unspam|trash|restore) (?:post (\d+)|the last post)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-unapprove-the-last-post

### When I delete the last post permanently

Delete a post of the page for good, by its number or the last one: it goes to the trash first when it is not there, then the forums ask "are you sure" and the step says yes.

```gherkin
When I delete the last post permanently
And I delete post 2 permanently
When we delete the last post permanently
When I delete post 3 permanently
And we delete post 2 permanently
```

Pattern: `/^(I |we )*delete (?:post (\d+)|the last post) permanently$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-delete-the-last-post-permanently

### Then the last post should be pending

Assert the state of a post of the page as a moderator reads it: published, pending, spam, or in the trash.

```gherkin
Then the last post should be pending
And the last post should be published
Then post 2 should be spam
Then the last post should be in the trash
And post 2 should not be spam
```

Pattern: `/^(?:post (\d+)|the last post) should( not)* be (published|pending|spam|in the trash)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-the-last-post-should-be-pending

### When I move the last post to a new topic "Webship test: moved reply"

Move a reply of the page out of its topic, by its number or the last one: into a new topic of the same forum with the title given, or into another topic of that forum. The browser lands on the topic the reply went to.

```gherkin
When I move the last post to a new topic "Webship test: moved reply"
And I move post 2 to the topic "Webship test destination"
When we move post 3 to a new topic "Webship test: a question of its own"
When I move the last post to the topic "A community garden in spring"
And we move post 2 to a new topic "Webship test: split off"
```

Pattern: `/^(I |we )*move (?:post (\d+)|the last post) to (a new topic|the topic) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-move-the-last-post-to-a-new-topic

### When I show the hidden posts

Show what the forums hide from the members on the page that is open: the pending, spammed and trashed replies of a topic, or topics of a forum. A moderator reads "(+1 hidden)" in the line that describes the page, and follows it.

```gherkin
When I show the hidden posts
And I show the hidden topics
When we show the hidden posts
When we show the hidden topics
And I show the hidden posts
```

Pattern: `/^(I |we )*show the hidden (posts|topics)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-show-the-hidden-posts

### Then I should see the moderator tools

Assert the topic that is open offers (or does not offer) the account the moderator's tools: the links that close, stick, trash and merge it.

```gherkin
Then I should see the moderator tools
And I should not see the moderator tools
Then we should see the moderator tools
Then we should not see the moderator tools
But I should not see the moderator tools
```

Pattern: `/^(I |we )*should( not)* see the moderator tools$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-i-should-see-the-moderator-tools

### When I subscribe to the topic

Subscribe the account to the topic or the forum that is open, or end the subscription, with the link above it; nothing happens when it is that way already.

```gherkin
When I subscribe to the topic
And I unsubscribe from the topic
When we subscribe to the forum
When I unsubscribe from the forum
And we subscribe to the topic
```

Pattern: `/^(I |we )*(subscribe to|unsubscribe from) the (topic|forum)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-subscribe-to-the-topic

### When I favorite the topic

Mark the topic that is open as a favorite of the account, or take the mark away, with the link above it; nothing happens when it is that way already.

```gherkin
When I favorite the topic
And I unfavorite the topic
When we favorite the topic
When we unfavorite the topic
And I favorite the topic
```

Pattern: `/^(I |we )*(favorite|unfavorite) the topic$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-favorite-the-topic

### Then the topic should be subscribed to

Assert the topic or the forum that is open is (or is not) subscribed to by the account, or the topic a favorite of it: what the link above it says.

```gherkin
Then the topic should be subscribed to
And the topic should be a favorite
Then the forum should not be subscribed to
Then the topic should not be a favorite
And the forum should be subscribed to
```

Pattern: `/^the (topic|forum) should( not)* be (subscribed to|a favorite)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-the-topic-should-be-subscribed-to

### Then my favorites should list "Welcome to the forums"

Assert a list of the account's own forum profile has (or has not) a topic or a forum: its favorites, the topics or the forums it subscribed to, the topics it started, the topics it wrote in (engagements).

```gherkin
Then my favorites should list "Welcome to the forums"
And my subscribed topics should list "A community garden in spring"
Then my subscribed forums should list "Help and support"
Then my topics started should not list "Forum rules"
And my engagements should list "Welcome to the forums"
```

Pattern: `/^my (favorites|subscribed topics|subscribed forums|topics started|engagements) should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-my-favorites-should-list

### When I remove "Welcome to the forums" from my favorites

Remove a topic or a forum from a list of the account's own forum profile, with the `×` of its row: its favorites, its subscribed topics or forums.

```gherkin
When I remove "Welcome to the forums" from my favorites
And I remove "A community garden in spring" from my subscribed topics
When we remove "Help and support" from my subscribed forums
When I remove "Forum rules" from my favorites
And we remove "A long conversation" from my subscribed topics
```

Pattern: `/^(I |we )*remove "([^"]*)" from my (favorites|subscribed topics|subscribed forums)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-remove-from-my-favorites

### Given I have no favorites

Empty the account's favorites or subscriptions (topics and forums), so a scenario starts from none whatever an earlier run left.

```gherkin
Given I have no favorites
And I have no subscriptions
Given we have no favorites
Given we have no subscriptions
And I have no favorites
```

Pattern: `/^(I |we )*have no (favorites|subscriptions)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/given-i-have-no-favorites

### When I open the forum profile of "participant"

Open the forum profile of an account, by a handle of the users registry or its login name; "my forum profile" is the logged-in account's.

```gherkin
When I open the forum profile of "participant"
And I open the forum profile of "moderator"
When we open the forum profile of "keymaster"
When I open my forum profile
And we open my forum profile
```

Pattern: `/^(I |we )*open (?:the forum profile of "([^"]*)"|my forum profile)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-open-the-forum-profile-of

### When I open "Topics Started" in the forum profile

Open a page of the forum profile that is open, by the name its menu gives it: Profile, Topics Started, Replies Created, Engagements, Favorites, Subscriptions, Edit.

```gherkin
When I open "Topics Started" in the forum profile
And I open "Replies Created" in the forum profile
When we open "Favorites" in the forum profile
When I open "Subscriptions" in the forum profile
And I open "Edit" in the forum profile
```

Pattern: `/^(I |we )*open "([^"]*)" in the forum profile$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-open-in-the-forum-profile

### Then the forum profile should offer the page "Subscriptions"

Assert the forum profile that is open offers (or does not offer) a page in its menu.

```gherkin
Then the forum profile should offer the page "Subscriptions"
And the forum profile should not offer the page "Edit"
Then the forum profile should offer the page "Favorites"
Then the forum profile should not offer the page "Subscriptions"
And the forum profile should offer the page "Topics Started"
```

Pattern: `/^the forum profile should( not)* offer the page "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-the-forum-profile-should-offer-the-page

### Then the forum profile should show "Forum Role: Participant"

Assert the forum profile that is open shows (or does not show) a text: the account's name, its counters ("Topics Started: 12"), its forum role ("Forum Role: Moderator"), the rows of the list that is open.

```gherkin
Then the forum profile should show "Forum Role: Participant"
And the forum profile should show "@participant"
Then the forum profile should not show "Forum Role: Keymaster"
Then the forum profile should show "Topics Started: 12"
And the forum profile should show "Oh, bother! No topics were found here."
```

Pattern: `/^the forum profile should( not)* show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-the-forum-profile-should-show

### Then the forum role of "moderator" should be "Moderator"

Assert the forum role of an account, as its forum profile states it: Keymaster, Moderator, Participant, Spectator or Blocked.

```gherkin
Then the forum role of "moderator" should be "Moderator"
And the forum role of "participant" should be "Participant"
Then the forum role of "keymaster" should be "Keymaster"
Then the forum role of "spectator" should be "Spectator"
And the forum role of "admin" should be "Keymaster"
```

Pattern: `/^the forum role of "([^"]*)" should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-the-forum-role-of-should-be

### When I save my forum profile

Save the edit form of the forum profile that is open ("Update Profile"), and wait for the forums' answer: "User updated."

```gherkin
When I save my forum profile
And I save my forum profile
When we save my forum profile
And we save my forum profile
When I save my forum profile
```

Pattern: `/^(I |we )*save my forum profile$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-save-my-forum-profile

### When I search the forums for "marigolds"

Search the forums with the search form of the forum index; the step waits for the results page.

```gherkin
When I search the forums for "marigolds"
And I search the forums for "password"
When we search the forums for "long conversation"
When I search the forums for "nothingmatchesthisword"
And we search the forums for "Showcase entry 07"
```

Pattern: `/^(I |we )*search the forums for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-search-the-forums-for

### Then the search should find 2 matches

Assert how many results the forum search found in all, over its pages ("Viewing 2 results - 1 through 2 (of 2 total)"); 0 when it found none.

```gherkin
Then the search should find 2 matches
And the search should find 1 match
Then the search should find 0 matches
Then the search should find 18 matches
And the search should find 3 matches
```

Pattern: `/^the search should find (\d+) match(?:es)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-the-search-should-find-2-matches

### Then the search results should show "A community garden in spring"

Assert the results of the forum search show (or do not show) a text: the title of a topic, or a part of a post.

```gherkin
Then the search results should show "A community garden in spring"
And the search results should show "Marigolds keep the aphids away"
Then the search results should not show "Staff only"
Then the search results should show "How do I change my password?"
And the search results should not show "Members only"
```

Pattern: `/^the search results should( not)* show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-the-search-results-should-show

### Then the search result "A community garden in spring" should be a topic in "General discussion"

Assert a result of the forum search is a topic or a reply, by the topic it belongs to, and for a topic the forum the result names.

```gherkin
Then the search result "A community garden in spring" should be a topic in "General discussion"
And the search result "A community garden in spring" should be a reply
Then the search result "How do I change my password?" should be a topic in "Help and support"
Then the search result "Welcome to the forums" should be a reply
And the search result "A long conversation" should be a topic
```

Pattern: `/^the search result "([^"]*)" should be a (topic|reply)(?: in "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-the-search-result-should-be-a-topic-in

### When I open the search result "A community garden in spring"

Open a result of the forum search, by the topic it belongs to: the topic itself when it is among the results, else its first reply there.

```gherkin
When I open the search result "A community garden in spring"
And I open the search result "How do I change my password?"
When we open the search result "A long conversation"
When I open the search result "Welcome to the forums"
And we open the search result "Forum rules"
```

Pattern: `/^(I |we )*open the search result "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-open-the-search-result

### When I open the topic tag "spring"

Open the page of a topic tag: the topics that carry it, from every forum the account may read.

```gherkin
When I open the topic tag "spring"
And I open the topic tag "howto"
When we open the topic tag "showcase"
When I open the topic tag "account"
And we open the topic tag "welcome"
```

Pattern: `/^(I |we )*open the topic tag "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-open-the-topic-tag

### When I open the forum view "Most popular topics"

Open a view of the forums by the name its page carries: "Most popular topics", "Topics with no replies".

```gherkin
When I open the forum view "Most popular topics"
And I open the forum view "Topics with no replies"
When we open the forum view "Most popular topics"
When we open the forum view "Topics with no replies"
And I open the forum view "Most popular topics"
```

Pattern: `/^(I |we )*open the forum view "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-open-the-forum-view

### When I open the topic "Welcome to the forums" in "General discussion"

Open a topic by its title: in a forum (through the pages of its list), or without one from the list on the page, a topic a Given step of the scenario made, or the forum search.

```gherkin
When I open the topic "Welcome to the forums" in "General discussion"
And I open the topic "A long conversation" in "Help and support"
When we open the topic "Forum rules"
When I open the topic "Showcase entry 01" in "Showcase"
And I open the topic "The forums opened" in "Archive"
```

Pattern: `/^(I |we )*open the topic "([^"]*)"(?: in "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-open-the-topic-in

### Then I should be reading the topic "Welcome to the forums"

Assert the page is a topic, by its title.

```gherkin
Then I should be reading the topic "Welcome to the forums"
And I should be reading the topic "Forum rules"
Then we should be reading the topic "A long conversation"
Then I should be reading the topic "Showcase entry 01"
And we should be reading the topic "The forums opened"
```

Pattern: `/^(I |we )*should be reading the topic "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-i-should-be-reading-the-topic

### Then the topic should have 3 posts

Assert how many posts the topic has over all its pages: its own post and its replies ("Viewing 15 posts - 1 through 15 (of 18 total)").

```gherkin
Then the topic should have 3 posts
And the topic should have 18 posts
Then the topic should have 1 post
Then the topic should have 2 posts
And the topic should have 4 posts
```

Pattern: `/^the topic should have (\d+) posts?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-the-topic-should-have-3-posts

### Then post 1 should be by "keymaster"

Assert who wrote a post of the page, by its number on the page (1 is the topic's own post on the first page) or the last one.

```gherkin
Then post 1 should be by "keymaster"
And post 2 should be by "participant"
Then the last post should be by "moderator"
Then post 3 should be by "moderator"
And the last post should be by "participant"
```

Pattern: `/^(?:post (\d+)|the last post) should be by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-post-1-should-be-by

### Then the author of post 1 should be a "Keymaster"

Assert the forum role the forums print under the author of a post (Keymaster, Moderator, Participant, Spectator, Blocked).

```gherkin
Then the author of post 1 should be a "Keymaster"
And the author of post 2 should be a "Participant"
Then the author of the last post should be a "Moderator"
Then the author of post 3 should be a "Moderator"
And the author of the last post should be a "Participant"
```

Pattern: `/^the author of (?:post (\d+)|the last post) should be a "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-the-author-of-post-1-should-be-a

### Then post 1 should read "Say hello and tell us what you are working on."

Assert what a post says: its text holds the given text (the edit log under it aside).

```gherkin
Then post 1 should read "Say hello and tell us what you are working on."
And post 2 should read "Hello everyone"
Then the last post should read "Welcome aboard."
Then the last post should read "Webship test reply"
And post 3 should read "Ask in Help and support"
```

Pattern: `/^(?:post (\d+)|the last post) should read "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-post-1-should-read

### Then the last post should show "bold words" in bold

Assert a post shows a text with a format: in bold, in italics, as a quote, as code, as a link, or struck through.

```gherkin
Then the last post should show "bold words" in bold
And the last post should show "a quoted line" as a quote
Then post 2 should show "important" in italics
Then the last post should show "wp-config.php" as code
And the last post should show "the documentation" as a link
```

Pattern: `/^(?:post (\d+)|the last post) should show "([^"]*)" (in bold|in italics|as a quote|as code|as a link|struck through)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-the-last-post-should-show-in-bold

### Then the edit log of post 1 should show "Reason: Clearer title"

Assert the edit log under a post holds a text: who changed it and the reason given ("This topic was modified … by moderator. Reason: Clearer title").

```gherkin
Then the edit log of post 1 should show "Reason: Clearer title"
And the edit log of the last post should show "This reply was modified"
Then the edit log of post 1 should show "by moderator"
Then the edit log of the last post should show "Reason: Typo"
And the edit log of post 2 should show "by participant"
```

Pattern: `/^the edit log of (?:post (\d+)|the last post) should show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-the-edit-log-of-post-1-should-show

### Then the topic should be closed

Assert a mark of the topic that is open: open or closed, sticky, pending, spam, in the trash.

```gherkin
Then the topic should be closed
And the topic should be open
Then the topic should be sticky
Then the topic should not be sticky
And the topic should be pending
```

Pattern: `/^the topic should( not)* be (open|closed|sticky|pending|spam|in the trash)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-the-topic-should-be-closed

### Then the topic should be tagged "welcome"

Assert the topic carries (or does not carry) a tag, in the "Tagged:" line above its posts.

```gherkin
Then the topic should be tagged "welcome"
And the topic should be tagged "spring"
Then the topic should not be tagged "howto"
Then the topic should be tagged "garden"
And the topic should not be tagged "rules"
```

Pattern: `/^the topic should( not)* be tagged "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-the-topic-should-be-tagged

### When I start a new topic in "General discussion"

Open a forum and its form for a new topic.

```gherkin
When I start a new topic in "General discussion"
And I start a new topic in "Help and support"
When we start a new topic in "Showcase"
When I start a new topic in "Members lounge"
And we start a new topic in "Staff room"
```

Pattern: `/^(I |we )*start a new topic in "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-start-a-new-topic-in

### When I write the topic title "Webship test topic"

Write the title of the topic in the form (a new topic, or the edit of one).

```gherkin
When I write the topic title "Webship test topic"
And I write the topic title "Webship test topic, renamed"
When we write the topic title "Webship test question"
When I write the topic title ""
And we write the topic title "Webship test announcement"
```

Pattern: `/^(I |we )*write the topic title "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-write-the-topic-title

### When I write "Webship test: the first post of the topic." in the editor

Write a text in the editor of the form (it replaces what the editor holds), or add one to what is there.

```gherkin
When I write "Webship test: the first post of the topic." in the editor
And I add " A second sentence." to the editor
When we write "Webship test reply." in the editor
When I write "" in the editor
And I write "A reply with <strong>bold</strong> words." in the editor
```

Pattern: `/^(I |we )*(write|add) "([^"]*)" (?:in|to) the editor$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-write-in-the-editor

### When I add "bold words" to the editor with the "b" button

Add a text to the editor through a button of its toolbar: the button opens the format, the text is typed, the button closes it again. The buttons that wrap a text: "b", "i", "b-quote", "del", "code".

```gherkin
When I add "bold words" to the editor with the "b" button
And I add "a quoted line" to the editor with the "b-quote" button
When we add "important" to the editor with the "i" button
When I add "wp-config.php" to the editor with the "code" button
And I add "no longer true" to the editor with the "del" button
```

Pattern: `/^(I |we )*add "([^"]*)" to the editor with the "([^"]*)" button$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-add-to-the-editor-with-the-button

### Then the editor should contain "Webship test: the first post of the topic."

Assert what the editor of the form holds: the text of a post that is being edited, or what was written.

```gherkin
Then the editor should contain "Webship test: the first post of the topic."
And the editor should contain "<strong>bold words</strong>"
Then the editor should contain "Webship test reply."
Then the editor should contain "Say hello"
And the editor should contain "<blockquote>a quoted line</blockquote>"
```

Pattern: `/^the editor should contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-the-editor-should-contain

### When I tag the topic with "webship, test"

Give the topic its tags in the form, separated by commas (it replaces the tags the field holds).

```gherkin
When I tag the topic with "webship, test"
And I tag the topic with "howto"
When we tag the topic with "spring, garden"
When I tag the topic with ""
And we tag the topic with "account"
```

Pattern: `/^(I |we )*tag the topic with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-tag-the-topic-with

### When I choose the topic type "Sticky"

Choose the type (Normal, Sticky, Super Sticky) or the status (Open, Closed, Spam, Trash, Pending) of the topic in the form, as a moderator.

```gherkin
When I choose the topic type "Sticky"
And I choose the topic status "Closed"
When we choose the topic type "Super Sticky"
When I choose the topic type "Normal"
And I choose the topic status "Open"
```

Pattern: `/^(I |we )*choose the topic (type|status) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-choose-the-topic-type

### When I give the edit reason "Clearer title"

Give the reason of an edit, in the edit form of a topic or a reply; the forums print it in the post's edit log.

```gherkin
When I give the edit reason "Clearer title"
And I give the edit reason "Typo"
When we give the edit reason "Moved to the right forum"
When I give the edit reason ""
And we give the edit reason "Added a link"
```

Pattern: `/^(I |we )*give the edit reason "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-give-the-edit-reason

### When I submit the post

Submit the form of the forums: the new topic, the reply or the edit. The step waits for the page the forums answer with, and fails with their errors when they refuse the form; with "try to" it leaves the outcome to the next step.

```gherkin
When I submit the post
And I try to submit the post
When we submit the post
When we try to submit the post
And I submit the post
```

Pattern: `/^(I |we )*(try to )?submit the post$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-submit-the-post

### Then the editor should show the error "Your topic needs a title."

Assert the forums refused the form with an error, by a part of its text.

```gherkin
Then the editor should show the error "Your topic needs a title."
And the editor should show the error "Your topic cannot be empty."
Then the editor should show the error "Your reply cannot be empty."
Then the editor should show the error "Duplicate reply detected"
And the editor should show the error "Duplicate topic detected"
```

Pattern: `/^the editor should show the error "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-the-editor-should-show-the-error

### When I reply to the topic with "Webship test reply."

Reply to the topic that is open: write the text in its reply form and submit it; the step waits for the reply on the page.

```gherkin
When I reply to the topic with "Webship test reply."
And I reply to the topic with "Webship test: a second reply."
When we reply to the topic with "Thank you, that worked."
When I reply to the topic with "Webship test reply of the moderator."
And we reply to the topic with "Webship test: see the forum rules."
```

Pattern: `/^(I |we )*reply to the topic with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-reply-to-the-topic-with

### When I edit post 1

Open the edit form of a post of the page, by its number or the last one.

```gherkin
When I edit post 1
And I edit the last post
When we edit post 2
When I edit post 3
And we edit the last post
```

Pattern: `/^(I |we )*edit (?:post (\d+)|the last post)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/when-i-edit-post-1

### Then post 1 should offer the link "Edit"

Assert the forums offer (or do not offer) a link on a post, by its text: Edit, Reply, Merge, Close, Stick, Trash, Spam, Unapprove, Move, Split.

```gherkin
Then post 1 should offer the link "Edit"
And post 2 should not offer the link "Trash"
Then the last post should offer the link "Split"
Then post 1 should not offer the link "Merge"
And the last post should offer the link "Reply"
```

Pattern: `/^(?:post (\d+)|the last post) should( not)* offer the link "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/bbpress-step-definitions/then-post-1-should-offer-the-link
