# @webship-js/metabase-steps

> Source: @webship-js/metabase-steps 2.0.3 (npm, MIT), https://github.com/webship/metabase-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I ask the SQL question "select crop, sum(kg) as total from harvests group by crop" of the database "Allotment Society"
- When I count the rows of the table "Harvests" of the database "Allotment Society"
- Then the result should show 5 rows
- Then the result should include "133.5"
- When I save the question as "Harvest by crop"
- When I open the question "Harvest by crop"
- When I create the dashboard "Season overview"
- When I add the question "Harvest by crop" to the dashboard "Season overview"
- Then the dashboard "Season overview" should show the card "Harvest by crop"
- When I create the collection "Committee"
- Then the collection "Committee" should hold "Members by role"
- Given I am signed in to the BI app as its admin
- Given I am signed in to the BI app as "cleo.park@example.com"
- When I sign out of the BI app
- Then the BI app should refuse "admin@example.com" with a wrong password
- Then I should be signed out of the BI app
- Then the BI app's cookies should be safe for its scheme
- Given the BI app has a user "Cleo Park" with the e-mail "cleo.park@example.com"
- Then the BI app should list the user "Cleo Park"
- Then the BI app should make no outside requests

Cucumber step definitions for Metabase, a plugin for webship-js (Playwright and Cucumber): steps for business intelligence — signing in as the admin or a user the scenario made, a wrong password refused, the session cookies kept safe for the scheme, people made by the admin, SQL questions typed and run, rows counted in the notebook, results read, questions saved and opened, dashboards and their cards, collections, and no request outside the app — every question, dashboard, collection and user a scenario makes removed at its end, and every password and session kept out of messages, failures and reports.

- Install: `npm install --save-dev @webship-js/metabase-steps`
- npm: https://www.npmjs.com/package/@webship-js/metabase-steps
- Source: https://github.com/webship/metabase-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/metabase-step-definitions
- Load it: add `'node_modules/@webship-js/metabase-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (20)

### When I ask the SQL question "select crop, sum(kg) as total from harvests group by crop" of the database "Allotment Society"

Ask a SQL question of a database (its name as the app lists it): "New", "SQL query", the database picked, the SQL typed into the editor and run. The step waits for the results.

```gherkin
When I ask the SQL question "select crop, sum(kg) as total from harvests group by crop" of the database "Allotment Society"
And I ask the SQL question "select count(*) from members" of the database "Allotment Society"
When we ask the SQL question "select number, rent from plots order by number" of the database "Allotment Society"
And I ask the SQL question "select name from members where role = 'Chair'" of the database "Allotment Society"
* I ask the SQL question "select avg(rent) from plots" of the database "Allotment Society"
```

Pattern: `/^(?:I|we) ask the SQL question "([^"]+)" of the database "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/metabase-step-definitions/when-i-ask-the-sql-question-of-the-database

### When I count the rows of the table "Harvests" of the database "Allotment Society"

Count the rows of a table of a database in the notebook (a new question: its data picked, "Count of rows", grouped by a column or not) and show the result. The step waits for the results.

```gherkin
When I count the rows of the table "Harvests" of the database "Allotment Society"
And I count the rows of the table "Harvests" of the database "Allotment Society" by "Crop"
When we count the rows of the table "Members" of the database "Allotment Society"
And I count the rows of the table "Plots" of the database "Allotment Society"
* I count the rows of the table "Members" of the database "Allotment Society" by "Role"
```

Pattern: `/^(?:I|we) count the rows of the table "([^"]+)" of the database "([^"]+)"(?: by "([^"]+)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/metabase-step-definitions/when-i-count-the-rows-of-the-table-of-the-database

### Then the result should show 5 rows

The question's results show this many rows (the app's own row count under them).

```gherkin
Then the result should show 5 rows
And the result should show 1 row
Then the result should show 10 rows
And the result should show 6 rows
* the result should show 7 rows
```

Pattern: `/^the result should show (\d+) rows?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/metabase-step-definitions/then-the-result-should-show-5-rows

### Then the result should include "133.5"

The question's results include this text (a cell, or the single number of a count).

```gherkin
Then the result should include "133.5"
And the result should include "Potatoes"
Then the result should include "10"
And the result should include "Ada Hale"
* the result should include "Treasurer"
```

Pattern: `/^the result should include "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/metabase-step-definitions/then-the-result-should-include

### When I save the question as "Harvest by crop"

Save the question shown as this name (its "Save" dialog), in a collection or in the app's root one; the step waits until the app shows the saved question. The scenario removes it at its end.

```gherkin
When I save the question as "Harvest by crop"
And I save the question as "Members by role" in the collection "Committee"
When we save the question as "Rent per plot"
And I save the question as "Plots without a holder" in the collection "Committee"
* I save the question as "Harvest count"
```

Pattern: `/^(?:I|we) save the question as "([^"]+)"(?: in the collection "([^"]+)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/metabase-step-definitions/when-i-save-the-question-as

### When I open the question "Harvest by crop"

Open a saved question by its exact name (a name two questions share is refused); the step waits for its results.

```gherkin
When I open the question "Harvest by crop"
And I open the question "Members by role"
When we open the question "Rent per plot"
And I open the question "Harvest count"
* I open the question "Plots without a holder"
```

Pattern: `/^(?:I|we) open the question "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/metabase-step-definitions/when-i-open-the-question

### When I create the dashboard "Season overview"

Create a dashboard of this name (its "New dashboard" dialog, in the app's root collection) and save it as it is. The scenario removes it at its end.

```gherkin
When I create the dashboard "Season overview"
And I create the dashboard "Committee report"
When we create the dashboard "Plots at a glance"
And I create the dashboard "Harvest board"
* I create the dashboard "Members board"
```

Pattern: `/^(?:I|we) create the dashboard "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/metabase-step-definitions/when-i-create-the-dashboard

### When I add the question "Harvest by crop" to the dashboard "Season overview"

Add a saved question to a dashboard (both by their exact names): the dashboard opened, edited, "Add a chart" (or the add-question button), the question picked, and the dashboard saved. The step waits until its card shows.

```gherkin
When I add the question "Harvest by crop" to the dashboard "Season overview"
And I add the question "Members by role" to the dashboard "Committee report"
When we add the question "Rent per plot" to the dashboard "Plots at a glance"
And I add the question "Harvest count" to the dashboard "Season overview"
* I add the question "Plots without a holder" to the dashboard "Plots at a glance"
```

Pattern: `/^(?:I|we) add the question "([^"]+)" to the dashboard "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/metabase-step-definitions/when-i-add-the-question-to-the-dashboard

### Then the dashboard "Season overview" should show the card "Harvest by crop"

A dashboard (by its exact name) shows a card of this question, and the card includes this text when it is given.

```gherkin
Then the dashboard "Season overview" should show the card "Harvest by crop"
And the dashboard "Season overview" should show the card "Harvest by crop" with "Potatoes"
Then the dashboard "Committee report" should show the card "Members by role"
And the dashboard "Committee report" should show the card "Members by role" with "Treasurer"
* the dashboard "Plots at a glance" should show the card "Rent per plot" with "70.00"
```

Pattern: `/^the dashboard "([^"]+)" should show the card "([^"]+)"(?: with "([^"]+)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/metabase-step-definitions/then-the-dashboard-should-show-the-card

### When I create the collection "Committee"

Create a collection of this name in the app's root collection (the sidebar's "Create a new collection"). The scenario archives it at its end.

```gherkin
When I create the collection "Committee"
And I create the collection "Plot reports"
When we create the collection "Harvest records"
And I create the collection "Treasurer"
* I create the collection "Season 2026"
```

Pattern: `/^(?:I|we) create the collection "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/metabase-step-definitions/when-i-create-the-collection

### Then the collection "Committee" should hold "Members by role"

A collection (by its exact name) holds an item of this name: a question, a dashboard or a collection in it.

```gherkin
Then the collection "Committee" should hold "Members by role"
And the collection "Committee" should hold "Plots without a holder"
Then the collection "Plot reports" should hold "Rent per plot"
And the collection "Season 2026" should hold "Season overview"
* the collection "Harvest records" should hold "Harvest by crop"
```

Pattern: `/^the collection "([^"]+)" should hold "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/metabase-step-definitions/then-the-collection-should-hold

### Given I am signed in to the BI app as its admin

Sign in as the BI app's admin (worldParameters.businessIntelligence.email, "admin@example.com" by default), the password read from its file (METABASE_PASSWORD_FILE, or worldParameters.businessIntelligence.passwordFile), set on its field from inside the page. The step waits until the app has drawn its signed-in frame.

```gherkin
Given I am signed in to the BI app as its admin
And I am signed in to the BI app as its admin
Given we are signed in to the BI app as its admin
And we are signed in to the BI app as its admin
* I am signed in to the BI app as its admin
```

Pattern: `/^(?:I am|we are) signed in to the BI app as its admin$/`

Docs: https://webship.co/docs/webship-js/2.0.x/metabase-step-definitions/given-i-am-signed-in-to-the-bi-app-as-its-admin

### Given I am signed in to the BI app as "cleo.park@example.com"

Sign in as a user the scenario made ("the BI app has a user …"), by its e-mail, its random password from the scenario's memory.

```gherkin
Given I am signed in to the BI app as "cleo.park@example.com"
And I am signed in to the BI app as "ben.moss@example.com"
Given we are signed in to the BI app as "esme.lake@example.com"
And we are signed in to the BI app as "cleo.park@example.com"
* I am signed in to the BI app as "finn.hart@example.com"
```

Pattern: `/^(?:I am|we are) signed in to the BI app as "([^"]+@[^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/metabase-step-definitions/given-i-am-signed-in-to-the-bi-app-as

### When I sign out of the BI app

Sign out of the BI app: its settings menu's "Sign out"; the step waits until the sign-in page answers.

```gherkin
When I sign out of the BI app
And I sign out of the BI app
When we sign out of the BI app
Then I sign out of the BI app
* we sign out of the BI app
```

Pattern: `/^(?:I|we) sign out of the BI app$/`

Docs: https://webship.co/docs/webship-js/2.0.x/metabase-step-definitions/when-i-sign-out-of-the-bi-app

### Then the BI app should refuse "admin@example.com" with a wrong password

The BI app refuses a sign-in of this e-mail with a wrong password (a random one, set on its field from inside the page): it stays on its sign-in page and says so. The browser is left signed out.

```gherkin
Then the BI app should refuse "admin@example.com" with a wrong password
And the BI app should refuse "admin@example.com" with a wrong password
Then the BI app should refuse "cleo.park@example.com" with a wrong password
And the BI app should refuse "ben.moss@example.com" with a wrong password
* the BI app should refuse "esme.lake@example.com" with a wrong password
```

Pattern: `/^the BI app should refuse "([^"]+@[^"]+)" with a wrong password$/`

Docs: https://webship.co/docs/webship-js/2.0.x/metabase-step-definitions/then-the-bi-app-should-refuse-with-a-wrong-password

### Then I should be signed out of the BI app

The browser is signed out: it holds no session cookie of the app, and the app's home page sends it to its sign-in page.

```gherkin
Then I should be signed out of the BI app
And I should be signed out of the BI app
Then we should be signed out of the BI app
And we should be signed out of the BI app
* I should be signed out of the BI app
```

Pattern: `/^(?:I|we) should be signed out of the BI app$/`

Docs: https://webship.co/docs/webship-js/2.0.x/metabase-step-definitions/then-i-should-be-signed-out-of-the-bi-app

### Then the BI app's cookies should be safe for its scheme

The BI app's cookies are safe for the page's scheme: its session cookie and its device cookie HttpOnly, its cookies SameSite=Lax or Strict, and Secure exactly when the app is served over https (a Secure cookie never comes back over plain http). Two by design: its timeout cookie is not HttpOnly (the app's page reads it), and on https its device cookie, which only marks a browser it has seen and is no session, is SameSite=None with Secure. Checked after a sign-in.

```gherkin
Then the BI app's cookies should be safe for its scheme
And the BI app's cookies should be safe for its scheme
Then the BI app's cookies should be safe for its scheme
And the BI app's cookies should be safe for its scheme
* the BI app's cookies should be safe for its scheme
```

Pattern: `/^the BI app's cookies should be safe for its scheme$/`

Docs: https://webship.co/docs/webship-js/2.0.x/metabase-step-definitions/then-the-bi-app-s-cookies-should-be-safe-for-its-scheme

### Given the BI app has a user "Cleo Park" with the e-mail "cleo.park@example.com"

The BI app has a user of this name and e-mail: made through the admin's own "Create user" dialog (Admin, People, "Invite someone"), its password then set through the API with a random one kept in memory for the scenario (never typed); deactivated at the scenario's end (the app keeps a user's history). A user of this e-mail already active is refused: a scenario never takes one over. One deactivated by an earlier run is made active again.

```gherkin
Given the BI app has a user "Cleo Park" with the e-mail "cleo.park@example.com"
And the BI app has a user "Ben Moss" with the e-mail "ben.moss@example.com"
Given the BI app has a user "Esme Lake" with the e-mail "esme.lake@example.com"
And the BI app has a user "Finn Hart" with the e-mail "finn.hart@example.com"
* the BI app has a user "Dev Rowan" with the e-mail "dev.rowan@example.com"
```

Pattern: `/^the BI app has a user "([^"]+) ([^" ]+)" with the e-mail "([^"]+@[^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/metabase-step-definitions/given-the-bi-app-has-a-user-with-the-e-mail

### Then the BI app should list the user "Cleo Park"

The admin's People list shows this user (by its full name) among the active users.

```gherkin
Then the BI app should list the user "Cleo Park"
And the BI app should list the user "Demo Admin"
Then the BI app should list the user "Ben Moss"
And the BI app should list the user "Esme Lake"
* the BI app should list the user "Finn Hart"
```

Pattern: `/^the BI app should list the user "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/metabase-step-definitions/then-the-bi-app-should-list-the-user

### Then the BI app should make no outside requests

No request of the browser went anywhere but the BI app's own address during the scenario (no tracking, no update check, no map tiles, no fonts or scripts elsewhere).

```gherkin
Then the BI app should make no outside requests
And the BI app should make no outside requests
Then the BI app should make no outside requests
And the BI app should make no outside requests
* the BI app should make no outside requests
```

Pattern: `/^the BI app should make no outside requests$/`

Docs: https://webship.co/docs/webship-js/2.0.x/metabase-step-definitions/then-the-bi-app-should-make-no-outside-requests
