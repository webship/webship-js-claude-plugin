# @webship-js/jitsi-meet-steps

> Source: @webship-js/jitsi-meet-steps 2.0.0 (npm, MIT), https://github.com/webship/jitsi-meet-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I send the chat message "Hello everyone"
- Then the chat should show the message "Hello everyone"
- When I create the poll "Lunch?" with the answers "Pizza, Salad"
- When I vote "Pizza" in the poll "Lunch?"
- Then the poll "Lunch?" should show 1 vote for "Pizza"
- Given I am the person "Hana"
- When I switch to the person "Sam"
- Given I am on the meeting start page
- When I start the meeting "weekly-sync" from the start page
- Then the recent meetings should list "weekly-sync"
- When I open the meeting "weekly-sync"
- When I join the meeting as "Sam"
- When I join the meeting "weekly-sync" as "Sam"
- Given I join the meeting "weekly-sync" as the host "host" named "Hana"
- When I log in as the host "host"
- When I enter the meeting password "room-secret"
- Then I should be in the meeting
- Then I should be waiting for the host
- Then the meeting should be named "Weekly Sync"
- When I open the participants pane
- Then the meeting should have 2 participants
- Then the participants pane should list "Sam"
- Then "Sam" should have a raised hand
- Then "Sam" should be waiting in the lobby
- When I admit "Sam" from the lobby
- When I mute "Sam"
- When I turn on the lobby
- Then the lobby should be on
- When I set the meeting password "room-secret"
- Then the meeting should have a password
- When I close the "Security Options" dialog
- When I open the "Profile" tab of my settings
- When I change my name to "Hana K."
- Then my name in the meeting should be "Hana"
- When I turn off my microphone
- Then my microphone should be on
- When I enter the tile view
- Then the meeting should be in the tile view
- When I raise my hand
- When I choose "Security options" from the more actions menu
- Then the meeting should tell me "Sam joined the meeting"
- When I leave the meeting
- When I end the meeting for everyone
- Then I should be on the meeting start page

Cucumber step definitions for the video meeting server Jitsi Meet, a pack for webship-js (Playwright and Cucumber): the start page and its room name, the screen before a meeting (name, camera and microphone), joining, the host's sign-in and the guest who waits for the host, the toolbar (microphone, camera, tile view, raise hand), the chat, the participants pane, the security options (lobby, password), the settings, a second participant in the same scenario, and leaving, all waited on through the app's own signals. Media comes from the browser's fake camera and microphone; the suite keeps nothing on the server.

- Install: `npm install --save-dev @webship-js/jitsi-meet-steps`
- npm: https://www.npmjs.com/package/@webship-js/jitsi-meet-steps
- Source: https://github.com/webship/jitsi-meet-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/jitsi-meet-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (44)

### When I send the chat message "Hello everyone"

Sends a chat message to everyone in the meeting (opens the chat when it is closed), then waits until the chat shows it as the person's own.

```gherkin
When I send the chat message "Hello everyone"
When I send the chat message "The slides are ready"
And I send the chat message "Hi"
When send the chat message "Hello everyone"
When we send the chat message "Good morning"
```

Pattern: `/^(?:I |we )*send the chat message "([^"]+)"$/`

### Then the chat should show the message "Hello everyone"

The chat shows a message (its whole text), from a person when the step names one; or does not. The chat must be open: a message that arrives while it is closed shows as a notice only.

```gherkin
Then the chat should show the message "Hello everyone"
Then the chat should show the message "Hello everyone" from "Hana"
Then the chat should not show the message "Goodbye"
And the chat should show the message "Hi" from "Sam"
Then chat should show the message "Hello everyone"
```

Pattern: `/^(?:the )*chat should( not)* show the message "([^"]+)"(?: from "([^"]+)")*$/`

### When I create the poll "Lunch?" with the answers "Pizza, Salad"

Makes a poll in the chat's "Polls" tab: its question and two or more answers, then sends it to the meeting.

```gherkin
When I create the poll "Lunch?" with the answers "Pizza, Salad"
When I create the poll "Next meeting?" with the answers "Monday, Tuesday and Friday"
And I create the poll "Ready?" with the answers "Yes, No"
When create the poll "Lunch?" with the answers "Pizza, Salad, Soup"
When we create the poll "Lunch?" with the answers "Pizza and Salad"
```

Pattern: `/^(?:I |we )*create the poll "([^"]+)" with the answers "([^"]+)"$/`

### When I vote "Pizza" in the poll "Lunch?"

Votes in a poll of the chat's "Polls" tab: ticks one or more answers and presses "Submit", then waits for the results.

```gherkin
When I vote "Pizza" in the poll "Lunch?"
When I vote "Monday, Friday" in the poll "Next meeting?"
And I vote "Yes" in the poll "Ready?"
When vote "Salad" in the poll "Lunch?"
When we vote "Pizza and Soup" in the poll "Lunch?"
```

Pattern: `/^(?:I |we )*vote "([^"]+)" in the poll "([^"]+)"$/`

### Then the poll "Lunch?" should show 1 vote for "Pizza"

The results of a poll the person voted in: an answer has a number of votes ("Pizza 1 (100%)"). Waits for the votes of the others too.

```gherkin
Then the poll "Lunch?" should show 1 vote for "Pizza"
Then the poll "Lunch?" should show 0 votes for "Salad"
And the poll "Next meeting?" should show 2 votes for "Monday"
Then poll "Lunch?" should show 1 vote for "Pizza"
But the poll "Ready?" should show 0 votes for "No"
```

Pattern: `/^(?:the )*poll "([^"]+)" should show (\d+) votes? for "([^"]+)"$/`

### Given I am the person "Hana"

Names the person whose browser the steps act in now (the scenario's own browser, before any other person comes).

```gherkin
Given I am the person "Hana"
Given I am the person "Sam"
And I am the person "The host"
Given am the person "Hana"
Given we am the person "Lea"
```

Pattern: `/^(?:I |we )*am the person "([^"]+)"$/`

### When I switch to the person "Sam"

Acts as another person from now on: one already in the scenario, or a new one, who gets a browser of their own (cookies and storage of their own, as on another computer). The scenario's first browser is "first" until a step names it.

```gherkin
When I switch to the person "Sam"
When I switch to the person "Hana"
And I switch to the person "first"
Given I switch to the person "Lea"
When switch to the person "Sam"
```

Pattern: `/^(?:I |we )*switch to the person "([^"]+)"$/`

### Given I am on the meeting start page

Opens the start page of the meeting server (its room name box).

```gherkin
Given I am on the meeting start page
When I go to the meeting start page
And I am on the meeting start page
Given am on the meeting start page
When we go to the meeting start page
```

Pattern: `/^(?:I |we )*(?:am on|go to) the meeting start page$/`

### When I start the meeting "weekly-sync" from the start page

Starts a meeting from the start page: types its room name and presses "Start meeting", then waits for the screen before the meeting.

```gherkin
When I start the meeting "weekly-sync" from the start page
When I start the meeting "design review" from the start page
And I start the meeting "team-call" from the start page
When start the meeting "weekly-sync" from the start page
When we start the meeting "standup" from the start page
```

Pattern: `/^(?:I |we )*start the meeting "([^"]+)" from the start page$/`

### Then the recent meetings should list "weekly-sync"

The start page's list of recent meetings lists a room, or does not (the browser keeps the list of the meetings the person was in).

```gherkin
Then the recent meetings should list "weekly-sync"
Then the recent meetings should not list "board-meeting"
And the recent meetings should list "team-call"
Then recent meetings should list "weekly-sync"
But the recent meetings should not list "weekly-sync"
```

Pattern: `/^(?:the )*recent meetings should( not)* list "([^"]+)"$/`

### When I open the meeting "weekly-sync"

Opens a meeting by its own address (the room name, or a path) and waits for the screen before the meeting.

```gherkin
When I open the meeting "weekly-sync"
Given I open the meeting "design-review"
And I open the meeting "/team-call"
When open the meeting "weekly-sync"
When we open the meeting "standup"
```

Pattern: `/^(?:I |we )*open the meeting "([^"]+)"$/`

### When I join the meeting as "Sam"

Joins the meeting of the screen before it (with the name given, or the one in its box), and waits until the person is in it, waits for the host, is asked for the password, or asks to join.

```gherkin
When I join the meeting as "Sam"
When I join the meeting
And I join the meeting as "Hana"
When join the meeting as "Lea"
When we join the meeting as "The guests"
```

Pattern: `/^(?:I |we )*join the meeting(?: as "([^"]+)")*$/`

### When I join the meeting "weekly-sync" as "Sam"

Opens a meeting by its room name and joins it with a name, in one step.

```gherkin
When I join the meeting "weekly-sync" as "Sam"
Given I join the meeting "design-review" as "Hana"
And I join the meeting "team-call" as "Lea"
When join the meeting "weekly-sync" as "Sam"
When we join the meeting "standup" as "The guests"
```

Pattern: `/^(?:I |we )*join the meeting "([^"]+)" as "([^"]+)"$/`

### Given I join the meeting "weekly-sync" as the host "host" named "Hana"

Joins a meeting by its room name as its host: joins with a name, and when the meeting waits for its host, signs in with an account of worldParameters.users (its handle).

```gherkin
Given I join the meeting "weekly-sync" as the host "host" named "Hana"
When I join the meeting "design-review" as the host "cohost" named "Lea"
And I join the meeting "team-call" as the host "host" named "The host"
Given join the meeting "weekly-sync" as the host "host" named "Hana"
Given we join the meeting "standup" as the host "host" named "Hana"
```

Pattern: `/^(?:I |we )*join the meeting "([^"]+)" as the host "([^"]+)" named "([^"]+)"$/`

### When I log in as the host "host"

Signs in as the host when the meeting waits for its host ("Log-in" in the "Waiting for a moderator…" dialog), with an account of worldParameters.users, and waits until the person is in the meeting. A refusal fails with the dialog's own words.

```gherkin
When I log in as the host "host"
When I log in as the host "cohost"
And I log in as the host "host"
When log in as the host "host"
When we log in as the host "cohost"
```

Pattern: `/^(?:I |we )*log in as the host "([^"]+)"$/`

### When I enter the meeting password "room-secret"

Types the meeting's password in the "Password required" dialog and presses "OK", then waits until the person is in the meeting (a wrong password leaves the dialog open).

```gherkin
When I enter the meeting password "room-secret"
When I enter the meeting password "1234"
And I enter the meeting password "room-secret"
When enter the meeting password "room-secret"
When we enter the meeting password "room-secret"
```

Pattern: `/^(?:I |we )*enter the meeting password "([^"]*)"$/`

### Then I should be in the meeting

The person is in the meeting (its toolbar shows the participants), or is not.

```gherkin
Then I should be in the meeting
Then I should not be in the meeting
And I should be in the meeting
Then should be in the meeting
But we should not be in the meeting
```

Pattern: `/^(?:I |we )*should( not)* be in the meeting$/`

### Then I should be waiting for the host

Where the person waits before the meeting: for its host ("Waiting for a moderator…"), for the meeting's password ("Password required"), or in its lobby ("Asking to join meeting…").

```gherkin
Then I should be waiting for the host
Then I should be asked for the meeting password
Then I should be waiting in the lobby
And I should be waiting for the host
Then should be waiting in the lobby
```

Pattern: `/^(?:I |we )*should be (waiting for the host|asked for the meeting password|waiting in the lobby)$/`

### Then the meeting should be named "Weekly Sync"

The meeting's name, as the screen before it shows it, and the meeting on its top bar while the toolbar shows (the app shows that bar once others are in the meeting): the room name in words, "weekly-sync" shows as "Weekly Sync".

```gherkin
Then the meeting should be named "Weekly Sync"
Then the meeting should be named "Design Review"
And the meeting should be named "Team Call"
Then meeting should be named "Weekly Sync"
But the meeting should not be named "Board Meeting"
```

Pattern: `/^(?:the )*meeting should( not)* be named "([^"]+)"$/`

### When I open the participants pane

Opens or closes a side pane of the meeting: the participants pane or the chat.

```gherkin
When I open the participants pane
When I close the participants pane
When I open the chat
And I close the chat
When open the participants pane
```

Pattern: `/^(?:I |we )*(open|close) the (participants pane|chat)$/`

### Then the meeting should have 2 participants

The meeting has a number of participants (the participants pane's count, or the toolbar button's while it is closed); waits until it does, as people come and go.

```gherkin
Then the meeting should have 2 participants
Then the meeting should have 1 participant
And the meeting should have 3 participants
Then meeting should have 2 participants
But the meeting should have 1 participant
```

Pattern: `/^(?:the )*meeting should have (\d+) participants?$/`

### Then the participants pane should list "Sam"

The participants pane lists a person by name (the person's own row reads "(you)"), or does not; "as a moderator" checks the row's "Moderator" badge too. Opens the pane when it is closed.

```gherkin
Then the participants pane should list "Sam"
Then the participants pane should list "Hana" as a moderator
Then the participants pane should not list "Lea"
And the participants pane should list "Sam"
Then participants pane should list "Hana" as a moderator
```

Pattern: `/^(?:the )*participants pane should( not)* list "([^"]+)"( as a moderator)*$/`

### Then "Sam" should have a raised hand

A person in the meeting has a raised hand, or not (the "Hand raised" mark of the person's row in the participants pane). Opens the pane when it is closed.

```gherkin
Then "Sam" should have a raised hand
Then "Sam" should not have a raised hand
And "Hana" should have a raised hand
Then "Lea" should not have a raised hand
But "Sam" should have a raised hand
```

Pattern: `/^"([^"]+)" should( not)* have a raised hand$/`

### Then "Sam" should be waiting in the lobby

A person waits in the meeting's lobby, or does not (the lobby list of the participants pane, which a moderator sees). Opens the pane when it is closed.

```gherkin
Then "Sam" should be waiting in the lobby
Then "Sam" should not be waiting in the lobby
And "Lea" should be waiting in the lobby
Then "Hana" should not be waiting in the lobby
But "Sam" should be waiting in the lobby
```

Pattern: `/^"([^"]+)" should( not)* be waiting in the lobby$/`

### When I admit "Sam" from the lobby

Admits or rejects a person who waits in the lobby (a moderator, from the participants pane), then waits until the person's lobby row is gone.

```gherkin
When I admit "Sam" from the lobby
When I reject "Sam" from the lobby
And I admit "Lea" from the lobby
When admit "Sam" from the lobby
When we reject "Lea" from the lobby
```

Pattern: `/^(?:I |we )*(admit|reject) "([^"]+)" from the lobby$/`

### When I mute "Sam"

What a moderator does to a person in the meeting from the participants pane: mutes the person's microphone, makes the person a moderator (and confirms), or kicks the person out (and confirms). Waits until it is done: the person's row shows "Moderator", or the row is gone.

```gherkin
When I mute "Sam"
When I make "Sam" a moderator
When I kick "Sam" out of the meeting
And I mute "Lea"
When we kick "Lea" out of the meeting
```

Pattern: `/^(?:I |we )*(?:(mute) "([^"]+)"|make "([^"]+)" a (moderator)|(kick) "([^"]+)" out of the meeting)$/`

### When I turn on the lobby

Turns the meeting's lobby on or off (a moderator: "Enable lobby" of the security options, opened from the "More actions" menu when it is closed), then waits until the switch says so.

```gherkin
When I turn on the lobby
When I turn off the lobby
And I turn on the lobby
When turn on the lobby
When we turn off the lobby
```

Pattern: `/^(?:I |we )*turn (on|off) the lobby$/`

### Then the lobby should be on

The meeting's lobby is on or off, as the security options say (opened when they are closed).

```gherkin
Then the lobby should be on
Then the lobby should be off
And the lobby should be on
Then lobby should be off
But the lobby should be off
```

Pattern: `/^(?:the )*lobby should be (on|off)$/`

### When I set the meeting password "room-secret"

Sets the meeting's password (a moderator, in the security options), or removes it; then waits until the dialog says so.

```gherkin
When I set the meeting password "room-secret"
When I remove the meeting password
And I set the meeting password "1234"
When set the meeting password "room-secret"
When we remove the meeting password
```

Pattern: `/^(?:I |we )*(?:set the meeting password "([^"]+)"|(remove) the meeting password)$/`

### Then the meeting should have a password

The meeting has a password, or not, as the security options say ("Password: ******").

```gherkin
Then the meeting should have a password
Then the meeting should not have a password
And the meeting should have a password
Then meeting should have a password
But the meeting should not have a password
```

Pattern: `/^(?:the )*meeting should( not)* have a password$/`

### When I close the "Security Options" dialog

Closes a dialog of the meeting by its title ("Security Options", "Settings"), with its own "Close dialog" button.

```gherkin
When I close the "Security Options" dialog
When I close the "Settings" dialog
And I close the "Security Options" dialog
When close the "Settings" dialog
When we close the "Security Options" dialog
```

Pattern: `/^(?:I |we )*close the "([^"]+)" dialog$/`

### When I open the "Profile" tab of my settings

Opens the person's settings at a tab ("Audio", "Video", "Profile", "General" …), from the "More actions" menu.

```gherkin
When I open the "Profile" tab of my settings
When I open the "General" tab of my settings
And I open the "Audio" tab of my settings
When open the "Video" tab of my settings
When we open the "Profile" tab of my settings
```

Pattern: `/^(?:I |we )*open the "([^"]+)" tab of my settings$/`

### When I change my name to "Hana K."

Changes the person's name in the meeting (the "Name" of the settings' "Profile" tab, then "OK"), and waits until the person's own picture carries it.

```gherkin
When I change my name to "Hana K."
When I change my name to "Sam from sales"
And I change my name to "Lea"
When change my name to "Hana"
When we change my name to "The guests"
```

Pattern: `/^(?:I |we )*change my name to "([^"]+)"$/`

### Then my name in the meeting should be "Hana"

The person's name in the meeting (on the person's own picture), or not.

```gherkin
Then my name in the meeting should be "Hana"
Then my name in the meeting should not be "Sam"
And my name in the meeting should be "Hana K."
Then my name in the meeting should be "Lea"
But my name in the meeting should not be "Hana"
```

Pattern: `/^my name in the meeting should( not)* be "([^"]+)"$/`

### When I turn off my microphone

Turns the person's microphone or camera on or off (its toolbar button, on the screen before the meeting or in it), then waits until its button says so.

```gherkin
When I turn off my microphone
When I turn on my microphone
When I turn off my camera
And I turn on my camera
When turn off my microphone
```

Pattern: `/^(?:I |we )*turn (on|off) my (microphone|camera)$/`

### Then my microphone should be on

The person's microphone or camera is on or off, as its toolbar button says ("Mute microphone" while it is on, "Start camera" while it is off).

```gherkin
Then my microphone should be on
Then my microphone should be off
Then my camera should be on
And my camera should be off
Then microphone should be on
```

Pattern: `/^(?:my )*(microphone|camera) should be (on|off)$/`

### When I enter the tile view

Enters or leaves the tile view (everyone's picture side by side), then waits until the toolbar says so.

```gherkin
When I enter the tile view
When I leave the tile view
And I enter the tile view
When enter the tile view
When we leave the tile view
```

Pattern: `/^(?:I |we )*(enter|leave) the tile view$/`

### Then the meeting should be in the tile view

The meeting shows the tile view, or does not (its toolbar's button reads "Exit tile view" in it).

```gherkin
Then the meeting should be in the tile view
Then the meeting should not be in the tile view
And the meeting should be in the tile view
Then meeting should be in the tile view
But the meeting should not be in the tile view
```

Pattern: `/^(?:the )*meeting should( not)* be in the tile view$/`

### When I raise my hand

Raises or lowers the person's hand, then waits until the toolbar's button says so.

```gherkin
When I raise my hand
When I lower my hand
And I raise my hand
When raise my hand
When we lower my hand
```

Pattern: `/^(?:I |we )*(raise|lower) my hand$/`

### When I choose "Security options" from the more actions menu

Chooses an item of the toolbar's "More actions" menu by its button's name ("Security options", "Open settings", "Toggle participants statistics", "Toggle shortcuts" …).

```gherkin
When I choose "Security options" from the more actions menu
When I choose "Open settings" from the more actions menu
And I choose "Toggle shortcuts" from the more actions menu
When choose "Security options" from the more actions menu
When we choose "Embed meeting" from the more actions menu
```

Pattern: `/^(?:I |we )*choose "([^"]+)" from the more actions menu$/`

### Then the meeting should tell me "Sam joined the meeting"

The app tells the person something: a notice ("Sam joined the meeting"), an alert ("Join request rejected."), or a dialog's message ("The meeting has been terminated"); a part of its text is enough. Or it does not (anymore).

```gherkin
Then the meeting should tell me "Sam joined the meeting"
Then the meeting should tell me "Your join request was rejected by a moderator."
Then the meeting should tell me "The meeting has been terminated"
And the meeting should tell me "kicked you out of the meeting"
But the meeting should not tell me "The meeting has been terminated"
```

Pattern: `/^(?:the )*meeting should( not)* tell me "([^"]+)"$/`

### When I leave the meeting

Leaves the meeting ("Leave the meeting"; a moderator with others in it chooses "Leave meeting"), and waits until the person is out of it and the app shows the start page again (it has hung up then).

```gherkin
When I leave the meeting
And I leave the meeting
When leave the meeting
When we leave the meeting
Then I leave the meeting
```

Pattern: `/^(?:I |we )*leave the meeting$/`

### When I end the meeting for everyone

Ends the meeting for everyone in it (a moderator: "Leave the meeting", then "End meeting for all"), and waits until the app says the meeting has been terminated.

```gherkin
When I end the meeting for everyone
And I end the meeting for everyone
When end the meeting for everyone
When we end the meeting for everyone
Then I end the meeting for everyone
```

Pattern: `/^(?:I |we )*end the meeting for everyone$/`

### Then I should be on the meeting start page

The person is back on the start page (after leaving a meeting the app goes there).

```gherkin
Then I should be on the meeting start page
And I should be on the meeting start page
Then should be on the meeting start page
Then we should be on the meeting start page
But I should not be on the meeting start page
```

Pattern: `/^(?:I |we )*should( not)* be on the meeting start page$/`
