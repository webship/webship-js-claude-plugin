# @webship-js/buddypress-steps

> Source: @webship-js/buddypress-steps 2.0.2 (npm, MIT), https://github.com/webship/buddypress-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given I am on the activity stream
- Then the activity stream should show "Welcome to the Webship Community!"
- When I post the update "Webship test update one"
- When I post an empty update
- Then the update form should say "Please enter some content to post."
- When I comment "Webship test comment" on the update "Welcome to the Webship Community!"
- Then the update "Welcome to the Webship Community!" should show the comment "Hello everyone, glad to be here."
- When I press "Mark as Favorite" on the update "The new pattern library is out"
- Then the update "Welcome to the Webship Community!" should offer "Remove Favorite"
- When I show only "Updates" in the activity stream
- When I open the "My Favorites" tab of the activity stream
- Given "newcomer" and "member" are not friends
- Given "newcomer" and "member" are friends
- When I press "Add Friend" on the profile
- Then the profile's friendship button should read "Cancel Friendship Request"
- When I go to my friendship requests
- Then my friendship requests should list "newcomer"
- When I accept the friendship request of "newcomer"
- Then the friends of "member" should list "organizer"
- Given I am on the groups directory
- Then the groups list should show "Webship Club"
- Then the row of the group "Webship Club" should offer "Join Group"
- When I search the groups for "Club"
- When I go to the group "Webship Club"
- Then the group "Core Team" should not be found
- Then the group page should say "Private Group"
- When I press "Join Group" on the group page
- Given "newcomer" is not a member of the group "Webship Club"
- Then the members of the group "Webship Club" should list "member"
- Then the membership requests of the group "Design Circle" should list "newcomer"
- When I accept the membership request of "newcomer" to the group "Design Circle"
- Then the role of "moderator" in the group "Webship Club" should be "Moderator"
- When I change the role of "member" in the group "Webship Club" to "Moderator"
- When I create the public group "Webship test group" described as "A group made by a test run."
- When I delete the group "Webship test group"
- Given there is no group "Webship test group"
- Given I am on the members directory
- Then the members directory should list "member"
- Then the members directory should say "Viewing 1 - 5 of 5 active members"
- When I search the members for "Moderator"
- When I order the members by "Alphabetical"
- Then the members directory should list "Administrator Test", "Member Test" and "Moderator Test" in this order
- When I open the "My Friends" tab of the members directory
- Then the row of "member" in the members directory should offer "Add Friend"
- When I go to the profile of "member"
- When I go to my profile
- Then I should be on the profile of "member"
- When I open the "Friends" tab
- When I open "Requests" in the tab's menu
- Then the page should offer the "Friends" tab
- Then the page should offer the button "Add Friend"
- Then the profile should show "Location" as "Nairobi"
- Then the profile should show the field "Location"
- When I send the message "Webship test message" to "member" saying "Hello from a test."
- When I send the message "Webship test message" to nobody saying "Nobody gets this."
- Then the messages page should say "Please add at least one recipient."
- When I go to my inbox
- Then the box should list the conversation "Welcome to the club" with "Organizer Test"
- When I open the conversation "Welcome to the club"
- Then the conversation should show "Hi Member, welcome!" from "organizer"
- When I reply "Webship test reply" to the conversation
- When I delete the conversation
- Given there is no conversation "Webship test message"
- When I go to my notifications
- Then my notifications should list "You have a friendship request from Newcomer Test"
- When I mark the notification "You have a friendship request from Newcomer Test" as read
- When I delete the notification "You have a friendship request from Newcomer Test"
- When I set my profile field "Location" to "Nairobi, Kenya"
- When I let "All Members" see my profile field "Location"
- When I save my profile
- Then my profile field "Location" should be seen by "All Members"
- Then my profile field "Location" should be "Nairobi"
- Given I am on the registration page
- Then the registration form should ask for "Username"
- When I try to register as "member" with the email "member@example.com" and the name "Webship test person"
- Then the registration should be refused with "Sorry, that username already exists!"
- Then a community mail "New friendship request from Newcomer Test" should be sent to "member"
- Then no community mail should be sent to "newcomer"
- Then the community mail "New friendship request from Newcomer Test" to "member" should contain "Newcomer Test wants to add you as a friend"
- When I turn off the email for "A member sends you a new message"
- Then the email for "A member sends you a new message" should be off
- Then the community component "Friend Connections" should be active
- Then the profile fields should list "Location" in "Base (Primary)"
- Then the administration's groups should list "Webship Club"
- Then the administration's activity should list "Welcome to the Webship Community!"

Cucumber step definitions for communities on WordPress with BuddyPress, a plugin for webship-js (Playwright and Cucumber): the member directory and a member's profile, the profile fields and who may see them, friends and their requests, the activity stream (updates, comments, favorites), groups (public, private and hidden: join, leave, a membership request, create, manage, delete), private messages, notifications, the account settings, the registration form, the community's administration screens and its notification e-mails. It brings @webship-js/wordpress-steps along for the login and the administration area.

- Install: `npm install --save-dev @webship-js/buddypress-steps`
- npm: https://www.npmjs.com/package/@webship-js/buddypress-steps
- Source: https://github.com/webship/buddypress-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions
- Load it: add `'node_modules/@webship-js/buddypress-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (85)

### Given I am on the activity stream

Open the site's activity stream ("/activity/"; `worldParameters.community.activity` names another address) and wait for its items.

```gherkin
Given I am on the activity stream
When I go to the activity stream
Given we are on the activity stream
And I go to the activity stream
When we go to the activity stream
```

Pattern: `/^(?:(?:I am |we are )+on|(?:I |we )*go to) the activity stream$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/given-i-am-on-the-activity-stream

### Then the activity stream should show "Welcome to the Webship Community!"

Assert the activity stream on the page shows (or does not show) an item whose text holds some words, and, when given, whose header holds others ("Member Test posted an update", "joined the group Webship Club").

```gherkin
Then the activity stream should show "Welcome to the Webship Community!"
And the activity stream should show "Club meeting on Thursday" by "Moderator Test posted an update in the group Webship Club"
Then the activity stream should not show "Webship test update"
And the activity stream should show "The new pattern library is out" by "Member Test posted an update"
Then the activity stream should not show "Club meeting on Thursday"
```

Pattern: `/^the activity stream should( not)* show "([^"]*)"(?: by "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-the-activity-stream-should-show

### When I post the update "Webship test update one"

Post an update from the form of the stream on the page ("What's new, …?"), on my profile or, when given, in a group of mine ("Post in:"), and wait for it at the top of the stream. It goes when the scenario ends.

```gherkin
When I post the update "Webship test update one"
And I post the update "Webship test update in the club" in the group "Webship Club"
When we post the update "Webship test: hello from the newcomer"
And I post the update "Webship test update two"
When I post the update "Webship test: a meeting note" in the group "Webship Club"
```

Pattern: `/^(I |we )*post the update "([^"]*)"(?: in the group "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-post-the-update

### When I post an empty update

Send the form of the stream with nothing in it, to see it refused.

```gherkin
When I post an empty update
And we post an empty update
When I post an empty update
Then I post an empty update
And I post an empty update
```

Pattern: `/^(I |we )*post an empty update$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-post-an-empty-update

### Then the update form should say "Please enter some content to post."

Assert the form of the stream says something ("Please enter some content to post.").

```gherkin
Then the update form should say "Please enter some content to post."
And the update form should say "enter some content"
Then the update form should say "Please enter some content to post."
And the update form should say "content to post"
Then the update form should say "Please enter some content"
```

Pattern: `/^the update form should say "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-the-update-form-should-say

### When I comment "Webship test comment" on the update "Welcome to the Webship Community!"

Write a comment on an item of the stream, by the words of its text ("Comment", the comment, "Post"), and wait for it under the item. It goes when the scenario ends.

```gherkin
When I comment "Webship test comment" on the update "Welcome to the Webship Community!"
And I comment "Webship test: nice!" on the update "The new pattern library is out"
When we comment "Webship test comment two" on the update "Club meeting on Thursday"
And I comment "Webship test reply" on the update "Welcome to the Webship Community!"
When I comment "Webship test: see you there" on the update "Club meeting on Thursday"
```

Pattern: `/^(I |we )*comment "([^"]*)" on the update "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-comment-on-the-update

### Then the update "Welcome to the Webship Community!" should show the comment "Hello everyone, glad to be here."

Assert an item of the stream shows (or does not show) a comment, by words of each.

```gherkin
Then the update "Welcome to the Webship Community!" should show the comment "Hello everyone, glad to be here."
And the update "Welcome to the Webship Community!" should show the comment "Webship test comment"
Then the update "The new pattern library is out" should not show the comment "Webship test"
And the update "Club meeting on Thursday" should show the comment "Webship test comment two"
Then the update "Welcome to the Webship Community!" should not show the comment "Webship test comment"
```

Pattern: `/^the update "([^"]*)" should( not)* show the comment "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-the-update-should-show-the-comment

### When I press "Mark as Favorite" on the update "The new pattern library is out"

Press a button of an item of the stream ("Mark as Favorite", "Remove Favorite", "Delete"), by words of its text, and wait for its outcome; "Delete" answers the question "Are you sure?" with yes. A favorite comes back as it was when the scenario ends (a delete is the stream's own: only test content should be deleted).

```gherkin
When I press "Mark as Favorite" on the update "The new pattern library is out"
And I press "Remove Favorite" on the update "Welcome to the Webship Community!"
When I press "Delete" on the update "Webship test update one"
And we press "Mark as Favorite" on the update "Club meeting on Thursday"
When I press "Remove Favorite" on the update "The new pattern library is out"
```

Pattern: `/^(I |we )*press "(Mark as Favorite|Remove Favorite|Delete)" on the update "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-press-on-the-update

### Then the update "Welcome to the Webship Community!" should offer "Remove Favorite"

Assert an item of the stream offers (or does not offer) a button, by words of its text ("Comment 1", "Mark as Favorite", "Remove Favorite", "Delete").

```gherkin
Then the update "Welcome to the Webship Community!" should offer "Remove Favorite"
And the update "The new pattern library is out" should offer "Delete"
Then the update "Club meeting on Thursday" should not offer "Delete"
And the update "Welcome to the Webship Community!" should offer "Comment 1"
Then the update "The new pattern library is out" should offer "Mark as Favorite"
```

Pattern: `/^the update "([^"]*)" should( not)* offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-the-update-should-offer

### When I show only "Updates" in the activity stream

Keep in the stream only the items of a kind (its "Show:" choice: "Updates", "Friendships", "Group Memberships", …, "— Everything —"), and wait for the stream it fills again.

```gherkin
When I show only "Updates" in the activity stream
And I show only "Group Memberships" in the activity stream
When we show only "Friendships" in the activity stream
And I show only "Everything" in the activity stream
When I show only "New Groups" in the activity stream
```

Pattern: `/^(I |we )*show only "([^"]*)" in the activity stream$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-show-only-in-the-activity-stream

### When I open the "My Favorites" tab of the activity stream

Open a tab of the activity directory ("All Members", "My Friends", "My Groups", "My Favorites", "Mentions"), its count aside, and wait for its items.

```gherkin
When I open the "My Favorites" tab of the activity stream
And I open the "My Groups" tab of the activity stream
When we open the "My Friends" tab of the activity stream
And I open the "All Members" tab of the activity stream
When I open the "Mentions" tab of the activity stream
```

Pattern: `/^(I |we )*open the "([^"]*)" tab of the activity stream$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-open-the-tab-of-the-activity-stream

### Given "newcomer" and "member" are not friends

Make two accounts no friends, with no request between them, as each of them in the browser; whatever they were comes back when the scenario ends.

```gherkin
Given "newcomer" and "member" are not friends
Given "member" and "moderator" are not friends
And "newcomer" and "organizer" are not friends
Given "moderator" and "newcomer" are not friends
And "organizer" and "member" are not friends
```

Pattern: `/^"([^"]*)" and "([^"]*)" are not friends$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/given-and-are-not-friends

### Given "newcomer" and "member" are friends

Make two accounts friends (a request from the first, accepted by the second); whatever they were comes back when the scenario ends.

```gherkin
Given "newcomer" and "member" are friends
Given "organizer" and "member" are friends
And "newcomer" and "moderator" are friends
Given "member" and "moderator" are friends
And "newcomer" and "organizer" are friends
```

Pattern: `/^"([^"]*)" and "([^"]*)" are friends$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/given-and-are-friends

### When I press "Add Friend" on the profile

Press the friendship button of the member's profile that is open ("Add Friend", "Cancel Friendship Request", "Cancel Friendship") and wait for its new state. The two accounts come back as they were when the scenario ends.

```gherkin
When I press "Add Friend" on the profile
And I press "Cancel Friendship Request" on the profile
When we press "Cancel Friendship" on the profile
And I press "Add Friend" on the profile
When I press "Cancel Friendship" on the profile
```

Pattern: `/^(I |we )*press "(Add Friend|Cancel Friendship Request|Cancel Friendship)" on the profile$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-press-on-the-profile

### Then the profile's friendship button should read "Cancel Friendship Request"

Assert the friendship button of the member's profile that is open reads a state ("Add Friend", "Cancel Friendship Request", "Cancel Friendship").

```gherkin
Then the profile's friendship button should read "Cancel Friendship Request"
And the profile's friendship button should read "Add Friend"
Then the profile's friendship button should read "Cancel Friendship"
And the profile's friendship button should read "Cancel Friendship Request"
Then the profile's friendship button should read "Add Friend"
```

Pattern: `/^the profile's friendship button should read "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-the-profile-s-friendship-button-should-read

### When I go to my friendship requests

Open the friendship requests the account logged in received (its "Friends" tab, "Requests").

```gherkin
When I go to my friendship requests
Given I am on my friendship requests
And we go to my friendship requests
When I go to my friendship requests
Given we are on my friendship requests
```

Pattern: `/^(?:(?:I am |we are )+on|(?:I |we )*go to) my friendship requests$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-go-to-my-friendship-requests

### Then my friendship requests should list "newcomer"

Assert my friendship requests list (or do not list) one from a member.

```gherkin
Then my friendship requests should list "newcomer"
And my friendship requests should not list "newcomer"
Then my friendship requests should list "Newcomer Test"
And my friendship requests should not list "organizer"
Then my friendship requests should list "moderator"
```

Pattern: `/^my friendship requests should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-my-friendship-requests-should-list

### When I accept the friendship request of "newcomer"

Accept or reject the friendship request of a member, on my friendship requests, and check the site's answer ("Friendship accepted.", "Friendship rejected."). The two accounts come back as they were when the scenario ends.

```gherkin
When I accept the friendship request of "newcomer"
And I reject the friendship request of "newcomer"
When we accept the friendship request of "Newcomer Test"
And I reject the friendship request of "organizer"
When I accept the friendship request of "moderator"
```

Pattern: `/^(I |we )*(accept|reject) the friendship request of "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-accept-the-friendship-request-of

### Then the friends of "member" should list "organizer"

Assert the friends of a member (the "Friends" tab of their profile) list (or do not list) another.

```gherkin
Then the friends of "member" should list "organizer"
And the friends of "member" should not list "newcomer"
Then the friends of "newcomer" should list "Member Test"
And the friends of "organizer" should list "moderator"
Then the friends of "newcomer" should not list "member"
```

Pattern: `/^the friends of "([^"]*)" should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-the-friends-of-should-list

### Given I am on the groups directory

Open the groups directory ("/groups/"; `worldParameters.community.groups` names another address) and wait for its list.

```gherkin
Given I am on the groups directory
When I go to the groups directory
Given we are on the groups directory
And I go to the groups directory
When we go to the groups directory
```

Pattern: `/^(?:(?:I am |we are )+on|(?:I |we )*go to) the groups directory$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/given-i-am-on-the-groups-directory

### Then the groups list should show "Webship Club"

Assert the groups list on the page (the directory, or a member's "Groups" tab) shows (or does not show) a group, and, when given, what its row says ("Private Group / 2 members").

```gherkin
Then the groups list should show "Webship Club"
And the groups list should show "Design Circle" with "Private Group / 2 members"
Then the groups list should not show "Core Team"
And the groups list should show "Webship Club" with "Public Group"
Then the groups list should not show "Webship test group"
```

Pattern: `/^the groups list should( not)* show "([^"]*)"(?: with "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-the-groups-list-should-show

### Then the row of the group "Webship Club" should offer "Join Group"

Assert the row of a group in the groups list offers (or does not offer) a button ("Join Group", "Leave Group", "Request Membership", "Request Sent").

```gherkin
Then the row of the group "Webship Club" should offer "Join Group"
And the row of the group "Design Circle" should offer "Request Membership"
Then the row of the group "Webship Club" should not offer "Join Group"
And the row of the group "Webship Club" should offer "Leave Group"
Then the row of the group "Design Circle" should not offer "Join Group"
```

Pattern: `/^the row of the group "([^"]*)" should( not)* offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-the-row-of-the-group-should-offer

### When I search the groups for "Club"

Search the groups directory ("Search Groups…" and the Enter key), and wait for the list it fills again.

```gherkin
When I search the groups for "Club"
And we search the groups for "Circle"
When I search the groups for "Nothing like this"
Then I search the groups for "Design"
When we search the groups for "Webship"
```

Pattern: `/^(I |we )*search the groups for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-search-the-groups-for

### When I go to the group "Webship Club"

Open a group's page by its name ("/groups/<slug>/"), or one of its tabs' addresses ("members", "admin").

```gherkin
When I go to the group "Webship Club"
Given I am on the group "Design Circle"
And we go to the group "Webship Club"
When I go to the group "Core Team"
Given we are on the group "Design Circle"
```

Pattern: `/^(?:(?:I am |we are )+on|(?:I |we )*go to) the group "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-go-to-the-group

### Then the group "Core Team" should not be found

Assert the site has no page for a group to this account ("not found"): a hidden group to whoever is not in it.

```gherkin
Then the group "Core Team" should not be found
And the group "Webship test group" should not be found
Then the group "Core Team" should not be found
And the group "Nothing like this" should not be found
Then the group "Core Team" should not be found
```

Pattern: `/^the group "([^"]*)" should not be found$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-the-group-should-not-be-found

### Then the group page should say "Private Group"

Assert the group's page shows a text in its header or its body ("Private Group", "This is a private group and you must request group membership in order to join.", "Your membership request is awaiting approval …").

```gherkin
Then the group page should say "Private Group"
And the group page should say "This is a private group and you must request group membership in order to join."
Then the group page should say "Your membership request is awaiting approval from the group administrator."
And the group page should say "Public Group"
Then the group page should say "You successfully left the group."
```

Pattern: `/^the group page should say "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-the-group-page-should-say

### When I press "Join Group" on the group page

Press the button of the group's header ("Join Group", "Leave Group", "Request Membership") and wait for its new state. The account's place in the group comes back as it was when the scenario ends.

```gherkin
When I press "Join Group" on the group page
And I press "Leave Group" on the group page
When we press "Request Membership" on the group page
And I press "Join Group" on the group page
When I press "Leave Group" on the group page
```

Pattern: `/^(I |we )*press "(Join Group|Leave Group|Request Membership)" on the group page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-press-on-the-group-page

### Given "newcomer" is not a member of the group "Webship Club"

Make an account a member of a group (it joins, or asks and the group's organizer accepts) or not a member (it leaves, or its request is rejected), in the browser; its place comes back as it was when the scenario ends.

```gherkin
Given "newcomer" is not a member of the group "Webship Club"
Given "newcomer" is a member of the group "Webship Club"
And "newcomer" is not a member of the group "Design Circle"
Given "member" is a member of the group "Design Circle"
And "moderator" is not a member of the group "Design Circle"
```

Pattern: `/^"([^"]*)" is( not)* a member of the group "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/given-is-not-a-member-of-the-group

### Then the members of the group "Webship Club" should list "member"

Assert the members of a group (its "Members" tab) list (or do not list) an account.

```gherkin
Then the members of the group "Webship Club" should list "member"
And the members of the group "Webship Club" should not list "newcomer"
Then the members of the group "Design Circle" should list "Organizer Test"
And the members of the group "Webship Club" should list "newcomer"
Then the members of the group "Design Circle" should not list "newcomer"
```

Pattern: `/^the members of the group "([^"]*)" should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-the-members-of-the-group-should-list

### Then the membership requests of the group "Design Circle" should list "newcomer"

Assert the membership requests of a group (its management, "Requests", for its organizer) list (or do not list) an account.

```gherkin
Then the membership requests of the group "Design Circle" should list "newcomer"
And the membership requests of the group "Design Circle" should not list "newcomer"
Then the membership requests of the group "Design Circle" should list "Newcomer Test"
And the membership requests of the group "Design Circle" should not list "moderator"
Then the membership requests of the group "Design Circle" should list "moderator"
```

Pattern: `/^the membership requests of the group "([^"]*)" should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-the-membership-requests-of-the-group-should-list

### When I accept the membership request of "newcomer" to the group "Design Circle"

Accept or reject a membership request in the group's management ("Requests"), as its organizer logged in, and check the site's answer. The account's place in the group comes back as it was when the scenario ends.

```gherkin
When I accept the membership request of "newcomer" to the group "Design Circle"
And I reject the membership request of "newcomer" to the group "Design Circle"
When we accept the membership request of "Newcomer Test" to the group "Design Circle"
And I reject the membership request of "moderator" to the group "Design Circle"
When I accept the membership request of "moderator" to the group "Design Circle"
```

Pattern: `/^(I |we )*(accept|reject) the membership request of "([^"]*)" to the group "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-accept-the-membership-request-of-to-the-group

### Then the role of "moderator" in the group "Webship Club" should be "Moderator"

Assert the role of an account in a group, as the group's management lists it ("Administrator", "Moderator", "Member", "Banned"), for the group's organizer logged in.

```gherkin
Then the role of "moderator" in the group "Webship Club" should be "Moderator"
And the role of "organizer" in the group "Webship Club" should be "Administrator"
Then the role of "member" in the group "Webship Club" should be "Member"
And the role of "member" in the group "Design Circle" should be "Member"
Then the role of "member" in the group "Webship Club" should be "Moderator"
```

Pattern: `/^the role of "([^"]*)" in the group "([^"]*)" should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-the-role-of-in-the-group-should-be

### When I change the role of "member" in the group "Webship Club" to "Moderator"

Change the role of an account in a group, in its management ("Edit", then the role), as its organizer logged in; the role comes back as it was when the scenario ends.

```gherkin
When I change the role of "member" in the group "Webship Club" to "Moderator"
And I change the role of "moderator" in the group "Webship Club" to "Member"
When we change the role of "member" in the group "Design Circle" to "Moderator"
And I change the role of "member" in the group "Webship Club" to "Member"
When I change the role of "moderator" in the group "Webship Club" to "Administrator"
```

Pattern: `/^(I |we )*change the role of "([^"]*)" in the group "([^"]*)" to "(Administrator|Moderator|Member)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-change-the-role-of-in-the-group-to

### When I create the public group "Webship test group" described as "A group made by a test run."

Make a group with the creation steps, as the account logged in: its name and description, its privacy ("public", "private", "hidden"), then "Next Step" to "Finish". It is deleted when the scenario ends.

```gherkin
When I create the public group "Webship test group" described as "A group made by a test run."
And I create the private group "Webship test circle" described as "A private group of a test run."
When we create the hidden group "Webship test team" described as "A hidden group of a test run."
And I create the public group "Webship test club" described as "Made by a test."
When I create the private group "Webship test group" described as "A group made by a test run."
```

Pattern: `/^(I |we )*create the (public|private|hidden) group "([^"]*)" described as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-create-the-public-group-described-as

### When I delete the group "Webship test group"

Delete a group in its management ("Delete": "I understand the consequences of deleting this group.", "Delete Group"), as the account logged in (an organizer of the group), and check the site's answer.

```gherkin
When I delete the group "Webship test group"
And we delete the group "Webship test circle"
When I delete the group "Webship test team"
And I delete the group "Webship test club"
When I delete the group "Webship test group"
```

Pattern: `/^(I |we )*delete the group "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-delete-the-group

### Given there is no group "Webship test group"

Remove a group of an earlier run that was stopped half way, by its name, as the account that removes test content (`worldParameters.community.manager`) in the administration's groups list.

```gherkin
Given there is no group "Webship test group"
Given there is no group "Webship test circle"
And there is no group "Webship test team"
Given there is no group "Webship test club"
And there is no group "Webship test group"
```

Pattern: `/^there is no group "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/given-there-is-no-group

### Given I am on the members directory

Open the members directory ("/members/"; `worldParameters.community.members` names another address) and wait for its list, which the page fills after it loaded.

```gherkin
Given I am on the members directory
When I go to the members directory
Given we are on the members directory
And I go to the members directory
When we go to the members directory
```

Pattern: `/^(?:(?:I am |we are )+on|(?:I |we )*go to) the members directory$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/given-i-am-on-the-members-directory

### Then the members directory should list "member"

Assert the list of the members directory shows (or does not show) a member, by a handle of the users registry or by the name the community shows.

```gherkin
Then the members directory should list "member"
And the members directory should list "Organizer Test"
Then the members directory should not list "newcomer"
And the members directory should not list "Nobody Test"
Then the members directory should list "moderator"
```

Pattern: `/^the members directory should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-the-members-directory-should-list

### Then the members directory should say "Viewing 1 - 5 of 5 active members"

Assert what the members directory says about its list: the count under it ("Viewing 1 - 5 of 5 active members"), or the feedback of an empty list ("Sorry, no members were found.").

```gherkin
Then the members directory should say "Viewing 1 - 5 of 5 active members"
And the members directory should say "Sorry, no members were found."
Then the members directory should say "Viewing 1 active member"
And the members directory should say "of 5 active members"
Then the members directory should say "no members were found"
```

Pattern: `/^the members directory should say "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-the-members-directory-should-say

### When I search the members for "Moderator"

Search the members directory (its box "Search Members…" and the Enter key), and wait for the list it fills again.

```gherkin
When I search the members for "Moderator"
And we search the members for "Test"
When I search the members for "Nobody here"
Then I search the members for "Organizer"
When we search the members for "Member"
```

Pattern: `/^(I |we )*search the members for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-search-the-members-for

### When I order the members by "Alphabetical"

Order the members directory by one of its choices ("Last Active", "Newest Registered", "Alphabetical").

```gherkin
When I order the members by "Alphabetical"
And we order the members by "Newest Registered"
When I order the members by "Last Active"
Then I order the members by "Alphabetical"
When we order the members by "Last Active"
```

Pattern: `/^(I |we )*order the members by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-order-the-members-by

### Then the members directory should list "Administrator Test", "Member Test" and "Moderator Test" in this order

Assert the order of the members directory's list: the names, from the first.

```gherkin
Then the members directory should list "Administrator Test", "Member Test" and "Moderator Test" in this order
And the members directory should list "member" and "moderator" in this order
Then the members directory should list "Newcomer Test" and "Organizer Test" in this order
And the members directory should list "admin", "member" and "newcomer" in this order
Then the members directory should list "Moderator Test" and "Newcomer Test" in this order
```

Pattern: `/^the members directory should list ((?:"[^"]*"(?:, | and )?)+) in this order$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-the-members-directory-should-list-and-in-this-order

### When I open the "My Friends" tab of the members directory

Open a tab of the members directory ("All Members", "My Friends"), its count aside, and wait for its list.

```gherkin
When I open the "My Friends" tab of the members directory
And we open the "All Members" tab of the members directory
When I open the "My Friends" tab of the members directory
Then I open the "All Members" tab of the members directory
When we open the "My Friends" tab of the members directory
```

Pattern: `/^(I |we )*open the "([^"]*)" tab of the members directory$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-open-the-tab-of-the-members-directory

### Then the row of "member" in the members directory should offer "Add Friend"

Assert a row of the members directory offers (or does not offer) a button ("Add Friend", "Cancel Friendship", "Cancel Friendship Request").

```gherkin
Then the row of "member" in the members directory should offer "Add Friend"
And the row of "organizer" in the members directory should offer "Cancel Friendship"
Then the row of "newcomer" in the members directory should not offer "Add Friend"
And the row of "Moderator Test" in the members directory should offer "Add Friend"
Then the row of "member" in the members directory should not offer "Cancel Friendship"
```

Pattern: `/^the row of "([^"]*)" in the members directory should( not)* offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-the-row-of-in-the-members-directory-should-offer

### When I go to the profile of "member"

Open the profile of a member, by a handle of the users registry ("/members/<login>/").

```gherkin
When I go to the profile of "member"
Given I am on the profile of "organizer"
And we go to the profile of "moderator"
When I go to the profile of "newcomer"
Given we are on the profile of "admin"
```

Pattern: `/^(?:(?:I am |we are )+on|(?:I |we )*go to) the profile of "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-go-to-the-profile-of

### When I go to my profile

Open my own profile: the one of the account logged in.

```gherkin
When I go to my profile
Given I am on my profile
And we go to my profile
When I go to my profile
Given we are on my profile
```

Pattern: `/^(?:(?:I am |we are )+on|(?:I |we )*go to) my profile$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-go-to-my-profile

### Then I should be on the profile of "member"

Assert the page is the profile of a member: its header names them (and shows their @login).

```gherkin
Then I should be on the profile of "member"
And I should be on the profile of "Organizer Test"
Then we should be on the profile of "moderator"
Then I should not be on the profile of "newcomer"
And we should not be on the profile of "organizer"
```

Pattern: `/^(I |we )*should( not)* be on the profile of "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-i-should-be-on-the-profile-of

### When I open the "Friends" tab

Open a tab of the member's or the group's page that is open ("Activity", "Profile", "Friends", "Groups", "Messages", "Notifications", "Settings"; "Home", "Members", "Manage" of a group), its count aside.

```gherkin
When I open the "Friends" tab
And I open the "Profile" tab
When we open the "Members" tab
And I open the "Manage" tab
When I open the "Notifications" tab
```

Pattern: `/^(I |we )*open the "([^"]*)" tab$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-open-the-tab

### When I open "Requests" in the tab's menu

Open an entry of the menu of the tab that is open ("Requests" of Friends, "Edit" of Profile, "Compose" of Messages, "Read" of Notifications), its count aside.

```gherkin
When I open "Requests" in the tab's menu
And I open "Edit" in the tab's menu
When we open "Compose" in the tab's menu
And I open "Read" in the tab's menu
When I open "Sent" in the tab's menu
```

Pattern: `/^(I |we )*open "([^"]*)" in the tab's menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-open-in-the-tab-s-menu

### Then the page should offer the "Friends" tab

Assert the member's or the group's page offers (or does not offer) a tab, with a count when one is given ("Friends 2", "Members 3").

```gherkin
Then the page should offer the "Friends" tab
And the page should offer the "Friends" tab with 2
Then the page should not offer the "Messages" tab
And the page should offer the "Members" tab with 3
Then the page should not offer the "Manage" tab
```

Pattern: `/^the page should( not)* offer the "([^"]*)" tab(?: with (\d+))?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-the-page-should-offer-the-tab

### Then the page should offer the button "Add Friend"

Assert the header of the member's or the group's page offers (or does not offer) a button ("Add Friend", "Cancel Friendship", "Private Message", "Join Group", "Leave Group", "Request Membership", "Request Sent").

```gherkin
Then the page should offer the button "Add Friend"
And the page should offer the button "Private Message"
Then the page should not offer the button "Add Friend"
And the page should offer the button "Leave Group"
Then the page should offer the button "Request Sent"
```

Pattern: `/^the page should( not)* offer the button "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-the-page-should-offer-the-button

### Then the profile should show "Location" as "Nairobi"

Assert the profile shows (or does not show) a field with its value, as its "View" page lists it ("Location" "Nairobi"); a field the member left empty, or that the person looking may not see, is not shown.

```gherkin
Then the profile should show "Location" as "Nairobi"
And the profile should show "Skills" as "Design"
Then the profile should not show "Location" as "Lisbon"
And the profile should show "About me" as "Designer and writer, here for the club."
Then the profile should show "Name" as "Member Test"
```

Pattern: `/^the profile should( not)* show "([^"]*)" as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-the-profile-should-show-as

### Then the profile should show the field "Location"

Assert the profile shows (or does not show) a field at all.

```gherkin
Then the profile should show the field "Location"
And the profile should not show the field "Location"
Then the profile should show the field "Skills"
And the profile should not show the field "Website"
Then the profile should show the field "About me"
```

Pattern: `/^the profile should( not)* show the field "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-the-profile-should-show-the-field

### When I send the message "Webship test message" to "member" saying "Hello from a test."

Write a private message from the account logged in (its "Messages" tab, "Compose"): the recipient chosen in "Send @Username" as the site suggests it, a subject and a text, then "Send". The conversation goes for every side when the scenario ends.

```gherkin
When I send the message "Webship test message" to "member" saying "Hello from a test."
And I send the message "Webship test: the meeting" to "organizer" saying "See you on Thursday."
When we send the message "Webship test message two" to "moderator" saying "A second message."
And I send the message "Webship test question" to "member" saying "Is the circle open?"
When I send the message "Webship test message" to "newcomer" saying "Welcome!"
```

Pattern: `/^(I |we )*send the message "([^"]*)" to "([^"]*)" saying "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-send-the-message-to-saying

### When I send the message "Webship test message" to nobody saying "Nobody gets this."

Send the compose form of my messages with a subject and a text and no recipient, to see it refused.

```gherkin
When I send the message "Webship test message" to nobody saying "Nobody gets this."
And we send the message "Webship test: lost" to nobody saying "Nobody."
When I send the message "Webship test message" to nobody saying "Hello?"
And I send the message "Webship test" to nobody saying "No recipient."
When we send the message "Webship test message" to nobody saying "Nobody gets this."
```

Pattern: `/^(I |we )*send the message "([^"]*)" to nobody saying "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-send-the-message-to-nobody-saying

### Then the messages page should say "Please add at least one recipient."

Assert the messages page says something ("Please add at least one recipient.", "Messages deleted").

```gherkin
Then the messages page should say "Please add at least one recipient."
And the messages page should say "Messages deleted"
Then the messages page should say "at least one recipient"
And the messages page should say "Sorry, no messages were found."
Then the messages page should say "Messages deleted"
```

Pattern: `/^the messages page should say "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-the-messages-page-should-say

### When I go to my inbox

Open my inbox or my sent box (the "Messages" tab of the account logged in) and wait for its conversations.

```gherkin
When I go to my inbox
Given I am on my sent box
And we go to my inbox
When I go to my sent box
Given we are on my inbox
```

Pattern: `/^(?:(?:I am |we are )+on|(?:I |we )*go to) my (inbox|sent box)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-go-to-my-inbox

### Then the box should list the conversation "Welcome to the club" with "Organizer Test"

Assert the box of messages on the page lists (or does not list) a conversation by its subject, and, when given, from or to whom, and whether it was unread when the inbox opened (the box reads its first conversation in its preview).

```gherkin
Then the box should list the conversation "Welcome to the club" with "Organizer Test"
And the box should list the unread conversation "Welcome to the club" with "organizer"
Then the box should not list the conversation "Webship test message"
And the box should list the conversation "Webship test message" with "member"
Then the box should list the conversation "Webship test message"
```

Pattern: `/^the box should( not)* list the (unread )?conversation "([^"]*)"(?: with "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-the-box-should-list-the-conversation-with

### When I open the conversation "Welcome to the club"

Open a conversation of the box on the page by its subject, and wait for its messages.

```gherkin
When I open the conversation "Welcome to the club"
And I open the conversation "Webship test message"
When we open the conversation "Welcome to the club"
And I open the conversation "Webship test: the meeting"
When I open the conversation "Webship test question"
```

Pattern: `/^(I |we )*open the conversation "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-open-the-conversation

### Then the conversation should show "Hi Member, welcome!" from "organizer"

Assert the conversation that is open shows (or does not show) a message by its words, and, when given, from whom.

```gherkin
Then the conversation should show "Hi Member, welcome!" from "organizer"
And the conversation should show "Webship test reply" from "Member Test"
Then the conversation should not show "Webship test reply"
And the conversation should show "Hello from a test."
Then the conversation should show "See you on Thursday." from "member"
```

Pattern: `/^the conversation should( not)* show "([^"]*)"(?: from "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-the-conversation-should-show-from

### When I reply "Webship test reply" to the conversation

Answer the conversation that is open ("Send a Reply"), and wait for the answer at its end.

```gherkin
When I reply "Webship test reply" to the conversation
And we reply "Webship test: thanks!" to the conversation
When I reply "Webship test reply two" to the conversation
And I reply "Webship test: see you" to the conversation
When I reply "Webship test reply" to the conversation
```

Pattern: `/^(I |we )*reply "([^"]*)" to the conversation$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-reply-to-the-conversation

### When I delete the conversation

Delete the conversation that is open ("Delete conversation."), for the account logged in; check the site's answer ("Messages deleted").

```gherkin
When I delete the conversation
And we delete the conversation
When I delete the conversation
Then I delete the conversation
And I delete the conversation
```

Pattern: `/^(I |we )*delete the conversation$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-delete-the-conversation

### Given there is no conversation "Webship test message"

Remove a conversation of an earlier run that was stopped half way, by its subject, for every account of the users registry.

```gherkin
Given there is no conversation "Webship test message"
Given there is no conversation "Webship test: the meeting"
And there is no conversation "Webship test message two"
Given there is no conversation "Webship test question"
And there is no conversation "Webship test message"
```

Pattern: `/^there is no conversation "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/given-there-is-no-conversation

### When I go to my notifications

Open my notifications (the "Notifications" tab of the account logged in): its unread ones, or its read ones.

```gherkin
When I go to my notifications
Given I am on my read notifications
And we go to my notifications
When I go to my read notifications
Given we are on my notifications
```

Pattern: `/^(?:(?:I am |we are )+on|(?:I |we )*go to) my (read )?notifications$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-go-to-my-notifications

### Then my notifications should list "You have a friendship request from Newcomer Test"

Assert the notifications on the page list (or do not list) one by its words ("You have a friendship request from Newcomer Test", "Organizer Test sent you a new private message").

```gherkin
Then my notifications should list "You have a friendship request from Newcomer Test"
And my notifications should list "sent you a new private message"
Then my notifications should not list "You have a friendship request from Newcomer Test"
And my notifications should list "Newcomer Test requests group membership"
Then my notifications should not list "requests group membership"
```

Pattern: `/^my notifications should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-my-notifications-should-list

### When I mark the notification "You have a friendship request from Newcomer Test" as read

Mark a notification of the page as read ("Read"), by its words; it is unread again when the scenario ends.

```gherkin
When I mark the notification "You have a friendship request from Newcomer Test" as read
And I mark the notification "sent you a new private message" as read
When we mark the notification "requests group membership" as read
And I mark the notification "Newcomer Test" as read
When I mark the notification "friendship request" as read
```

Pattern: `/^(I |we )*mark the notification "([^"]*)" as read$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-mark-the-notification-as-read

### When I delete the notification "You have a friendship request from Newcomer Test"

Delete a notification of the page ("Delete", which asks "Are you sure?"), by its words.

```gherkin
When I delete the notification "You have a friendship request from Newcomer Test"
And I delete the notification "sent you a new private message"
When we delete the notification "requests group membership"
And I delete the notification "Newcomer Test"
When I delete the notification "friendship request"
```

Pattern: `/^(I |we )*delete the notification "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-delete-the-notification

### When I set my profile field "Location" to "Nairobi, Kenya"

Put a value in a field of my profile form (the account logged in), opening the form on the group of fields that holds it; a list of choices takes them comma-separated ("Design, Writing"). The field gets its value back when the scenario ends. "When I save my profile" sends the form.

```gherkin
When I set my profile field "Location" to "Nairobi, Kenya"
And I set my profile field "Skills" to "Design, Writing"
When I set my profile field "About me" to "Webship test: a profile written by a test."
And we set my profile field "Website" to "https://example.com/member"
When I set my profile field "Location" to ""
```

Pattern: `/^(I |we )*set my profile field "([^"]*)" to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-set-my-profile-field-to

### When I let "All Members" see my profile field "Location"

Choose who may see a field of my profile ("Everyone", "Only Me", "All Members", "My Friends"): its "Change" button, the level, "Close". The level comes back when the scenario ends. "When I save my profile" sends the form.

```gherkin
When I let "All Members" see my profile field "Location"
And I let "Only Me" see my profile field "About me"
When we let "My Friends" see my profile field "Location"
And I let "Everyone" see my profile field "Location"
When I let "Only Me" see my profile field "Skills"
```

Pattern: `/^(I |we )*let "([^"]*)" see my profile field "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-let-see-my-profile-field

### When I save my profile

Send the profile form ("Save Changes") and check the site saved it ("Changes saved.").

```gherkin
When I save my profile
And we save my profile
When I save my profile
Then I save my profile
And I save my profile
```

Pattern: `/^(I |we )*save my profile$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-save-my-profile

### Then my profile field "Location" should be seen by "All Members"

Assert who may see a field of the profile form, as its line reads ("This field may be seen by: All Members").

```gherkin
Then my profile field "Location" should be seen by "All Members"
And my profile field "About me" should be seen by "Everyone"
Then my profile field "Location" should be seen by "Everyone"
And my profile field "Skills" should be seen by "Only Me"
Then my profile field "Location" should be seen by "My Friends"
```

Pattern: `/^my profile field "([^"]*)" should be seen by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-my-profile-field-should-be-seen-by

### Then my profile field "Location" should be "Nairobi"

Assert a field of my profile form holds a value (a list of choices: the checked ones, comma-separated).

```gherkin
Then my profile field "Location" should be "Nairobi"
And my profile field "Skills" should be "Design"
Then my profile field "Name" should be "Member Test"
And my profile field "Location" should be "Nairobi, Kenya"
Then my profile field "Website" should be ""
```

Pattern: `/^my profile field "([^"]*)" should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-my-profile-field-should-be

### Given I am on the registration page

Open the registration form of the community ("/register/"; `worldParameters.community.register` names another address). A logged-in account is sent elsewhere: log out first.

```gherkin
Given I am on the registration page
When I go to the registration page
Given we are on the registration page
And I go to the registration page
When we go to the registration page
```

Pattern: `/^(?:(?:I am |we are )+on|(?:I |we )*go to) the registration page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/given-i-am-on-the-registration-page

### Then the registration form should ask for "Username"

Assert the registration form asks (or does not ask) for a field, by its label ("Username (required)", "Name").

```gherkin
Then the registration form should ask for "Username"
And the registration form should ask for "Email Address"
Then the registration form should ask for "Name (required)"
And the registration form should not ask for "Location"
Then the registration form should ask for "Choose a Password"
```

Pattern: `/^the registration form should( not)* ask for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-the-registration-form-should-ask-for

### When I try to register as "member" with the email "member@example.com" and the name "Webship test person"

Fill in the registration form with a login, an address and a name (the password of the users registry's first account) and send it, to see it refused: the suites never make an account, so the step fails when the site took the registration (and asks the administration to remove the signup when the scenario ends).

```gherkin
When I try to register as "member" with the email "member@example.com" and the name "Webship test person"
And I try to register as "webship-test" with the email "member@example.com" and the name "Webship test person"
When we try to register as "member" with the email "webship-test@example.com" and the name "Webship test person"
And I try to register as "organizer" with the email "organizer@example.com" and the name "Webship test"
When I try to register as "member" with the email "not-an-address" and the name "Webship test person"
```

Pattern: `/^(I |we )*try to register as "([^"]*)" with the email "([^"]*)" and the name "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-try-to-register-as-with-the-email-and-the-name

### Then the registration should be refused with "Sorry, that username already exists!"

Assert the registration form refused what it got, with its message ("Sorry, that username already exists!", "Sorry, that email address is already used!", "Please check your email address.").

```gherkin
Then the registration should be refused with "Sorry, that username already exists!"
And the registration should be refused with "Sorry, that email address is already used!"
Then the registration should be refused with "username already exists"
And the registration should be refused with "Please check your email address."
Then the registration should be refused with "email address is already used"
```

Pattern: `/^the registration should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-the-registration-should-be-refused-with

### Then a community mail "New friendship request from Newcomer Test" should be sent to "member"

Assert the community sent (since the scenario began) a mail to an account of the users registry, or to an address, whose subject holds some words; the site's name it puts first ("[Webship Community] ") aside.

```gherkin
Then a community mail "New friendship request from Newcomer Test" should be sent to "member"
And a community mail "New message from Organizer Test" should be sent to "member"
Then a community mail "Membership request for group: Design Circle" should be sent to "organizer"
And a community mail "replied to one of your updates" should be sent to "organizer"
Then a community mail "New friendship request" should be sent to "member@example.com"
```

Pattern: `/^a community mail "([^"]*)" should be sent to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-a-community-mail-should-be-sent-to

### Then no community mail should be sent to "newcomer"

Assert the community sent no mail (since the scenario began) to an account, or none whose subject holds some words.

```gherkin
Then no community mail should be sent to "newcomer"
And no community mail "New friendship request" should be sent to "member"
Then no community mail should be sent to "moderator"
And no community mail "New message" should be sent to "organizer"
Then no community mail "Membership request" should be sent to "organizer"
```

Pattern: `/^no community mail(?: "([^"]*)")? should be sent to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-no-community-mail-should-be-sent-to

### Then the community mail "New friendship request from Newcomer Test" to "member" should contain "Newcomer Test wants to add you as a friend"

Assert the newest mail to an account whose subject holds some words carries a text in its body.

```gherkin
Then the community mail "New friendship request from Newcomer Test" to "member" should contain "Newcomer Test wants to add you as a friend"
And the community mail "New message from Organizer Test" to "member" should contain "Webship test message"
Then the community mail "New friendship request" to "member" should contain "To accept this request"
And the community mail "Membership request for group" to "organizer" should contain "Newcomer Test wants to join the group"
Then the community mail "New message" to "member" should contain "Hello from a test."
```

Pattern: `/^the community mail "([^"]*)" to "([^"]*)" should contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-the-community-mail-to-should-contain

### When I turn off the email for "A member sends you a new message"

Turn an e-mail of my settings on or off ("Settings", "Email": "Yes, send email" or "No, do not send email" for an event), and save the settings; the choice comes back when the scenario ends.

```gherkin
When I turn off the email for "A member sends you a new message"
And I turn on the email for "A member sends you a new message"
When we turn off the email for "A member sends you a friendship request"
And I turn off the email for "A member invites you to join a group"
When I turn on the email for "A member sends you a friendship request"
```

Pattern: `/^(I |we )*turn (on|off) the email for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/when-i-turn-off-the-email-for

### Then the email for "A member sends you a new message" should be off

Assert an e-mail of my settings is on or off.

```gherkin
Then the email for "A member sends you a new message" should be off
And the email for "A member sends you a new message" should be on
Then the email for "A member sends you a friendship request" should be on
And the email for "A member invites you to join a group" should be off
Then the email for "A member sends you a friendship request" should be off
```

Pattern: `/^the email for "([^"]*)" should be (on|off)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-the-email-for-should-be-off

### Then the community component "Friend Connections" should be active

Assert a component of the community is active (or not) in its settings ("Settings", "BuddyPress", "Components"): "Friend Connections", "User Groups", "Private Messaging", "Activity Streams", "Extended Profiles", "Notifications".

```gherkin
Then the community component "Friend Connections" should be active
And the community component "User Groups" should be active
Then the community component "Site Tracking" should not be active
And the community component "Private Messaging" should be active
Then the community component "Activity Streams" should be active
```

Pattern: `/^the community component "([^"]*)" should( not)* be active$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-the-community-component-should-be-active

### Then the profile fields should list "Location" in "Base (Primary)"

Assert the profile fields of the administration ("Users", "Profile Fields") list a field in a group of fields ("Base (Primary)", "Work").

```gherkin
Then the profile fields should list "Location" in "Base (Primary)"
And the profile fields should list "Skills" in "Work"
Then the profile fields should list "Name" in "Base (Primary)"
And the profile fields should list "Website" in "Work"
Then the profile fields should list "About me" in "Base (Primary)"
```

Pattern: `/^the profile fields should list "([^"]*)" in "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-the-profile-fields-should-list-in

### Then the administration's groups should list "Webship Club"

Assert the groups of the administration ("Groups") list (or do not list) a group, and, when given, with a text of its row ("Hidden", "Private").

```gherkin
Then the administration's groups should list "Webship Club"
And the administration's groups should list "Core Team" with "Hidden"
Then the administration's groups should not list "Webship test group"
And the administration's groups should list "Design Circle" with "Private"
Then the administration's groups should list "Webship Club" with "Public"
```

Pattern: `/^the administration's groups should( not)* list "([^"]*)"(?: with "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-the-administration-s-groups-should-list

### Then the administration's activity should list "Welcome to the Webship Community!"

Assert the activity of the administration ("Activity") lists (or does not list) an item by words of its text.

```gherkin
Then the administration's activity should list "Welcome to the Webship Community!"
And the administration's activity should list "Club meeting on Thursday"
Then the administration's activity should not list "Webship test update"
And the administration's activity should list "The new pattern library is out"
Then the administration's activity should not list "Webship test comment"
```

Pattern: `/^the administration's activity should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/buddypress-step-definitions/then-the-administration-s-activity-should-list
