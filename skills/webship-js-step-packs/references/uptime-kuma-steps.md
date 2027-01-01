# @webship-js/uptime-kuma-steps

> Source: @webship-js/uptime-kuma-steps 2.0.2 (npm, MIT), https://github.com/webship/uptime-kuma-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I sign in to the monitoring dashboard as "admin"
- Given I am signed in to the monitoring dashboard as "admin"
- When I sign out of the monitoring dashboard
- Then I should be signed out of the monitoring dashboard
- Then the login form should say "Incorrect username or password."
- When I search the monitors for "Kuma"
- When I filter the monitors by "Down"
- Then the monitor list should show "Kuma itself"
- Then the dashboard should count 2 monitors up
- Then the important events should show "Nowhere"
- Then I should see the toast "Paused Successfully."
- When I close the toast "[Nowhere] [DOWN]"
- When I add a push monitor named "Nightly backup"
- When I add an HTTP monitor named "Home page" for "http://localhost:3001"
- When I pause the "Nowhere" monitor
- Then the "Kuma itself" monitor should be up
- Then the "Nowhere" monitor should be paused
- Then the 24-hour uptime of the "Kuma itself" monitor should be "100%"
- Then the "Kuma itself" monitor should have at least 1 heartbeat
- When the "Checkout push" monitor gets a push up
- When I open the "shop" status page
- Then the status page should say "Partially Degraded Service"
- Then the status page should list the "Kuma itself" monitor
- Then the status page should show the maintenance "Database upgrade"
- When I start the "Database upgrade" maintenance
- Then the "Database upgrade" maintenance should be inactive

Cucumber step definitions for Uptime Kuma, the self-hosted monitoring tool: signing in, monitors (added, paused, resumed, deleted; their state, uptime and heartbeats), pushes, the monitor list and the dashboard, toasts, status pages and maintenance, each waiting on what the app says over its socket, never a fixed time. For webship-js.

- Install: `npm install --save-dev @webship-js/uptime-kuma-steps`
- npm: https://www.npmjs.com/package/@webship-js/uptime-kuma-steps
- Source: https://github.com/webship/uptime-kuma-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/uptime-kuma-step-definitions
- Load it: add `'node_modules/@webship-js/uptime-kuma-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (26)

### When I sign in to the monitoring dashboard as "admin"

Sign in through the login form, the way a person does, then wait for the dashboard and its connection.

```gherkin
When I sign in to the monitoring dashboard as "admin"
When we sign in to the monitoring dashboard as "admin"
Given I sign in to the monitoring dashboard as "admin"
And I sign in to the monitoring dashboard as "admin"
When I sign in to the monitoring dashboard as "admin"
```

Pattern: `/^(?:I |we )?sign in to the monitoring dashboard as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uptime-kuma-step-definitions/when-i-sign-in-to-the-monitoring-dashboard-as

### Given I am signed in to the monitoring dashboard as "admin"

Be signed in, the fast way: with the token the account got on its first sign-in of the run (the app keeps it in the page's local storage), else through the login form. The scenarios about signing in use the form step.

```gherkin
Given I am signed in to the monitoring dashboard as "admin"
Given we are signed in to the monitoring dashboard as "admin"
And I am signed in to the monitoring dashboard as "admin"
Given I am signed in to the monitoring dashboard as "admin"
And we are signed in to the monitoring dashboard as "admin"
```

Pattern: `/^(?:I am |we are )signed in to the monitoring dashboard as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uptime-kuma-step-definitions/given-i-am-signed-in-to-the-monitoring-dashboard-as

### When I sign out of the monitoring dashboard

Sign out through the menu of the account (its letter, top right), and wait for the login form.

```gherkin
When I sign out of the monitoring dashboard
When we sign out of the monitoring dashboard
And I sign out of the monitoring dashboard
Then I sign out of the monitoring dashboard
When I sign out of the monitoring dashboard
```

Pattern: `/^(?:I |we )?sign out of the monitoring dashboard$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uptime-kuma-step-definitions/when-i-sign-out-of-the-monitoring-dashboard

### Then I should be signed out of the monitoring dashboard

The page shows the login form (signed out), or the dashboard (signed in).

```gherkin
Then I should be signed out of the monitoring dashboard
Then I should be signed in to the monitoring dashboard
And we should be signed out of the monitoring dashboard
Then we should be signed in to the monitoring dashboard
And I should be signed in to the monitoring dashboard
```

Pattern: `/^(?:I|we) should be signed (in to|out of) the monitoring dashboard$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uptime-kuma-step-definitions/then-i-should-be-signed-out-of-the-monitoring-dashboard

### Then the login form should say "Incorrect username or password."

The login form says why it refused a sign-in, in its alert.

```gherkin
Then the login form should say "Incorrect username or password."
And the login form should say "Incorrect username or password."
Then the login form should say "Incorrect username or password."
And the login form should say "Incorrect username or password."
Then the login form should say "Incorrect username or password."
```

Pattern: `/^the login form should say "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uptime-kuma-step-definitions/then-the-login-form-should-say

### When I search the monitors for "Kuma"

Search the monitor list: it shows the monitors whose name (or tag) has the text. An empty text shows them all.

```gherkin
When I search the monitors for "Kuma"
When I search the monitors for ""
And we search the monitors for "Payments"
When I search the monitors for "push"
And I search the monitors for "Nowhere"
```

Pattern: `/^(?:I |we )?search the monitors for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uptime-kuma-step-definitions/when-i-search-the-monitors-for

### When I filter the monitors by "Down"

Filter the monitor list by a state (Up, Down, Pending, Maintenance) or by Running or Paused, from its filter dropdowns (the app's own, with no menu role). A second time, the same filter is taken off again.

```gherkin
When I filter the monitors by "Down"
When I filter the monitors by "Paused"
And we filter the monitors by "Up"
When I filter the monitors by "Running"
And I filter the monitors by "Maintenance"
```

Pattern: `/^(?:I |we )?filter the monitors by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uptime-kuma-step-definitions/when-i-filter-the-monitors-by

### Then the monitor list should show "Kuma itself"

The monitor list shows a monitor (by its name), or does not.

```gherkin
Then the monitor list should show "Kuma itself"
Then the monitor list should not show "Nowhere"
And the monitor list should show "Payments API"
Then the monitor list should not show "Nightly backup"
And the monitor list should show "Checkout push"
```

Pattern: `/^the monitor list should (not )?show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uptime-kuma-step-definitions/then-the-monitor-list-should-show

### Then the dashboard should count 2 monitors up

The dashboard's Quick Stats count so many monitors up, down, under maintenance, unknown or paused.

```gherkin
Then the dashboard should count 2 monitors up
Then the dashboard should count 1 monitor down
And the dashboard should count 0 monitors paused
Then the dashboard should count 1 monitor under maintenance
And the dashboard should count 0 monitors unknown
```

Pattern: `/^the dashboard should count (\d+) monitors? (up|down|under maintenance|unknown|paused)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uptime-kuma-step-definitions/then-the-dashboard-should-count-2-monitors-up

### Then the important events should show "Nowhere"

The dashboard's important events (the changes of state) show a text: a monitor's name, its state or its message.

```gherkin
Then the important events should show "Nowhere"
Then the important events should show "connect ECONNREFUSED"
And the important events should show "Kuma itself"
Then the important events should show "No heartbeat in the time window"
And the important events should show "Checkout push"
```

Pattern: `/^the important events should show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uptime-kuma-step-definitions/then-the-important-events-should-show

### Then I should see the toast "Paused Successfully."

A toast (an alert in a corner) says a text: the success ones leave by themselves after about 5 seconds, the error ones of down events stay until closed.

```gherkin
Then I should see the toast "Paused Successfully."
Then I should see the toast "Added Successfully."
And we should see the toast "Deleted Successfully."
Then I should see the toast "Resumed Successfully."
And I should see the toast "[Nowhere] [DOWN]"
```

Pattern: `/^(?:I|we) should see the toast "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uptime-kuma-step-definitions/then-i-should-see-the-toast

### When I close the toast "[Nowhere] [DOWN]"

Close a toast by its close button, and wait until it is gone.

```gherkin
When I close the toast "[Nowhere] [DOWN]"
When we close the toast "Paused Successfully."
And I close the toast "[Checkout push] [DOWN]"
When I close the toast "Added Successfully."
And we close the toast "Resumed Successfully."
```

Pattern: `/^(?:I |we )?close the toast "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uptime-kuma-step-definitions/when-i-close-the-toast

### When I add a push monitor named "Nightly backup"

Add a push monitor through the add form: the app gives it a push URL, at which it takes its heartbeats.

```gherkin
When I add a push monitor named "Nightly backup"
When we add a push monitor named "Checkout callback"
And I add a push monitor named "Cron job"
When I add a push monitor named "Queue worker"
Given I add a push monitor named "Mail relay"
```

Pattern: `/^(?:I |we )?add a push monitor named "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uptime-kuma-step-definitions/when-i-add-a-push-monitor-named

### When I add an HTTP monitor named "Home page" for "http://localhost:3001"

Add an HTTP monitor through the add form, for the address it watches (checked every 60 seconds, the form's default).

```gherkin
When I add an HTTP monitor named "Home page" for "http://localhost:3001"
When we add an HTTP monitor named "Shop" for "https://shop.example.com"
And I add an HTTP monitor named "API" for "https://api.example.com/health"
When I add an HTTP monitor named "Docs" for "https://docs.example.com"
Given I add an HTTP monitor named "Blog" for "https://blog.example.com"
```

Pattern: `/^(?:I |we )?add an HTTP monitor named "([^"]*)" for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uptime-kuma-step-definitions/when-i-add-an-http-monitor-named-for

### When I pause the "Nowhere" monitor

Pause, resume or delete a monitor from its page. A pause and a delete ask first, in the app's Confirm modal, which the step answers Yes; then it waits for the page to say it is done (Resume, Pause, or the monitor gone from the list).

```gherkin
When I pause the "Nowhere" monitor
When I resume the "Nowhere" monitor
When I delete the "Nightly backup" monitor
And we pause the "Kuma itself" monitor
And we resume the "Kuma itself" monitor
```

Pattern: `/^(?:I |we )?(pause|resume|delete) the "([^"]*)" monitor$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uptime-kuma-step-definitions/when-i-pause-the-monitor

### Then the "Kuma itself" monitor should be up

A monitor's state, on its badge: up, down, pending or under maintenance. A state comes at the monitor's next check (or at a push): the step waits up to its interval ("Check every 60 seconds") and a margin.

```gherkin
Then the "Kuma itself" monitor should be up
Then the "Nowhere" monitor should be down
Then the "Payments API" monitor should be under maintenance
And the "Checkout push" monitor should be up
Then the "Queue worker" monitor should be pending
```

Pattern: `/^the "([^"]*)" monitor should be (up|down|pending|under maintenance)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uptime-kuma-step-definitions/then-the-monitor-should-be-up

### Then the "Nowhere" monitor should be paused

A monitor is paused (its page offers Resume, and the monitor list greys it), or it is not.

```gherkin
Then the "Nowhere" monitor should be paused
Then the "Nowhere" monitor should not be paused
And the "Kuma itself" monitor should not be paused
Then the "Payments API" monitor should be paused
And the "Checkout push" monitor should not be paused
```

Pattern: `/^the "([^"]*)" monitor should (not )?be paused$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uptime-kuma-step-definitions/then-the-monitor-should-be-paused

### Then the 24-hour uptime of the "Kuma itself" monitor should be "100%"

A monitor's uptime of the last 24 hours, as the monitor list shows it beside its name.

```gherkin
Then the 24-hour uptime of the "Kuma itself" monitor should be "100%"
Then the 24-hour uptime of the "Nowhere" monitor should be "0%"
And the 24-hour uptime of the "Payments API" monitor should be "100%"
Then the 24-hour uptime of the "Checkout push" monitor should be "50%"
And the 24-hour uptime of the "Nowhere" monitor should be "0%"
```

Pattern: `/^the 24-hour uptime of the "([^"]*)" monitor should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uptime-kuma-step-definitions/then-the-24-hour-uptime-of-the-monitor-should-be

### Then the "Kuma itself" monitor should have at least 1 heartbeat

A monitor has had at least so many checks (heartbeats) on its page's bar: the step waits for them, up to that many intervals (two minutes at most) and a margin.

```gherkin
Then the "Kuma itself" monitor should have at least 1 heartbeat
Then the "Nowhere" monitor should have at least 2 heartbeats
And the "Checkout push" monitor should have at least 1 heartbeat
Then the "Payments API" monitor should have at least 3 heartbeats
And the "Kuma itself" monitor should have at least 2 heartbeats
```

Pattern: `/^the "([^"]*)" monitor should have at least (\d+) heartbeats?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uptime-kuma-step-definitions/then-the-monitor-should-have-at-least-1-heartbeat

### When the "Checkout push" monitor gets a push up

Push a heartbeat to a push monitor, as the job it watches does: up or down, with a message. The step reads the push URL on the monitor's page and calls it; the state shows on the monitor's badge at once.

```gherkin
When the "Checkout push" monitor gets a push up
When the "Checkout push" monitor gets a push down with the message "Queue full"
And the "Nightly backup" monitor gets a push up with the message "Done in 4 minutes"
When the "Cron job" monitor gets a push down
And the "Checkout push" monitor gets a push up with the message "OK"
```

Pattern: `/^the "([^"]*)" monitor gets a push (up|down)(?: with the message "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uptime-kuma-step-definitions/when-the-monitor-gets-a-push-up

### When I open the "shop" status page

Open a status page by its slug (its address is /status/<slug>), and wait until it shows its overall state.

```gherkin
When I open the "shop" status page
When we open the "shop" status page
And I open the "status" status page
Given I open the "shop" status page
When I open the "public" status page
```

Pattern: `/^(?:I |we )?open the "([^"]*)" status page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uptime-kuma-step-definitions/when-i-open-the-status-page

### Then the status page should say "Partially Degraded Service"

The open status page says the overall state of its monitors: "All Systems Operational", "Partially Degraded Service", "Degraded Service" or "Under Maintenance". It is loaded again until it says it.

```gherkin
Then the status page should say "Partially Degraded Service"
Then the status page should say "All Systems Operational"
And the status page should say "Under Maintenance"
Then the status page should say "Degraded Service"
And the status page should say "Partially Degraded Service"
```

Pattern: `/^the status page should say "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uptime-kuma-step-definitions/then-the-status-page-should-say

### Then the status page should list the "Kuma itself" monitor

The open status page lists a monitor by its name, with its uptime of 24 hours when the step gives one.

```gherkin
Then the status page should list the "Kuma itself" monitor
Then the status page should list the "Nowhere" monitor with the uptime "0%"
And the status page should list the "Kuma itself" monitor with the uptime "100%"
Then the status page should not list the "Payments API" monitor
And the status page should not list the "Checkout push" monitor
```

Pattern: `/^the status page should (not )?list the "([^"]*)" monitor(?: with the uptime "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uptime-kuma-step-definitions/then-the-status-page-should-list-the-monitor

### Then the status page should show the maintenance "Database upgrade"

The open status page shows a maintenance by its title (a banner above its groups), or does not.

```gherkin
Then the status page should show the maintenance "Database upgrade"
Then the status page should not show the maintenance "Database upgrade"
And the status page should show the maintenance "Network change"
Then the status page should not show the maintenance "Network change"
And the status page should show the maintenance "Database upgrade"
```

Pattern: `/^the status page should (not )?show the maintenance "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uptime-kuma-step-definitions/then-the-status-page-should-show-the-maintenance

### When I start the "Database upgrade" maintenance

Start a manual maintenance (Resume on its row) or end it (Pause on its row, which the app asks first).

```gherkin
When I start the "Database upgrade" maintenance
When I end the "Database upgrade" maintenance
And we start the "Network change" maintenance
And we end the "Network change" maintenance
When I start the "Database upgrade" maintenance
```

Pattern: `/^(?:I |we )?(start|end) the "([^"]*)" maintenance$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uptime-kuma-step-definitions/when-i-start-the-maintenance

### Then the "Database upgrade" maintenance should be inactive

A maintenance is active, inactive, scheduled or ended, as its row on the Maintenance page says.

```gherkin
Then the "Database upgrade" maintenance should be inactive
Then the "Database upgrade" maintenance should be active
And the "Network change" maintenance should be scheduled
Then the "Network change" maintenance should be ended
And the "Database upgrade" maintenance should be inactive
```

Pattern: `/^the "([^"]*)" maintenance should be (active|inactive|scheduled|ended)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/uptime-kuma-step-definitions/then-the-maintenance-should-be-inactive
