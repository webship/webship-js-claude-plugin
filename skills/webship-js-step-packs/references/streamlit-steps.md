# @webship-js/streamlit-steps

> Source: @webship-js/streamlit-steps 2.0.1 (npm, MIT), https://github.com/webship/streamlit-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then the "Sales" data grid should have 24 rows
- Then the "Sales" data grid should have the columns "Region, Month, Orders, Revenue"
- Then row 1 of the "Sales" data grid should show "1200" in "Revenue"
- Then the "Sales" data grid should have a row with "West" in "Region"
- Then the "Products" table should show "14" for "Desk lamp" in "In stock"
- Then the "Products" table should have 5 rows
- Then the "Orders" metric should be "333"
- Then the "Orders" metric should go up by "+12%"
- Then the "Revenue by month" chart should be shown
- Then the app should show 2 charts
- When I close the sidebar
- Then the sidebar should be open
- Then the sidebar should show "Filters"
- When I go to the "New order" page of the app
- Then the current page of the app should be "New order"
- Then the app should list the pages "Overview, Widgets, New order, Visit counter, Reports"
- When I show the "Data" tab of the app
- Then the "Data" tab of the app should be selected
- Then the "Data" tab of the app should show "Sales"
- When I expand the "About this data" section
- Then the "About this data" section should be collapsed
- When I send the form with its "Place order" button
- Given I note how many times the app has run
- Then the app should not have run since then
- Then the app should have finished running
- Then the app should be running
- Then the busy message "Building the report..." should be shown
- When I run the app again
- Then the app should show no error box
- Then the app should show the success message "Order placed: 1 x Notebook for Acme."
- Then the app should not show the error message "Customer is required."
- When I press the "Say hello" button of the app
- When I enter "Mona" in the "Your name" text box
- Then the "Your name" text box should hold "Mona"
- When I set the "Quantity" number to "7"
- Then the "Quantity" number should be "7"
- When I set the "Discount" slider to "12"
- Then the "Discount" slider should be at "12"
- When I pick "Blue" in the "Colour" drop-down
- Then the "Colour" drop-down should show "Blue"
- Then the "Colour" drop-down should offer "Red, Green, Blue"
- When I add "Large" to the "Sizes" multi-select
- Then the "Sizes" multi-select should hold "Medium, Large"
- When I tick the "Gift wrap" box
- Then the "Gift wrap" box should be ticked
- When I mark "Next day" in the "Shipping" choice
- Then the "Shipping" choice should be on "Next day"
- When I type the date "2026-03-07" into the "Delivery date" date field
- Then the "Delivery date" date field should hold "2026-03-07"
- When I upload "orders.csv" with the "Attach a file" uploader
- Then the "Attach a file" uploader should list "orders.csv"
- When I take "orders.csv" out of the "Attach a file" uploader
- Then the "Attach a file" uploader should list no file
- Then the "Customer" text box should be turned off

Cucumber step definitions for data apps built with Streamlit, a pack for webship-js (Playwright and Cucumber): waiting for the app to finish its run, widgets found by their labels (text boxes, numbers, sliders, drop-downs, multi-selects, boxes, toggles, choices, dates, file uploaders), the sidebar, the pages of a multipage app, tabs, expandable sections, forms, data grids and tables, metrics, charts and the messages the app writes.

- Install: `npm install --save-dev @webship-js/streamlit-steps`
- npm: https://www.npmjs.com/package/@webship-js/streamlit-steps
- Source: https://github.com/webship/streamlit-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/streamlit-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (54)

### Then the "Sales" data grid should have 24 rows

The number of rows a data grid holds (all of them, not only those in view).

```gherkin
Then the "Sales" data grid should have 24 rows
And the "Sales" data grid should have 6 rows
Then the "Sales" data grid should have 1 row
And the "Orders" data grid should have 24 rows
But the "Orders" data grid should have 24 rows
```

Pattern: `/^the "([^"]*)" data grid should have (\d+) rows?$/`

### Then the "Sales" data grid should have the columns "Region, Month, Orders, Revenue"

The columns of a data grid, in order (the index column, when it is shown, is the first).

```gherkin
Then the "Sales" data grid should have the columns "Region, Month, Orders, Revenue"
And the "Sales" data grid should have the columns "Region, Month, Orders, Revenue"
And the "Orders" data grid should have the columns "Region, Month, Orders, Revenue"
But the "Orders" data grid should have the columns "Region, Month, Orders, Revenue"
Then the "Orders" data grid should have the columns "Region, Month, Orders, Revenue"
```

Pattern: `/^the "([^"]*)" data grid should have the columns "([^"]*)"$/`

### Then row 1 of the "Sales" data grid should show "1200" in "Revenue"

The value of a cell of a data grid: by its row number (1 is the first row of data) and its column name.

```gherkin
Then row 1 of the "Sales" data grid should show "1200" in "Revenue"
And row 3 of the "Sales" data grid should show "East" in "Region"
Then row 2 of the "Sales" data grid should show "Jan" in "Month"
And row 1 of the "Orders" data grid should show "1200" in "Revenue"
But row 1 of the "Orders" data grid should show "1200" in "Revenue"
```

Pattern: `/^row (\d+) of the "([^"]*)" data grid should show "([^"]*)" in "([^"]*)"$/`

### Then the "Sales" data grid should have a row with "West" in "Region"

A data grid has a drawn row with a value in a column, or none.

```gherkin
Then the "Sales" data grid should have a row with "West" in "Region"
And the "Sales" data grid should not have a row with "Central" in "Region"
Then the "Sales" data grid should have a row with "1500" in "Revenue"
And the "Orders" data grid should have a row with "West" in "Region"
But the "Orders" data grid should have a row with "West" in "Region"
```

Pattern: `/^the "([^"]*)" data grid should (not )?have a row with "([^"]*)" in "([^"]*)"$/`

### Then the "Products" table should show "14" for "Desk lamp" in "In stock"

The value in a plain table at a row (named by its first cell, the row's label) and a column.

```gherkin
Then the "Products" table should show "14" for "Desk lamp" in "In stock"
And the "Products" table should show "0" for "Backpack" in "In stock"
Then the "Products" table should show "24.5000" for "Desk lamp" in "Price"
And the "Stock" table should show "14" for "Desk lamp" in "In stock"
But the "Stock" table should show "14" for "Desk lamp" in "In stock"
```

Pattern: `/^the "([^"]*)" table should show "([^"]*)" for "([^"]*)" in "([^"]*)"$/`

### Then the "Products" table should have 5 rows

The number of rows of a plain table (its header aside).

```gherkin
Then the "Products" table should have 5 rows
And the "Products" table should have 1 row
And the "Stock" table should have 5 rows
But the "Stock" table should have 5 rows
Then the "Stock" table should have 5 rows
```

Pattern: `/^the "([^"]*)" table should have (\d+) rows?$/`

### Then the "Orders" metric should be "333"

The value a metric shows.

```gherkin
Then the "Orders" metric should be "333"
And the "Revenue" metric should be "$33,300"
Then the "Count" metric should be "3"
And the "Revenue" metric should be "333"
But the "Revenue" metric should be "333"
```

Pattern: `/^the "([^"]*)" metric should be "([^"]*)"$/`

### Then the "Orders" metric should go up by "+12%"

The change a metric shows, and which way it goes (up or down, by its arrow).

```gherkin
Then the "Orders" metric should go up by "+12%"
And the "Returns" metric should go down by "-2"
Then the "Revenue" metric should go up by "+8%"
And the "Revenue" metric should go up by "+12%"
But the "Revenue" metric should go up by "+12%"
```

Pattern: `/^the "([^"]*)" metric should go (up|down) by "([^"]*)"$/`

### Then the "Revenue by month" chart should be shown

A chart under a heading is shown and has drawn its marks.

```gherkin
Then the "Revenue by month" chart should be shown
And the "Orders by month" chart should be shown
And the "Revenue by month" chart should be shown
But the "Revenue by month" chart should be shown
But the "Orders by month" chart should be shown
```

Pattern: `/^the "([^"]*)" chart should be shown$/`

### Then the app should show 2 charts

The number of charts the page shows (on the selected tab and in open sections).

```gherkin
Then the app should show 2 charts
And the app should show no charts
Then the app should show 1 chart
And the app should show 2 charts
But the app should show 2 charts
```

Pattern: `/^the app should show (\d+|no) charts?$/`

### When I close the sidebar

Open or close the sidebar with its own buttons ("Expand sidebar" in the header, "Collapse sidebar" in the sidebar). Nothing happens when it is already so.

```gherkin
When I close the sidebar
And I open the sidebar
When we close the sidebar
When we open the sidebar
Then we open the sidebar
```

Pattern: `/^(?:I |we )?(open|close) the sidebar$/`

### Then the sidebar should be open

The sidebar is open or closed.

```gherkin
Then the sidebar should be open
And the sidebar should be closed
Then the sidebar should be open
And the sidebar should be open
But the sidebar should be open
```

Pattern: `/^the sidebar should be (open|closed)$/`

### Then the sidebar should show "Filters"

The sidebar shows a text, or not.

```gherkin
Then the sidebar should show "Filters"
And the sidebar should not show "Delete everything"
Then the sidebar should show "The filter applies to the Overview page."
And the sidebar should show "Region"
But the sidebar should show "Region"
```

Pattern: `/^the sidebar should (not )?show "([^"]*)"$/`

### When I go to the "New order" page of the app

Go to a page of the app with its link in the navigation, and wait for it.

```gherkin
When I go to the "New order" page of the app
And we go to the "Visit counter" page of the app
When I go to the "Overview" page of the app
And we go to the "New order" page of the app
When we go to the "New order" page of the app
```

Pattern: `/^(?:I |we )?go to the "([^"]*)" page of the app$/`

### Then the current page of the app should be "New order"

The current page of the app, as its navigation marks it.

```gherkin
Then the current page of the app should be "New order"
And the current page of the app should be "Overview"
Then the current page of the app should be "Visit counter"
And the current page of the app should be "Reports"
But the current page of the app should be "Reports"
```

Pattern: `/^the current page of the app should be "([^"]*)"$/`

### Then the app should list the pages "Overview, Widgets, New order, Visit counter, Reports"

The pages the navigation lists, in order.

```gherkin
Then the app should list the pages "Overview, Widgets, New order, Visit counter, Reports"
And the app should list the pages "Overview, Reports"
And the app should list the pages "Overview, Widgets, New order, Visit counter, Reports"
But the app should list the pages "Overview, Widgets, New order, Visit counter, Reports"
When the app should list the pages "Overview, Reports"
```

Pattern: `/^the app should list the pages "([^"]*)"$/`

### When I show the "Data" tab of the app

Show a tab of the app (click it).

```gherkin
When I show the "Data" tab of the app
And we show the "Stock" tab of the app
When I show the "Charts" tab of the app
And we show the "Data" tab of the app
When we show the "Data" tab of the app
```

Pattern: `/^(?:I |we )?show the "([^"]*)" tab of the app$/`

### Then the "Data" tab of the app should be selected

A tab is the selected one.

```gherkin
Then the "Data" tab of the app should be selected
And the "Charts" tab of the app should be selected
And the "Stock" tab of the app should be selected
But the "Stock" tab of the app should be selected
Then the "Stock" tab of the app should be selected
```

Pattern: `/^the "([^"]*)" tab of the app should be selected$/`

### Then the "Data" tab of the app should show "Sales"

The panel of a tab (when it is the selected one) shows a text.

```gherkin
Then the "Data" tab of the app should show "Sales"
And the "Stock" tab of the app should show "Out of stock: Backpack"
And the "Stock" tab of the app should show "Sales"
But the "Stock" tab of the app should show "Sales"
Then the "Stock" tab of the app should show "Sales"
```

Pattern: `/^the "([^"]*)" tab of the app should show "([^"]*)"$/`

### When I expand the "About this data" section

Expand or collapse an expandable section by its title. Nothing happens when it is already so.

```gherkin
When I expand the "About this data" section
And I collapse the "About this data" section
When we expand the "About this data" section
And I expand the "Details" section
When I expand the "Details" section
```

Pattern: `/^(?:I |we )?(expand|collapse) the "([^"]*)" section$/`

### Then the "About this data" section should be collapsed

An expandable section is expanded or collapsed; or, expanded, it shows a text.

```gherkin
Then the "About this data" section should be collapsed
And the "About this data" section should be expanded
Then the "About this data" section should show "made up"
And the "Details" section should be collapsed
But the "Details" section should be collapsed
```

Pattern: `/^the "([^"]*)" section should (?:be (expanded|collapsed)|show "([^"]*)")$/`

### When I send the form with its "Place order" button

Send a form with its submit button (the app runs once, with every value of the form).

```gherkin
When I send the form with its "Place order" button
And we send the form with its "Place order" button
And I send the form with its "Save" button
When I send the form with its "Save" button
When we send the form with its "Save" button
```

Pattern: `/^(?:I |we )?send the form with its "([^"]*)" button$/`

### Given I note how many times the app has run

Note how many times the app has run so far, for the step that counts the runs since then (for example between filling a form and sending it: the widgets of a form start no run).

```gherkin
Given I note how many times the app has run
And we note how many times the app has run
When I note how many times the app has run
And I note how many times the app has run
Given we note how many times the app has run
```

Pattern: `/^(?:I |we )?note how many times the app has run$/`

### Then the app should not have run since then

The number of runs since the step that noted them: none, or a number.

```gherkin
Then the app should not have run since then
And the app should have run 1 time since then
Then the app should have run 2 times since then
And the app should not have run since then
But the app should not have run since then
```

Pattern: `/^the app should (?:not have run|have run (\d+) times?) since then$/`

### Then the app should have finished running

Wait until the app has finished running: the run the last action started is over and every part of the page is drawn again. The other steps of the pack wait for it themselves; this step is for after a step of webship-js (`I am on "/widgets"`, `I press "Say hello"`), before one that reads the page.

```gherkin
Then the app should have finished running
When I wait for the app to finish running
And we wait for the app to finish running
Given the app has finished running
Then the app has finished running
```

Pattern: `/^(?:the app should have finished running|(?:I |we )?wait for the app to finish running|the app has finished running)$/`

### Then the app should be running

The app is running right now: a long task is under way (its busy message, if it shows one, is on the page). Checked as soon as the step starts, so it goes straight after the action that starts the task.

```gherkin
Then the app should be running
And the app should still be running
Then the app should be running
And the app should be running
But the app should be running
```

Pattern: `/^the app should (?:still )?be running$/`

### Then the busy message "Building the report..." should be shown

The busy message of a long task (shown while it runs) is on the page.

```gherkin
Then the busy message "Building the report..." should be shown
And the busy message "Loading" should be shown
Then the busy message "Building the report" should be shown
And the busy message "Building the report..." should be shown
But the busy message "Building the report..." should be shown
```

Pattern: `/^the busy message "([^"]*)" should be shown$/`

### When I run the app again

Run the app again, as the "r" key does (it keeps what the session holds).

```gherkin
When I run the app again
And we run the app again
When I run the app again
And I run the app again
When we run the app again
```

Pattern: `/^(?:I |we )?run the app again$/`

### Then the app should show no error box

The app shows no error box (its script did not fail), or shows one with this text (the error's first line).

```gherkin
Then the app should show no error box
Then the app should show the error box "ZeroDivisionError: division by zero"
And the app should show the error box "division by zero"
But the app should show no error box
And the app should show no error box
```

Pattern: `/^the app should show (?:no error box|the error box "([^"]*)")$/`

### Then the app should show the success message "Order placed: 1 x Notebook for Acme."

The app shows a message of a kind (success, information, warning or error) that holds the text.

```gherkin
Then the app should show the success message "Order placed: 1 x Notebook for Acme."
And the app should show the information message "Rush order: it ships today."
Then the app should show the warning message "Out of stock: Backpack"
Then the app should show the error message "Customer is required."
And the app should show the info message "Hello, Mona!"
```

Pattern: `/^the app should show the (success|information|info|warning|error) message "([^"]*)"$/`

### Then the app should not show the error message "Customer is required."

The app shows no message of a kind with that text, or no message of that kind at all.

```gherkin
Then the app should not show the error message "Customer is required."
And the app should show no error message
Then the app should show no warning message
But the app should not show the success message "Order placed"
And the app should not show the error message "Customer is required."
```

Pattern: `/^the app should (?:not show the (success|information|info|warning|error) message "([^"]*)"|show no (success|information|info|warning|error) message)$/`

### When I press the "Say hello" button of the app

Press a button of the app and wait for the run it starts to end.

```gherkin
When I press the "Say hello" button of the app
And I press the "Add one" button of the app
When we press the "Build the report" button of the app
And we press the "Say hello" button of the app
When we press the "Say hello" button of the app
```

Pattern: `/^(?:I |we )?press the "([^"]*)" button of the app$/`

### When I enter "Mona" in the "Your name" text box

Type a value into a text box or a text area (what it held is replaced) and send it to the app, as a person does with Enter (a text box) or by leaving the field (a text area, or any field of a form: there Enter would send the whole form).

```gherkin
When I enter "Mona" in the "Your name" text box
And I enter "Leave it at the door" in the "Notes" text area
When we enter "Acme" in the "Customer" text box
And I enter "" in the "Your name" text box
And we enter "Mona" in the "Your name" text box
```

Pattern: `/^(?:I |we )?enter "([^"]*)" in the "([^"]*)" (text box|text area)$/`

### Then the "Your name" text box should hold "Mona"

A text box or a text area holds a value (exactly, white space aside).

```gherkin
Then the "Your name" text box should hold "Mona"
And the "Notes" text area should hold ""
Then the "Customer" text box should hold "Acme"
And the "Customer" text box should hold "Mona"
But the "Customer" text box should hold "Mona"
```

Pattern: `/^the "([^"]*)" (text box|text area) should hold "([^"]*)"$/`

### When I set the "Quantity" number to "7"

Set a number widget to a value, or step it up or down with its + and - buttons.

```gherkin
When I set the "Quantity" number to "7"
And I increase the "Quantity" number
When I decrease the "Amount" number
And we set the "Amount" number to "2"
And we set the "Quantity" number to "7"
```

Pattern: `/^(?:I |we )?(?:set the "([^"]*)" number to "([^"]*)"|(increase|decrease) the "([^"]*)" number)$/`

### Then the "Quantity" number should be "7"

A number widget holds a value.

```gherkin
Then the "Quantity" number should be "7"
And the "Amount" number should be "1"
Then the "Quantity" number should be "2"
And the "Amount" number should be "7"
But the "Amount" number should be "7"
```

Pattern: `/^the "([^"]*)" number should be "([^"]*)"$/`

### When I set the "Discount" slider to "12"

Move a slider to a value with the arrow keys, as a person does with the keyboard (one step per key).

```gherkin
When I set the "Discount" slider to "12"
And we set the "Discount" slider to "0"
When I set the "Discount" slider to "30"
And we set the "Discount" slider to "12"
When we set the "Discount" slider to "12"
```

Pattern: `/^(?:I |we )?set the "([^"]*)" slider to "([^"]*)"$/`

### Then the "Discount" slider should be at "12"

A slider is at a value (what its handle says).

```gherkin
Then the "Discount" slider should be at "12"
And the "Discount" slider should be at "5"
Then the "Discount" slider should be at "30"
And the "Price limit" slider should be at "12"
But the "Price limit" slider should be at "12"
```

Pattern: `/^the "([^"]*)" slider should be at "([^"]*)"$/`

### When I pick "Blue" in the "Colour" drop-down

Pick an option in a drop-down.

```gherkin
When I pick "Blue" in the "Colour" drop-down
And I pick "East" in the "Region" drop-down
When we pick "Notebook" in the "Product" drop-down
And we pick "Blue" in the "Colour" drop-down
When we pick "Blue" in the "Colour" drop-down
```

Pattern: `/^(?:I |we )?pick "([^"]*)" in the "([^"]*)" drop-down$/`

### Then the "Colour" drop-down should show "Blue"

A drop-down shows the option it holds.

```gherkin
Then the "Colour" drop-down should show "Blue"
And the "Region" drop-down should show "All regions"
Then the "Product" drop-down should show "Desk lamp"
And the "Product" drop-down should show "Blue"
But the "Product" drop-down should show "Blue"
```

Pattern: `/^the "([^"]*)" drop-down should show "([^"]*)"$/`

### Then the "Colour" drop-down should offer "Red, Green, Blue"

The options a drop-down or a multi-select offers when it is opened (the options already chosen in a multi-select are not offered again). Closes the list after.

```gherkin
Then the "Colour" drop-down should offer "Red, Green, Blue"
And the "Sizes" multi-select should offer "Small, Large, Extra large"
Then the "Region" drop-down should offer "All regions, North, South, East, West"
And the "Product" drop-down should offer "Red, Green, Blue"
But the "Product" drop-down should offer "Red, Green, Blue"
```

Pattern: `/^the "([^"]*)" (drop-down|multi-select) should offer "([^"]*)"$/`

### When I add "Large" to the "Sizes" multi-select

Add an option to a multi-select, take one out (its chip's remove button), or clear it.

```gherkin
When I add "Large" to the "Sizes" multi-select
And I take "Medium" out of the "Sizes" multi-select
When I clear the "Sizes" multi-select
And we add "Small" to the "Sizes" multi-select
And we add "Large" to the "Sizes" multi-select
```

Pattern: `/^(?:I |we )?(?:add "([^"]*)" to|take "([^"]*)" out of|(clear)) the "([^"]*)" multi-select$/`

### Then the "Sizes" multi-select should hold "Medium, Large"

The options a multi-select holds, in order, or that it holds none.

```gherkin
Then the "Sizes" multi-select should hold "Medium, Large"
And the "Sizes" multi-select should hold nothing
Then the "Sizes" multi-select should hold "Medium"
And the "Tags" multi-select should hold "Medium, Large"
But the "Tags" multi-select should hold "Medium, Large"
```

Pattern: `/^the "([^"]*)" multi-select should hold (?:"([^"]*)"|nothing)$/`

### When I tick the "Gift wrap" box

Tick or untick a box, or switch a toggle on or off, by clicking its label as a person does. Nothing happens when it is already so.

```gherkin
When I tick the "Gift wrap" box
And I untick the "Gift wrap" box
When I switch on the "Express delivery" toggle
And I switch off the "Express delivery" toggle
When we tick the "Rush order" box
```

Pattern: `/^(?:I |we )?(?:(tick|untick) the "([^"]*)" box|switch (on|off) the "([^"]*)" toggle)$/`

### Then the "Gift wrap" box should be ticked

A box is ticked or not, a toggle is on or off.

```gherkin
Then the "Gift wrap" box should be ticked
And the "Gift wrap" box should not be ticked
Then the "Express delivery" toggle should be on
And the "Express delivery" toggle should be off
And the "Rush order" box should be ticked
```

Pattern: `/^the "([^"]*)" (?:box should (be|not be) ticked|toggle should be (on|off))$/`

### When I mark "Next day" in the "Shipping" choice

Mark an option of a choice (a group of radio buttons), by clicking its text.

```gherkin
When I mark "Next day" in the "Shipping" choice
And I mark "Pick up" in the "Shipping" choice
When we mark "Standard" in the "Shipping" choice
And we mark "Next day" in the "Shipping" choice
When we mark "Next day" in the "Shipping" choice
```

Pattern: `/^(?:I |we )?mark "([^"]*)" in the "([^"]*)" choice$/`

### Then the "Shipping" choice should be on "Next day"

The option a choice has picked.

```gherkin
Then the "Shipping" choice should be on "Next day"
And the "Shipping" choice should be on "Standard"
Then the "Shipping" choice should be on "Pick up"
And the "Payment" choice should be on "Next day"
But the "Payment" choice should be on "Next day"
```

Pattern: `/^the "([^"]*)" choice should be on "([^"]*)"$/`

### When I type the date "2026-03-07" into the "Delivery date" date field

Set a date with its parts (year, month, day) typed one by one, in whatever order the field shows them, and close the field so the app gets it. The date is given as YYYY-MM-DD.

```gherkin
When I type the date "2026-03-07" into the "Delivery date" date field
And we type the date "2026-12-31" into the "Delivery date" date field
When I type the date "2027-01-02" into the "Delivery date" date field
And we type the date "2026-03-07" into the "Delivery date" date field
When we type the date "2026-03-07" into the "Delivery date" date field
```

Pattern: `/^(?:I |we )?type the date "([^"]*)" into the "([^"]*)" date field$/`

### Then the "Delivery date" date field should hold "2026-03-07"

A date field holds a date (YYYY-MM-DD).

```gherkin
Then the "Delivery date" date field should hold "2026-03-07"
And the "Delivery date" date field should hold "2026-01-15"
Then the "Delivery date" date field should hold "2026-12-31"
And the "Start date" date field should hold "2026-03-07"
But the "Start date" date field should hold "2026-03-07"
```

Pattern: `/^the "([^"]*)" date field should hold "([^"]*)"$/`

### When I upload "orders.csv" with the "Attach a file" uploader

Send a file (or several, comma-separated) to a file uploader, as a person does through the file chooser. A file is looked for as given, then in the tests/fixtures/ folders.

```gherkin
When I upload "orders.csv" with the "Attach a file" uploader
And we upload "notes.pdf" with the "Attach a file" uploader
When I upload "tests/fixtures/orders.csv" with the "Attach a file" uploader
And we upload "orders.csv" with the "Attach a file" uploader
When we upload "orders.csv" with the "Attach a file" uploader
```

Pattern: `/^(?:I |we )?upload "([^"]*)" with the "([^"]*)" uploader$/`

### Then the "Attach a file" uploader should list "orders.csv"

An uploader lists a file it took (no error beside it), or a file it refused with an error (the error's text, or part of it).

```gherkin
Then the "Attach a file" uploader should list "orders.csv"
And the "Attach a file" uploader should refuse "notes.pdf" with "files are not allowed"
Then the "Attach a file" uploader should list "picture.png"
And the "Upload a report" uploader should list "orders.csv"
But the "Upload a report" uploader should list "orders.csv"
```

Pattern: `/^the "([^"]*)" uploader should (?:list "([^"]*)"|refuse "([^"]*)" with "([^"]*)")$/`

### When I take "orders.csv" out of the "Attach a file" uploader

Take a file out of an uploader (its remove button).

```gherkin
When I take "orders.csv" out of the "Attach a file" uploader
And we take "notes.pdf" out of the "Attach a file" uploader
When I take "picture.png" out of the "Attach a file" uploader
And we take "orders.csv" out of the "Attach a file" uploader
When we take "orders.csv" out of the "Attach a file" uploader
```

Pattern: `/^(?:I |we )?take "([^"]*)" out of the "([^"]*)" uploader$/`

### Then the "Attach a file" uploader should list no file

An uploader lists no file.

```gherkin
Then the "Attach a file" uploader should list no file
And the "Attach a file" uploader should list no file
And the "Upload a report" uploader should list no file
But the "Upload a report" uploader should list no file
Then the "Upload a report" uploader should list no file
```

Pattern: `/^the "([^"]*)" uploader should list no file$/`

### Then the "Customer" text box should be turned off

A widget is turned off (disabled), or not.

```gherkin
Then the "Customer" text box should be turned off
And the "Quantity" number should not be turned off
Then the "Colour" drop-down should not be turned off
When the "Amount" number should not be turned off
Then the "Amount" number should not be turned off
```

Pattern: `/^the "([^"]*)" (text box|text area|number|slider|drop-down|multi-select|box|toggle|choice|date|uploader) should (not )?be turned off$/`
