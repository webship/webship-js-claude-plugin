# @webship-js/coolify-steps

> Source: @webship-js/coolify-steps 2.0.0 (npm, MIT), https://github.com/webship/coolify-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I open "Projects" from the menu
- When I choose the "This machine" card
- Then the onboarding should show the "Project Setup" step
- When I create the suggested project
- Then the setup should list "Server: localhost" as done
- Then the page should list "Webship"
- Then I should see the notice "Application settings updated!"
- When I confirm the dialog
- When I open the project "Webship"
- When I open the environment "production"
- When I create the project "webship-test-project"
- When I create the environment "webship-test-env"
- When I delete the project "webship-test-project"
- When I delete the environment "webship-test-env"
- Given there is no project "webship-test-project"
- When I add a resource to the environment "production" of the project "Webship"
- When I open the resource "webship-web"
- When I save the changes
- When I deploy the resource
- Then the deployment should succeed
- Then the deployment log should show "Rolling update completed."
- Then the resource status should be "Running"
- Then the resource "webship-web" should show "Exited"
- When I choose "Stop" from the "More actions" menu
- When I delete the resource
- Given there is no resource "webship-test-app" in the environment "production" of the project "Webship"
- When I open the server "localhost"
- Then the server "localhost" should show "Don't delete this!"
- Then the server should be ready
- Given I log in as "administrator"
- Given I am logged in as "administrator"
- When I try to log in with the email "administrator@example.com" and the password "wrong-password"
- When I try to log in as "administrator" with a wrong password
- Then the login should be refused with "These credentials do not match our records."
- When I log out
- Then I should be logged in as "administrator"
- When I register the first account as "administrator"

Cucumber step definitions for the self-hosted PaaS Coolify, a pack for webship-js (Playwright and Cucumber): the first-run registration of the root account and the onboarding, signing in and out, projects and their environments, the servers and their validation, and a resource made from a container image: its configuration, a deployment and its log, its status, and removing it, all waited on through the app's own signals. What a scenario makes is removed at its end.

- Install: `npm install --save-dev @webship-js/coolify-steps`
- npm: https://www.npmjs.com/package/@webship-js/coolify-steps
- Source: https://github.com/webship/coolify-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/coolify-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (37)

### When I open "Projects" from the menu

Open a page from the menu of the sidebar ("Projects", "Servers", "Dashboard"), as a person does, and let it load.

```gherkin
When I open "Projects" from the menu
When I open "Servers" from the menu
And we open "Dashboard" from the menu
When open "Projects" from the menu
Given I open "Servers" from the menu
```

Pattern: `/^(?:I |we )*open "([^"]*)" from the menu$/`

### When I choose the "This machine" card

Choose a card of the page by its heading, as a person does: a server type of the onboarding ("This machine"), a kind of resource ("Docker Image", "PostgreSQL"); the step waits until the page has moved past the cards.

```gherkin
When I choose the "This machine" card
When I choose the "Docker Image" card
And we choose the "Public Git Repository" card
When choose the "Dockerfile" card
When I choose the "PostgreSQL" card
```

Pattern: `/^(?:I |we )*choose the "([^"]*)" card$/`

### Then the onboarding should show the "Project Setup" step

The onboarding (or any page) shows a step by its heading ("Choose Server Type", "Project Setup", "Setup complete"); the step waits for it, so a server being checked over SSH is waited for (the page wait length).

```gherkin
Then the onboarding should show the "Project Setup" step
Then the onboarding should show the "Choose Server Type" step
And the onboarding should show the "Setup complete" step
Then onboarding should show the "Project Setup" step
Then the onboarding should not show the "Choose Server Type" step
```

Pattern: `/^(?:the )*onboarding should( not)* show the "([^"]*)" step$/`

### When I create the suggested project

Create the project the onboarding offers (its button "Create "<name>"") and wait for the summary.

```gherkin
When I create the suggested project
And we create the suggested project
When create the suggested project
Then I create the suggested project
And I create the suggested project
```

Pattern: `/^(?:I |we )*create the suggested project$/`

### Then the setup should list "Server: localhost" as done

The onboarding's summary lists an item as done (its line carries the "Done" mark): "Server: localhost", "Project: My first project", "Docker Engine".

```gherkin
Then the setup should list "Server: localhost" as done
Then the setup should list "Project: My first project" as done
And the setup should list "Docker Engine" as done
Then setup should list "Server: localhost" as done
Then the setup should not list "Server: remote" as done
```

Pattern: `/^(?:the )*setup should( not)* list "([^"]*)" as done$/`

### Then the page should list "Webship"

The list of the page (projects, environments, resources, servers) has an item of that name, by the link that opens it ("Open <name>"), or has none; it is read again until it holds, so an item an action adds or removes is waited for.

```gherkin
Then the page should list "Webship"
Then the page should not list "webship-test-project"
And the page should list "production"
Then page should list "webship-web"
Then the page should not list "webship-test-app"
```

Pattern: `/^(?:the )*page should( not)* list "([^"]*)"$/`

### Then I should see the notice "Application settings updated!"

A notice of the app shows (a status message at the corner of the page: "Application settings updated!", "Project created."), or none of that text does; the step waits for it.

```gherkin
Then I should see the notice "Application settings updated!"
Then I should not see the notice "Error"
And we should see the notice "updated"
Then should see the notice "Success"
Then I should see the notice "Application settings updated!"
```

Pattern: `/^(?:I |we )*should( not)* see the notice "([^"]*)"$/`

### When I confirm the dialog

Confirm the confirmation dialog that is open (deleting, stopping), as a person does: leave the server's images (uncheck "Run Docker Cleanup" when it is offered), type the name the dialog shows, give the password of the account signed in in this scenario when it asks for it, and press its last button; the dialog must close.

```gherkin
When I confirm the dialog
And we confirm the dialog
When confirm the dialog
Then I confirm the dialog
And I confirm the dialog
```

Pattern: `/^(?:I |we )*confirm the dialog$/`

### When I open the project "Webship"

Open a project from the projects page, by its card.

```gherkin
When I open the project "Webship"
When I open the project "webship-test-project"
And we open the project "Webship"
When open the project "My first project"
Given I open the project "Webship"
```

Pattern: `/^(?:I |we )*open the project "([^"]*)"$/`

### When I open the environment "production"

Open an environment by its card: of the project open now, or of a project the step names (opened first).

```gherkin
When I open the environment "production"
When I open the environment "staging" of the project "Webship"
And we open the environment "production" of the project "Webship"
When open the environment "webship-test-env"
Given I open the environment "production" of the project "webship-test-project"
```

Pattern: `/^(?:I |we )*open the environment "([^"]*)"(?: of the project "([^"]*)")?$/`

### When I create the project "webship-test-project"

Create a project through the "New project" dialog of the projects page, with a description or none; the app opens its first environment ("production"), which the step waits for.

```gherkin
When I create the project "webship-test-project"
When I create the project "webship-test-project" described as "Made by a scenario"
And we create the project "webship-test-shop"
When create the project "webship-test-project"
Given I create the project "webship-test-blog" described as "A blog"
```

Pattern: `/^(?:I |we )*create the project "([^"]*)"(?: described as "([^"]*)")?$/`

### When I create the environment "webship-test-env"

Create an environment in the project open now, through its "New environment" dialog; the app opens the new environment, which the step waits for.

```gherkin
When I create the environment "webship-test-env"
And we create the environment "webship-test-preview"
When create the environment "webship-test-env"
Given I create the environment "webship-test-qa"
When I create the environment "webship-test-env"
```

Pattern: `/^(?:I |we )*create the environment "([^"]*)"$/`

### When I delete the project "webship-test-project"

Delete a project from its settings page, confirming the dialog as a person does, and wait until the projects page no longer lists it. Its environments go with it; it must hold no resources.

```gherkin
When I delete the project "webship-test-project"
And we delete the project "webship-test-shop"
When delete the project "webship-test-project"
Then I delete the project "webship-test-blog"
When I delete the project "webship-test-project"
```

Pattern: `/^(?:I |we )*delete the project "([^"]*)"$/`

### When I delete the environment "webship-test-env"

Delete an environment of the project open now from its settings page, confirming the dialog, and wait until the project no longer lists it. It must hold no resources.

```gherkin
When I delete the environment "webship-test-env"
And we delete the environment "webship-test-preview"
When delete the environment "webship-test-env"
Then I delete the environment "webship-test-qa"
When I delete the environment "webship-test-env"
```

Pattern: `/^(?:I |we )*delete the environment "([^"]*)"$/`

### Given there is no project "webship-test-project"

Make sure a project is not there before a scenario makes it: when the projects page lists it (left by a run that stopped half way), delete it the way a person does. A project that holds resources is refused.

```gherkin
Given there is no project "webship-test-project"
And there is no project "webship-test-shop"
Given there is no project "webship-test-blog"
Given there is no project "webship-test-project"
And there is no project "webship-test-project"
```

Pattern: `/^there is no project "([^"]*)"$/`

### When I add a resource to the environment "production" of the project "Webship"

Add a resource to an environment of a project: its "Add resource to …" link on the project's page opens the list of kinds of resource; choose one next with: When I choose the "Docker Image" card

```gherkin
When I add a resource to the environment "production" of the project "Webship"
When I add a resource to the environment "staging" of the project "Webship"
And we add a resource to the environment "production" of the project "webship-test-project"
When add a resource to the environment "production" of the project "Webship"
Given I add a resource to the environment "production" of the project "Webship"
```

Pattern: `/^(?:I |we )*add a resource to the environment "([^"]*)" of the project "([^"]*)"$/`

### When I open the resource "webship-web"

Open a resource by its row: in the environment open now, or in an environment of a project the step names.

```gherkin
When I open the resource "webship-web"
When I open the resource "webship-web" in the environment "production" of the project "Webship"
And we open the resource "webship-test-app"
When open the resource "webship-web"
Given I open the resource "webship-test-app" in the environment "production" of the project "Webship"
```

Pattern: `/^(?:I |we )*open the resource "([^"]*)"(?: in the environment "([^"]*)" of the project "([^"]*)")?$/`

### When I save the changes

Save the changes of the settings page open now (its "Save changes" button) and wait for the app's notice that it saved them.

```gherkin
When I save the changes
And we save the changes
When save the changes
Then I save the changes
And I save the changes
```

Pattern: `/^(?:I |we )*save the changes$/`

### When I deploy the resource

Deploy the resource open now with its "Deploy" button (or "Redeploy" once it runs) in the header; the app opens the new deployment, which the step waits for. Wait for it to end next with: Then the deployment should succeed

```gherkin
When I deploy the resource
And we deploy the resource
When deploy the resource
Then I deploy the resource
And I deploy the resource
```

Pattern: `/^(?:I |we )*deploy the resource$/`

### Then the deployment should succeed

The latest deployment of the resource open now ends as it should: "succeed" (its status "Success") or "fail" ("Failed"), within the length the scenario gives, or PAAS_DEPLOY_WAIT, or worldParameters.paas.deployWait (in seconds; 180 by default). A deployment pulls its image on the server, so it may take minutes.

```gherkin
Then the deployment should succeed
Then the deployment should succeed within 3 minutes
And the deployment should fail within 90 seconds
Then deployment should succeed within 120 seconds
Then the deployment should fail
```

Pattern: `/^(?:the )*deployment should (succeed|fail)(?: within (\d+) (seconds?|minutes?))?$/`

### Then the deployment log should show "Rolling update completed."

The log of the deployment open now has a line with a text ("Rolling update completed."), or has none; the log is read again until it holds, so a line the deployment is still writing is waited for.

```gherkin
Then the deployment log should show "Rolling update completed."
Then the deployment log should not show "Deployment failed"
And the deployment log should show "Starting deployment of nginx:alpine"
Then deployment log should show "New container started."
Then the deployment log should not show "error"
```

Pattern: `/^(?:the )*deployment log should( not)* show "([^"]*)"$/`

### Then the resource status should be "Running"

The header of the resource open now shows a status that starts with a text ("Running", "Exited"), or does not; it is read again until it holds (the app updates it live), within the step wait length or the length the scenario gives.

```gherkin
Then the resource status should be "Running"
Then the resource status should not be "Running"
And the resource status should be "Exited" within 60 seconds
Then resource status should be "Running (no healthcheck)"
Then the resource status should be "Exited"
```

Pattern: `/^(?:the )*resource status should( not)* be "([^"]*)"(?: within (\d+) (seconds?|minutes?))?$/`

### Then the resource "webship-web" should show "Exited"

The row of a resource of the environment open now shows a text (its status "Running", its kind "Application"), or does not; the list is read again until it holds.

```gherkin
Then the resource "webship-web" should show "Exited"
Then the resource "webship-test-app" should show "Running"
And the resource "webship-web" should show "Application"
Then resource "webship-web" should not show "Running"
Then the resource "webship-test-app" should not show "Exited"
```

Pattern: `/^(?:the )*resource "([^"]*)" should( not)* show "([^"]*)"$/`

### When I choose "Stop" from the "More actions" menu

Choose an action of a menu of the header of the resource open now ("Stop", "Restart" in "More actions"); a confirmation the app asks for follows in a dialog.

```gherkin
When I choose "Stop" from the "More actions" menu
When I choose "Restart" from the "More actions" menu
And we choose "Stop" from the "More actions" menu
When choose "Redeploy (without cache)" from the "More actions" menu
When I choose "Stop" from the "More actions" menu
```

Pattern: `/^(?:I |we )*choose "([^"]*)" from the "([^"]*)" menu$/`

### When I delete the resource

Delete the resource open now from its "Danger Zone" page, confirming the dialog as a person does (the server keeps its images), and wait until its environment no longer lists it.

```gherkin
When I delete the resource
And we delete the resource
When delete the resource
Then I delete the resource
And I delete the resource
```

Pattern: `/^(?:I |we )*delete the resource$/`

### Given there is no resource "webship-test-app" in the environment "production" of the project "Webship"

Make sure a resource is not in an environment of a project before a scenario makes it: when the environment lists it (left by a run that stopped half way), delete it the way a person does.

```gherkin
Given there is no resource "webship-test-app" in the environment "production" of the project "Webship"
And there is no resource "webship-test-api" in the environment "staging" of the project "Webship"
Given there is no resource "webship-test-app" in the environment "production" of the project "Webship"
Given there is no resource "webship-test-db" in the environment "production" of the project "Webship"
And there is no resource "webship-test-app" in the environment "production" of the project "Webship"
```

Pattern: `/^there is no resource "([^"]*)" in the environment "([^"]*)" of the project "([^"]*)"$/`

### When I open the server "localhost"

Open a server's own page from the servers page, by its card.

```gherkin
When I open the server "localhost"
And we open the server "localhost"
When open the server "localhost"
Given I open the server "build-server"
When I open the server "localhost"
```

Pattern: `/^(?:I |we )*open the server "([^"]*)"$/`

### Then the server "localhost" should show "Don't delete this!"

The servers page (or the dashboard) shows a server with a text on its card ("Attention required", its description, its resources), or without it; the card is read again until it holds.

```gherkin
Then the server "localhost" should show "Don't delete this!"
Then the server "localhost" should not show "Unreachable"
And the server "localhost" should show "This is the server"
Then server "localhost" should show "localhost"
Then the server "localhost" should not show "Not usable"
```

Pattern: `/^(?:the )*server "([^"]*)" should( not)* show "([^"]*)"$/`

### Then the server should be ready

The server open now is ready to host resources (its overview says it is reachable and validated), or is not; the overview is read again until it holds, so a check the app runs over SSH is waited for.

```gherkin
Then the server should be ready
Then the server should not be ready
And the server should be ready
Then server should be ready
Then the server should be ready
```

Pattern: `/^(?:the )*server should( not)* be ready$/`

### Given I log in as "administrator"

Sign in through the sign-in form as an account of worldParameters.users, by its handle, and prove the session from the account menu of the page (it names the account).

```gherkin
Given I log in as "administrator"
When I log in as "member"
And we log in as "administrator"
Given log in as "member"
When I log in as "administrator"
```

Pattern: `/^(?:I |we )*log in as "([^"]*)"$/`

### Given I am logged in as "administrator"

A session of an account of worldParameters.users, opened through the sign-in form, as the first step of a scenario (each scenario starts with a browser of its own). The account menu proves it.

```gherkin
Given I am logged in as "administrator"
Given I am logged in as "member"
And we are logged in as "administrator"
Given am logged in as "member"
Given I am logged in as "administrator"
```

Pattern: `/^(?:I |we )*(?:am|are) logged in as "([^"]*)"$/`

### When I try to log in with the email "administrator@example.com" and the password "wrong-password"

Try to sign in with an email address and a password a scenario gives (for the refusals): the step only fills and sends the form; the next step says what the page should show.

```gherkin
When I try to log in with the email "administrator@example.com" and the password "wrong-password"
When I try to log in with the email "nobody@example.com" and the password "Not-the-password-1"
And we try to log in with the email "member@example.com" and the password "123"
When try to log in with the email "member@example.com" and the password "not-it"
When I try to log in with the email "someone@example.org" and the password "secret"
```

Pattern: `/^(?:I |we )*try to log in with the email "([^"]*)" and the password "([^"]*)"$/`

### When I try to log in as "administrator" with a wrong password

Try to sign in as an account of worldParameters.users with a password that is not its own.

```gherkin
When I try to log in as "administrator" with a wrong password
When I try to log in as "member" with a wrong password
And we try to log in as "administrator" with a wrong password
When try to log in as "member" with a wrong password
Given I try to log in as "administrator" with a wrong password
```

Pattern: `/^(?:I |we )*try to log in as "([^"]*)" with a wrong password$/`

### Then the login should be refused with "These credentials do not match our records."

The sign-in or the registration form refused what it was sent, with a message in its alert ("These credentials do not match our records."), and no session is open.

```gherkin
Then the login should be refused with "These credentials do not match our records."
Then the registration should be refused with "The password field confirmation does not match."
And the login should be refused with "do not match our records"
Then login should be refused with "These credentials"
Then the registration should be refused with "confirmation does not match"
```

Pattern: `/^(?:the )*(login|registration) should be refused with "([^"]*)"$/`

### When I log out

Sign out through the account menu at the foot of the sidebar ("Log out"), then prove the session ended: the sign-in form shows.

```gherkin
When I log out
And we log out
When log out
Then I log out
And I log out
```

Pattern: `/^(?:I |we )*log out$/`

### Then I should be logged in as "administrator"

Who is signed in, from the account menu of the page: any account, or the account of a handle (its "name" in worldParameters.users). "not" holds when the page shows the sign-in form or another account.

```gherkin
Then I should be logged in as "administrator"
Then I should not be logged in
And we should be logged in as "member"
Then I should be logged in
Then I should not be logged in as "member"
```

Pattern: `/^(?:I |we )*should( not)* be logged in(?: as "([^"]*)")?$/`

### When I register the first account as "administrator"

Register the first account of a new instance (it becomes the root account) through the registration form, with the name, the email address and the password of an account of worldParameters.users, and prove the app took it: the page leaves the registration form. Only a new instance shows the form, in the minutes after its start.

```gherkin
When I register the first account as "administrator"
Given I register the first account as "administrator"
And we register the first account as "administrator"
When register the first account as "owner"
When I register the first account as "root"
```

Pattern: `/^(?:I |we )*register the first account as "([^"]*)"$/`
