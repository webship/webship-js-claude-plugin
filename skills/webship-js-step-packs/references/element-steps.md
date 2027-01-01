# @webship-js/element-steps

> Source: @webship-js/element-steps 2.0.1 (npm, MIT), https://github.com/webship/element-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I invite "bob" to the room
- Then the room list should show an invite to the room "Weekly sync"
- When I accept the invite to the room "Weekly sync"
- Then the member list should show "Bob"
- When I send the message "Hello from Alice"
- Then the timeline should show the message "Hello from Alice"
- When I create the room "Weekly sync"
- When I open the room "Weekly sync"
- Then the room list should show the room "Weekly sync"
- Then I should be in the room "Weekly sync"
- When I leave the room "Weekly sync"
- When I log in as "alice"
- Given I am logged in as "alice"
- When I try to log in as "alice" with a wrong password
- When I try to log in with the username "nobody" and the password "Not-the-password-1"
- Then the login should be refused with "Incorrect username and/or password."
- Then I should be logged in as "alice"
- When I log out
- When I close the notices
- When I open the room settings
- When I open the "Security & Privacy" tab of the room settings
- When I set the room topic to "Plans and notes"
- Then the room settings should show the topic "Plans and notes"
- Then the room access should be "Invite only"
- When I close the room settings

Cucumber step definitions for the Element web chat app on a Matrix homeserver, a pack for webship-js (Playwright and Cucumber): signing in and out (with the identity check of a new device), the room list, creating a room, sending a message and seeing it in the timeline, inviting a second account, accepting or declining an invite, the members of a room, the room settings (name, topic, tabs) and leaving a room, all waited on through the app's own signals. The suite leaves every room it makes.

- Install: `npm install --save-dev @webship-js/element-steps`
- npm: https://www.npmjs.com/package/@webship-js/element-steps
- Source: https://github.com/webship/element-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/element-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (25)

### When I invite "bob" to the room

Invite an account of worldParameters.users to the room open now: the member list's "Invite", the account's chat address typed into the search box, its suggestion picked by the account's display name, then "Invite" (and "Invite" again when the app asks about a new contact).

```gherkin
When I invite "bob" to the room
And we invite "alice" to the room
When invite "bob" to the room
Then I invite "bob" to the room
Given I invite "alice" to the room
```

Pattern: `/^(?:I |we )*invite "([^"]*)" to the room$/`

### Then the room list should show an invite to the room "Weekly sync"

The room list shows an invite to a room (or does not: "not"), under its "Invites" section.

```gherkin
Then the room list should show an invite to the room "Weekly sync"
Then the room list should not show an invite to the room "Weekly sync"
And the room list should show an invite to the room "Team news"
Then room list should show an invite to the room "Support"
Then the room list should not show an invite to the room "Team news"
```

Pattern: `/^(?:the )*room list should( not)* show an invite to the room "([^"]*)"$/`

### When I accept the invite to the room "Weekly sync"

Accept or decline an invite to a room: the invite is opened from the room list and its question ("Do you want to join …?") answered. Accepted, the room opens; declined, the invite leaves the room list.

```gherkin
When I accept the invite to the room "Weekly sync"
When I decline the invite to the room "Weekly sync"
And we accept the invite to the room "Team news"
When accept the invite to the room "Support"
Then I decline the invite to the room "Team news"
```

Pattern: `/^(?:I |we )*(accept|decline) the invite to the room "([^"]*)"$/`

### Then the member list should show "Bob"

The member list of the room open now ("People") shows a person by display name (or does not: "not"); an invited person shows too.

```gherkin
Then the member list should show "Bob"
Then the member list should not show "Bob"
And the member list should show "Alice"
Then member list should show "Bob"
Then the member list should not show "Carol"
```

Pattern: `/^(?:the )*member list should( not)* show "([^"]*)"$/`

### When I send the message "Hello from Alice"

Send a message in the room open now: it is typed into the composer ("Send a message…") as a person types, and sent with Enter. The timeline then shows it.

```gherkin
When I send the message "Hello from Alice"
And we send the message "The notes are ready"
When send the message "Welcome Bob"
Then I send the message "See you on Monday"
Given I send the message "Hello"
```

Pattern: `/^(?:I |we )*send the message "([^"]*)"$/`

### Then the timeline should show the message "Hello from Alice"

The timeline of the room open now shows a message that holds the text given (or does not: "not"). A message of an encrypted room sent before this device signed in shows as one it cannot decrypt, not as its text.

```gherkin
Then the timeline should show the message "Hello from Alice"
Then the timeline should not show the message "Goodbye"
And the timeline should show the message "Welcome Bob"
Then timeline should show the message "Hello"
Then the timeline should show the message "Alice invited Bob"
```

Pattern: `/^(?:the )*timeline should( not)* show the message "([^"]*)"$/`

### When I create the room "Weekly sync"

Create a private room from the room list's "New" menu ("New room"), with a name, a topic when given, and end-to-end encryption off when the scenario says "without encryption" (a room whose messages an account reads again from a new device). The room opens: its header names it.

```gherkin
When I create the room "Weekly sync"
When I create the room "Weekly sync" with the topic "Plans for the week"
When I create the room "Team news" without encryption
And we create the room "Team news" with the topic "What is new" without encryption
Given I create the room "Support"
```

Pattern: `/^(?:I |we )*create the room "([^"]*)"(?: with the topic "([^"]*)")?( without encryption)?$/`

### When I open the room "Weekly sync"

Open a room from the room list (sections closed in the list are opened first). An invite opens its question ("Do you want to join …?").

```gherkin
When I open the room "Weekly sync"
And we open the room "Team news"
When open the room "Weekly sync"
Given I open the room "Support"
Then I open the room "Team news"
```

Pattern: `/^(?:I |we )*open the room "([^"]*)"$/`

### Then the room list should show the room "Weekly sync"

The room list shows a room the account is in (or does not: "not"). An invite is not a room the account is in.

```gherkin
Then the room list should show the room "Weekly sync"
Then the room list should not show the room "Weekly sync"
And the room list should show the room "Team news"
Then room list should not show the room "Support"
Then the room list should show the room "Support"
```

Pattern: `/^(?:the )*room list should( not)* show the room "([^"]*)"$/`

### Then I should be in the room "Weekly sync"

The room open now is the named one (its header names it), or is not ("not").

```gherkin
Then I should be in the room "Weekly sync"
Then I should not be in the room "Weekly sync"
And we should be in the room "Team news"
Then should be in the room "Support"
Then I should not be in the room "Support"
```

Pattern: `/^(?:I |we )*should( not)* be in the room "([^"]*)"$/`

### When I leave the room "Weekly sync"

Leave a room through its settings ("Leave room", then "Leave" in the question that follows). The room is opened from the room list first unless it is open; afterwards the room list no longer shows it.

```gherkin
When I leave the room "Weekly sync"
And we leave the room "Team news"
When leave the room "Support"
Then I leave the room "Weekly sync"
Given I leave the room "Team news"
```

Pattern: `/^(?:I |we )*leave the room "([^"]*)"$/`

### When I log in as "alice"

Sign in through the sign-in form as an account of worldParameters.users, by its handle, and prove the session from the user menu (it names the account's chat address). A new device of an account that signed in before has its identity reset with the account's password, as the app asks.

```gherkin
When I log in as "alice"
When I log in as "bob"
And we log in as "alice"
When log in as "bob"
Then I log in as "alice"
```

Pattern: `/^(?:I |we )*log in as "([^"]*)"$/`

### Given I am logged in as "alice"

A session of an account of worldParameters.users, opened through the sign-in form, as the first step of a scenario.

```gherkin
Given I am logged in as "alice"
Given I am logged in as "bob"
Given we are logged in as "alice"
Given am logged in as "bob"
And I am logged in as "alice"
```

Pattern: `/^(?:I |we )*(?:am|are) logged in as "([^"]*)"$/`

### When I try to log in as "alice" with a wrong password

Try to sign in as an account of worldParameters.users with a password that is not its own: the step only fills and sends the form; the next step says what the page should show.

```gherkin
When I try to log in as "alice" with a wrong password
When I try to log in as "bob" with a wrong password
And we try to log in as "alice" with a wrong password
When try to log in as "bob" with a wrong password
Given I try to log in as "alice" with a wrong password
```

Pattern: `/^(?:I |we )*try to log in as "([^"]*)" with a wrong password$/`

### When I try to log in with the username "nobody" and the password "Not-the-password-1"

Try to sign in with a user name and a password the scenario gives (for the refusals).

```gherkin
When I try to log in with the username "nobody" and the password "Not-the-password-1"
When I try to log in with the username "alice" and the password "wrong"
And we try to log in with the username "visitor" and the password "123"
When try to log in with the username "bob" and the password "not-it"
Given I try to log in with the username "someone" and the password "secret"
```

Pattern: `/^(?:I |we )*try to log in with the username "([^"]*)" and the password "([^"]*)"$/`

### Then the login should be refused with "Incorrect username and/or password."

The sign-in form refused what it was sent, with an error that holds the text given ("Incorrect username and/or password."), and no session is open.

```gherkin
Then the login should be refused with "Incorrect username and/or password."
Then the login should be refused with "Incorrect username"
And the login should be refused with "and/or password"
Then login should be refused with "Incorrect username and/or password."
Then the login should be refused with "Incorrect"
```

Pattern: `/^(?:the )*login should be refused with "([^"]*)"$/`

### Then I should be logged in as "alice"

A session is open (as an account of worldParameters.users, when named), or none is ("not"): read from the user menu, which names the chat address of the account.

```gherkin
Then I should be logged in as "alice"
Then I should be logged in
Then I should not be logged in
And we should be logged in as "bob"
Then should not be logged in
```

Pattern: `/^(?:I |we )*should( not)* be logged in(?: as "([^"]*)")?$/`

### When I log out

Sign out, as the app offers it: the user menu's "Sign out" when it has one, else "All settings" and "Remove this device" (the app warns that the device is the account's only one: the step removes it anyway). Then the session must have ended: the welcome or sign-in page shows.

```gherkin
When I log out
And we log out
When log out
Then I log out
And I log out
```

Pattern: `/^(?:I |we )*log out$/`

### When I close the notices

Close what the app lays over the page for a moment, as a person does: the notices at the foot of the room list ("Back up your chats": "Not now"; a browser or notifications notice: "Dismiss") and a tip ("Ok"). Each is looked for for worldParameters.chat.noticeWait; none at all is fine. The pack's own steps do this before they act; a scenario needs it before a built-in step that clicks near the foot of the room list.

```gherkin
When I close the notices
And we close the notices
When close the notices
Then I close the notices
Given I close the notices
```

Pattern: `/^(?:I |we )*close the notices$/`

### When I open the room settings

Open the settings of the room open now (the header's "Open room settings"); they open on their "General" tab.

```gherkin
When I open the room settings
And we open the room settings
When open the room settings
Given I open the room settings
Then I open the room settings
```

Pattern: `/^(?:I |we )*open the room settings$/`

### When I open the "Security & Privacy" tab of the room settings

Open a tab of the room settings by its name ("General", "Security & Privacy", "Roles & Permissions", "Notifications", "Advanced"); the settings are opened first unless they are open.

```gherkin
When I open the "Security & Privacy" tab of the room settings
When I open the "General" tab of the room settings
And we open the "Roles & Permissions" tab of the room settings
When open the "Notifications" tab of the room settings
Given I open the "Advanced" tab of the room settings
```

Pattern: `/^(?:I |we )*open the "([^"]*)" tab of the room settings$/`

### When I set the room topic to "Plans and notes"

Change the room's name or topic in the "General" tab of the room settings and save it: the field is filled, "Save" pressed, and the step waits until "Save" turns off again (the change is saved).

```gherkin
When I set the room topic to "Plans and notes"
When I set the room name to "Weekly sync (renamed)"
And we set the room topic to "Agenda"
When set the room name to "Team news"
Given I set the room topic to ""
```

Pattern: `/^(?:I |we )*set the room (name|topic) to "([^"]*)"$/`

### Then the room settings should show the topic "Plans and notes"

The "General" tab of the room settings shows the room's name or topic (or does not: "not"); the settings are opened first unless they are open.

```gherkin
Then the room settings should show the topic "Plans and notes"
Then the room settings should show the name "Weekly sync"
And the room settings should not show the topic "Plans for the week"
Then room settings should show the name "Team news"
Then the room settings should not show the name "Old name"
```

Pattern: `/^(?:the )*room settings should( not)* show the (name|topic) "([^"]*)"$/`

### Then the room access should be "Invite only"

The "Security & Privacy" tab of the room settings has the access given chosen ("Invite only", "Space members", "Anyone"), or has not ("not"); the tab is opened first.

```gherkin
Then the room access should be "Invite only"
Then the room access should not be "Anyone"
And the room access should be "Invite only"
Then room access should not be "Space members"
Then the room access should be "Anyone"
```

Pattern: `/^(?:the )*room access should( not)* be "([^"]*)"$/`

### When I close the room settings

Close the room settings ("Close dialog"); the room shows again.

```gherkin
When I close the room settings
And we close the room settings
When close the room settings
Then I close the room settings
Given I close the room settings
```

Pattern: `/^(?:I |we )*close the room settings$/`
