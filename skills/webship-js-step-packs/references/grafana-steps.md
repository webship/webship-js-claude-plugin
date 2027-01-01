# @webship-js/grafana-steps

> Source: @webship-js/grafana-steps 2.0.3 (npm, MIT), https://github.com/webship/grafana-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then the alert rule "Webship test orders" should be firing
- When I delete the alert rule "Webship test orders"
- Given I am signed in to the observability platform's API as "admin"
- Then the observability platform's database should be "ok"
- When I make the annotation "Webship test deploy" on the dashboard "webship-shop"
- Then the dashboard "webship-shop" should have the annotation "Webship test deploy"
- Then the dashboard "webship-shop" should be titled "Webship shop"
- When I sign in to the observability platform as "admin"
- When I sign in to the observability platform as "admin" with a wrong password
- Given I am signed in to the observability platform as "admin"
- When I sign out of the observability platform
- Then I should be signed in to the observability platform
- Then the login of the observability platform should say "Invalid username or password"
- Given I make the dashboard "Webship test copy" from this JSON:
- Then the dashboards should list "Webship shop"
- When I open the observability platform's dashboard "Webship shop"
- Then the panel "Orders today" should show "42"
- Then the table "Orders by region" should have the row "north 12"
- When I set the time range to "Last 24 hours"
- Then the time range should be "Last 24 hours"
- When I set the variable "region" to "north"
- When I mark the dashboard as a favourite
- Then the dashboard should be a favourite
- When I delete the observability platform's dashboard "Webship test copy"
- When I add the "TestData" data source named "Webship test data"
- Then the data source "Webship test data" should be working
- When I delete the data source "Webship test data"
- When I run the "CSV Metric Values" query with "7,8,42" in Explore
- Then the query's table should show "42"

Cucumber step definitions for Grafana, the open-source observability platform: signing in and out, data sources (added, tested, deleted), dashboards (opened by title, a panel's value, a table's row, the time range, a variable, the favourite, the search, the delete), Explore's queries, alert rules (made from JSON, their state, deleted for good) and the HTTP API, each waiting on what the app shows, never a fixed time. For webship-js.

- Install: `npm install --save-dev @webship-js/grafana-steps`
- npm: https://www.npmjs.com/package/@webship-js/grafana-steps
- Source: https://github.com/webship/grafana-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/grafana-step-definitions
- Load it: add `'node_modules/@webship-js/grafana-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (29)

### Then the alert rule "Webship test orders" should be firing

Check an alert rule's state (Normal, Pending, Firing): the app's own API says it first, at the rule's evaluations (every 10 seconds for the rules the steps make), then the list (Alerting, Alert rules) shows the rule.

```gherkin
Then the alert rule "Webship test orders" should be firing
Then the alert rule "Webship test orders" should be normal
And the alert rule "Webship test stock" should be pending
And the alert rule "Webship test orders" should be firing
Then the alert rule "Webship test stock" should be normal
```

Pattern: `/^the alert rule "([^"]*)" should be (firing|normal|pending)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/grafana-step-definitions/then-the-alert-rule-should-be-firing

### When I delete the alert rule "Webship test orders"

Delete an alert rule through the app's HTTP API, then delete for good the deleted rule the app keeps for it and its state history (the annotations the app wrote at its state's changes), so that runs leave nothing behind; the steps' folder goes once it holds no rule.

```gherkin
When I delete the alert rule "Webship test orders"
When we delete the alert rule "Webship test orders"
And I delete the alert rule "Webship test stock"
Then I delete the alert rule "Webship test orders"
When I delete the alert rule "Webship test stock"
```

Pattern: `/^(?:I |we )?delete the alert rule "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/grafana-step-definitions/when-i-delete-the-alert-rule

### Given I am signed in to the observability platform's API as "admin"

Sign in to the app's HTTP API as an account of worldParameters.users: the later API steps of the scenario send its basic authentication; the app answers who it is (/api/user).

```gherkin
Given I am signed in to the observability platform's API as "admin"
Given we are signed in to the observability platform's API as "admin"
And I am signed in to the observability platform's API as "admin"
Given I am signed in to the observability platform's API as "admin"
And we are signed in to the observability platform's API as "admin"
```

Pattern: `/^(?:I am |we are )signed in to the observability platform's API as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/grafana-step-definitions/given-i-am-signed-in-to-the-observability-platform-s-api-as

### Then the observability platform's database should be "ok"

Check what the app's own health check (/api/health) says of its database ("ok").

```gherkin
Then the observability platform's database should be "ok"
And the observability platform's database should be "ok"
Then the observability platform's database should be "ok"
And the observability platform's database should be "ok"
Then the observability platform's database should be "ok"
```

Pattern: `/^the observability platform's database should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/grafana-step-definitions/then-the-observability-platform-s-database-should-be

### When I make the annotation "Webship test deploy" on the dashboard "webship-shop"

Make an annotation on a dashboard, by the dashboard's uid, at this moment; or delete the dashboard's annotations of that text. Through the API.

```gherkin
When I make the annotation "Webship test deploy" on the dashboard "webship-shop"
When we delete the annotation "Webship test deploy" on the dashboard "webship-shop"
And I make the annotation "Webship test restock" on the dashboard "webship-shop"
Then I delete the annotation "Webship test restock" on the dashboard "webship-shop"
Given I make the annotation "Webship test sale" on the dashboard "webship-shop"
```

Pattern: `/^(?:I |we )?(make|delete) the annotation "([^"]*)" on the dashboard "([a-z0-9_-]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/grafana-step-definitions/when-i-make-the-annotation-on-the-dashboard

### Then the dashboard "webship-shop" should have the annotation "Webship test deploy"

Check a dashboard's annotations, by the dashboard's uid, for one by its text, through the API.

```gherkin
Then the dashboard "webship-shop" should have the annotation "Webship test deploy"
Then the dashboard "webship-shop" should not have the annotation "Webship test deploy"
And the dashboard "webship-shop" should have the annotation "Webship test restock"
And the dashboard "webship-shop" should not have the annotation "Webship test restock"
Then the dashboard "webship-shop" should have the annotation "Webship test sale"
```

Pattern: `/^the dashboard "([a-z0-9_-]+)" should (not )?have the annotation "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/grafana-step-definitions/then-the-dashboard-should-have-the-annotation

### Then the dashboard "webship-shop" should be titled "Webship shop"

Check a dashboard's title by its uid, through the API.

```gherkin
Then the dashboard "webship-shop" should be titled "Webship shop"
And the dashboard "webship-test-copy" should be titled "Webship test copy"
Then the dashboard "webship-shop" should be titled "Webship shop"
And the dashboard "webship-shop" should be titled "Webship shop"
Then the dashboard "webship-test-copy" should be titled "Webship test copy"
```

Pattern: `/^the dashboard "([a-z0-9_-]+)" should be titled "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/grafana-step-definitions/then-the-dashboard-should-be-titled

### When I sign in to the observability platform as "admin"

Sign in through the login page, the way a person does: its "Email or username" and "Password", then "Log in"; wait for the app and its Profile button.

```gherkin
When I sign in to the observability platform as "admin"
When we sign in to the observability platform as "admin"
Given I sign in to the observability platform as "admin"
And I sign in to the observability platform as "admin"
When I sign in to the observability platform as "admin"
```

Pattern: `/^(?:I |we )?sign in to the observability platform as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/grafana-step-definitions/when-i-sign-in-to-the-observability-platform-as

### When I sign in to the observability platform as "admin" with a wrong password

Sign in with a password the account does not have (made at random), through the login page; wait for the page's message. The scenarios about a refused sign-in read it next. (The app locks an account out after five wrong passwords in five minutes: a suite types one.)

```gherkin
When I sign in to the observability platform as "admin" with a wrong password
When we sign in to the observability platform as "admin" with a wrong password
And I sign in to the observability platform as "admin" with a wrong password
Given I sign in to the observability platform as "admin" with a wrong password
When I sign in to the observability platform as "admin" with a wrong password
```

Pattern: `/^(?:I |we )?sign in to the observability platform as "([^"]*)" with a wrong password$/`

Docs: https://webship.co/docs/webship-js/2.0.x/grafana-step-definitions/when-i-sign-in-to-the-observability-platform-as-with-a-wrong-password

### Given I am signed in to the observability platform as "admin"

Be signed in, the fast way: with the session the account got on its first sign-in of the run; else through the app's own login (POST /login, as its login page sends it). The scenarios about signing in use the form step.

```gherkin
Given I am signed in to the observability platform as "admin"
Given we are signed in to the observability platform as "admin"
And I am signed in to the observability platform as "admin"
Given I am signed in to the observability platform as "admin"
And we are signed in to the observability platform as "admin"
```

Pattern: `/^(?:I am |we are )signed in to the observability platform as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/grafana-step-definitions/given-i-am-signed-in-to-the-observability-platform-as

### When I sign out of the observability platform

Sign out from the profile menu, the way a person does: the "Profile" button, then "Sign out"; wait for the login page.

```gherkin
When I sign out of the observability platform
When we sign out of the observability platform
And I sign out of the observability platform
Then I sign out of the observability platform
When I sign out of the observability platform
```

Pattern: `/^(?:I |we )?sign out of the observability platform$/`

Docs: https://webship.co/docs/webship-js/2.0.x/grafana-step-definitions/when-i-sign-out-of-the-observability-platform

### Then I should be signed in to the observability platform

Check that the app shows its pages to a signed-in account (its Profile button), or its login page.

```gherkin
Then I should be signed in to the observability platform
Then I should be signed out of the observability platform
And we should be signed in to the observability platform
And we should be signed out of the observability platform
Then I should be signed in to the observability platform
```

Pattern: `/^(?:I|we) should be signed (in to|out of) the observability platform$/`

Docs: https://webship.co/docs/webship-js/2.0.x/grafana-step-definitions/then-i-should-be-signed-in-to-the-observability-platform

### Then the login of the observability platform should say "Invalid username or password"

Check the message the login page shows, by its words (after a refused sign-in: "Invalid username or password").

```gherkin
Then the login of the observability platform should say "Invalid username or password"
And the login of the observability platform should say "Login failed"
Then the login of the observability platform should say "Invalid username"
And the login of the observability platform should say "Invalid username or password"
Then the login of the observability platform should say "Login failed"
```

Pattern: `/^the login of the observability platform should say "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/grafana-step-definitions/then-the-login-of-the-observability-platform-should-say

### Given I make the dashboard "Webship test copy" from this JSON:

Make a dashboard or an alert rule from its JSON, through the app's HTTP API, under the title the step gives: - a dashboard: its JSON keeps a "uid" of its own, so a run repeated replaces it (and the app's history of deleted dashboards keeps one entry for it); - an alert rule: its "condition" and its "data", as the provisioning API takes them; it goes in the steps' own folder ("Webship test alerts") and group, evaluated every 10 seconds; one of the same title is replaced.

```gherkin
Given I make the dashboard "Webship test copy" from this JSON:
When we make the alert rule "Webship test orders" from this JSON:
And I make the dashboard "Webship test totals" from this JSON:
Given I make the alert rule "Webship test stock" from this JSON:
When I make the dashboard "Webship test summary" from this JSON:
```

Pattern: `/^(?:I |we )?make the (dashboard|alert rule) "([^"]*)" from this JSON:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/grafana-step-definitions/given-i-make-the-dashboard-from-this-json

### Then the dashboards should list "Webship shop"

Check one of the app's lists for a name, as its page shows it: the data sources (Connections, Data sources), the dashboards (Dashboards, searched for the title) or the alert rules (Alerting, Alert rules, searched for the title).

```gherkin
Then the dashboards should list "Webship shop"
Then the data sources should not list "Webship test data"
And the alert rules should list "Webship test orders"
And the dashboards should not list "Webship test copy"
Then the data sources should list "TestData"
```

Pattern: `/^the (data sources|dashboards|alert rules) should (not )?list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/grafana-step-definitions/then-the-dashboards-should-list

### When I open the observability platform's dashboard "Webship shop"

Open a dashboard by its title, the way a person does: Dashboards, its search, the dashboard's link; wait for its page.

```gherkin
When I open the observability platform's dashboard "Webship shop"
When we open the observability platform's dashboard "Webship shop"
Given I open the observability platform's dashboard "Webship test copy"
And I open the observability platform's dashboard "Webship shop"
When I open the observability platform's dashboard "Webship test totals"
```

Pattern: `/^(?:I |we )?open the observability platform's dashboard "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/grafana-step-definitions/when-i-open-the-observability-platform-s-dashboard

### Then the panel "Orders today" should show "42"

Check what a panel of the open dashboard shows, by the panel's title: its words contain the text, once its query ran.

```gherkin
Then the panel "Orders today" should show "42"
And the panel "Selected region" should show "south"
Then the panel "Orders by region" should show "north"
And the panel "Orders today" should show "42"
Then the panel "Selected region" should show "north"
```

Pattern: `/^the panel "([^"]*)" should show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/grafana-step-definitions/then-the-panel-should-show

### Then the table "Orders by region" should have the row "north 12"

Check a table panel of the open dashboard for a row, by the row's cells in order, the way a person reads them ("north 12").

```gherkin
Then the table "Orders by region" should have the row "north 12"
And the table "Orders by region" should have the row "south 30"
Then the table "Orders by region" should have the row "east 7"
And the table "Orders by region" should have the row "north 12"
Then the table "Orders by region" should have the row "south 30"
```

Pattern: `/^the table "([^"]*)" should have the row "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/grafana-step-definitions/then-the-table-should-have-the-row

### When I set the time range to "Last 24 hours"

Set the time range of the open page (a dashboard, Explore) to one of its quick ranges, by the words the time picker shows ("Last 24 hours"); wait for the toolbar to say it.

```gherkin
When I set the time range to "Last 24 hours"
When we set the time range to "Last 7 days"
And I set the time range to "Last 1 hour"
Given I set the time range to "Last 6 hours"
When I set the time range to "Last 30 days"
```

Pattern: `/^(?:I |we )?set the time range to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/grafana-step-definitions/when-i-set-the-time-range-to

### Then the time range should be "Last 24 hours"

Check the time range the toolbar of the open page says.

```gherkin
Then the time range should be "Last 24 hours"
And the time range should be "Last 6 hours"
Then the time range should be "Last 7 days"
And the time range should be "Last 1 hour"
Then the time range should be "Last 30 days"
```

Pattern: `/^the time range should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/grafana-step-definitions/then-the-time-range-should-be

### When I set the variable "region" to "north"

Set a variable of the open dashboard to one of its values, the way a person does: the variable's picker, then the value; wait for the address to carry it (var-<name>=<value>).

```gherkin
When I set the variable "region" to "north"
When we set the variable "region" to "east"
And I set the variable "region" to "south"
Given I set the variable "region" to "north"
When I set the variable "region" to "east"
```

Pattern: `/^(?:I |we )?set the variable "([^"]*)" to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/grafana-step-definitions/when-i-set-the-variable-to

### When I mark the dashboard as a favourite

Mark the open dashboard as a favourite, or take its mark off, with the button beside its title; wait for the button to say it.

```gherkin
When I mark the dashboard as a favourite
When I unmark the dashboard as a favourite
And we mark the dashboard as a favourite
And we unmark the dashboard as a favourite
When I mark the dashboard as a favourite
```

Pattern: `/^(?:I |we )?(mark|unmark) the dashboard as a favourite$/`

Docs: https://webship.co/docs/webship-js/2.0.x/grafana-step-definitions/when-i-mark-the-dashboard-as-a-favourite

### Then the dashboard should be a favourite

Check whether the open dashboard is a favourite, by the button beside its title.

```gherkin
Then the dashboard should be a favourite
Then the dashboard should not be a favourite
And the dashboard should be a favourite
And the dashboard should not be a favourite
Then the dashboard should be a favourite
```

Pattern: `/^the dashboard should (not )?be a favourite$/`

Docs: https://webship.co/docs/webship-js/2.0.x/grafana-step-definitions/then-the-dashboard-should-be-a-favourite

### When I delete the observability platform's dashboard "Webship test copy"

Delete a dashboard from the dashboards' list, the way a person does: its row's checkbox, "Delete", then the word "Delete" typed as the app asks; wait for it to be gone. The app keeps it in its history of deleted dashboards, one entry per uid (13.3 shows it in "Recently deleted").

```gherkin
When I delete the observability platform's dashboard "Webship test copy"
When we delete the observability platform's dashboard "Webship test copy"
And I delete the observability platform's dashboard "Webship test totals"
Then I delete the observability platform's dashboard "Webship test copy"
When I delete the observability platform's dashboard "Webship test summary"
```

Pattern: `/^(?:I |we )?delete the observability platform's dashboard "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/grafana-step-definitions/when-i-delete-the-observability-platform-s-dashboard

### When I add the "TestData" data source named "Webship test data"

Add a data source through the app's pages, the way a person does: Connections, Add new data source, its type by the words of its card, its name, then "Save & test"; wait for the app's test to say it works.

```gherkin
When I add the "TestData" data source named "Webship test data"
When we add the "TestData" data source named "Webship test numbers"
And I add the "TestData" data source named "Webship test data"
Given I add the "TestData" data source named "Webship test data"
When I add the "TestData" data source named "Webship test sample"
```

Pattern: `/^(?:I |we )?add the "([^"]*)" data source named "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/grafana-step-definitions/when-i-add-the-data-source-named

### Then the data source "Webship test data" should be working

Check that the app's own test of a data source says it works: its page's "Save & test", then the app's words.

```gherkin
Then the data source "Webship test data" should be working
And the data source "TestData" should be working
Then the data source "Webship test numbers" should be working
And the data source "Webship test data" should be working
Then the data source "TestData" should be working
```

Pattern: `/^the data source "([^"]*)" should be working$/`

Docs: https://webship.co/docs/webship-js/2.0.x/grafana-step-definitions/then-the-data-source-should-be-working

### When I delete the data source "Webship test data"

Delete a data source from its page, the way a person does: "Delete", then the app's question; wait for it to be gone.

```gherkin
When I delete the data source "Webship test data"
When we delete the data source "Webship test numbers"
And I delete the data source "Webship test data"
Then I delete the data source "Webship test data"
When I delete the data source "Webship test sample"
```

Pattern: `/^(?:I |we )?delete the data source "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/grafana-step-definitions/when-i-delete-the-data-source

### When I run the "CSV Metric Values" query with "7,8,42" in Explore

Run a query of TestData (the default data source) in Explore: its scenario by the words its select shows, the values it takes (its "String Input"), then "Run query"; wait for its result table.

```gherkin
When I run the "CSV Metric Values" query with "7,8,42" in Explore
When we run the "CSV Metric Values" query with "1,2,3" in Explore
And I run the "CSV Metric Values" query with "7,8,42" in Explore
Given I run the "CSV Metric Values" query with "10,20" in Explore
When I run the "CSV Metric Values" query with "5" in Explore
```

Pattern: `/^(?:I |we )?run the "([^"]*)" query with "([^"]*)" in Explore$/`

Docs: https://webship.co/docs/webship-js/2.0.x/grafana-step-definitions/when-i-run-the-query-with-in-explore

### Then the query's table should show "42"

Check Explore's result table for a value, in one of its cells, the way a person reads it.

```gherkin
Then the query's table should show "42"
And the query's table should show "7"
Then the query's table should show "8"
And the query's table should show "42"
Then the query's table should show "3"
```

Pattern: `/^the query's table should show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/grafana-step-definitions/then-the-query-s-table-should-show
