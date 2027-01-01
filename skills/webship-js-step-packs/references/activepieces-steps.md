# @webship-js/activepieces-steps

> Source: @webship-js/activepieces-steps 2.0.4 (npm, MIT), https://github.com/webship/activepieces-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I create a flow named "Webship Doubler"
- When I choose the "Catch Webhook" trigger of "Webhook"
- When I add the "Code" action of "Code" after step 1
- When I give the step the input "value" with "{{trigger['queryParams']['value']}}"
- When I set the code of the step to:
- When I set the JSON body of the step to:
- When I test the trigger with a call that has "value" "21"
- When I test the step
- Then the step test should succeed with "doubled" "42"
- When I test the whole flow
- Then the flow test should end with "Run Succeeded"
- When I publish the flow
- Then a call to the flow's webhook with "value" "50" should answer "doubled" "100"
- Given the flow "Webship Echo" is imported from "tests/fixtures/echo-flow.json" and published
- When I call the webhook of the flow "Webship Echo" with "value" "7"
- Then the automations list should show the flow "Webship Echo"
- When I rename the flow "Webship Echo" to "Webship Echo Renamed"
- When I delete the flow "Webship Echo"
- Then the latest run of the flow "Webship Echo" should be "Succeeded"
- When I open the latest run of the flow "Webship Echo"
- Then the run log should say "Run Succeeded"
- Then step 2 of the run log should show "value" "7"
- When I create a "Activepieces Platform" connection named "Webship Key" with the "API Key" "made-up-key-1"
- Then saving a "Activepieces Platform" connection named "Empty Key" without its "API Key" should be refused
- Then the connections page should show "Webship Key"
- When I rename the connection "Webship Key" to "Webship Key Renamed"
- When I delete the connection "Webship Key"
- Then the platform's users should list "member@example.com" as "Member"
- Then the platform admin should be closed to me
- Given I am signed in to the automations platform as "administrator"
- When I sign in to the automations platform through its form as "administrator"
- When I try to sign in to the automations platform as "administrator" with a wrong password
- Then the sign-in form should refuse it with "Invalid email or password"
- When I sign out of the automations platform
- Then I should be signed out of the automations platform
- When I try to sign up to the automations platform as "visitor@example.org" with the password "dD.123123ddd"
- Then the sign-up form should refuse it with "Sign up is restricted"
- Then the sign-up form should have sent nothing

Cucumber step definitions for Activepieces Community Edition, a pack for webship-js (Playwright and Cucumber).

- Install: `npm install --save-dev @webship-js/activepieces-steps`
- npm: https://www.npmjs.com/package/@webship-js/activepieces-steps
- Source: https://github.com/webship/activepieces-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions
- Load it: add `'node_modules/@webship-js/activepieces-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (38)

### When I create a flow named "Webship Doubler"

Make a new flow from the automations page ("Start from scratch" in an empty project, "Create New" > "New Flow" otherwise) and name it in the builder's breadcrumb. The flow is removed at the scenario's end.

```gherkin
When I create a flow named "Webship Doubler"
When I create a flow named "Order Echo"
And I create a flow named "Nightly Report"
Given I create a flow named "Webship Echo"
When I create a flow named "A flow with spaces"
```

Pattern: `/^I create a flow named "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/when-i-create-a-flow-named

### When I choose the "Catch Webhook" trigger of "Webhook"

Choose the flow's trigger: click step 1 of the canvas, search the piece, and pick its trigger.

```gherkin
When I choose the "Catch Webhook" trigger of "Webhook"
When I choose the "Every Day" trigger of "Schedule"
And I choose the "Catch Webhook" trigger of "Webhook"
Given I choose the "Manual Trigger" trigger of "Manual Trigger"
When I choose the "Every Hour" trigger of "Schedule"
```

Pattern: `/^I choose the "([^"]+)" trigger of "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/when-i-choose-the-trigger-of

### When I add the "Code" action of "Code" after step 1

Add an action after a step of the canvas: the "+" after it, the piece searched, and its action picked. The new step opens in the side panel.

```gherkin
When I add the "Code" action of "Code" after step 1
When I add the "Return Response" action of "Webhook" after step 2
And I add the "Delay For" action of "Delay" after step 2
Given I add the "Send HTTP request" action of "HTTP" after step 1
When I add the "Code" action of "Code" after step 3
```

Pattern: `/^I add the "([^"]+)" action of "([^"]+)" after step (\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/when-i-add-the-action-of-after-step-1

### When I give the step the input "value" with "{{trigger['queryParams']['value']}}"

Give the open step an input of its own (the "Add Item" list of a Code step): a key, and a value that may name data of an earlier step ("{{trigger['queryParams']['value']}}").

```gherkin
When I give the step the input "value" with "{{trigger['queryParams']['value']}}"
When I give the step the input "name" with "Webship"
And I give the step the input "count" with "3"
Given I give the step the input "value" with "21"
When I give the step the input "label" with "{{trigger['body']['label']}}"
```

Pattern: `/^I give the step the input "([^"]+)" with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/when-i-give-the-step-the-input-with

### When I set the code of the step to:

Replace the code of the open Code step.

```gherkin
When I set the code of the step to:
And I set the code of the step to:
Given I set the code of the step to:
When I set the code of the step to:
Then I set the code of the step to:
```

Pattern: `/^I set the code of the step to:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/when-i-set-the-code-of-the-step-to

### When I set the JSON body of the step to:

Replace the JSON body of the open step (Return Response with a JSON body).

```gherkin
When I set the JSON body of the step to:
And I set the JSON body of the step to:
Given I set the JSON body of the step to:
When I set the JSON body of the step to:
Then I set the JSON body of the step to:
```

Pattern: `/^I set the JSON body of the step to:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/when-i-set-the-json-body-of-the-step-to

### When I test the trigger with a call that has "value" "21"

Test the webhook trigger the way a person does: "Test Trigger", then a call to the webhook's test address (the live address and "/test") with a query parameter, repeated until the panel shows it as sample data.

```gherkin
When I test the trigger with a call that has "value" "21"
When I test the trigger with a call that has "order" "1001"
And I test the trigger with a call that has "name" "Webship"
Given I test the trigger with a call that has "value" "7"
When I test the trigger with a call that has "city" "Amman"
```

Pattern: `/^I test the trigger with a call that has "([^"]+)" "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/when-i-test-the-trigger-with-a-call-that-has

### When I test the step

Test the open step: "Test Step", and its result in the panel ("Tested Successfully" or "Test Failed").

```gherkin
When I test the step
And I test the step
Then I test the step
Given I test the step
When I test the step
```

Pattern: `/^I test the step$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/when-i-test-the-step

### Then the step test should succeed with "doubled" "42"

The step's test succeeded, and its output shows a key with a value.

```gherkin
Then the step test should succeed with "doubled" "42"
Then the step test should succeed with "greeting" "Hello Webship"
And the step test should succeed with "total" "3"
Then the step test should succeed with "doubled" "14"
But the step test should succeed with "name" "Webship"
```

Pattern: `/^the step test should succeed with "([^"]+)" "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/then-the-step-test-should-succeed-with

### When I test the whole flow

Test the whole flow ("Test Flow") with the trigger's sample data, and wait for the run's result.

```gherkin
When I test the whole flow
And I test the whole flow
Then I test the whole flow
Given I test the whole flow
When I test the whole flow
```

Pattern: `/^I test the whole flow$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/when-i-test-the-whole-flow

### Then the flow test should end with "Run Succeeded"

The flow's test run ended as named, then the builder goes back to editing ("Edit flow").

```gherkin
Then the flow test should end with "Run Succeeded"
Then the flow test should end with "Run Failed"
And the flow test should end with "Run Succeeded"
But the flow test should end with "Run Succeeded"
Then the flow test should end with "Run Failed"
```

Pattern: `/^the flow test should end with "(Run Succeeded|Run Failed)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/then-the-flow-test-should-end-with

### When I publish the flow

Publish the flow ("Publish") and wait for the platform's answer and for the button to go.

```gherkin
When I publish the flow
And I publish the flow
Then I publish the flow
Given I publish the flow
When I publish the flow
```

Pattern: `/^I publish the flow$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/when-i-publish-the-flow

### Then a call to the flow's webhook with "value" "50" should answer "doubled" "100"

Call the published flow's webhook and wait for its answer (the address and "/sync", which waits for a Return Response step): the answer is JSON with a key and a value. Tried for a while: a newly published flow takes a moment to listen.

```gherkin
Then a call to the flow's webhook with "value" "50" should answer "doubled" "100"
Then a call to the flow's webhook with "name" "Webship" should answer "greeting" "Hello Webship"
And a call to the flow's webhook with "value" "7" should answer "doubled" "14"
Then a call to the flow's webhook with "order" "1001" should answer "status" "received"
But a call to the flow's webhook with "value" "1" should answer "doubled" "2"
```

Pattern: `/^a call to the flow's webhook with "([^"]+)" "([^"]*)" should answer "([^"]+)" "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/then-a-call-to-the-flow-s-webhook-with-should-answer

### Given the flow "Webship Echo" is imported from "tests/fixtures/echo-flow.json" and published

Import a flow from a file the "Export" of a flow's menu wrote (relative to the project, or to this pack's tests/fixtures/), name it, and publish it, through the platform's API as the administrator: data a scenario needs but does not test. The flow is removed at the scenario's end.

```gherkin
Given the flow "Webship Echo" is imported from "tests/fixtures/echo-flow.json" and published
Given the flow "Order Echo" is imported from "echo-flow.json" and published
And the flow "Webship Echo" is imported from "tests/fixtures/echo-flow.json" and published
Given the flow "Nightly Echo" is imported from "fixtures/echo-flow.json" and published
When the flow "Second Echo" is imported from "tests/fixtures/echo-flow.json" and published
```

Pattern: `/^the flow "([^"]+)" is imported from "([^"]+)" and published$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/given-the-flow-is-imported-from-and-published

### When I call the webhook of the flow "Webship Echo" with "value" "7"

Call a published flow's webhook (its address and "/sync") with a query parameter, so it runs once, and keep its answer. A newly published flow takes a moment to listen: the call is tried for a while.

```gherkin
When I call the webhook of the flow "Webship Echo" with "value" "7"
When I call the webhook of the flow "Order Echo" with "order" "1001"
And I call the webhook of the flow "Webship Echo" with "name" "Webship"
Given I call the webhook of the flow "Nightly Echo" with "value" "1"
When I call the webhook of the flow "Second Echo" with "city" "Amman"
```

Pattern: `/^I call the webhook of the flow "([^"]+)" with "([^"]+)" "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/when-i-call-the-webhook-of-the-flow-with

### Then the automations list should show the flow "Webship Echo"

The automations list shows a flow by its whole name (the list searched for it, so other flows never hide it).

```gherkin
Then the automations list should show the flow "Webship Echo"
Then the automations list should not show the flow "Webship Echo"
And the automations list should show the flow "Renamed Echo"
But the automations list should not show the flow "Old Name"
Then the automations list should show the flow "Order Echo"
```

Pattern: `/^the automations list should( not)? show the flow "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/then-the-automations-list-should-show-the-flow

### When I rename the flow "Webship Echo" to "Webship Echo Renamed"

Rename a flow from its row's "Actions" menu ("Rename").

```gherkin
When I rename the flow "Webship Echo" to "Webship Echo Renamed"
When I rename the flow "Order Echo" to "Orders"
And I rename the flow "Webship Echo" to "Echo"
Given I rename the flow "A" to "B"
When I rename the flow "Nightly Echo" to "Daily Echo"
```

Pattern: `/^I rename the flow "([^"]+)" to "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/when-i-rename-the-flow-to

### When I delete the flow "Webship Echo"

Delete a flow from its row's "Actions" menu ("Delete", then "Delete" in its dialog).

```gherkin
When I delete the flow "Webship Echo"
When I delete the flow "Webship Echo Renamed"
And I delete the flow "Order Echo"
Given I delete the flow "Old Flow"
Then I delete the flow "Nightly Echo"
```

Pattern: `/^I delete the flow "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/when-i-delete-the-flow

### Then the latest run of the flow "Webship Echo" should be "Succeeded"

The runs list (the flow's runs, newest first) shows a run of a flow with a status: "Succeeded", "Failed", "Running" and the others the list shows. Read again for a while: a run is listed once the worker has it.

```gherkin
Then the latest run of the flow "Webship Echo" should be "Succeeded"
Then the latest run of the flow "Webship Echo" should be "Failed"
And the latest run of the flow "Order Echo" should be "Succeeded"
But the latest run of the flow "Webship Doubler" should be "Succeeded"
Then the latest run of the flow "Nightly Echo" should be "Running"
```

Pattern: `/^the latest run of the flow "([^"]+)" should be "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/then-the-latest-run-of-the-flow-should-be

### When I open the latest run of the flow "Webship Echo"

Open the latest run of a flow from the runs list: its log opens on the canvas, each step marked.

```gherkin
When I open the latest run of the flow "Webship Echo"
When I open the latest run of the flow "Order Echo"
And I open the latest run of the flow "Webship Echo"
Given I open the latest run of the flow "Webship Doubler"
When I open the latest run of the flow "Nightly Echo"
```

Pattern: `/^I open the latest run of the flow "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/when-i-open-the-latest-run-of-the-flow

### Then the run log should say "Run Succeeded"

The open run's log says how the run ended ("Run Succeeded", "Run Failed").

```gherkin
Then the run log should say "Run Succeeded"
Then the run log should say "Run Failed"
And the run log should say "Run Succeeded"
But the run log should say "Run Succeeded"
Then the run log should say "Run Failed"
```

Pattern: `/^the run log should say "(Run Succeeded|Run Failed)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/then-the-run-log-should-say

### Then step 2 of the run log should show "value" "7"

The open run's log shows a step, by its number and name as the canvas shows it ("2. Return Response"); opened, its input or output shows a key with a value.

```gherkin
Then step 2 of the run log should show "value" "7"
Then step 1 of the run log should show "value" "7"
And step 2 of the run log should show "status" "200"
But step 1 of the run log should show "order" "1001"
Then step 3 of the run log should show "doubled" "14"
```

Pattern: `/^step (\d+) of the run log should show "([^"]+)" "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/then-step-2-of-the-run-log-should-show

### When I create a "Activepieces Platform" connection named "Webship Key" with the "API Key" "made-up-key-1"

Make a connection on the connections page ("New Connection"): the piece searched and picked, the connection's name, and one field of its form with a value. The value is kept out of every report; the connection is removed at the scenario's end.

```gherkin
When I create a "Activepieces Platform" connection named "Webship Key" with the "API Key" "made-up-key-1"
When I create a "Activepieces Platform" connection named "Second Key" with the "API Key" "made-up-key-2"
And I create a "Activepieces Platform" connection named "Test Key" with the "API Key" "abc123"
Given I create a "Activepieces Platform" connection named "Key A" with the "API Key" "k-a"
When I create a "Activepieces Platform" connection named "Key B" with the "API Key" "k-b"
```

Pattern: `/^I create a "([^"]+)" connection named "([^"]+)" with the "([^"]+)" "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/when-i-create-a-connection-named-with-the

### Then saving a "Activepieces Platform" connection named "Empty Key" without its "API Key" should be refused

Try to save a connection with a required field left empty: the field is marked invalid, the dialog stays open, and the platform has no connection of that name.

```gherkin
Then saving a "Activepieces Platform" connection named "Empty Key" without its "API Key" should be refused
Then saving a "Activepieces Platform" connection named "No Key" without its "API Key" should be refused
And saving a "Activepieces Platform" connection named "Blank" without its "API Key" should be refused
But saving a "Activepieces Platform" connection named "Missing" without its "API Key" should be refused
Then saving a "Activepieces Platform" connection named "Nothing" without its "API Key" should be refused
```

Pattern: `/^saving a "([^"]+)" connection named "([^"]+)" without its "([^"]+)" should be refused$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/then-saving-a-connection-named-without-its-should-be-refused

### Then the connections page should show "Webship Key"

The connections page shows a connection by its whole name.

```gherkin
Then the connections page should show "Webship Key"
Then the connections page should not show "Webship Key"
And the connections page should show "Renamed Key"
But the connections page should not show "Old Key"
Then the connections page should show "Second Key"
```

Pattern: `/^the connections page should( not)? show "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/then-the-connections-page-should-show

### When I rename the connection "Webship Key" to "Webship Key Renamed"

Rename a connection from its row ("Rename").

```gherkin
When I rename the connection "Webship Key" to "Webship Key Renamed"
When I rename the connection "Second Key" to "Spare Key"
And I rename the connection "Key A" to "Key C"
Given I rename the connection "Old" to "New"
When I rename the connection "Test Key" to "Live Key"
```

Pattern: `/^I rename the connection "([^"]+)" to "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/when-i-rename-the-connection-to

### When I delete the connection "Webship Key"

Delete a connection: its row ticked, "Delete (1)", then "Delete" in the dialog.

```gherkin
When I delete the connection "Webship Key"
When I delete the connection "Webship Key Renamed"
And I delete the connection "Second Key"
Given I delete the connection "Old Key"
Then I delete the connection "Key A"
```

Pattern: `/^I delete the connection "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/when-i-delete-the-connection

### Then the platform's users should list "member@example.com" as "Member"

Platform Admin > Users lists an account by its e-mail address with a role ("Admin", "Member"). The administrator's page.

```gherkin
Then the platform's users should list "member@example.com" as "Member"
Then the platform's users should list "administrator@example.com" as "Admin"
And the platform's users should list "member@example.com" as "Member"
But the platform's users should list "editor@example.com" as "Member"
Then the platform's users should list "owner@example.org" as "Admin"
```

Pattern: `/^the platform's users should list "([^"]+)" as "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/then-the-platform-s-users-should-list-as

### Then the platform admin should be closed to me

Platform Admin is closed to the signed-in account: its users page sends it back to its own project, and shows no user of the platform.

```gherkin
Then the platform admin should be closed to me
And the platform admin should be closed to me
But the platform admin should be closed to me
Then the platform admin should be closed to me
And the platform admin should be closed to me
```

Pattern: `/^the platform admin should be closed to me$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/then-the-platform-admin-should-be-closed-to-me

### Given I am signed in to the automations platform as "administrator"

Open the platform with an account's session, signed in through the platform's sign-in API once a run (the same call its sign-in form makes) and kept for the rest of the run. The page lands on the account's automations.

```gherkin
Given I am signed in to the automations platform as "administrator"
Given I am signed in to the automations platform as "member"
Given I am signed in to the automations platform as "builder"
When I am signed in to the automations platform as "administrator"
And I am signed in to the automations platform as "member"
```

Pattern: `/^I am signed in to the automations platform as "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/given-i-am-signed-in-to-the-automations-platform-as

### When I sign in to the automations platform through its form as "administrator"

Sign in through the sign-in form, as a person does: e-mail address, password, "Sign in". The page waits until it has left the sign-in page with a session.

```gherkin
When I sign in to the automations platform through its form as "administrator"
When I sign in to the automations platform through its form as "member"
Given I sign in to the automations platform through its form as "administrator"
And I sign in to the automations platform through its form as "member"
When I sign in to the automations platform through its form as "reviewer"
```

Pattern: `/^I sign in to the automations platform through its form as "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/when-i-sign-in-to-the-automations-platform-through-its-form-as

### When I try to sign in to the automations platform as "administrator" with a wrong password

Try a password the platform must refuse for an account: the form is sent, the page stays on the sign-in page and keeps no session.

```gherkin
When I try to sign in to the automations platform as "administrator" with a wrong password
When I try to sign in to the automations platform as "member" with a wrong password
And I try to sign in to the automations platform as "administrator" with a wrong password
Given I try to sign in to the automations platform as "member" with a wrong password
When I try to sign in to the automations platform as "reviewer" with a wrong password
```

Pattern: `/^I try to sign in to the automations platform as "([^"]+)" with a wrong password$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/when-i-try-to-sign-in-to-the-automations-platform-as-with-a-wrong-password

### Then the sign-in form should refuse it with "Invalid email or password"

The refusal of the sign-in form: its message, the page still on the sign-in page, and no session kept.

```gherkin
Then the sign-in form should refuse it with "Invalid email or password"
Then the sign-in form should refuse it with "Invalid email"
And the sign-in form should refuse it with "Invalid email or password"
Then the sign-in form should refuse it with "or password"
But the sign-in form should refuse it with "Invalid email or password"
```

Pattern: `/^the sign-in form should refuse it with "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/then-the-sign-in-form-should-refuse-it-with

### When I sign out of the automations platform

Sign out through the account menu at the foot of the side bar ("Sign out"), as a person does.

```gherkin
When I sign out of the automations platform
And I sign out of the automations platform
Then I sign out of the automations platform
Given I sign out of the automations platform
But I sign out of the automations platform
```

Pattern: `/^I sign out of the automations platform$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/when-i-sign-out-of-the-automations-platform

### Then I should be signed out of the automations platform

The browser is signed out: on the sign-in page, with no session token kept.

```gherkin
Then I should be signed out of the automations platform
And I should be signed out of the automations platform
Then I should be signed out of the automations platform
But I should be signed out of the automations platform
Given I should be signed out of the automations platform
```

Pattern: `/^I should be signed out of the automations platform$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/then-i-should-be-signed-out-of-the-automations-platform

### When I try to sign up to the automations platform as "visitor@example.org" with the password "dD.123123ddd"

Try to make an account through the sign-up form. The refusals only: a scenario never makes an account (the build does), so the address is a new one the platform must refuse, or the form's own rules refuse the values.

```gherkin
When I try to sign up to the automations platform as "visitor@example.org" with the password "dD.123123ddd"
When I try to sign up to the automations platform as "visitor@example.org" with the password "plain"
And I try to sign up to the automations platform as "someone@example.com" with the password "dD.123123ddd"
Given I try to sign up to the automations platform as "guest@example.org" with the password "nospecial123"
When I try to sign up to the automations platform as "x@example.org" with the password "a.b"
```

Pattern: `/^I try to sign up to the automations platform as "([^"]+)" with the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/when-i-try-to-sign-up-to-the-automations-platform-as-with-the-password

### Then the sign-up form should refuse it with "Sign up is restricted"

The refusal of the sign-up form: its message (a field's error, or the platform's own answer), and no account made for the address it was given.

```gherkin
Then the sign-up form should refuse it with "Sign up is restricted"
Then the sign-up form should refuse it with "Password must contain at least one special character"
And the sign-up form should refuse it with "You need an invitation to join"
Then the sign-up form should refuse it with "Email is required"
But the sign-up form should refuse it with "Sign up is restricted. You need an invitation to join."
```

Pattern: `/^the sign-up form should refuse it with "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/then-the-sign-up-form-should-refuse-it-with

### Then the sign-up form should have sent nothing

The form refused the values itself: it sent nothing to the platform.

```gherkin
Then the sign-up form should have sent nothing
And the sign-up form should have sent nothing
But the sign-up form should have sent nothing
Then the sign-up form should have sent nothing
And the sign-up form should have sent nothing
```

Pattern: `/^the sign-up form should have sent nothing$/`

Docs: https://webship.co/docs/webship-js/2.0.x/activepieces-step-definitions/then-the-sign-up-form-should-have-sent-nothing
