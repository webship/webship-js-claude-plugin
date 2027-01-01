# @webship-js/netdata-steps

> Source: @webship-js/netdata-steps 2.0.0 (npm, MIT), https://github.com/webship/netdata-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then the agent should not be claimed
- Then the agent should report the node "webship-node"
- Then the agent should have the host label "role" set to "webship-test"
- Then the agent should have the chart "system.uptime"
- Then the agent should have data for the chart "system.uptime"
- Then the agent should report the alert "webship_test_raised" as "WARNING"
- When I jump to the chart "system.uptime"
- Then the chart "System Uptime" should be shown
- Then the chart "System Uptime" should show the dimension "uptime"
- Then the chart "System Uptime" should show data
- Then the chart "System Uptime" should show the raised alert "webship_test_raised"
- Given I am on the agent console
- When I open the "System" tab of the agent console
- Then the agent console should show the node "webship-node"
- When I skip the sign-in
- Given I am on the dashboard
- When I open "Alerts" from the menu
- Then the menu should offer "Alerts"
- Then the menu should count 1 warning alert
- When I pause the live refresh
- Then the dashboard should be live
- When I choose the time range "Last 1 hour"
- Then the time range should be "Last 15 min"
- When I open the "Memory" section
- Then the sections should include "Memory"
- Then the node "webship-node" should be listed
- Then the node "webship-node" should show "1" in the "Alerts" column
- Then the alert "webship_test_raised" should be raised as "warning"
- When I open the alert "webship_test_raised"
- Then the alert page should show the state "warning"

Cucumber step definitions for the local dashboard of the monitoring agent Netdata, a pack for webship-js (Playwright and Cucumber): the agent's console page, the dashboard it ships opened without signing in, its menu and alert counters, live or paused, the time range, the sections of metrics, jumping to a chart and what its card shows (dimensions, values, raised alerts), the list of nodes, the list of raised alerts and an alert's page, and the agent's own API (node, claim, host labels, charts, data, alert states), all waited on through the dashboard's own signals. The suite only reads the agent.

- Install: `npm install --save-dev @webship-js/netdata-steps`
- npm: https://www.npmjs.com/package/@webship-js/netdata-steps
- Source: https://github.com/webship/netdata-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/netdata-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (30)

### Then the agent should not be claimed

The agent is claimed (connected to a cloud account) or not. A suite's own site never is.

```gherkin
Then the agent should not be claimed
Then the agent should be claimed
And the agent should not be claimed
Then agent should not be claimed
But the agent should not be claimed
```

Pattern: `/^(?:the )*agent should( not)* be claimed$/`

### Then the agent should report the node "webship-node"

The agent reports the node it runs on (its host name), or does not.

```gherkin
Then the agent should report the node "webship-node"
Then the agent should not report the node "production"
And the agent should report the node "webship-node"
Then agent should report the node "webship-node"
But the agent should not report the node "staging"
```

Pattern: `/^(?:the )*agent should( not)* report the node "([^"]*)"$/`

### Then the agent should have the host label "role" set to "webship-test"

The agent has a host label with a value (the [host labels] of its settings), or does not.

```gherkin
Then the agent should have the host label "role" set to "webship-test"
Then the agent should have the host label "environment" set to "test"
And the agent should not have the host label "environment" set to "production"
Then agent should have the host label "role" set to "webship-test"
But the agent should not have the host label "role" set to "database"
```

Pattern: `/^(?:the )*agent should( not)* have the host label "([^"]*)" set to "([^"]*)"$/`

### Then the agent should have the chart "system.uptime"

The agent collects a chart, by its context ("system.cpu"), or does not.

```gherkin
Then the agent should have the chart "system.uptime"
Then the agent should have the chart "system.cpu"
And the agent should not have the chart "k8s.pods"
Then agent should have the chart "system.ram"
But the agent should not have the chart "mysql.queries"
```

Pattern: `/^(?:the )*agent should( not)* have the chart "([^"]*)"$/`

### Then the agent should have data for the chart "system.uptime"

The agent has values of a chart for the last minute (GET /api/v1/data), or none.

```gherkin
Then the agent should have data for the chart "system.uptime"
Then the agent should have data for the chart "system.cpu"
And the agent should have data for the chart "system.ram"
Then agent should have data for the chart "system.load"
Then the agent should not have data for the chart "system.uptime"
```

Pattern: `/^(?:the )*agent should( not)* have data for the chart "([^"]*)"$/`

### Then the agent should report the alert "webship_test_raised" as "WARNING"

The agent's API gives an alert a state: "CLEAR", "WARNING", "CRITICAL", "UNDEFINED", "UNINITIALIZED" (any letter case). The alert is named as its configuration names it.

```gherkin
Then the agent should report the alert "webship_test_raised" as "WARNING"
Then the agent should report the alert "webship_test_clear" as "CLEAR"
And the agent should report the alert "webship_test_critical" as "CRITICAL"
Then agent should report the alert "webship_test_raised" as "warning"
But the agent should not report the alert "webship_test_clear" as "WARNING"
```

Pattern: `/^(?:the )*agent should( not)* report the alert "([^"]*)" as "([^"]*)"$/`

### When I jump to the chart "system.uptime"

Jump to a chart by its context ("system.cpu"), as a person does with the box above the charts ("filter or jump"): click it, type the context, pick the option that jumps to it, and wait until the chart's card shows.

```gherkin
When I jump to the chart "system.uptime"
When I jump to the chart "system.cpu"
And we jump to the chart "system.ram"
When jump to the chart "system.load"
Given I jump to the chart "system.io"
```

Pattern: `/^(?:I |we )*jump to the chart "([^"]*)"$/`

### Then the chart "System Uptime" should be shown

The page shows a chart, by its title ("Total CPU utilization") or its context ("system.cpu"), or does not. The dashboard draws only the charts near the view: jump to one far down the page first.

```gherkin
Then the chart "System Uptime" should be shown
Then the chart "system.cpu" should be shown
And the chart "Total CPU utilization" should be shown
Then chart "system.uptime" should be shown
But the chart "Kubernetes pods" should not be shown
```

Pattern: `/^(?:the )*chart "([^"]*)" should( not)* be shown$/`

### Then the chart "System Uptime" should show the dimension "uptime"

The legend of a chart lists a dimension ("user" of the CPU chart, "uptime"), or does not.

```gherkin
Then the chart "System Uptime" should show the dimension "uptime"
Then the chart "system.cpu" should show the dimension "user"
And the chart "system.cpu" should not show the dimension "guest_nice"
Then chart "system.uptime" should show the dimension "uptime"
But the chart "System Uptime" should not show the dimension "downtime"
```

Pattern: `/^(?:the )*chart "([^"]*)" should( not)* show the dimension "([^"]*)"$/`

### Then the chart "System Uptime" should show data

The legend of a chart shows values (its last value of each dimension), or none yet ("-"): the agent collects the chart and the dashboard has read it.

```gherkin
Then the chart "System Uptime" should show data
Then the chart "system.cpu" should show data
And the chart "system.ram" should show data
Then chart "system.uptime" should show data
Then the chart "system.load" should not show data
```

Pattern: `/^(?:the )*chart "([^"]*)" should( not)* show data$/`

### Then the chart "System Uptime" should show the raised alert "webship_test_raised"

The card of a chart says an alert is raised on it (the alerts button at its top: "1 warning, <alert>"), or does not.

```gherkin
Then the chart "System Uptime" should show the raised alert "webship_test_raised"
Then the chart "system.uptime" should show the raised alert "webship_test_critical"
And the chart "System Uptime" should not show the raised alert "webship_test_clear"
Then chart "system.uptime" should show the raised alert "webship_test_raised"
But the chart "system.cpu" should not show the raised alert "webship_test_raised"
```

Pattern: `/^(?:the )*chart "([^"]*)" should( not)* show the raised alert "([^"]*)"$/`

### Given I am on the agent console

Open the agent's own console page (the page at the agent's address: the node, its database and the sign-in panel), and wait until it offers the dashboard.

```gherkin
Given I am on the agent console
When I open the agent console
And we open the agent console
Given am on the agent console
When open the agent console
```

Pattern: `/^(?:I |we )*(?:am on|open) the agent console$/`

### When I open the "System" tab of the agent console

Open a tab of the agent console by its button at the foot of the page: "Database", "System", "Modules" or "Directories".

```gherkin
When I open the "System" tab of the agent console
When I open the "Modules" tab of the agent console
And we open the "Directories" tab of the agent console
When open the "Database" tab of the agent console
Given I open the "System" tab of the agent console
```

Pattern: `/^(?:I |we )*open the "([^"]*)" tab of the agent console$/`

### Then the agent console should show the node "webship-node"

The agent console names the node at its top, or does not.

```gherkin
Then the agent console should show the node "webship-node"
Then the agent console should not show the node "production"
And the agent console should show the node "webship-node"
Then agent console should show the node "webship-node"
But the agent console should not show the node "staging"
```

Pattern: `/^(?:the )*agent console should( not)* show the node "([^"]*)"$/`

### When I skip the sign-in

Leave the agent console for the dashboard without signing in ("Skip and use the dashboard anonymously."), and wait until the dashboard is drawn.

```gherkin
When I skip the sign-in
And we skip the sign-in
When skip the sign-in
Given I skip the sign-in
Then I skip the sign-in
```

Pattern: `/^(?:I |we )*skip the sign-in$/`

### Given I am on the dashboard

Open the dashboard the agent ships (launchUrl + worldParameters.monitoring.dashboard, "/v3/"), without signing in, and wait until its main menu is drawn.

```gherkin
Given I am on the dashboard
When I open the dashboard
And we open the dashboard
Given am on the dashboard
When open the dashboard
```

Pattern: `/^(?:I |we )*(?:am on|open) the dashboard$/`

### When I open "Alerts" from the menu

Open a page of the dashboard from its main menu ("Nodes", "Metrics", "Alerts", "Events"), opening the dashboard first when the page is not on it.

```gherkin
When I open "Alerts" from the menu
When I open "Nodes" from the menu
And we open "Metrics" from the menu
When open "Events" from the menu
Given I open "Alerts" from the menu
```

Pattern: `/^(?:I |we )*open "([^"]*)" from the menu$/`

### Then the menu should offer "Alerts"

The main menu offers an item, or does not.

```gherkin
Then the menu should offer "Alerts"
Then the menu should not offer "Billing"
And the menu should offer "Metrics"
Then menu should offer "Nodes"
But the menu should not offer "Reports"
```

Pattern: `/^(?:the )*menu should( not)* offer "([^"]*)"$/`

### Then the menu should count 1 warning alert

The counters beside "Alerts" in the main menu: how many alerts are raised as warning, and as critical. The count is read again until it holds.

```gherkin
Then the menu should count 1 warning alert
Then the menu should count 1 critical alert
And the menu should not count 0 warning alerts
Then menu should count 2 warning alerts
Then the menu should count 0 critical alerts
```

Pattern: `/^(?:the )*menu should( not)* count (\d+) (warning|critical) alerts?$/`

### When I pause the live refresh

Pause the dashboard's automatic refresh, or resume it, with the "Live" / "Paused" button of the top bar; the step waits until the button says the new state. A dashboard that is already so is left as it is.

```gherkin
When I pause the live refresh
When I resume the live refresh
And we pause the live refresh
When resume the live refresh
Given I pause the live refresh
```

Pattern: `/^(?:I |we )*(pause|resume) the live refresh$/`

### Then the dashboard should be live

The dashboard refreshes by itself ("Live") or not ("Paused"), as the button of the top bar says.

```gherkin
Then the dashboard should be live
Then the dashboard should be paused
And the dashboard should not be paused
Then dashboard should be live
But the dashboard should not be live
```

Pattern: `/^(?:the )*dashboard should( not)* be (live|paused)$/`

### When I choose the time range "Last 1 hour"

Choose a time range of the picker the top bar opens ("Last 5 min" ... "Last 2 years") and apply it.

```gherkin
When I choose the time range "Last 1 hour"
When I choose the time range "Last 5 min"
And we choose the time range "Last 6 hours"
When choose the time range "Last 1 day"
Given I choose the time range "Last 15 min"
```

Pattern: `/^(?:I |we )*choose the time range "([^"]*)"$/`

### Then the time range should be "Last 15 min"

The time range the top bar shows ("Last 15 min" or "15 min", "1 hour"): the words "Last" may be left out.

```gherkin
Then the time range should be "Last 15 min"
Then the time range should be "1 hour"
And the time range should not be "Last 5 min"
Then time range should be "Last 6 hours"
But the time range should not be "1 day"
```

Pattern: `/^(?:the )*time range should( not)* be "([^"]*)"$/`

### When I open the "Memory" section

Open a section of the metrics from the tree of sections beside the charts ("Memory", "Network"), and wait until its heading shows. A name the tree holds twice ("Memory" of the system and of the apps) opens the first, top to bottom.

```gherkin
When I open the "Memory" section
When I open the "Network" section
And we open the "Compute" section
When open the "Storage" section
Given I open the "Processes" section
```

Pattern: `/^(?:I |we )*open the "([^"]*)" section$/`

### Then the sections should include "Memory"

The tree of metric sections includes a section, or does not (a section shows only when the agent has metrics for it).

```gherkin
Then the sections should include "Memory"
Then the sections should not include "Kubernetes"
And the sections should include "Network"
Then sections should include "Compute"
But the sections should not include "Databases"
```

Pattern: `/^(?:the )*sections should( not)* include "([^"]*)"$/`

### Then the node "webship-node" should be listed

The list of nodes ("Nodes" of the menu, opened when the page is not on it) has a row for a node, or does not.

```gherkin
Then the node "webship-node" should be listed
Then the node "production" should not be listed
And the node "webship-node" should be listed
Then node "webship-node" should be listed
But the node "staging" should not be listed
```

Pattern: `/^(?:the )*node "([^"]*)" should( not)* be listed$/`

### Then the node "webship-node" should show "1" in the "Alerts" column

A cell of a node's row in the list of nodes, by its column header as the list shows it ("Alerts", "Address", "Uptime"), shows a text (a part of the cell, letter case included).

```gherkin
Then the node "webship-node" should show "1" in the "Alerts" column
Then the node "webship-node" should show "%" in the "CPU" column
And the node "webship-node" should not show "0" in the "Alerts" column
Then node "webship-node" should show "." in the "Address" column
Then the node "webship-node" should show "d" in the "Uptime" column
```

Pattern: `/^(?:the )*node "([^"]*)" should( not)* show "([^"]*)" in the "([^"]*)" column$/`

### Then the alert "webship_test_raised" should be raised as "warning"

The list of raised alerts ("Alerts" of the menu, opened when the page is not on it) has a row for an alert, of any state or of the one given (warning, critical), or has none: an alert that is clear is not listed. The list shows the alert's name with spaces for its underscores; either spelling is read.

```gherkin
Then the alert "webship_test_raised" should be raised as "warning"
Then the alert "webship_test_critical" should be raised as "critical"
And the alert "webship_test_clear" should not be raised
Then alert "webship test raised" should be raised
But the alert "webship_test_raised" should not be raised as "critical"
```

Pattern: `/^(?:the )*alert "([^"]*)" should( not)* be raised(?: as "(warning|critical)")?$/`

### When I open the alert "webship_test_raised"

Open an alert's own page from the list of raised alerts (its name), and wait for its title.

```gherkin
When I open the alert "webship_test_raised"
When I open the alert "webship_test_critical"
And we open the alert "webship_test_raised"
When open the alert "webship test raised"
Given I open the alert "webship_test_critical"
```

Pattern: `/^(?:I |we )*open the alert "([^"]*)"$/`

### Then the alert page should show the state "warning"

The page of an alert shows its state beside its title ("warning", "critical", "clear").

```gherkin
Then the alert page should show the state "warning"
Then the alert page should show the state "critical"
And the alert page should not show the state "clear"
Then alert page should show the state "warning"
But the alert page should not show the state "critical"
```

Pattern: `/^(?:the )*alert page should( not)* show the state "([^"]*)"$/`
