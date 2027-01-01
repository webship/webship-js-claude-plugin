# @webship-js/superset-steps

> Source: @webship-js/superset-steps 2.0.2 (npm, MIT), https://github.com/webship/superset-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given I am signed in to the data exploration platform's API as "admin"
- Then the data exploration platform's API should list the dashboard "Webship shop"
- When I open the dashboard "Webship shop" from the dashboards list
- Then the dashboard should show the chart "All orders"
- Then the chart "All orders" should show "25"
- Then the chart "Orders by product" should show the rows:
- When I filter the dashboard's "Region" by "north"
- When I clear the dashboard's filters
- When I connect the PostgreSQL database "Shop reader" with:
- When I add the dataset of the table "products" in the schema "public" of the database "Shop reader"
- When I start a "Bar Chart" chart of the dataset "products"
- When I set the chart's "X-axis" to "category"
- When I update the chart
- Then the chart's results should show:
- When I save the chart as "Products by category"
- Then the databases list should show "Webship shop"
- When I delete the chart "Products by category" from the charts list
- Given I am signed in to the data exploration platform as "admin"
- When I sign out of the data exploration platform
- Then I should see the data exploration platform's sign-in form
- Then the data exploration platform's version should be "6.1.0"
- When I run the query "SELECT region, count(*) AS orders FROM orders GROUP BY region" on the database "Webship shop"
- Then the query's results should show:
- Then the query should return 3 rows

Cucumber step definitions for Apache Superset, a plugin for webship-js (Playwright and Cucumber): steps that sign in, connect a database and make a dataset of a table, make a chart in Explore and read its results, read a dashboard's charts and set its filters, run a query in SQL Lab and read its rows, and read the REST API, by the names and texts a person sees, waiting on the platform's own answers, never on a fixed time.

- Install: `npm install --save-dev @webship-js/superset-steps`
- npm: https://www.npmjs.com/package/@webship-js/superset-steps
- Source: https://github.com/webship/superset-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/superset-step-definitions
- Load it: add `'node_modules/@webship-js/superset-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (24)

### Given I am signed in to the data exploration platform's API as "admin"

Sign an account of the users registry in through the REST API (POST /api/v1/security/login, with the provider of worldParameters.superset), and sign every request webship-js's API steps send after it with its access token. The token is also the placeholder `{{access_token}}`.

```gherkin
Given I am signed in to the data exploration platform's API as "admin"
Given we are signed in to the data exploration platform's API as "analyst"
And I am signed in to the data exploration platform's API as "admin"
Given I am signed in to the data exploration platform's API as "viewer"
And we are signed in to the data exploration platform's API as "admin"
```

Pattern: `/^(?:I am|we are) signed in to the data exploration platform's API as "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/superset-step-definitions/given-i-am-signed-in-to-the-data-exploration-platform-s-api-as

### Then the data exploration platform's API should list the dashboard "Webship shop"

The REST API lists (or does not list) an object by its name, as a whole: a database by its name, a dataset by its table's name, a chart or a dashboard by its title. Needs the API signed in.

```gherkin
Then the data exploration platform's API should list the dashboard "Webship shop"
And the data exploration platform's API should list the chart "All orders"
Then the data exploration platform's API should list the database "Webship shop"
And the data exploration platform's API should not list the dataset "products"
But the data exploration platform's API should not list the chart "Products by category"
```

Pattern: `/^the data exploration platform's API should (not )?list the (database|dataset|chart|dashboard) "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/superset-step-definitions/then-the-data-exploration-platform-s-api-should-list-the-dashboard

### When I open the dashboard "Webship shop" from the dashboards list

Open a dashboard from the dashboards list, by its title (narrowed with the list's search box). Waits until each of its charts has drawn.

```gherkin
When I open the dashboard "Webship shop" from the dashboards list
When we open the dashboard "Sales" from the dashboards list
Given I open the dashboard "Webship shop" from the dashboards list
And I open the dashboard "Orders" from the dashboards list
And we open the dashboard "Webship shop" from the dashboards list
```

Pattern: `/^(?:I|we) open the dashboard "([^"]+)" from the dashboards list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/superset-step-definitions/when-i-open-the-dashboard-from-the-dashboards-list

### Then the dashboard should show the chart "All orders"

The open dashboard shows a chart, by its title, drawn.

```gherkin
Then the dashboard should show the chart "All orders"
And the dashboard should show the chart "Orders by region"
Then the dashboard should show the chart "Orders by product"
But the dashboard should show the chart "All orders"
* the dashboard should show the chart "Revenue"
```

Pattern: `/^the dashboard should show the chart "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/superset-step-definitions/then-the-dashboard-should-show-the-chart

### Then the chart "All orders" should show "25"

A chart of the open dashboard shows a text among what it draws (a Big Number's number, a cell of a Table chart, a legend's label): as a whole word, letter case and white space aside. Its header (title, filter badge) does not count. A canvas chart draws its values out of the page: read them with "should show the rows:".

```gherkin
Then the chart "All orders" should show "25"
And the chart "Orders by product" should show "Notebook"
Then the chart "All orders" should show "12"
But the chart "Revenue" should show "1.2k"
* the chart "Orders by product" should show "Backpack"
```

Pattern: `/^the chart "([^"]+)" should show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/superset-step-definitions/then-the-chart-should-show

### Then the chart "Orders by product" should show the rows:

A chart of the open dashboard shows the rows of the table, and no other: a Table chart's own rows, any other chart's through its menu ("More Options", "View as table", the dialog "Chart Data: …"), which is then closed. The table's first row names the columns. Letter case and white space do not count.

```gherkin
Then the chart "Orders by product" should show the rows:
And the chart "Orders by region" should show the rows:
Then the chart "Orders by region" should show the rows:
But the chart "Orders by product" should show the rows:
* the chart "Revenue by month" should show the rows:
```

Pattern: `/^the chart "([^"]+)" should show the rows:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/superset-step-definitions/then-the-chart-should-show-the-rows

### When I filter the dashboard's "Region" by "north"

Set a filter of the dashboard's filter bar, by its name ("Region"), to a value, and apply the filters. Waits until every chart has drawn again.

```gherkin
When I filter the dashboard's "Region" by "north"
When we filter the dashboard's "Product" by "Pencil"
And I filter the dashboard's "Region" by "east"
Given I filter the dashboard's "Country" by "Jordan"
And we filter the dashboard's "Region" by "south"
```

Pattern: `/^(?:I|we) filter the dashboard's "([^"]+)" by "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/superset-step-definitions/when-i-filter-the-dashboard-s-by

### When I clear the dashboard's filters

Clear every filter of the dashboard ("Clear all"), and apply that. Waits until every chart has drawn again.

```gherkin
When I clear the dashboard's filters
When we clear the dashboard's filters
And I clear the dashboard's filters
Then I clear the dashboard's filters
And we clear the dashboard's filters
```

Pattern: `/^(?:I|we) clear the dashboard's filters$/`

Docs: https://webship.co/docs/webship-js/2.0.x/superset-step-definitions/when-i-clear-the-dashboard-s-filters

### When I connect the PostgreSQL database "Shop reader" with:

Connect a PostgreSQL database through the platform's form ("+ Database", "PostgreSQL"), under a display name: the table gives its host, port, database and username, and the name of the environment variable that holds its password ("password from"), never the password itself. The form checks itself as it is filled, and a Connect pressed before that check has settled does nothing: the step waits for it, then for the connection to be made, and finishes the dialog. A refusal says the form's own message.

```gherkin
When I connect the PostgreSQL database "Shop reader" with:
When we connect the PostgreSQL database "Webship shop" with:
And I connect the PostgreSQL database "Analytics" with:
Given I connect the PostgreSQL database "Reporting" with:
And we connect the PostgreSQL database "Shop reader" with:
```

Pattern: `/^(?:I|we) connect the PostgreSQL database "([^"]+)" with:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/superset-step-definitions/when-i-connect-the-postgresql-database-with

### When I add the dataset of the table "products" in the schema "public" of the database "Shop reader"

Make a dataset of a table through the platform's own page (/dataset/add/): its database, its schema, its table, then the page's create button ("Create and explore dataset" on 6.x, "Create dataset and create chart" on 5.0). Waits for the dataset to be made; the platform then opens its chart page.

```gherkin
When I add the dataset of the table "products" in the schema "public" of the database "Shop reader"
When we add the dataset of the table "orders" in the schema "public" of the database "Webship shop"
And I add the dataset of the table "customers" in the schema "sales" of the database "Analytics"
Given I add the dataset of the table "products" in the schema "public" of the database "Webship shop"
And we add the dataset of the table "products" in the schema "public" of the database "Shop reader"
```

Pattern: `/^(?:I|we) add the dataset of the table "([^"]+)" in the schema "([^"]+)" of the database "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/superset-step-definitions/when-i-add-the-dataset-of-the-table-in-the-schema-of-the-database

### When I start a "Bar Chart" chart of the dataset "products"

Start a chart of a dataset: the platform's chart page (/chart/add), the dataset chosen by its name (each option says its database and schema), the type's tile by its name ("Bar Chart", "Table", "Big Number", "Pie Chart"…), then "Create new chart". Waits for Explore.

```gherkin
When I start a "Bar Chart" chart of the dataset "products"
When we start a "Table" chart of the dataset "orders"
And I start a "Big Number" chart of the dataset "orders"
Given I start a "Pie Chart" chart of the dataset "products"
And we start an "Area Chart" chart of the dataset "orders"
```

Pattern: `/^(?:I|we) start an? "([^"]+)" chart of the dataset "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/superset-step-definitions/when-i-start-a-chart-of-the-dataset

### When I set the chart's "X-axis" to "category"

Set a control of the chart in Explore, found by its label ("X-axis", "Metrics", "Dimensions", "Series", "Columns"…): its drop area, then, in the popover it opens, a column by its name, or for a metric a saved one by its name ("COUNT(*)") or an aggregate of a column ("SUM(price_cents)": the popover's Simple tab), then Save. A control that takes several (Metrics, Dimensions) gets one more.

```gherkin
When I set the chart's "X-axis" to "category"
When I set the chart's "Metrics" to "COUNT(*)"
And I set the chart's "Dimensions" to "product"
And we set the chart's "Metrics" to "SUM(price_cents)"
Given I set the chart's "X-axis" to "region"
```

Pattern: `/^(?:I|we) set the chart's "([^"]+)" to "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/superset-step-definitions/when-i-set-the-chart-s-to

### When I update the chart

Ask for the chart's data: "Create chart" (a new chart) or "Update chart". Waits for the platform's answer and for the chart to draw; a refusal says the platform's message.

```gherkin
When I update the chart
When we update the chart
And I update the chart
Then I update the chart
And we update the chart
```

Pattern: `/^(?:I|we) update the chart$/`

Docs: https://webship.co/docs/webship-js/2.0.x/superset-step-definitions/when-i-update-the-chart

### Then the chart's results should show:

The chart's results in Explore (its Results tab: the rows of its last data, what a canvas chart draws) show the rows of the table, and no other: the table's first row names the columns. Letter case and white space do not count.

```gherkin
Then the chart's results should show:
And the chart's results should show:
Then the chart's results should show:
But the chart's results should show:
* the chart's results should show:
```

Pattern: `/^the chart's results should show:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/superset-step-definitions/then-the-chart-s-results-should-show

### When I save the chart as "Products by category"

Save the chart under a name: Explore's "Save", the dialog's "Save as...", the name, Save. Waits for the platform to have saved it.

```gherkin
When I save the chart as "Products by category"
When we save the chart as "Orders by region"
And I save the chart as "All products"
Then I save the chart as "Products by category"
And we save the chart as "Revenue by product"
```

Pattern: `/^(?:I|we) save the chart as "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/superset-step-definitions/when-i-save-the-chart-as

### Then the databases list should show "Webship shop"

A list shows (or does not show) a row for a name, as a whole (the name of a database, of a dataset's table, the title of a chart or of a dashboard). The list is opened and narrowed to the name with its search box.

```gherkin
Then the databases list should show "Webship shop"
Then the datasets list should show "orders"
And the charts list should not show "Products by category"
And the dashboards list should show "Webship shop"
But the datasets list should not show "products"
```

Pattern: `/^the (databases|datasets|charts|dashboards) list should (not )?show "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/superset-step-definitions/then-the-databases-list-should-show

### When I delete the chart "Products by category" from the charts list

Delete an object from its list: its row's delete button, the dialog's 'Type "DELETE" to confirm', its Delete. Waits until the platform has answered and the row is gone. A chart goes before its dataset, a dataset before its database.

```gherkin
When I delete the chart "Products by category" from the charts list
When I delete the dataset "products" from the datasets list
And I delete the database "Shop reader" from the databases list
And we delete the dashboard "Old shop" from the dashboards list
Then we delete the chart "Products by category" from the charts list
```

Pattern: `/^(?:I|we) delete the (database|dataset|chart|dashboard) "([^"]+)" from the (databases|datasets|charts|dashboards) list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/superset-step-definitions/when-i-delete-the-chart-from-the-charts-list

### Given I am signed in to the data exploration platform as "admin"

Sign an account of the users registry (`worldParameters.users`) in through the platform's sign-in form ("Username:", "Password:", "Sign in"), after signing out whoever was signed in. Waits until the platform has left the form; a refusal says the form's message, never the password.

```gherkin
Given I am signed in to the data exploration platform as "admin"
Given we are signed in to the data exploration platform as "analyst"
And I am signed in to the data exploration platform as "admin"
Given I am signed in to the data exploration platform as "viewer"
And we are signed in to the data exploration platform as "admin"
```

Pattern: `/^(?:I am|we are) signed in to the data exploration platform as "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/superset-step-definitions/given-i-am-signed-in-to-the-data-exploration-platform-as

### When I sign out of the data exploration platform

Sign out through the platform's own menu: "Settings", then "Logout"; waits for its sign-in form.

```gherkin
When I sign out of the data exploration platform
When we sign out of the data exploration platform
And I sign out of the data exploration platform
Then I sign out of the data exploration platform
And we sign out of the data exploration platform
```

Pattern: `/^(?:I|we) sign out of the data exploration platform$/`

Docs: https://webship.co/docs/webship-js/2.0.x/superset-step-definitions/when-i-sign-out-of-the-data-exploration-platform

### Then I should see the data exploration platform's sign-in form

The page is the platform's sign-in form: its user name and password fields and its "Sign in" button.

```gherkin
Then I should see the data exploration platform's sign-in form
Then we should see the data exploration platform's sign-in form
And I should see the data exploration platform's sign-in form
And we should see the data exploration platform's sign-in form
But I should see the data exploration platform's sign-in form
```

Pattern: `/^(?:I|we) should see the data exploration platform's sign-in form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/superset-step-definitions/then-i-should-see-the-data-exploration-platform-s-sign-in-form

### Then the data exploration platform's version should be "6.1.0"

The platform's version, as its "Settings" menu says it ("Version: 6.1.0"): the same, or one that starts with it ("6" for 6.1.0, "6.1" for 6.1.x). Needs an account signed in.

```gherkin
Then the data exploration platform's version should be "6.1.0"
Then the data exploration platform's version should be "5.0.0"
And the data exploration platform's version should be "6"
And the data exploration platform's version should be "6.1"
But the data exploration platform's version should be "5.0"
```

Pattern: `/^the data exploration platform's version should be "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/superset-step-definitions/then-the-data-exploration-platform-s-version-should-be

### When I run the query "SELECT region, count(*) AS orders FROM orders GROUP BY region" on the database "Webship shop"

Run a query in SQL Lab on a database: SQL Lab opened (a tab opened when it has none), the database chosen when another is, the editor's text replaced by the query, then Run. Waits for the platform's answer and for its rows; a refusal says the platform's message (a syntax error, a table it does not know).

```gherkin
When I run the query "SELECT region, count(*) AS orders FROM orders GROUP BY region" on the database "Webship shop"
When we run the query "SELECT name FROM products ORDER BY name" on the database "Webship shop"
And I run the query "SELECT count(*) FROM orders WHERE region = 'north'" on the database "Webship shop"
Given I run the query "SELECT * FROM customers" on the database "Analytics"
And we run the query "SELECT product, sum(quantity) FROM orders GROUP BY product" on the database "Webship shop"
```

Pattern: `/^(?:I|we) run the query "(.+)" on the database "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/superset-step-definitions/when-i-run-the-query-on-the-database

### Then the query's results should show:

The results of SQL Lab's last query show the rows of the table, and no other: the table's first row names the columns (as the query names them). Letter case and white space do not count.

```gherkin
Then the query's results should show:
And the query's results should show:
Then the query's results should show:
But the query's results should show:
* the query's results should show:
```

Pattern: `/^the query's results should show:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/superset-step-definitions/then-the-query-s-results-should-show

### Then the query should return 3 rows

SQL Lab's last query returned a number of rows, as its results say it ("3 rows").

```gherkin
Then the query should return 3 rows
And the query should return 1 row
Then the query should return 25 rows
But the query should return 0 rows
* the query should return 12 rows
```

Pattern: `/^the query should return (\d+) rows?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/superset-step-definitions/then-the-query-should-return-3-rows
