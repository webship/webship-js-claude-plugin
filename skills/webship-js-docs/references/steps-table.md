# Steps: table

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/table.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then the table "#users" should have 5 rows
- Then the table "#users" should have 4 columns
- Then the table "#users" should contain the following columns:
- Then the table "#users" should be empty
- Then the table "#users" should not be empty
- Then the table "#users" should be sorted by "Name" in "ascending" order
- Then the table "#users" should contain the following rows:
- Then the "Alice" row should contain the following:

8 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### Then the table "#users" should have 5 rows

Assert a table has exactly N body rows.

```gherkin
Then the table "#users" should have 5 rows
Then the table "table.orders" should have 1 row
And the table "[data-testid=products]" should have 12 rows
Then the table "#audit-log" should have 0 rows
Then the table "table.responsive" should have 20 rows
```

Pattern: `'the table {string} should have {int} row(s)'`

### Then the table "#users" should have 4 columns

Assert a table has exactly N columns.

```gherkin
Then the table "#users" should have 4 columns
Then the table "table.orders" should have 6 columns
And the table "[data-testid=products]" should have 5 columns
Then the table "#summary" should have 2 columns
Then the table "table.responsive" should have 8 columns
```

Pattern: `'the table {string} should have {int} column(s)'`

### Then the table "#users" should contain the following columns:

Assert the table header contains every column listed in the table.

```gherkin
Then the table "#users" should contain the following columns:
Then the table "table.orders" should contain the following columns:
And the table "[data-testid=products]" should contain the following columns:
Then the table "#audit-log" should contain the following columns:
Then the table ".grid" should contain the following columns:
```

Pattern: `'the table {string} should contain the following columns:'`

### Then the table "#users" should be empty

Assert a table has zero body rows.

```gherkin
Then the table "#users" should be empty
Then the table "table.orders" should be empty
And the table "[data-testid=products]" should be empty
Then the table "#audit-log" should be empty
Then the table ".grid" should be empty
```

Pattern: `'the table {string} should be empty'`

### Then the table "#users" should not be empty

Assert a table has at least one body row.

```gherkin
Then the table "#users" should not be empty
Then the table "table.orders" should not be empty
And the table "[data-testid=products]" should not be empty
Then the table "#audit-log" should not be empty
Then the table ".grid" should not be empty
```

Pattern: `'the table {string} should not be empty'`

### Then the table "#users" should be sorted by "Name" in "ascending" order

Assert a table is sorted ascending or descending by a header.

```gherkin
Then the table "#users" should be sorted by "Name" in "ascending" order
Then the table "table.orders" should be sorted by "Total" in "descending" order
And the table "[data-testid=products]" should be sorted by "Price" in "asc" order
Then the table "#audit-log" should be sorted by "Timestamp" in "desc" order
Then the table ".grid" should be sorted by "Country" in "ascending" order
```

Pattern: `'the table {string} should be sorted by {string} in {string} order'`

### Then the table "#users" should contain the following rows:

Assert a table contains every row described by the data table (substring match per cell).

```gherkin
Then the table "#users" should contain the following rows:
Then the table "table.orders" should contain the following rows:
And the table "[data-testid=products]" should contain the following rows:
Then the table "#audit-log" should contain the following rows:
Then the table ".grid" should contain the following rows:
```

Pattern: `'the table {string} should contain the following rows:'`

### Then the "Alice" row should contain the following:

Assert a row containing a given text fragment also contains every listed cell value.

```gherkin
Then the "Alice" row should contain the following:
Then the "Order #1234" row should contain the following:
And the "Project Alpha" row should contain the following:
Then the "alice@example.com" row should contain the following:
Then the "Premium" row should contain the following:
```

Pattern: `'the {string} row should contain the following:'`
