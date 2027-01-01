# @webship-js/prometheus-steps

> Source: @webship-js/prometheus-steps 2.0.1 (npm, MIT), https://github.com/webship/prometheus-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given I am on the alerts page
- Then the alert "WebshipTestQueueTooLong" should be firing
- Then the alert "WebshipTestQueueTooLong" should have 1 active instance
- Then the rule group "webship-test-alerts" should count 2 firing alerts
- Then the alert "WebshipTestQueueGrowing" should be listed
- When I filter the alerts by the state "pending"
- When I filter the alerts by "QueueTooLong"
- When I open the alert "WebshipTestQueueTooLong"
- Then the alert "WebshipTestQueueTooLong" should have the label "severity=\"warning\""
- Then the expression "webship_test_queue_depth{job=\"webship-exporter\", queue=\"mail\"}" should be above 5
- Then the expression "up" should return 4 series
- Then the expression "webship_test_build_info" should return a series with the label "version=\"1.0.0\""
- When I wait until the expression "job:webship_test_requests:rate1m{job=\"webship-exporter\"}" is above 0
- Then the pool "webship-exporter" should have 1 target up
- Then the server should report the alert "WebshipTestQueueTooLong" as firing
- Then the metrics server should be ready
- Then the configuration of the metrics server should have loaded
- Given I am on the query page
- Given I open the query page with the expression "up"
- When I enter the expression "up"
- When I run the expression "up"
- When I run the query
- When I show the "Graph" view of the query
- Then the "Graph" view of the query should be shown
- Then the query should return 2 series
- Then the query should return no data
- Then the query should fail with "parse error"
- Then the query result should list the series "webship_test_queue_depth{queue=\"mail\"}"
- Then the series "webship_test_queue_depth{queue=\"mail\", job=\"webship-exporter\"}" should show the value "7"
- Then the series "webship_test_queue_depth{queue=\"mail\", job=\"webship-exporter\"}" should show a value above 5
- When I set the graph range to "15m"
- When I widen the graph range
- Then the graph range should be "30m"
- When I show the series stacked
- Then the series should be shown stacked
- Then the graph should draw 2 series
- Then the link of the query should hold the expression "up"
- When I choose "Target health" in the Status menu
- Given I am on the "Target health" status page
- Then the "Target health" status page should be shown
- Then the target "127.0.0.1:9101" of the pool "webship-exporter" should be up
- Then the target "127.0.0.1:9102" of the pool "webship-missing" should show the error "connection refused"
- Then the pool "webship-exporter" should show "1 / 1 up"
- Then the pool "webship-missing" should be listed
- When I filter the targets by the health "down"
- When I filter the targets by "9102"
- Then the target "127.0.0.1:9101" of the pool "webship-exporter" should have the label "team=\"webship\""
- Then the pool "webship-exporter" should have dropped the target "127.0.0.1:9103"
- Then the rule group "webship-test-alerts" should hold 4 rules
- Then the rule group "webship-test-alerts" should come from the file "rules/webship-test.rules.yml"
- Then the rule "WebshipTestQueueTooLong" should be healthy
- Then the status entry "Configuration Reload" should be "Successful"
- Then the database head should hold at least 20 "Number of Series"
- Then the database status "Top 10 label names with value count" should list "job"
- Then the loaded configuration should hold "job_name: webship-exporter"

Cucumber step definitions for open-source metrics servers of the Prometheus kind (the web UI and the HTTP API), a pack for webship-js (Playwright and Cucumber): the query page with an expression (the table and the graph, the time range, stacked or not, the result series and their values, empty and failing queries), the alerts and their states (firing, pending, inactive) with the state and text filters and an alert's details, the rules and their health, the targets and their health (up or down, the scrape error), the service discovery (active and dropped targets, their labels), the database (TSDB) status, the runtime and build information, the command-line flags and the configuration, and checks through the server's HTTP API: an expression's value above or below a number, the series it returns, the targets up or down, an alert's state, the server ready. The suite only reads.

- Install: `npm install --save-dev @webship-js/prometheus-steps`
- npm: https://www.npmjs.com/package/@webship-js/prometheus-steps
- Source: https://github.com/webship/prometheus-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/prometheus-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (55)

### Given I am on the alerts page

Open the alerts page.

```gherkin
Given I am on the alerts page
When I go to the alerts page
When I go to the alerts page
And I go to the alerts page
Given I am on the alerts page
```

Pattern: `/^I (?:am on|go to) the alerts page$/`

### Then the alert "WebshipTestQueueTooLong" should be firing

Assert the state of an alert on the alerts page: firing, pending (its condition holds, its "for" time has not passed) or inactive.

```gherkin
Then the alert "WebshipTestQueueTooLong" should be firing
Then the alert "WebshipTestQueueGrowing" should be pending
Then the alert "WebshipTestExporterDown" should be inactive
And the alert "WebshipTestTargetMissing" should be firing
But the alert "WebshipTestQueueGrowing" should be pending
```

Pattern: `/^the alert "([^"]*)" should be (firing|pending|inactive)$/`

### Then the alert "WebshipTestQueueTooLong" should have 1 active instance

Assert how many active instances an alert has (the number in its badge: one per series its expression returns).

```gherkin
Then the alert "WebshipTestQueueTooLong" should have 1 active instance
Then the alert "WebshipTestExporterDown" should have 0 active instances
Then the alert "WebshipTestTargetMissing" should have 1 active instance
And the alert "WebshipTestQueueGrowing" should have 1 active instance
And the alert "WebshipTestExporterDown" should have 0 active instances
```

Pattern: `/^the alert "([^"]*)" should have (\d+) active instances?$/`

### Then the rule group "webship-test-alerts" should count 2 firing alerts

Assert how many alerts of a rule group are in a state (the badges of the group's card).

```gherkin
Then the rule group "webship-test-alerts" should count 2 firing alerts
Then the rule group "webship-test-alerts" should count 1 pending alert
And the rule group "webship-test-alerts" should count 1 inactive alert
And the rule group "webship-test-alerts" should count 0 firing alerts
And the rule group "webship-test-alerts" should count 0 pending alerts
```

Pattern: `/^the rule group "([^"]*)" should count (\d+) (firing|pending|inactive) alerts?$/`

### Then the alert "WebshipTestQueueGrowing" should be listed

Assert that an alert is listed on the alerts page, or is not (a filter may hide it).

```gherkin
Then the alert "WebshipTestQueueGrowing" should be listed
Then the alert "WebshipTestQueueTooLong" should not be listed
And the alert "WebshipTestTargetMissing" should be listed
But the alert "WebshipTestExporterDown" should not be listed
And the alert "WebshipTestQueueGrowing" should not be listed
```

Pattern: `/^the alert "([^"]*)" should( not)? be listed$/`

### When I filter the alerts by the state "pending"

Filter the alerts by state: only the rule groups with alerts in that state are listed, and in them only those alerts.

```gherkin
When I filter the alerts by the state "pending"
When I filter the alerts by the state "firing"
And I filter the alerts by the state "inactive"
When I filter the alerts by the state "unknown"
And I filter the alerts by the state "pending"
```

Pattern: `'I filter the alerts by the state {string}'`

### When I filter the alerts by "QueueTooLong"

Filter the alerts by a text: an alert's name or labels.

```gherkin
When I filter the alerts by "QueueTooLong"
When I filter the alerts by "severity=\"critical\""
When I filter the alerts by "TargetMissing"
And I filter the alerts by "severity=\"warning\""
And I filter the alerts by "Webship"
```

Pattern: `/^I filter the alerts by "((?:[^"\\]|\\.)*)"$/`

### When I open the alert "WebshipTestQueueTooLong"

Open an alert on the alerts page, to show its expression, labels, summary and instances.

```gherkin
When I open the alert "WebshipTestQueueTooLong"
And I open the alert "WebshipTestTargetMissing"
When I open the alert "WebshipTestQueueGrowing"
And I open the alert "WebshipTestExporterDown"
When I open the alert "WebshipTestTargetMissing"
```

Pattern: `'I open the alert {string}'`

### Then the alert "WebshipTestQueueTooLong" should have the label "severity=\"warning\""

Assert a detail of an opened alert: a label (name="value"), its expression, or its summary (an annotation).

```gherkin
Then the alert "WebshipTestQueueTooLong" should have the label "severity=\"warning\""
Then the alert "WebshipTestQueueTooLong" should have the expression "webship_test_queue_depth{job=\"webship-exporter\",queue=\"mail\"} > 5"
Then the alert "WebshipTestQueueTooLong" should have the summary "The mail queue holds"
And the alert "WebshipTestTargetMissing" should have the label "instance=\"127.0.0.1:9102\""
And the alert "WebshipTestQueueGrowing" should have the summary "The reports queue holds"
```

Pattern: `/^the alert "([^"]*)" should have the (label|expression|summary) "((?:[^"\\]|\\.)*)"$/`

### Then the expression "webship_test_queue_depth{job=\"webship-exporter\", queue=\"mail\"}" should be above 5

Assert the value of an expression, through the server's API: every series it returns must be above, below, equal to, at least or at most the number. An expression that returns no data fails.

```gherkin
Then the expression "webship_test_queue_depth{job=\"webship-exporter\", queue=\"mail\"}" should be above 5
Then the expression "webship_test_temperature_celsius{job=\"webship-exporter\"}" should be below 30
Then the expression "count(up)" should be equal to 4
Then the expression "up{job=\"self\"}" should be at least 1
And the expression "sum(webship_test_queue_depth{job=\"webship-exporter\"})" should be at most 9
```

Pattern: `/^the expression "((?:[^"\\]|\\.)*)" should be (above|below|equal to|at least|at most) (-?\d+(?:\.\d+)?)$/`

### Then the expression "up" should return 4 series

Assert how many series an expression returns, through the server's API, or that it returns none.

```gherkin
Then the expression "up" should return 4 series
Then the expression "webship_test_queue_depth" should return at least 2 series
Then the expression "up == 0" should return 1 series
Then the expression "webship_test_queue_depth{queue=\"lost\"}" should return no series
And the expression "webship_test_temperature_celsius" should return at most 2 series
```

Pattern: `/^the expression "((?:[^"\\]|\\.)*)" should return (?:(at least |at most )?(\d+)|no) series$/`

### Then the expression "webship_test_build_info" should return a series with the label "version=\"1.0.0\""

Assert that an expression returns a series with a label (name="value"), through the server's API.

```gherkin
Then the expression "webship_test_build_info" should return a series with the label "version=\"1.0.0\""
Then the expression "up == 0" should return a series with the label "job=\"webship-missing\""
Then the expression "up" should return a series with the label "job=\"self\""
And the expression "webship_test_queue_depth" should return a series with the label "queue=\"reports\""
And the expression "up" should return a series with the label "team=\"webship\""
```

Pattern: `/^the expression "((?:[^"\\]|\\.)*)" should return a series with the label "((?:[^"\\]|\\.)*)"$/`

### When I wait until the expression "job:webship_test_requests:rate1m{job=\"webship-exporter\"}" is above 0

Wait until an expression's value is above, below or equal to a number (every series it returns), through the server's API: for a rate that needs a few scrapes, or a value that changes. Within the step's time.

```gherkin
When I wait until the expression "job:webship_test_requests:rate1m{job=\"webship-exporter\"}" is above 0
When I wait until the expression "count(up == 1)" is equal to 3
And I wait until the expression "sum(rate(webship_test_requests_total[1m]))" is above 1
When I wait until the expression "up{job=\"self\"}" is equal to 1
And I wait until the expression "webship_test_queue_depth{job=\"webship-exporter\", queue=\"mail\"}" is at least 7
```

Pattern: `/^I wait until the expression "((?:[^"\\]|\\.)*)" is (above|below|equal to|at least|at most) (-?\d+(?:\.\d+)?)$/`

### Then the pool "webship-exporter" should have 1 target up

Assert how many targets of a scrape pool are up or down, through the server's API.

```gherkin
Then the pool "webship-exporter" should have 1 target up
Then the pool "webship-missing" should have 1 target down
And the pool "self" should have 0 targets down
And the pool "webship-file" should have 1 target up
And the pool "webship-missing" should have 0 targets up
```

Pattern: `/^the pool "([^"]*)" should have (\d+) targets? (up|down)$/`

### Then the server should report the alert "WebshipTestQueueTooLong" as firing

Assert the state of an alert through the server's API (its alerting rule's state): firing, pending or inactive.

```gherkin
Then the server should report the alert "WebshipTestQueueTooLong" as firing
Then the server should report the alert "WebshipTestQueueGrowing" as pending
Then the server should report the alert "WebshipTestExporterDown" as inactive
And the server should report the alert "WebshipTestTargetMissing" as firing
And the server should report the alert "WebshipTestQueueGrowing" as pending
```

Pattern: `/^the server should report the alert "([^"]*)" as (firing|pending|inactive)$/`

### Then the metrics server should be ready

Assert that the metrics server is ready to serve queries (/-/ready) or healthy (/-/healthy): it answers 200.

```gherkin
Then the metrics server should be ready
Then the metrics server should be healthy
And the metrics server should be healthy
Given the metrics server should be ready
And the metrics server should be ready
```

Pattern: `/^the metrics server should be (ready|healthy)$/`

### Then the configuration of the metrics server should have loaded

Assert that the configuration the server runs with loaded without an error (its last reload worked).

```gherkin
Then the configuration of the metrics server should have loaded
And the configuration of the metrics server should have loaded
Given the configuration of the metrics server should have loaded
Then the configuration of the metrics server should have loaded
But the configuration of the metrics server should have loaded
```

Pattern: `'the configuration of the metrics server should have loaded'`

### Given I am on the query page

Open the query page.

```gherkin
Given I am on the query page
When I go to the query page
Given I go to the query page
When I go to the query page
And I go to the query page
```

Pattern: `/^I (?:am on|go to) the query page$/`

### Given I open the query page with the expression "up"

Open the query page with an expression in its address (as a shared link does) and wait for its table.

```gherkin
Given I open the query page with the expression "up"
When I open the query page with the expression "webship_test_queue_depth"
Given I open the query page with the expression "sum by (job) (up)"
Given I open the query page with the expression "up == 0"
And I open the query page with the expression "count(up)"
```

Pattern: `/^I open the query page with the expression "((?:[^"\\]|\\.)*)"$/`

### When I enter the expression "up"

Type an expression into the expression field, without running it.

```gherkin
When I enter the expression "up"
And I enter the expression "webship_test_queue_depth > 5"
When I enter the expression "rate(webship_test_requests_total[1m])"
When I enter the expression "sum by (job) (up)"
And I enter the expression "webship_test_temperature_celsius{room=\"lab\"}"
```

Pattern: `/^I enter the expression "((?:[^"\\]|\\.)*)"$/`

### When I run the expression "up"

Type an expression and run it (the "Execute" button), then wait for the result.

```gherkin
When I run the expression "up"
When I run the expression "webship_test_queue_depth"
And I run the expression "sum by (job) (up)"
When I run the expression "webship_test_temperature_celsius{room=\"lab\"}"
And I run the expression "count by (job) (up)"
```

Pattern: `/^I run the expression "((?:[^"\\]|\\.)*)"$/`

### When I run the query

Run the expression the field holds (the "Execute" button, or Enter in the field), then wait for the result.

```gherkin
When I run the query
And I run the query with the Enter key
Then I run the query
When I run the query with the Enter key
And I run the query
```

Pattern: `/^I run the query( with the Enter key)?$/`

### When I show the "Graph" view of the query

Show a view of the query: "Table", "Graph" or "Explain". The graph fetches its range and is waited for.

```gherkin
When I show the "Graph" view of the query
And I show the "Table" view of the query
When I show the "Explain" view of the query
When I show the "Table" view of the query
And I show the "Graph" view of the query
```

Pattern: `'I show the {string} view of the query'`

### Then the "Graph" view of the query should be shown

Assert the view of the query that is shown.

```gherkin
Then the "Graph" view of the query should be shown
Then the "Table" view of the query should be shown
Then the "Explain" view of the query should be shown
And the "Table" view of the query should be shown
And the "Graph" view of the query should be shown
```

Pattern: `'the {string} view of the query should be shown'`

### Then the query should return 2 series

Assert how many series the query returned (the panel's "Result series: n").

```gherkin
Then the query should return 2 series
Then the query should return at least 3 series
And the query should return at most 4 series
Then the query should return 1 series
Then the query should return 0 series
```

Pattern: `/^the query should return (at least |at most )?(\d+) series$/`

### Then the query should return no data

Assert that the query returned no data (the panel's "Empty query result").

```gherkin
Then the query should return no data
And the query should return no data
Then the query should return no data
And the query should return no data
But the query should return no data
```

Pattern: `'the query should return no data'`

### Then the query should fail with "parse error"

Assert that the server refused the query, with its error text.

```gherkin
Then the query should fail with "parse error"
Then the query should fail with "unclosed left parenthesis"
And the query should fail with "Error executing query"
Then the query should fail with "bad_data"
And the query should fail with "parse error"
```

Pattern: `'the query should fail with {string}'`

### Then the query result should list the series "webship_test_queue_depth{queue=\"mail\"}"

Assert that the result of the query lists a series, or does not: in the table view its first column, in the graph view its legend. A series is written name{label="value", ...}; the labels it names must all match, in any order (a label it does not name may be there too).

```gherkin
Then the query result should list the series "webship_test_queue_depth{queue=\"mail\"}"
Then the query result should list the series "up{job=\"self\"}"
And the query result should not list the series "up{job=\"nowhere\"}"
Then the query result should list the series "{job=\"webship-missing\"}"
Then the query result should list the series "webship_test_queue_depth{queue=\"reports\", job=\"webship-exporter\"}"
```

Pattern: `/^the query result should( not)? list the series "((?:[^"\\]|\\.)*)"$/`

### Then the series "webship_test_queue_depth{queue=\"mail\", job=\"webship-exporter\"}" should show the value "7"

Assert the value the table view shows for a series.

```gherkin
Then the series "webship_test_queue_depth{queue=\"mail\", job=\"webship-exporter\"}" should show the value "7"
Then the series "webship_test_temperature_celsius{job=\"webship-exporter\"}" should show the value "21.5"
And the series "up{job=\"webship-missing\"}" should show the value "0"
Then the series "up{job=\"self\"}" should show the value "1"
And the series "webship_test_build_info{version=\"1.0.0\"}" should show the value "1"
```

Pattern: `/^the series "((?:[^"\\]|\\.)*)" should show the value "([^"]*)"$/`

### Then the series "webship_test_queue_depth{queue=\"mail\", job=\"webship-exporter\"}" should show a value above 5

Assert that the value the table view shows for a series is above or below a number.

```gherkin
Then the series "webship_test_queue_depth{queue=\"mail\", job=\"webship-exporter\"}" should show a value above 5
Then the series "webship_test_temperature_celsius{job=\"webship-exporter\"}" should show a value below 30
And the series "up{job=\"self\"}" should show a value above 0.5
Then the series "up{job=\"webship-missing\"}" should show a value below 1
And the series "webship_test_queue_depth{queue=\"reports\", job=\"webship-exporter\"}" should show a value above 1
```

Pattern: `/^the series "((?:[^"\\]|\\.)*)" should show a value (above|below) (-?\d+(?:\.\d+)?)$/`

### When I set the graph range to "15m"

Set the time range of the graph ("5m", "1h", "1d", "2w"): typed into the "Range" field, applied with Enter.

```gherkin
When I set the graph range to "15m"
When I set the graph range to "1d"
And I set the graph range to "5m"
When I set the graph range to "2h"
And I set the graph range to "30m"
```

Pattern: `'I set the graph range to {string}'`

### When I widen the graph range

Widen or narrow the time range of the graph one step (the buttons beside the "Range" field: 15m, 30m, 1h, 2h …).

```gherkin
When I widen the graph range
When I narrow the graph range
And I widen the graph range
And I narrow the graph range
Then I widen the graph range
```

Pattern: `/^I (widen|narrow) the graph range$/`

### Then the graph range should be "30m"

Assert the time range of the graph.

```gherkin
Then the graph range should be "30m"
Then the graph range should be "1h"
Then the graph range should be "15m"
And the graph range should be "2h"
And the graph range should be "1d"
```

Pattern: `'the graph range should be {string}'`

### When I show the series stacked

Show the series of the graph stacked or unstacked (the switch beside the time range).

```gherkin
When I show the series stacked
When I show the series unstacked
And I show the series stacked
And I show the series unstacked
Then I show the series stacked
```

Pattern: `/^I show the series (stacked|unstacked)$/`

### Then the series should be shown stacked

Assert whether the graph shows its series stacked or unstacked.

```gherkin
Then the series should be shown stacked
Then the series should be shown unstacked
And the series should be shown stacked
And the series should be shown unstacked
But the series should be shown stacked
```

Pattern: `/^the series should be shown (stacked|unstacked)$/`

### Then the graph should draw 2 series

Assert how many series the graph draws (the lines of its legend).

```gherkin
Then the graph should draw 2 series
Then the graph should draw 4 series
Then the graph should draw 1 series
And the graph should draw 4 series
And the graph should draw 3 series
```

Pattern: `'the graph should draw {int} series'`

### Then the link of the query should hold the expression "up"

Assert the expression the link of the query keeps in its address (the page can be shared by its link).

```gherkin
Then the link of the query should hold the expression "up"
And the link of the query should hold the expression "webship_test_queue_depth"
Then the link of the query should hold the expression "count(up)"
And the link of the query should hold the expression "up == 0"
And the link of the query should hold the expression "webship_test_temperature_celsius"
```

Pattern: `/^the link of the query should hold the expression "((?:[^"\\]|\\.)*)"$/`

### When I choose "Target health" in the Status menu

Open a page of the Status menu by its name in the menu.

```gherkin
When I choose "Target health" in the Status menu
When I choose "Rule health" in the Status menu
When I choose "Service discovery" in the Status menu
When I choose "TSDB status" in the Status menu
When I choose "Runtime & build information" in the Status menu
When I choose "Command-line flags" in the Status menu
```

Pattern: `'I choose {string} in the Status menu'`

### Given I am on the "Target health" status page

Open a status page by its name in the Status menu, from its address.

```gherkin
Given I am on the "Target health" status page
Given I am on the "Rule health" status page
Given I am on the "TSDB status" status page
Given I am on the "Configuration" status page
And I am on the "Service discovery" status page
```

Pattern: `'I am on the {string} status page'`

### Then the "Target health" status page should be shown

Assert the page of the Status menu that is shown (the header's menu names it).

```gherkin
Then the "Target health" status page should be shown
Then the "Configuration" status page should be shown
Then the "Rule health" status page should be shown
And the "TSDB status" status page should be shown
And the "Service discovery" status page should be shown
```

Pattern: `'the {string} status page should be shown'`

### Then the target "127.0.0.1:9101" of the pool "webship-exporter" should be up

Assert the health of a target of a scrape pool on the "Target health" page: up or down.

```gherkin
Then the target "127.0.0.1:9101" of the pool "webship-exporter" should be up
Then the target "127.0.0.1:9102" of the pool "webship-missing" should be down
And the target "127.0.0.1:9090" of the pool "self" should be up
And the target "127.0.0.1:9101" of the pool "webship-file" should be up
But the target "127.0.0.1:9102" of the pool "webship-missing" should be down
```

Pattern: `/^the target "([^"]*)" of the pool "([^"]*)" should be (up|down)$/`

### Then the target "127.0.0.1:9102" of the pool "webship-missing" should show the error "connection refused"

Assert the scrape error a target shows (a target that is down shows why).

```gherkin
Then the target "127.0.0.1:9102" of the pool "webship-missing" should show the error "connection refused"
Then the target "127.0.0.1:9102" of the pool "webship-missing" should show the error "Error scraping target"
And the target "127.0.0.1:9102" of the pool "webship-missing" should show the error "dial tcp"
But the target "127.0.0.1:9102" of the pool "webship-missing" should show the error "9102"
Then the target "http://127.0.0.1:9102/metrics" of the pool "webship-missing" should show the error "refused"
```

Pattern: `'the target {string} of the pool {string} should show the error {string}'`

### Then the pool "webship-exporter" should show "1 / 1 up"

Assert the count a scrape pool shows on the "Target health" page ("1 / 1 up") or on the "Service discovery" page ("1 / 2": active of discovered).

```gherkin
Then the pool "webship-exporter" should show "1 / 1 up"
Then the pool "webship-missing" should show "0 / 1 up"
Then the pool "webship-exporter" should show "1 / 2"
And the pool "self" should show "1 / 1 up"
And the pool "webship-file" should show "1 / 1"
```

Pattern: `'the pool {string} should show {string}'`

### Then the pool "webship-missing" should be listed

Assert that a scrape pool is listed on the page, or is not (a filter may hide it).

```gherkin
Then the pool "webship-missing" should be listed
Then the pool "self" should not be listed
And the pool "webship-exporter" should be listed
But the pool "webship-missing" should not be listed
And the pool "webship-file" should be listed
```

Pattern: `/^the pool "([^"]*)" should( not)? be listed$/`

### When I filter the targets by the health "down"

Filter the targets by their health: up, down or unknown.

```gherkin
When I filter the targets by the health "down"
When I filter the targets by the health "up"
When I filter the targets by the health "unknown"
And I filter the targets by the health "down"
And I filter the targets by the health "up"
```

Pattern: `'I filter the targets by the health {string}'`

### When I filter the targets by "9102"

Filter the targets, or the service discovery, by a text: an endpoint or a label.

```gherkin
When I filter the targets by "9102"
When I filter the targets by "team=\"webship\""
When I filter the targets by "webship-file"
And I filter the targets by "env=\"test\""
And I filter the targets by "127.0.0.1"
```

Pattern: `/^I filter the targets by "((?:[^"\\]|\\.)*)"$/`

### Then the target "127.0.0.1:9101" of the pool "webship-exporter" should have the label "team=\"webship\""

Assert a label of a target, as the "Target health" page shows it (its labels after relabelling), or as the "Service discovery" page shows it (the labels discovered, and those after relabelling).

```gherkin
Then the target "127.0.0.1:9101" of the pool "webship-exporter" should have the label "team=\"webship\""
Then the target "127.0.0.1:9101" of the pool "webship-file" should have the label "env=\"test\""
Then the target "127.0.0.1:9101" of the pool "webship-file" should have the label "__meta_filepath=\"targets/webship-file.json\""
And the target "127.0.0.1:9101" of the pool "webship-file" should have the label "source=\"file\""
And the target "127.0.0.1:9090" of the pool "self" should have the label "job=\"self\""
```

Pattern: `/^the target "([^"]*)" of the pool "([^"]*)" should have the label "((?:[^"\\]|\\.)*)"$/`

### Then the pool "webship-exporter" should have dropped the target "127.0.0.1:9103"

Assert that the service discovery of a pool dropped a target (relabelling left it out), or kept it.

```gherkin
Then the pool "webship-exporter" should have dropped the target "127.0.0.1:9103"
Then the pool "webship-exporter" should have kept the target "127.0.0.1:9101"
And the pool "webship-file" should have kept the target "127.0.0.1:9101"
And the pool "self" should have kept the target "127.0.0.1:9090"
And the pool "webship-missing" should have kept the target "127.0.0.1:9102"
```

Pattern: `/^the pool "([^"]*)" should have (dropped|kept) the target "([^"]*)"$/`

### Then the rule group "webship-test-alerts" should hold 4 rules

Assert the rules of a rule group on the "Rule health" page, and the file it comes from.

```gherkin
Then the rule group "webship-test-alerts" should hold 4 rules
Then the rule group "webship-test-records" should hold 1 rule
And the rule group "webship-test-alerts" should hold 4 rules
And the rule group "webship-test-records" should hold 1 rule
Then the rule group "webship-test-records" should hold 1 rule
```

Pattern: `/^the rule group "([^"]*)" should hold (\d+) rules?$/`

### Then the rule group "webship-test-alerts" should come from the file "rules/webship-test.rules.yml"

Assert the file a rule group comes from (on the alerts or the "Rule health" page).

```gherkin
Then the rule group "webship-test-alerts" should come from the file "rules/webship-test.rules.yml"
Then the rule group "webship-test-records" should come from the file "webship-test.rules.yml"
And the rule group "webship-test-records" should come from the file "rules/"
And the rule group "webship-test-alerts" should come from the file ".rules.yml"
And the rule group "webship-test-records" should come from the file "rules/webship-test.rules.yml"
```

Pattern: `'the rule group {string} should come from the file {string}'`

### Then the rule "WebshipTestQueueTooLong" should be healthy

Assert the health of a rule on the "Rule health" page: "OK", "error" or "unknown".

```gherkin
Then the rule "WebshipTestQueueTooLong" should be healthy
Then the rule "job:webship_test_requests:rate1m" should be healthy
And the rule "WebshipTestQueueGrowing" should be healthy
And the rule "WebshipTestExporterDown" should be healthy
And the rule "WebshipTestTargetMissing" should be healthy
```

Pattern: `/^the rule "([^"]*)" should be (healthy|failing)$/`

### Then the status entry "Configuration Reload" should be "Successful"

Assert a value of a status page's table: the runtime and build information, the database (TSDB) status, the command-line flags ("--storage.tsdb.retention.time"). The value must hold the text.

```gherkin
Then the status entry "Configuration Reload" should be "Successful"
Then the status entry "Storage Retention" should be "1d"
Then the status entry "--rules.alert.for-grace-period" should be "10m"
Then the status entry "Version" should be "3."
And the status entry "--storage.tsdb.retention.time" should be "1d"
```

Pattern: `'the status entry {string} should be {string}'`

### Then the database head should hold at least 20 "Number of Series"

Assert a number of the database (TSDB) status: the head's "Number of Series", "Number of Chunks", "Number of Label Pairs", at least a value.

```gherkin
Then the database head should hold at least 20 "Number of Series"
Then the database head should hold at least 1 "Number of Chunks"
And the database head should hold at least 1 "Number of Label Pairs"
Then the database head should hold at least 100 "Number of Series"
And the database head should hold at least 10 "Number of Chunks"
```

Pattern: `'the database head should hold at least {int} {string}'`

### Then the database status "Top 10 label names with value count" should list "job"

Assert that a top-10 table of the database (TSDB) status lists a name ("Top 10 series count by metric names" …).

```gherkin
Then the database status "Top 10 label names with value count" should list "job"
Then the database status "Top 10 series count by label value pairs" should list "job=webship-exporter"
And the database status "Top 10 label names with value count" should list "__name__"
And the database status "Top 10 series count by label value pairs" should list "job=self"
And the database status "Top 10 label names with high memory usage" should list "instance"
```

Pattern: `'the database status {string} should list {string}'`

### Then the loaded configuration should hold "job_name: webship-exporter"

Assert that the loaded configuration (the "Configuration" page) holds a text, or does not.

```gherkin
Then the loaded configuration should hold "job_name: webship-exporter"
Then the loaded configuration should hold "scrape_interval: 5s"
And the loaded configuration should not hold "job_name: nowhere"
And the loaded configuration should hold "rule_files"
And the loaded configuration should hold "site: webship-test"
```

Pattern: `/^the loaded configuration should( not)? hold "([^"]*)"$/`
