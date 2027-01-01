# @webship-js/home-assistant-steps

> Source: @webship-js/home-assistant-steps 2.0.2 (npm, MIT), https://github.com/webship/home-assistant-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given I am signed in to the smart home's API as "admin"
- When I call the service "light.turn_on" on "light.bed_light"
- Then the entity "light.bed_light" should be "on"
- When I make the notification "Webship test notice"
- When I sign in to the smart home as "admin"
- When I sign in to the smart home as "admin" with a wrong password
- Given I am signed in to the smart home as "admin"
- When I sign out of the smart home
- Then I should be signed in to the smart home
- Then the sign-in form should say "Invalid username or password"
- When I create the automation "Webship test lights" with this YAML:
- Then the automations should list "Webship test lights"
- Then the automation "Webship test lights" should have run
- When I delete the automation "Webship test lights"
- When I turn "Bed Light" on
- Then "Bed Light" should be on
- When I open the device "Bed Light"
- When I close the device's details
- Then the device "Bed Light" should show "Off"
- When I open the "Lights" summary
- Then the tile of "Bed Light" should say "Off"
- When I toggle the tile of "Bed Light"
- When I create the toggle helper "Webship test switch"
- When I delete the helper "Webship test switch"
- Then the helpers should list "Webship test switch"
- Then the smart home's notifications should show "Webship test notice"
- When I dismiss the smart home's notification "Login attempt failed"
- Then the activity should show "Bed Light" changed to "On"

Cucumber step definitions for Home Assistant, the open-source home automation platform: signing in and out, devices (turned on and off, their state on their tiles and in their details, the overview's summaries), helpers, automations made from YAML (listed, run, deleted), notifications, the activity, and the REST API with a token, each waiting on what the app shows, never a fixed time. For webship-js.

- Install: `npm install --save-dev @webship-js/home-assistant-steps`
- npm: https://www.npmjs.com/package/@webship-js/home-assistant-steps
- Source: https://github.com/webship/home-assistant-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/home-assistant-step-definitions
- Load it: add `'node_modules/@webship-js/home-assistant-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (28)

### Given I am signed in to the smart home's API as "admin"

Sign in to the API through the app's login flow, as its sign-in page does it: a token for the steps of the API.

```gherkin
Given I am signed in to the smart home's API as "admin"
Given we are signed in to the smart home's API as "admin"
And I am signed in to the smart home's API as "admin"
Given I am signed in to the smart home's API as "admin"
And we are signed in to the smart home's API as "admin"
```

Pattern: `/^(?:I am |we are )signed in to the smart home's API as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/home-assistant-step-definitions/given-i-am-signed-in-to-the-smart-home-s-api-as

### When I call the service "light.turn_on" on "light.bed_light"

Call a service (domain.service), on an entity by its id or on none; its answer must be 200.

```gherkin
When I call the service "light.turn_on" on "light.bed_light"
When I call the service "light.turn_off" on "light.bed_light"
And we call the service "input_boolean.toggle" on "input_boolean.webship_test_switch"
When I call the service "homeassistant.check_config"
And I call the service "switch.turn_off" on "switch.decorative_lights"
```

Pattern: `/^(?:I |we )?call the service "([a-z0-9_]+)\.([a-z0-9_]+)"(?: on "([a-z0-9_]+\.[a-z0-9_]+)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/home-assistant-step-definitions/when-i-call-the-service-on

### Then the entity "light.bed_light" should be "on"

An entity, by its id, has a state, as the API gives it ("on", "off", "locked", "closed" …); waited for.

```gherkin
Then the entity "light.bed_light" should be "on"
Then the entity "light.bed_light" should be "off"
And the entity "lock.front_door" should be "locked"
Then the entity "cover.kitchen_window" should be "closed"
And the entity "input_boolean.webship_test_switch" should be "on"
```

Pattern: `/^the entity "([a-z0-9_]+\.[a-z0-9_]+)" should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/home-assistant-step-definitions/then-the-entity-should-be

### When I make the notification "Webship test notice"

Make a notification, as the service persistent_notification.create does: its title and its message the text.

```gherkin
When I make the notification "Webship test notice"
And we make the notification "Webship test notice"
When I make the notification "Webship test reminder"
Given I make the notification "Webship test notice"
And I make the notification "Webship test alarm"
```

Pattern: `/^(?:I |we )?make the notification "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/home-assistant-step-definitions/when-i-make-the-notification

### When I sign in to the smart home as "admin"

Sign in through the sign-in page, the way a person does: its Username and Password, then Log in; wait for the app and its sidebar.

```gherkin
When I sign in to the smart home as "admin"
When we sign in to the smart home as "admin"
Given I sign in to the smart home as "admin"
And I sign in to the smart home as "admin"
When I sign in to the smart home as "admin"
```

Pattern: `/^(?:I |we )?sign in to the smart home as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/home-assistant-step-definitions/when-i-sign-in-to-the-smart-home-as

### When I sign in to the smart home as "admin" with a wrong password

Sign in with a password the account does not have (made at random), through the sign-in page; wait for the page's message. The scenarios about a refused sign-in read it next.

```gherkin
When I sign in to the smart home as "admin" with a wrong password
When we sign in to the smart home as "admin" with a wrong password
And I sign in to the smart home as "admin" with a wrong password
Given I sign in to the smart home as "admin" with a wrong password
When I sign in to the smart home as "admin" with a wrong password
```

Pattern: `/^(?:I |we )?sign in to the smart home as "([^"]*)" with a wrong password$/`

Docs: https://webship.co/docs/webship-js/2.0.x/home-assistant-step-definitions/when-i-sign-in-to-the-smart-home-as-with-a-wrong-password

### Given I am signed in to the smart home as "admin"

Be signed in, the fast way: with the tokens the account got on its first sign-in of the run, given to the page as the app keeps them; else through the app's login flow. The scenarios about signing in use the form step.

```gherkin
Given I am signed in to the smart home as "admin"
Given we are signed in to the smart home as "admin"
And I am signed in to the smart home as "admin"
Given I am signed in to the smart home as "admin"
And we are signed in to the smart home as "admin"
```

Pattern: `/^(?:I am |we are )signed in to the smart home as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/home-assistant-step-definitions/given-i-am-signed-in-to-the-smart-home-as

### When I sign out of the smart home

Sign out from the profile (the account's entry, last in the sidebar): Log out, and the app's question "Log out?"; wait for the sign-in page.

```gherkin
When I sign out of the smart home
When we sign out of the smart home
And I sign out of the smart home
Then I sign out of the smart home
When I sign out of the smart home
```

Pattern: `/^(?:I |we )?sign out of the smart home$/`

Docs: https://webship.co/docs/webship-js/2.0.x/home-assistant-step-definitions/when-i-sign-out-of-the-smart-home

### Then I should be signed in to the smart home

The app shows its sidebar (signed in), or its sign-in page (signed out).

```gherkin
Then I should be signed in to the smart home
Then I should be signed out of the smart home
And we should be signed in to the smart home
Then we should be signed out of the smart home
And I should be signed out of the smart home
```

Pattern: `/^(?:I|we) should be signed (in to|out of) the smart home$/`

Docs: https://webship.co/docs/webship-js/2.0.x/home-assistant-step-definitions/then-i-should-be-signed-in-to-the-smart-home

### Then the sign-in form should say "Invalid username or password"

The message the sign-in page shows above its fields, after a sign-in it refused.

```gherkin
Then the sign-in form should say "Invalid username or password"
And the sign-in form should say "Invalid username or password"
Then the sign-in form should say "Invalid username"
Then the sign-in form should say "password"
And the sign-in form should say "Invalid username or password"
```

Pattern: `/^the sign-in form should say "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/home-assistant-step-definitions/then-the-sign-in-form-should-say

### When I create the automation "Webship test lights" with this YAML:

Make an automation from YAML, as its editor's "Edit in YAML" takes it: a new automation, its YAML (its alias, the name, is written first when the YAML gives none), Save; wait for the editor to open it under its own address.

```gherkin
When I create the automation "Webship test lights" with this YAML:
And we create the automation "Webship test lights" with this YAML:
When I create the automation "Webship test morning" with this YAML:
Given I create the automation "Webship test lights" with this YAML:
And I create the automation "Webship test away" with this YAML:
```

Pattern: `/^(?:I |we )?create the automation "([^"]*)" with this YAML:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/home-assistant-step-definitions/when-i-create-the-automation-with-this-yaml

### Then the automations should list "Webship test lights"

The automations page lists an automation, or does not, by its name; waited for.

```gherkin
Then the automations should list "Webship test lights"
Then the automations should not list "Webship test lights"
And the automations should list "Webship test morning"
And the automations should not list "Webship test morning"
Then the automations should list "Webship test away"
```

Pattern: `/^the automations should (not )?list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/home-assistant-step-definitions/then-the-automations-should-list

### Then the automation "Webship test lights" should have run

An automation has run: its row's "Last triggered" says when, not "Never"; waited for.

```gherkin
Then the automation "Webship test lights" should have run
And the automation "Webship test lights" should have run
Then the automation "Webship test morning" should have run
And the automation "Webship test away" should have run
Then the automation "Webship test lights" should have run
```

Pattern: `/^the automation "([^"]*)" should have run$/`

Docs: https://webship.co/docs/webship-js/2.0.x/home-assistant-step-definitions/then-the-automation-should-have-run

### When I delete the automation "Webship test lights"

Delete an automation: open it from the list, its editor's Menu, Delete, and the app's question "Delete automation?"; wait for the list without it.

```gherkin
When I delete the automation "Webship test lights"
And we delete the automation "Webship test lights"
When I delete the automation "Webship test morning"
Then I delete the automation "Webship test away"
And I delete the automation "Webship test lights"
```

Pattern: `/^(?:I |we )?delete the automation "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/home-assistant-step-definitions/when-i-delete-the-automation

### When I turn "Bed Light" on

Turn a device on or off from its details: its "Turn on" or "Turn off" button when it has them (a device that does not report its state), else its Toggle; wait for the app to say the device is so, then close the details. A device that is so already is left as it is.

```gherkin
When I turn "Bed Light" on
When I turn "Bed Light" off
And we turn "Decorative Lights" off
When I turn "Webship test switch" on
And I turn "Living Room Fan" on
```

Pattern: `/^(?:I |we )?turn "([^"]*)" (on|off)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/home-assistant-step-definitions/when-i-turn-on

### Then "Bed Light" should be on

The device is on, or off, as the app's server holds it; waited for.

```gherkin
Then "Bed Light" should be on
Then "Bed Light" should be off
And "Webship test switch" should be on
Then "Decorative Lights" should be off
And "Kitchen Lights" should be on
```

Pattern: `/^"([^"]*)" should be (on|off)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/home-assistant-step-definitions/then-should-be-on

### When I open the device "Bed Light"

Open a device's details (its more-info dialog), as a tap on its card does.

```gherkin
When I open the device "Bed Light"
And we open the device "Front Door"
When I open the device "Kitchen Window"
When I open the device "Webship test switch"
And I open the device "Living Room Fan"
```

Pattern: `/^(?:I |we )?open the device "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/home-assistant-step-definitions/when-i-open-the-device

### When I close the device's details

Close the device's details that are open, with their Close button.

```gherkin
When I close the device's details
And we close the device's details
Then I close the device's details
When we close the device's details
And I close the device's details
```

Pattern: `/^(?:I |we )?close the device's details$/`

Docs: https://webship.co/docs/webship-js/2.0.x/home-assistant-step-definitions/when-i-close-the-device-s-details

### Then the device "Bed Light" should show "Off"

A device's details show a text: its state as the app writes it ("Off", "71%", "Locked", "Closed"), or anything else they show. They are opened when they are not, and left open.

```gherkin
Then the device "Bed Light" should show "Off"
Then the device "Front Door" should show "Locked"
And the device "Kitchen Window" should show "Closed"
Then the device "Bed Light" should show "Brightness"
And the device "Webship test switch" should show "On"
```

Pattern: `/^the device "([^"]*)" should show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/home-assistant-step-definitions/then-the-device-should-show

### When I open the "Lights" summary

Open a summary of the overview (/home) by its first words ("Lights", "Climate", "Security" …): its page of tiles.

```gherkin
When I open the "Lights" summary
And we open the "Climate" summary
When I open the "Security" summary
When I open the "Media players" summary
And I open the "Lights" summary
```

Pattern: `/^(?:I |we )?open the "([^"]*)" summary$/`

Docs: https://webship.co/docs/webship-js/2.0.x/home-assistant-step-definitions/when-i-open-the-summary

### Then the tile of "Bed Light" should say "Off"

A device's tile says its state ("Bed Light Off", "Ceiling Lights 71%"), as the page shows it; waited for.

```gherkin
Then the tile of "Bed Light" should say "Off"
Then the tile of "Ceiling Lights" should say "71%"
And the tile of "Bed Light" should say "On"
Then the tile of "Kitchen Lights" should say "Off"
And the tile of "Bed Light" should say "71%"
```

Pattern: `/^the tile of "([^"]*)" should say "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/home-assistant-step-definitions/then-the-tile-of-should-say

### When I toggle the tile of "Bed Light"

Toggle a device from its tile's icon, as a tap on it does ("Toggle <name>" on 2026.11, an icon with no name on 2026.5); wait for the tile to say another state.

```gherkin
When I toggle the tile of "Bed Light"
And we toggle the tile of "Kitchen Lights"
When I toggle the tile of "Ceiling Lights"
When we toggle the tile of "Bed Light"
And I toggle the tile of "Office RGBW Lights"
```

Pattern: `/^(?:I |we )?toggle the tile of "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/home-assistant-step-definitions/when-i-toggle-the-tile-of

### When I create the toggle helper "Webship test switch"

Make a toggle helper with its name: Create helper, Toggle, its Name, Create; wait for its row.

```gherkin
When I create the toggle helper "Webship test switch"
And we create the toggle helper "Webship test mode"
When I create the toggle helper "Webship test guest mode"
Given I create the toggle helper "Webship test switch"
And I create the toggle helper "Webship test away"
```

Pattern: `/^(?:I |we )?create the toggle helper "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/home-assistant-step-definitions/when-i-create-the-toggle-helper

### When I delete the helper "Webship test switch"

Delete a helper from its details' settings: Delete, and the app's question "Delete entity"; wait for its row to go.

```gherkin
When I delete the helper "Webship test switch"
And we delete the helper "Webship test mode"
When I delete the helper "Webship test guest mode"
Then I delete the helper "Webship test switch"
And I delete the helper "Webship test away"
```

Pattern: `/^(?:I |we )?delete the helper "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/home-assistant-step-definitions/when-i-delete-the-helper

### Then the helpers should list "Webship test switch"

The helpers page lists a helper, or does not, by its name; waited for.

```gherkin
Then the helpers should list "Webship test switch"
Then the helpers should not list "Webship test switch"
And the helpers should list "Webship test mode"
And the helpers should not list "Webship test mode"
Then the helpers should list "Webship test away"
```

Pattern: `/^the helpers should (not )?list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/home-assistant-step-definitions/then-the-helpers-should-list

### Then the smart home's notifications should show "Webship test notice"

The notifications show one with a text (its title or its message), or do not; read in the drawer the sidebar opens, waited for, and the drawer closed again.

```gherkin
Then the smart home's notifications should show "Webship test notice"
Then the smart home's notifications should not show "Login attempt failed"
And the smart home's notifications should show "Login attempt failed"
And the smart home's notifications should not show "Webship test notice"
Then the smart home's notifications should show "Example Notification"
```

Pattern: `/^the smart home's notifications should (not )?show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/home-assistant-step-definitions/then-the-smart-home-s-notifications-should-show

### When I dismiss the smart home's notification "Login attempt failed"

Dismiss a notification, by a text of it, with its own Dismiss; wait for it to go, and close the drawer.

```gherkin
When I dismiss the smart home's notification "Login attempt failed"
And we dismiss the smart home's notification "Webship test notice"
When I dismiss the smart home's notification "Webship test notice"
Then I dismiss the smart home's notification "Login attempt failed"
And I dismiss the smart home's notification "Example Notification"
```

Pattern: `/^(?:I |we )?dismiss the smart home's notification "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/home-assistant-step-definitions/when-i-dismiss-the-smart-home-s-notification

### Then the activity should show "Bed Light" changed to "On"

The activity shows a change of a device: its name, then what it changed to, and what changed it when the step says it ("automation: Webship test lights" matches "By automation: Webship test lights" on 2026.11 and "triggered by automation Webship test lights" on 2026.5). Read by the words of each entry, never by a time; waited for.

```gherkin
Then the activity should show "Bed Light" changed to "On"
Then the activity should show "Bed Light" changed to "On" by "automation: Webship test lights"
And the activity should show "Webship test switch" changed to "On"
Then the activity should show "Bed Light" changed to "Off"
And the activity should show "Decorative Lights" changed to "Off" by "Webship admin"
```

Pattern: `/^the activity should show "([^"]*)" changed to "([^"]*)"(?: by "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/home-assistant-step-definitions/then-the-activity-should-show-changed-to
