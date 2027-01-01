# @webship-js/huginn-steps

> Source: @webship-js/huginn-steps 2.0.2 (npm, MIT), https://github.com/webship/huginn-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I create a "Manual Event Agent" agent named "Field Gauge" in the automation service
- Then the automation service should list the agent "Field Gauge"
- When I disable the agent "Field Gauge" in the automation service
- Then the agent "Field Gauge" should be disabled in the automation service
- When I delete the agent "Field Gauge" from the automation service
- When I send this event from the agent "Field Gauge" in the automation service:
- Then the automation service should show an event from "Field Gauge" with "tide" "spring"
- When I dry run the agent "Field Formatter" with its latest received event
- Then the dry run should create an event with "message" "Tide spring at 2.4 m"
- When I create a scenario "Night Watch" with the agents "Field Gauge" and "Field Formatter" in the automation service
- Then the scenario "Night Watch" should hold the agents "Field Gauge" and "Field Formatter"
- Then the export of the scenario "Night Watch" should name the agents "Field Gauge" and "Field Formatter"
- Then the automation service should list the user "field-observer"
- Then the automation service should make no outside requests
- Given I am signed in to the automation service as its admin
- Given the automation service has a user "field-observer"
- Given I am signed in to the automation service as "field-observer"
- When I sign out of the automation service
- Then I should be signed out of the automation service
- When I deactivate the user "field-observer" in the automation service
- Then the automation service should refuse to sign in "field-observer"
- Then the automation service's session cookie should be safe for its scheme

Cucumber step definitions for Huginn, a plugin for webship-js (Playwright and Cucumber): steps for agents that watch and act — signing in as the admin or a user the scenario made, users deactivated and refused, agents made through the New Agent form and linked, events sent by hand and found, dry runs and the events they would create, scenarios and their export, the session cookie's flags and no request outside the service — every agent, scenario and user a scenario makes removed at its end, and every password, cookie and CSRF token kept out of messages, failures and reports.

- Install: `npm install --save-dev @webship-js/huginn-steps`
- npm: https://www.npmjs.com/package/@webship-js/huginn-steps
- Source: https://github.com/webship/huginn-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/huginn-step-definitions
- Load it: add `'node_modules/@webship-js/huginn-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (22)

### When I create a "Manual Event Agent" agent named "Field Gauge" in the automation service

Make an agent with the New Agent form: its type picked from the type list (by the name the list shows), the form's options waited for (the type loads them), its name, and its sources if given; saved, and waited for until the service says it was created. Removed at the scenario's end.

```gherkin
When I create a "Manual Event Agent" agent named "Field Gauge" in the automation service
And I create a "Event Formatting Agent" agent named "Field Formatter" in the automation service from the source "Field Gauge"
When we create a "Trigger Agent" agent named "Field Alert" in the automation service from the sources "Field Formatter" and "Field Gauge"
And I create a "Manual Event Agent" agent named "Night Gauge" in the automation service
* I create a "Event Formatting Agent" agent named "Night Formatter" in the automation service from the source "Night Gauge"
```

Pattern: `/^(?:I|we) create an? "([^"]+)" agent named "([^"]+)" in the automation service(?: from the sources? ((?:"[^"]*"(?:, | and )?)+))?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/huginn-step-definitions/when-i-create-a-agent-named-in-the-automation-service

### Then the automation service should list the agent "Field Gauge"

The agent list of the user signed in shows (or does not show) an agent of this name.

```gherkin
Then the automation service should list the agent "Field Gauge"
And the automation service should list the agent "Webship Tide Gauge"
Then the automation service should not list the agent "Field Gauge"
And the automation service should not list the agent "Night Gauge"
* the automation service should list the agent "Webship Tide Formatter"
```

Pattern: `/^the automation service should( not)? list the agent "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/huginn-step-definitions/then-the-automation-service-should-list-the-agent

### When I disable the agent "Field Gauge" in the automation service

Disable or enable an agent from its page (its Actions menu, the confirm answered), and wait for its page again.

```gherkin
When I disable the agent "Field Gauge" in the automation service
And I enable the agent "Field Gauge" in the automation service
When we disable the agent "Night Gauge" in the automation service
And we enable the agent "Night Gauge" in the automation service
* I disable the agent "Field Formatter" in the automation service
```

Pattern: `/^(?:I|we) (disable|enable) the agent "([^"]+)" in the automation service$/`

Docs: https://webship.co/docs/webship-js/2.0.x/huginn-step-definitions/when-i-disable-the-agent-in-the-automation-service

### Then the agent "Field Gauge" should be disabled in the automation service

The agent list shows the agent as disabled (or not: working, or not yet known).

```gherkin
Then the agent "Field Gauge" should be disabled in the automation service
And the agent "Field Gauge" should not be disabled in the automation service
Then the agent "Night Gauge" should be disabled in the automation service
And the agent "Night Gauge" should not be disabled in the automation service
* the agent "Field Formatter" should be disabled in the automation service
```

Pattern: `/^the agent "([^"]+)" should( not)? be disabled in the automation service$/`

Docs: https://webship.co/docs/webship-js/2.0.x/huginn-step-definitions/then-the-agent-should-be-disabled-in-the-automation-service

### When I delete the agent "Field Gauge" from the automation service

Delete an agent from its page (its Actions menu's Delete agent, the browser's confirm answered), and wait for the agent list.

```gherkin
When I delete the agent "Field Gauge" from the automation service
And I delete the agent "Field Formatter" from the automation service
When we delete the agent "Night Gauge" from the automation service
And we delete the agent "Night Formatter" from the automation service
* I delete the agent "Field Alert" from the automation service
```

Pattern: `/^(?:I|we) delete the agent "([^"]+)" from the automation service$/`

Docs: https://webship.co/docs/webship-js/2.0.x/huginn-step-definitions/when-i-delete-the-agent-from-the-automation-service

### When I send this event from the agent "Field Gauge" in the automation service:

Send an event by hand from a manual agent's page: its payload (the JSON of the doc string) in the event form, sent, and waited for until the service answers it.

```gherkin
When I send this event from the agent "Field Gauge" in the automation service:
And I send this event from the agent "Night Gauge" in the automation service:
When we send this event from the agent "Field Gauge" in the automation service:
And we send this event from the agent "Night Gauge" in the automation service:
* I send this event from the agent "Field Gauge" in the automation service:
```

Pattern: `/^(?:I|we) send this event from the agent "([^"]+)" in the automation service:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/huginn-step-definitions/when-i-send-this-event-from-the-agent-in-the-automation-service

### Then the automation service should show an event from "Field Gauge" with "tide" "spring"

The event list shows an event from this agent whose payload has this value at this key ("a.b" for a nested one).

```gherkin
Then the automation service should show an event from "Field Gauge" with "tide" "spring"
And the automation service should show an event from "Field Formatter" with "message" "Tide spring at 2.4 m"
Then the automation service should show an event from "Night Gauge" with "height" "1.1 m"
And the automation service should show an event from "Field Alert" with "message" "A spring tide: Tide spring at 2.4 m"
* the automation service should show an event from "Field Gauge" with "station.name" "North"
```

Pattern: `/^the automation service should show an event from "([^"]+)" with "([^"]+)" "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/huginn-step-definitions/then-the-automation-service-should-show-an-event-from-with

### When I dry run the agent "Field Formatter" with its latest received event

Dry run an agent from its edit page with the latest event it received (the dry run's sample), and keep what the dry run made: its events, read from the dry run's Events tab.

```gherkin
When I dry run the agent "Field Formatter" with its latest received event
And I dry run the agent "Webship Tide Formatter" with its latest received event
When we dry run the agent "Field Alert" with its latest received event
And we dry run the agent "Night Formatter" with its latest received event
* I dry run the agent "Field Formatter" with its latest received event
```

Pattern: `/^(?:I|we) dry run the agent "([^"]+)" with its latest received event$/`

Docs: https://webship.co/docs/webship-js/2.0.x/huginn-step-definitions/when-i-dry-run-the-agent-with-its-latest-received-event

### Then the dry run should create an event with "message" "Tide spring at 2.4 m"

The last dry run would have created an event with this value at this key ("a.b" for a nested one).

```gherkin
Then the dry run should create an event with "message" "Tide spring at 2.4 m"
And the dry run should create an event with "tide" "spring"
Then the dry run should create an event with "message" "A spring tide: Tide spring at 2.4 m"
And the dry run should create an event with "agent" "ManualEventAgent"
* the dry run should create an event with "height" "2.4 m"
```

Pattern: `/^the dry run should create an event with "([^"]+)" "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/huginn-step-definitions/then-the-dry-run-should-create-an-event-with

### When I create a scenario "Night Watch" with the agents "Field Gauge" and "Field Formatter" in the automation service

Make a scenario with the New Scenario form: its name and its agents (by name), saved, and waited for until the service says it was created. Removed at the scenario's end (its agents stay).

```gherkin
When I create a scenario "Night Watch" with the agents "Field Gauge" and "Field Formatter" in the automation service
And I create a scenario "Tide Tables" with the agent "Webship Tide Gauge" in the automation service
When we create a scenario "Shore Survey" with the agents "Field Gauge", "Field Formatter" and "Field Alert" in the automation service
And we create a scenario "Dawn Count" with the agent "Night Gauge" in the automation service
* I create a scenario "Night Watch" with the agents "Night Gauge" and "Night Formatter" in the automation service
```

Pattern: `/^(?:I|we) create a scenario "([^"]+)" with the agents? ((?:"[^"]*"(?:, | and )?)+) in the automation service$/`

Docs: https://webship.co/docs/webship-js/2.0.x/huginn-step-definitions/when-i-create-a-scenario-with-the-agents-and-in-the-automation-service

### Then the scenario "Night Watch" should hold the agents "Field Gauge" and "Field Formatter"

A scenario holds exactly these agents (in any order), as its page lists them.

```gherkin
Then the scenario "Night Watch" should hold the agents "Field Gauge" and "Field Formatter"
And the scenario "Webship Field Station" should hold the agents "Webship Tide Gauge", "Webship Tide Formatter" and "Webship High Tide Alert"
Then the scenario "Tide Tables" should hold the agent "Webship Tide Gauge"
And the scenario "Shore Survey" should hold the agents "Field Gauge", "Field Formatter" and "Field Alert"
* the scenario "Dawn Count" should hold the agent "Night Gauge"
```

Pattern: `/^the scenario "([^"]+)" should hold the agents? ((?:"[^"]*"(?:, | and )?)+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/huginn-step-definitions/then-the-scenario-should-hold-the-agents-and

### Then the export of the scenario "Night Watch" should name the agents "Field Gauge" and "Field Formatter"

The scenario's export (the JSON its Share and Export give, as a person downloads it) names exactly these agents, and carries no secret of the user (no credential's value).

```gherkin
Then the export of the scenario "Night Watch" should name the agents "Field Gauge" and "Field Formatter"
And the export of the scenario "Webship Field Station" should name the agents "Webship Tide Gauge", "Webship Tide Formatter" and "Webship High Tide Alert"
Then the export of the scenario "Tide Tables" should name the agent "Webship Tide Gauge"
And the export of the scenario "Shore Survey" should name the agents "Field Gauge", "Field Formatter" and "Field Alert"
* the export of the scenario "Dawn Count" should name the agent "Night Gauge"
```

Pattern: `/^the export of the scenario "([^"]+)" should name the agents? ((?:"[^"]*"(?:, | and )?)+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/huginn-step-definitions/then-the-export-of-the-scenario-should-name-the-agents-and

### Then the automation service should list the user "field-observer"

The admin's user list shows a user of this name. The page must be signed in as the admin.

```gherkin
Then the automation service should list the user "field-observer"
And the automation service should list the user "admin"
Then the automation service should list the user "tide-reader"
And the automation service should list the user "night-watch"
* the automation service should list the user "bird-counter"
```

Pattern: `/^the automation service should list the user "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/huginn-step-definitions/then-the-automation-service-should-list-the-user

### Then the automation service should make no outside requests

The pages the browser opened in this scenario sent no request outside the service's own address (data:, blob: and about: aside).

```gherkin
Then the automation service should make no outside requests
And the automation service should make no outside requests
Then the automation service should make no outside requests
And the automation service should make no outside requests
* the automation service should make no outside requests
```

Pattern: `/^the automation service should make no outside requests$/`

Docs: https://webship.co/docs/webship-js/2.0.x/huginn-step-definitions/then-the-automation-service-should-make-no-outside-requests

### Given I am signed in to the automation service as its admin

Sign in as the service's admin (worldParameters.automationService.username, "admin" by default), the password read from its file (HUGINN_PASSWORD_FILE, or worldParameters.automationService.passwordFile).

```gherkin
Given I am signed in to the automation service as its admin
And I am signed in to the automation service as its admin
Given we are signed in to the automation service as its admin
And we are signed in to the automation service as its admin
* I am signed in to the automation service as its admin
```

Pattern: `/^(?:I am|we are) signed in to the automation service as its admin$/`

Docs: https://webship.co/docs/webship-js/2.0.x/huginn-step-definitions/given-i-am-signed-in-to-the-automation-service-as-its-admin

### Given the automation service has a user "field-observer"

The service has a user of this name (its email <name>@example.com), made by its admin with a random password kept in memory for the scenario; removed, with what it made, at the scenario's end. A user of this name already there is refused: a scenario never takes over someone's account.

```gherkin
Given the automation service has a user "field-observer"
And the automation service has a user "tide-reader"
Given the automation service has a user "night-watch"
And the automation service has a user "bird-counter"
* the automation service has a user "weather-keeper"
```

Pattern: `/^the automation service has a user "([a-z0-9][a-z0-9_-]{2,40})"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/huginn-step-definitions/given-the-automation-service-has-a-user

### Given I am signed in to the automation service as "field-observer"

Sign in as a user the scenario made (Given the automation service has a user "<name>").

```gherkin
Given I am signed in to the automation service as "field-observer"
And I am signed in to the automation service as "tide-reader"
Given we are signed in to the automation service as "night-watch"
And we are signed in to the automation service as "bird-counter"
* I am signed in to the automation service as "weather-keeper"
```

Pattern: `/^(?:I am|we are) signed in to the automation service as "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/huginn-step-definitions/given-i-am-signed-in-to-the-automation-service-as

### When I sign out of the automation service

Sign out with the account menu's Logout, and wait for the page that follows.

```gherkin
When I sign out of the automation service
And I sign out of the automation service
When we sign out of the automation service
And we sign out of the automation service
* I sign out of the automation service
```

Pattern: `/^(?:I|we) sign out of the automation service$/`

Docs: https://webship.co/docs/webship-js/2.0.x/huginn-step-definitions/when-i-sign-out-of-the-automation-service

### Then I should be signed out of the automation service

Nobody is signed in: the agent list sends the browser to the sign-in page.

```gherkin
Then I should be signed out of the automation service
And I should be signed out of the automation service
Then we should be signed out of the automation service
And we should be signed out of the automation service
* I should be signed out of the automation service
```

Pattern: `/^(?:I|we) should be signed out of the automation service$/`

Docs: https://webship.co/docs/webship-js/2.0.x/huginn-step-definitions/then-i-should-be-signed-out-of-the-automation-service

### When I deactivate the user "field-observer" in the automation service

Deactivate a user the scenario made, from the admin's user list (its Deactivate, confirmed), and wait for the notice. The page must be signed in as the admin.

```gherkin
When I deactivate the user "field-observer" in the automation service
And I deactivate the user "tide-reader" in the automation service
When we deactivate the user "night-watch" in the automation service
And we deactivate the user "bird-counter" in the automation service
* I deactivate the user "weather-keeper" in the automation service
```

Pattern: `/^(?:I|we) deactivate the user "([^"]+)" in the automation service$/`

Docs: https://webship.co/docs/webship-js/2.0.x/huginn-step-definitions/when-i-deactivate-the-user-in-the-automation-service

### Then the automation service should refuse to sign in "field-observer"

The service refuses a user the scenario made at its sign-in page, with its right password (a deactivated user).

```gherkin
Then the automation service should refuse to sign in "field-observer"
And the automation service should refuse to sign in "tide-reader"
Then the automation service should refuse to sign in "night-watch"
And the automation service should refuse to sign in "bird-counter"
* the automation service should refuse to sign in "weather-keeper"
```

Pattern: `/^the automation service should refuse to sign in "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/huginn-step-definitions/then-the-automation-service-should-refuse-to-sign-in

### Then the automation service's session cookie should be safe for its scheme

The service's cookies are HttpOnly and SameSite=Lax or Strict, and Secure exactly when the page is https (a Secure cookie never comes back over plain http).

```gherkin
Then the automation service's session cookie should be safe for its scheme
And the automation service's session cookie should be safe for its scheme
Then the automation service's session cookie should be safe for its scheme
And the automation service's session cookie should be safe for its scheme
* the automation service's session cookie should be safe for its scheme
```

Pattern: `/^the automation service's session cookie should be safe for its scheme$/`

Docs: https://webship.co/docs/webship-js/2.0.x/huginn-step-definitions/then-the-automation-service-s-session-cookie-should-be-safe-for-its-scheme
