# @webship-js/portainer-ce-steps

> Source: @webship-js/portainer-ce-steps 2.0.0 (npm, MIT), https://github.com/webship/portainer-ce-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I choose "alpine:3.21" in the "Image" field
- When I turn off the "Always pull the image" switch
- When I submit the form with "Create the network"
- When I pick the "Upload" choice
- When I upload the compose file "compose.yml"
- Given there is no container "webship-test-web"
- Then the container "webship-test-web" should exist
- When I open the environment "local"
- Then the environment "local" should be listed
- Then the environment "local" should be "Up"
- When I open "Containers" from the sidebar
- Then the sidebar should offer "Users"
- Then the dashboard should count 2 containers
- Then I should see the notice "Container successfully removed"
- Then the "Status" detail should show "Running"
- When I search the list for "webship"
- Then the "Containers" list should have a row "webship-web"
- Then the "Containers" list should have a row with:
- Then the row "webship-web" should show "running" in the "State" column
- When I select the row "webship-test-web"
- When I press "Stop" above the list
- When I open the row "webship-web"
- Then the "Containers" list should show 2 rows
- Given I log in as "administrator"
- Given I am logged in as "administrator"
- When I try to log in with the username "administrator" and the password "wrong-password"
- When I try to log in as "administrator" with a wrong password
- Then the login should be refused with "Unable to login"
- When I log out
- Then I should be logged in as "administrator"

Cucumber step definitions for the container-management app Portainer CE (Community Edition), a pack for webship-js (Playwright and Cucumber): the sign-in page and the user menu, environments and their dashboard, the lists of containers, images, volumes, networks and stacks (search, rows, selection and the actions above them), adding a container, a volume, a network and a stack, a container's own page, users and teams, and the notices, all waited on through the app's own signals. What a scenario makes is removed at its end.

- Install: `npm install --save-dev @webship-js/portainer-ce-steps`
- npm: https://www.npmjs.com/package/@webship-js/portainer-ce-steps
- Source: https://github.com/webship/portainer-ce-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/portainer-ce-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (30)

### When I choose "alpine:3.21" in the "Image" field

Type into a box that offers a list of choices (an image, a registry, a team) and pick the choice that reads so. The box is found by its label.

```gherkin
When I choose "alpine:3.21" in the "Image" field
When I choose "webship-test-team" in the "Add to team(s)" field
And we choose "user" in the "Select team leader(s)" field
When choose "Operators" in the "Add to team(s)" field
When I choose "webship-idle:1.0" in the "Image" field
```

Pattern: `/^(?:I |we )*choose "([^"]*)" in the "([^"]*)" field$/`

### When I turn off the "Always pull the image" switch

Turn a switch of a form on or off, by its label ("Always pull the image", "Auto remove"); the switch is clicked as a person does, on its slider.

```gherkin
When I turn off the "Always pull the image" switch
When I turn on the "Auto remove" switch
And we turn off the "Enable access control" switch
When turn on the "Automatically remove non-persistent volumes" switch
When I turn on the "Administrator" switch
```

Pattern: `/^(?:I |we )*turn (on|off) the "([^"]*)" switch$/`

### When I submit the form with "Create the network"

Send a form with its button, found by the name a person reads on it ("Create the network", "Deploy the container"). A button the form keeps turned off until it is filled in is waited for, and the failure says so. The built-in `I press` reads the hidden text a button keeps for its spinner too, so it misses some of these (webship/webship-js#794).

```gherkin
When I submit the form with "Create the network"
When I submit the form with "Deploy the container"
And we submit the form with "Create the volume"
When submit the form with "Create team"
When I submit the form with "Deploy the stack"
```

Pattern: `/^(?:I |we )*submit the form with "([^"]*)"$/`

### When I pick the "Upload" choice

Pick one of the choices a form draws as cards (a radio button under each card: "Web editor", "Upload", "Repository"), by the card's name, as a person clicks the card.

```gherkin
When I pick the "Upload" choice
When I pick the "Web editor" choice
And we pick the "Restricted" choice
When pick the "Administrators" choice
When I pick the "Repository" choice
```

Pattern: `/^(?:I |we )*pick the "([^"]*)" choice$/`

### When I upload the compose file "compose.yml"

Upload a compose file for a new stack (the "Upload" build method): a file of the project's tests/assets/, its root, or this pack's. The form then shows the file's name.

```gherkin
When I upload the compose file "compose.yml"
When I upload the compose file "stack/compose.yml"
And we upload the compose file "compose.yml"
When upload the compose file "idle-stack.yml"
When I upload the compose file "compose.yaml"
```

Pattern: `/^(?:I |we )*upload the compose file "([^"]*)"$/`

### Given there is no container "webship-test-web"

Remove a thing of the environment (of worldParameters.containers.environment) when it is there, through the app's own API, as the account of worldParameters.containers.apiUser ("administrator"): the way a scenario starts from a known state and puts back what it made, even after a run that stopped half-way. A thing that is not there is fine.

```gherkin
Given there is no container "webship-test-web"
Given there is no volume "webship-test-data"
And there is no network "webship-test-net"
Given there is no stack "webship-test-stack"
Then there is no team "webship-test-team"
```

Pattern: `/^there is no (container|volume|network|image|stack|team) "([^"]*)"$/`

### Then the container "webship-test-web" should exist

The app's own API lists a thing of the environment (or of the app, for a stack or a team) by name, or does not; read again until it holds, so what an action makes or removes is waited for.

```gherkin
Then the container "webship-test-web" should exist
Then the volume "webship-test-data" should not exist
And the network "webship-net" should exist
Then the stack "webship-test-stack" should exist
Then the team "webship-test-team" should not exist
```

Pattern: `/^the (container|volume|network|image|stack|team) "([^"]*)" should( not)* exist$/`

### When I open the environment "local"

Open an environment from the home page, by its card; with no name, the environment of worldParameters.containers.environment ("local"). The sidebar then shows the environment's pages.

```gherkin
When I open the environment "local"
Given I open the environment
And we open the environment "local"
When open the environment
Given I open the environment "production"
```

Pattern: `/^(?:I |we )*open the environment(?: "([^"]*)")?$/`

### Then the environment "local" should be listed

The home page lists an environment (a card with its name), or does not: an account sees only the environments its teams may use.

```gherkin
Then the environment "local" should be listed
Then the environment "production" should not be listed
And the environment "local" should be listed
Then environment "local" should be listed
But the environment "staging" should not be listed
```

Pattern: `/^(?:the )*environment "([^"]*)" should( not)* be listed$/`

### Then the environment "local" should be "Up"

The state the home page shows on an environment's card ("Up" or "Down").

```gherkin
Then the environment "local" should be "Up"
Then the environment "local" should not be "Down"
And the environment "local" should be "Up"
Then environment "local" should be "Up"
Then the environment "remote" should be "Down"
```

Pattern: `/^(?:the )*environment "([^"]*)" should( not)* be "([^"]*)"$/`

### When I open "Containers" from the sidebar

Open a page from the sidebar by its link, opening the group the link is in when it is closed ("Teams" is in "User-related"). A page of an environment ("Containers", "Images") opens the environment of worldParameters.containers.environment first when none is open.

```gherkin
When I open "Containers" from the sidebar
When I open "Teams" from the sidebar
And we open "Volumes" from the sidebar
When open "Dashboard" from the sidebar
When I open "Home" from the sidebar
```

Pattern: `/^(?:I |we )*open "([^"]*)" from the sidebar$/`

### Then the sidebar should offer "Users"

The sidebar offers a link, or does not (an account that is not an administrator has no "Users" or "Settings").

```gherkin
Then the sidebar should offer "Users"
Then the sidebar should not offer "Users"
And the sidebar should offer "Containers"
Then sidebar should not offer "Settings"
But the sidebar should not offer "Teams"
```

Pattern: `/^(?:the )*sidebar should( not)* offer "([^"]*)"$/`

### Then the dashboard should count 2 containers

The dashboard of an environment counts what the environment holds: stacks, containers, images, volumes, networks (the number on the tile of that kind). The count is read again until it holds.

```gherkin
Then the dashboard should count 2 containers
Then the dashboard should count 1 image
And the dashboard should count 0 stacks
Then dashboard should count 1 volume
Then the dashboard should not count 0 networks
```

Pattern: `/^(?:the )*dashboard should( not)* count (\d+) (stacks?|containers?|images?|volumes?|networks?)$/`

### Then I should see the notice "Container successfully removed"

A notice at the top of the page (a toast) says a text, of any kind or of one kind (success, error, warning, info); "not" waits until no such notice shows. The text may be the notice's title or a part of its message.

```gherkin
Then I should see the notice "Container successfully removed"
Then I should see the success notice "Volume successfully created"
And we should see the error notice "Unauthorized"
Then should not see the notice "Failure"
Then I should not see the error notice "Unable to remove"
```

Pattern: `/^(?:I |we )*should( not)* see the(?: (success|error|warning|info))* notice "([^"]*)"$/`

### Then the "Status" detail should show "Running"

A row of the details tables of the page (a container's page: "Name", "Status", "Created"...) shows a text; the value is read again until it holds.

```gherkin
Then the "Status" detail should show "Running"
Then the "Name" detail should show "webship-web"
And the "Status" detail should not show "Exited"
Then "Ownership" detail should show "administrators"
Then the "URL" detail should show "engine:2375"
```

Pattern: `/^(?:the )*"([^"]*)" detail should( not)* show "([^"]*)"$/`

### When I search the list for "webship"

Type a text into the search box of a list (an empty text clears it); the list shows the rows that hold it.

```gherkin
When I search the list for "webship"
When I search the "Images" list for "alpine"
And we search the "Containers" list for "webship-web"
When search the list for ""
When I search the "Volumes" list for "webship-data"
```

Pattern: `/^(?:I |we )*search (?:the )*(?:"([^"]*)" )*list for "([^"]*)"$/`

### Then the "Containers" list should have a row "webship-web"

A list has a row of a name (its first column, whole), or has none; the list is read again until it holds, so a row an action adds or removes is waited for.

```gherkin
Then the "Containers" list should have a row "webship-web"
Then the list should not have a row "webship-test-web"
And the "Volumes" list should have a row "webship-data"
Then list should have a row "webship-net"
Then the "Teams" list should not have a row "webship-test-team"
```

Pattern: `/^(?:the )*(?:"([^"]*)" )*list should( not)* have a row "([^"]*)"$/`

### Then the "Containers" list should have a row with:

A list has a row that shows each value of the table in the column of that name (the cell holds the value), or has none; the list is read again until it holds.

```gherkin
Then the "Containers" list should have a row with:
Then the list should not have a row with:
And the "Networks" list should have a row with:
Then list should have a row with:
Then the "Users" list should have a row with:
```

Pattern: `/^(?:the )*(?:"([^"]*)" )*list should( not)* have a row with:$/`

### Then the row "webship-web" should show "running" in the "State" column

A column of a row of a list shows a text ("running", "exited"); the list is read again until it does, so a state an action changes is waited for.

```gherkin
Then the row "webship-web" should show "running" in the "State" column
Then the row "webship-test-web" should show "exited" in the "State" column
And the row "webship-data" should show "local" in the "Driver" column
Then row "webship-web" should not show "exited" in the "State" column
Then the row "user" should show "user" in the "Role" column
```

Pattern: `/^(?:the )*row "([^"]*)" should( not)* show "([^"]*)" in the "([^"]*)" column$/`

### When I select the row "webship-test-web"

Check (or uncheck) the check box of a row of the list, by the row's name, so that a button above the list acts on it.

```gherkin
When I select the row "webship-test-web"
When I unselect the row "webship-test-web"
And we select the row "webship-test-data"
When select the row "webship-test-team"
When I select the row "webship-test-net"
```

Pattern: `/^(?:I |we )*(select|unselect) the row "([^"]*)"$/`

### When I press "Stop" above the list

Press a button above a list ("Stop", "Remove", "Add container"), the one of the list's own toolbar; the buttons that act on rows act on the rows checked. A confirmation the app asks for follows in a dialog.

```gherkin
When I press "Stop" above the list
When I press "Remove" above the "Volumes" list
And we press "Start" above the "Containers" list
When press "Add volume" above the list
When I press "Remove" above the list
```

Pattern: `/^(?:I |we )*press "([^"]*)" above (?:the )*(?:"([^"]*)" )*list$/`

### When I open the row "webship-web"

Open the page of a row of the list by the link of its name.

```gherkin
When I open the row "webship-web"
When I open the row "webship-data"
And we open the row "webship-net"
When open the row "Operators"
When I open the row "webship-test-stack"
```

Pattern: `/^(?:I |we )*open the row "([^"]*)"$/`

### Then the "Containers" list should show 2 rows

A list shows so many rows (those of its current page and search); the list is read again until it does.

```gherkin
Then the "Containers" list should show 2 rows
Then the list should show 1 row
And the "Teams" list should show 1 row
Then list should show 0 rows
Then the "Users" list should not show 3 rows
```

Pattern: `/^(?:the )*(?:"([^"]*)" )*list should( not)* show (\d+) rows?$/`

### Given I log in as "administrator"

Sign in through the sign-in form as an account of worldParameters.users, by its handle, and prove the session from the user menu at the top of the page (it shows the username).

```gherkin
Given I log in as "administrator"
When I log in as "user"
And we log in as "administrator"
Given log in as "user"
When I log in as "administrator"
```

Pattern: `/^(?:I |we )*log in as "([^"]*)"$/`

### Given I am logged in as "administrator"

A session of an account of worldParameters.users, opened through the sign-in form, as the first step of a scenario (each scenario starts with a browser of its own). The user menu proves it.

```gherkin
Given I am logged in as "administrator"
Given I am logged in as "user"
And we are logged in as "administrator"
Given am logged in as "user"
Given I am logged in as "administrator"
```

Pattern: `/^(?:I |we )*(?:am|are) logged in as "([^"]*)"$/`

### When I try to log in with the username "administrator" and the password "wrong-password"

Try to sign in with a username and a password a scenario gives (for the refusals): the step only fills and sends the form; the next step says what the page should show.

```gherkin
When I try to log in with the username "administrator" and the password "wrong-password"
When I try to log in with the username "nobody" and the password "Not-the-password-1"
And we try to log in with the username "user" and the password "123"
When try to log in with the username "user" and the password "not-it"
When I try to log in with the username "someone" and the password "secret"
```

Pattern: `/^(?:I |we )*try to log in with the username "([^"]*)" and the password "([^"]*)"$/`

### When I try to log in as "administrator" with a wrong password

Try to sign in as an account of worldParameters.users with a password that is not its own.

```gherkin
When I try to log in as "administrator" with a wrong password
When I try to log in as "user" with a wrong password
And we try to log in as "administrator" with a wrong password
When try to log in as "user" with a wrong password
Given I try to log in as "administrator" with a wrong password
```

Pattern: `/^(?:I |we )*try to log in as "([^"]*)" with a wrong password$/`

### Then the login should be refused with "Unable to login"

The sign-in form refused the sign-in with a message under its button ("Unable to login"), and no session is open.

```gherkin
Then the login should be refused with "Unable to login"
And the login should be refused with "Unable to login"
Then login should be refused with "Unable to login"
Then the login should be refused with "Unable"
Then the login should be refused with "to login"
```

Pattern: `/^(?:the )*login should be refused with "([^"]*)"$/`

### When I log out

Sign out through the user menu at the top of the page ("Log out"), then prove the session ended: the sign-in form shows.

```gherkin
When I log out
And we log out
When log out
Then I log out
And I log out
```

Pattern: `/^(?:I |we )*log out$/`

### Then I should be logged in as "administrator"

Who is signed in, from the user menu at the top of the page: any account, or the account of a handle. "not" holds when the page shows the sign-in form or another account.

```gherkin
Then I should be logged in as "administrator"
Then I should not be logged in
And we should be logged in as "user"
Then I should be logged in
Then I should not be logged in as "user"
```

Pattern: `/^(?:I |we )*should( not)* be logged in(?: as "([^"]*)")?$/`
